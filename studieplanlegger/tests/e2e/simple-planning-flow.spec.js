import { test, expect } from '@playwright/test'
import { freeze, instrumentWrites, navigate, openRowMenu, raw, row, writes } from './helpers.js'

const key = 'studieplanlegger:v1'
const stored = page => page.evaluate(storageKey => JSON.parse(localStorage.getItem(storageKey)), key)
const task = (id, patch = {}) => ({ id, title: `Oppgave ${id}`, course: '', deadlineLocal: '', estimatedMinutes: null, remainingMinutes: null, completed: false, ...patch })
async function seed(page, state) {
  await freeze(page, '2026-09-25T09:00:00+02:00'); await page.goto('/')
  await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key, state }); await page.reload()
}
async function shot(page, info, name) {
  await page.screenshot({ path: info.outputPath(`${name}.png`), fullPage: true })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
}

test('P02 oppgaveforslag beholder en gyldig avhengig økt og lar ukeplanen bli angret', async ({ page }) => {
  const prerequisite = task('A', { remainingMinutes: 30 })
  const dependent = task('B', { remainingMinutes: 30, dependencyIds: [prerequisite.id] })
  const sessions = [
    { id: 'locked-A', taskId: prerequisite.id, dateLocal: '2026-09-26', startTime: '09:00', endTime: '09:30', locked: true },
    { id: 'reserved-B', taskId: dependent.id, dateLocal: '2026-09-26', startTime: '10:00', endTime: '10:30' },
  ]
  await seed(page, { schemaVersion: 1, tasks: [prerequisite, dependent], sessions, workWindows: [{ id: 'available', start: '2026-09-26T07:00:00Z', end: '2026-09-26T10:00:00Z' }], onboarding: { dismissed: true, completed: true } })
  await navigate(page, 'all')
  await row(page, dependent.title).getByRole('button', { name: /^Se planforslag/ }).click()
  const scoped = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await expect(scoped).toContainText('Marker oppgavene du må gjøre først som ferdige før du starter denne')
  await expect(scoped).toContainText('0 fjernes')
  await scoped.getByRole('button', { name: 'Planlegg uken', exact: true }).click()
  const week = page.getByRole('dialog', { name: 'Realistisk planforslag' })
  await expect(week).toContainText('0 fjernes')
  await week.getByRole('button', { name: 'Bruk planen', exact: true }).click()
  await page.reload()
  const after = await stored(page)
  expect(after.sessions).toContainEqual(sessions[0])
  expect(after.sessions.find(item => item.id === sessions[1].id)).toMatchObject({ taskId: dependent.id, startTime: '09:40' })
  await navigate(page, 'settings')
  await page.locator('#settings-panel').getByRole('button', { name: 'Angre siste endring', exact: true }).click()
  await page.reload()
  expect((await stored(page)).sessions).toEqual(sessions)
})

for (const order of ['morgenøkten først', 'ettermiddagsøkten først']) {
  test(`Behold dagens plan vurderer forutsetninger med ${order}`, async ({ page }) => {
    const prerequisite = task('A', { remainingMinutes: 60 })
    const dependent = task('B', { remainingMinutes: 30, dependencyIds: [prerequisite.id] })
    const dateLocal = '2026-09-26'
    const morning = { id: 'morning-A', taskId: prerequisite.id, dateLocal, startTime: '09:00', endTime: '09:30' }
    const afternoon = { id: 'afternoon-A', taskId: prerequisite.id, dateLocal, startTime: '14:00', endTime: '14:30' }
    const beforePrerequisite = { id: 'reserved-B', taskId: dependent.id, dateLocal, startTime: '10:00', endTime: '10:30' }
    const prerequisiteSessions = order === 'morgenøkten først' ? [morning, afternoon] : [afternoon, morning]
    await seed(page, {
      schemaVersion: 1,
      tasks: [prerequisite, dependent],
      sessions: [...prerequisiteSessions, beforePrerequisite],
      workWindows: [{ id: 'available', start: `${dateLocal}T09:00:00+02:00`, end: `${dateLocal}T16:00:00+02:00` }],
      onboarding: { dismissed: true, completed: true },
    })
    await navigate(page, 'capacity')
    const comparison = page.getByRole('dialog', { name: 'Realistisk planforslag' })
    const current = comparison.locator('article').filter({
      has: page.getByRole('heading', { name: 'Behold dagens plan', exact: true }),
    })
    async function openComparison() {
      await page.getByRole('button', { name: 'Sammenlign planer', exact: true }).click()
      await comparison.locator('summary').getByText('Sammenlign planalternativer', { exact: true }).click()
      await comparison.getByRole('button', { name: 'Sammenlign planalternativer', exact: true }).click()
      await expect(current).toBeVisible()
    }

    await openComparison()
    await expect.soft(current).toContainText(' · 30 min mangler · ')
    await comparison.getByRole('button', { name: 'Ikke nå', exact: true }).click()

    await page.getByRole('button', { name: /^Rediger økt: Studieøkt .* kl\. 10:00–10:30$/ }).click()
    const form = page.locator('#session-form')
    await expect(form.getByLabel('Reserver for oppgave (valgfritt)')).toHaveValue(dependent.id)
    await form.getByLabel('Start (24 timer)', { exact: true }).fill('15:00')
    await form.getByLabel('Slutt (24 timer)', { exact: true }).fill('15:30')
    await form.getByRole('button', { name: 'Lagre studieøkt', exact: true }).click()
    await expect(form).toBeHidden()
    await expect(page.getByRole('button', { name: /^Rediger økt: Studieøkt .* kl\. 15:00–15:30$/ })).toBeVisible()

    await openComparison()
    await expect(current).toContainText(' · 0 min mangler · ')
  })
}

test('P08 Start bevarer ukjent øvre anslag i en deløkt på 30 minutter', async ({ page }) => {
  const remainingEstimate = { minMinutes: 241, maxMinutes: null }
  const assignment = task('delbar-lang', { remainingEstimate, splittable: true })
  await seed(page, { schemaVersion: 1, tasks: [assignment], onboarding: { dismissed: true, completed: true } })
  await page.locator('#available-minutes').fill('30')
  await page.locator('#available-minutes').press('Tab')
  await page.locator('#dashboard-suggestions').getByRole('button', { name: `Start «${assignment.title}»`, exact: true }).click()
  const session = page.getByRole('dialog', { name: assignment.title })
  await expect(session).toContainText('Planlagt varighet: 30 minutter. Dette er en deløkt.')
  await session.getByRole('button', { name: 'Start økten', exact: true }).click()
  await session.getByRole('button', { name: 'Avslutt økten', exact: true }).click()
  const outcome = page.getByRole('dialog', { name: 'Hva skjedde?' })
  await expect(outcome.getByRole('radio', { name: 'Trenger mer tid', exact: true })).toBeChecked()
  await expect(outcome.getByLabel('Gjenstående arbeid')).toHaveValue('keep')
  await outcome.getByRole('button', { name: 'Lagre utfallet', exact: true }).click()
  await page.reload()
  const after = await stored(page)
  expect(after.tasks[0].remainingEstimate).toEqual(remainingEstimate)
  expect(after.workLogs[0]).toMatchObject({ taskId: assignment.id, outcome: 'more', plannedMinutes: 30, remainingEstimate })
  await navigate(page, 'settings')
  await page.locator('#settings-panel').getByRole('button', { name: 'Angre siste endring', exact: true }).click()
  await page.reload()
  expect((await stored(page)).workLogs || []).toEqual([])
})

for (const [label, value] of [['Lengste økt (min)', 15], ['Minste økt (min)', 45]]) test(`P12 utforskende økt følger øktregelen ${value} min`, async ({ page }) => {
  const assignment = task(`ukjent-${value}`)
  await seed(page, { schemaVersion: 1, tasks: [assignment], sessions: [], workWindows: [{ id: 'available', start: '2026-09-26T07:00:00Z', end: '2026-09-26T09:00:00Z' }], onboarding: { dismissed: true, completed: true } })
  await navigate(page, 'all')
  await row(page, assignment.title).getByRole('button', { name: /^Se planforslag/ }).click()
  const dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await dialog.getByText('Øktlengde og pauser', { exact: true }).click()
  const control = dialog.getByLabel(label, { exact: true })
  await control.fill(String(value)); await control.press('Tab')
  await expect(dialog.getByRole('alert')).toContainText('Vanlig økt må være mellom minste og lengste økt.')
  const length = dialog.getByLabel('Vanlig økt (min)', { exact: true })
  await expect(length).toHaveValue('30')
  await length.fill(String(value)); await length.press('Tab')
  await expect(dialog.locator('.proposed-session-time')).toContainText(`${value} min`)
  await dialog.getByRole('button', { name: 'Bruk planen', exact: true }).click()
  await page.reload()
  const after = await stored(page)
  expect(after.tasks[0].remainingMinutes).toBeNull()
  expect(after.sessions[0]).toMatchObject({ taskId: assignment.id, startTime: '09:00', endTime: `09:${value}` })
  await navigate(page, 'all')
  await row(page, assignment.title).getByRole('button', { name: /^Se planforslag/ }).click()
  await expect(dialog).toContainText(`behold registrert økt på ${value} min`)
  await expect(dialog).toContainText('0 fjernes')
  await expect(dialog.getByRole('button', { name: 'Bruk planen', exact: true })).toBeDisabled()
  await dialog.getByRole('button', { name: 'Ikke nå', exact: true }).click()
  await navigate(page, 'settings')
  await page.locator('#settings-panel').getByRole('button', { name: 'Angre siste endring', exact: true }).click()
  await page.reload()
  expect((await stored(page)).sessions).toEqual([])
})

test('registrert arbeid viser veien til Se planforslag', async ({ page }) => {
  const assignment = task('syntetisk-arbeid', { estimatedMinutes: 30, remainingMinutes: 30 })
  await seed(page, { schemaVersion: 1, tasks: [assignment], onboarding: { dismissed: true, completed: true } })
  await navigate(page, 'all')
  const card = row(page, assignment.title)
  await openRowMenu(card)
  await card.getByRole('button', { name: `Registrer arbeid «${assignment.title}»`, exact: true }).click()
  const outcome = page.getByRole('dialog', { name: 'Hva skjedde?', exact: true })
  await outcome.getByRole('radio', { name: 'Trenger mer tid', exact: true }).check()
  await outcome.getByLabel('Gjenstående arbeid').selectOption('from120to240')
  await outcome.getByRole('button', { name: 'Lagre utfallet', exact: true }).click()

  const feedback = page.locator('#feedback')
  await expect(feedback).toHaveText('Arbeidet er registrert. Åpne oppgaven og velg ‘Se planforslag’ for å finne ny tid.')
  await expect(feedback).toBeVisible()
  const planButton = card.getByRole('button', { name: `Se planforslag «${assignment.title}»`, exact: true })
  await expect(planButton).toHaveText('Se planforslag')
  await planButton.click()
  await expect(page.getByRole('dialog', { name: 'Planforslag for oppgaven', exact: true })).toContainText(assignment.title)
})

test('ikke utført arbeid gir et planforslag direkte fra tilbakemeldingen i Oversikt', async ({ page }) => {
  const assignment = task('syntetisk-ikke-utfort', {
    deadlineLocal: '2026-09-25T12:00', estimatedMinutes: 30, remainingMinutes: 30,
  })
  await seed(page, { schemaVersion: 1, tasks: [assignment], onboarding: { dismissed: true, completed: true } })
  const overview = page.locator('#daily-overview, #next-plan')
  await overview.getByLabel(`Flere handlinger for ${assignment.title}`).click()
  await overview.getByRole('button', { name: 'Registrer arbeid', exact: true }).click()
  const outcome = page.getByRole('dialog', { name: 'Hva skjedde?', exact: true })
  await outcome.getByRole('radio', { name: 'Ikke utført', exact: true }).check()
  await outcome.getByRole('button', { name: 'Lagre utfallet', exact: true }).click()

  await expect(page.locator('#feedback')).toHaveText('Utfallet er registrert. Åpne oppgaven og velg ‘Se planforslag’ for å finne ny tid.')
  expect((await stored(page)).workLogs[0]).toMatchObject({ outcome: 'not-started', actualMinutes: null })
  await page.locator('#feedback-bar').getByRole('button', { name: 'Se planforslag', exact: true }).click()
  await expect(page.getByRole('dialog', { name: 'Planforslag for oppgaven', exact: true })).toContainText(assignment.title)
})

test('first use goes from title-only task through one checked move to apply and exact undo in 8 actions', async ({ page }, info) => {
  await freeze(page, '2026-09-25T09:00:00+02:00'); await page.goto('/')
  let actions = 0
  const act = async fn => { actions++; await fn() }
  await act(() => page.locator('#connected-onboarding').getByRole('button', { name: 'Legg til oppgave' }).click())
  await act(() => page.getByLabel('Tittel', { exact: true }).fill('Skriv refleksjonsnotat'))
  await act(() => page.locator('#task-form').getByRole('button', { name: 'Lagre', exact: true }).click())
  await act(() => page.locator('#connected-onboarding').getByRole('button', { name: 'Se planforslag', exact: true }).click())
  const dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await expect(dialog).toContainText('Foreløpig antakelse')
  await expect(dialog).toContainText('Tiden for hele oppgaven er fortsatt ukjent')
  await act(() => dialog.getByRole('radio', { name: /På kvelden i ukedagene/ }).check())
  await expect(dialog).toContainText('Forslag hvis disse tidene passer')
  await act(() => dialog.getByRole('button', { name: 'Flytt', exact: true }).first().click())
  const alternative = dialog.locator('.move-options').getByRole('button', { name: /kl\. 18:30–19:00/ }).first()
  await expect(alternative).toBeVisible()
  await shot(page, info, 'simple-plan-move-options-desktop')
  await act(() => alternative.click())
  await expect(dialog.locator('.proposed-session-time').first()).toContainText('18:30–19:00')
  expect((await stored(page)).sessions || []).toHaveLength(0)
  await shot(page, info, 'simple-plan-desktop')
  await act(() => dialog.getByRole('button', { name: 'Bruk planen', exact: true }).click())
  expect(actions).toBe(8)
  const after = await stored(page)
  expect(after.tasks).toHaveLength(1)
  expect(after.sessions).toHaveLength(1)
  expect(after.sessions[0]).toMatchObject({ taskId: after.tasks[0].id, startTime: '18:30', endTime: '19:00' })
  expect(after.studyTimePreference).toMatchObject({ kind: 'evening', startTime: '18:00', endTime: '20:00' })
  const undo = page.locator('.contextual-undo')
  await expect(undo).toBeVisible(); await undo.getByRole('button', { name: 'Angre siste endring' }).click()
  const undone = await stored(page)
  expect(undone.tasks).toHaveLength(1)
  expect(undone.sessions || []).toHaveLength(0)
  expect(undone.studyTimePreference).toBeUndefined()
})

test('later use reuses the preference and completes the corrected flow in 7 actions on mobile and large text', async ({ page }, info) => {
  await seed(page, { schemaVersion: 1, tasks: [task('old', { remainingMinutes: 0, completed: true })], sessions: [], onboarding: { dismissed: true, completed: false }, studyTimePreference: { kind: 'weekend', label: 'I helgene', days: [6, 7], startTime: '10:00', endTime: '14:00' } })
  await page.setViewportSize({ width: 390, height: 844 }); await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
  let actions = 0; const act = async fn => { actions++; await fn() }
  await act(() => page.locator('#new-task').click())
  await act(() => page.getByLabel('Tittel', { exact: true }).fill('Ny oppgave uten detaljfelter'))
  await act(() => page.locator('#task-form').getByRole('button', { name: 'Lagre', exact: true }).click())
  await act(() => page.locator('#feedback-plan').click())
  const dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await expect(dialog.getByRole('radio', { name: /I helgene/, includeHidden: true })).toBeChecked()
  const move = dialog.getByRole('button', { name: 'Flytt', exact: true }).first()
  await move.focus(); await act(() => page.keyboard.press('Enter'))
  await shot(page, info, 'simple-plan-move-options-mobile-large-text')
  await act(() => page.keyboard.press('Enter'))
  await shot(page, info, 'simple-plan-mobile-large-text')
  await act(() => dialog.getByRole('button', { name: 'Bruk planen', exact: true }).click())
  expect(actions).toBe(7)
  const after = await stored(page)
  expect(after.tasks).toHaveLength(2)
  expect(after.sessions).toHaveLength(1)
  expect(after.studyTimePreference.kind).toBe('weekend')
})

test('varies, cancel, known appointments, manual fallback and stale preview remain honest and write-safe', async ({ page }) => {
  const workStart = '2026-09-26T08:00:00Z', workEnd = '2026-09-26T10:00:00Z'
  await seed(page, { schemaVersion: 1, tasks: [task('one', { remainingMinutes: 30 })], sessions: [], onboarding: { dismissed: true, completed: true },
    workWindows: [{ id: 'work', label: 'Bekreftet', start: workStart, end: workEnd }], busyWindows: [{ id: 'busy', label: 'Avtale', start: workStart, end: '2026-09-26T09:00:00Z' }] })
  const before = await stored(page), row = page.locator('.task-card').filter({ hasText: 'Oppgave one' }).first()
  await row.getByRole('button', { name: /Se planforslag/ }).click()
  let dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await expect(dialog).toContainText('registrert som tilgjengelig')
  await expect(dialog.locator('.proposed-session-time')).toContainText('11:00–11:30')
  await dialog.getByRole('button', { name: 'Flytt', exact: true }).click()
  await dialog.getByRole('button', { name: 'Velg tidspunkt selv', exact: true }).click()
  const manual = dialog.locator('.manual-move'); await expect(manual).toBeVisible()
  await manual.getByLabel('Start', { exact: true }).fill('10:30'); await manual.getByLabel('Slutt', { exact: true }).fill('11:00')
  await manual.getByRole('button', { name: 'Bruk tidspunktet i utkastet' }).click()
  await expect(dialog.getByRole('alert')).toContainText('opptatt')
  await manual.getByLabel('Start', { exact: true }).fill('11:30'); await manual.getByLabel('Slutt', { exact: true }).fill('12:00')
  await manual.getByRole('button', { name: 'Bruk tidspunktet i utkastet' }).click()
  await expect(dialog.locator('.proposed-session-time')).toContainText('11:30–12:00')
  await dialog.getByRole('button', { name: 'Ikke nå', exact: true }).click()
  expect(await stored(page)).toEqual(before)

  await row.getByRole('button', { name: /Se planforslag/ }).click(); dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await dialog.getByRole('button', { name: 'Flytt', exact: true }).click(); await dialog.getByRole('button', { name: 'Velg tidspunkt selv', exact: true }).click()
  const applyManual = dialog.locator('.manual-move'); await applyManual.getByLabel('Start', { exact: true }).fill('11:30'); await applyManual.getByLabel('Slutt', { exact: true }).fill('12:00')
  await applyManual.getByRole('button', { name: 'Bruk tidspunktet i utkastet' }).click(); await dialog.getByRole('button', { name: 'Bruk planen' }).click()
  const manuallyApplied = await stored(page); expect(manuallyApplied.sessions).toHaveLength(1); expect(manuallyApplied.sessions[0]).toMatchObject({ startTime: '11:30', endTime: '12:00' })

  await row.getByRole('button', { name: /Se planforslag/ }).click(); dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await page.clock.setFixedTime(new Date('2026-09-28T12:00:00+02:00'))
  await dialog.getByRole('button', { name: 'Bruk planen', exact: true }).click()
  await expect(dialog.getByRole('alert')).toContainText('passert')
  expect(await stored(page)).toEqual(manuallyApplied)
})

test('varies uses concrete candidates and clears an obsolete recurring pattern', async ({ page }) => {
  await seed(page, { schemaVersion: 1, tasks: [task('one', { remainingMinutes: 30 })], sessions: [], onboarding: { dismissed: true, completed: true }, studyTimePreference: { kind: 'evening', label: 'På kvelden i ukedagene', days: [1, 2, 3, 4, 5], startTime: '18:00', endTime: '20:00' } })
  await page.locator('.task-card').first().getByRole('button', { name: /Se planforslag/ }).click()
  const dialog = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await dialog.getByText('Endre studietid', { exact: true }).click()
  await dialog.getByRole('radio', { name: /Det varierer/ }).check()
  await expect(dialog).toContainText('Konkrete tidspunkter de neste sju dagene')
  await dialog.getByRole('button', { name: 'Bruk planen' }).click()
  const after = await stored(page)
  expect(after.sessions).toHaveLength(1)
  expect(after.studyTimePreference).toBeUndefined()
})

test('Statuskortet åpner planen som flytter lesingen og gir tid til Rapport før fristen', async ({ page }) => {
  const report = task('report', { title: 'Rapport', remainingMinutes: 60, deadlineLocal: '2026-09-25T10:00' })
  const reading = task('reading', { title: 'Les kapittel', remainingMinutes: 60, deadlineLocal: '2026-09-25T11:00' })
  await instrumentWrites(page)
  await seed(page, {
    schemaVersion: 1,
    tasks: [report, reading],
    sessions: [{ id: 'reading-session', taskId: reading.id, dateLocal: '2026-09-25', startTime: '09:00', endTime: '10:00' }],
    workWindows: [{ id: 'morning', start: '2026-09-25T07:00:00Z', end: '2026-09-25T09:00:00Z' }],
    planningPreferences: { sessionMinutes: 60, minimumMinutes: 60, maximumMinutes: 60, breakMinutes: 0 },
    onboarding: { dismissed: true, completed: true },
  })

  const overview = page.locator('#daily-overview')
  await expect(overview.getByRole('status')).toContainText('Rapport')
  await expect(overview.getByRole('status')).toContainText('Planen går opp')
  const before = await raw(page)
  const opener = overview.getByRole('button', { name: 'Se forslag til ny tid', exact: true })
  await opener.click()

  const preview = page.locator('dialog[open] .replanning-preview')
  const reportRow = preview.locator('article').filter({ has: page.getByRole('heading', { name: report.title, exact: true }) })
  const readingRow = preview.locator('article').filter({ has: page.getByRole('heading', { name: reading.title, exact: true }) })
  await expect(reportRow.locator('.proposed-session-time')).toContainText('09:00–10:00 · 60 min')
  await expect(readingRow.locator('.proposed-session-time')).toContainText('10:00–11:00 · 60 min')
  await expect(readingRow).toContainText(/Flyttes fra .*09:00–10:00/)
  expect(await raw(page)).toBe(before)
  expect(await writes(page)).toEqual([])

  await page.getByRole('dialog').getByRole('button', { name: 'Ikke nå', exact: true }).click()
  await expect(opener).toBeFocused()
  expect(await raw(page)).toBe(before)
  expect(await writes(page)).toEqual([])

  await navigate(page, 'all')
  await row(page, reading.title).getByRole('button', { name: /^Se planforslag/ }).click()
  const scoped = page.getByRole('dialog', { name: 'Planforslag for oppgaven' })
  await expect(scoped.locator('article h3')).toHaveText([reading.title])
  await expect(scoped.locator('.proposed-session-time')).toContainText('09:00–10:00 · 60 min')
})

test('danger status opens the weekly plan and rule edits recompute the visible draft', async ({ page }) => {
  await seed(page, { schemaVersion: 1, tasks: [task('urgent', { remainingMinutes: 60, deadlineLocal: '2026-09-25T12:00' })], sessions: [], onboarding: { dismissed: true, completed: true },
    workWindows: [{ id: 'short', label: 'Kort vindu', start: '2026-09-25T08:00:00Z', end: '2026-09-25T08:30:00Z' }], busyWindows: [] })
  await page.getByRole('button', { name: 'Se realistisk forslag' }).click()
  const dialog = page.getByRole('dialog', { name: 'Realistisk planforslag' })
  await expect(dialog).toContainText('Oppgave urgent')
  await expect(dialog.locator('.proposed-session-time')).toContainText('30 min')
  await dialog.locator('.planning-rules').getByText('Øktlengde og pauser').click()
  await dialog.getByLabel('Vanlig økt (min)').fill('15'); await dialog.getByLabel('Vanlig økt (min)').blur()
  await expect(dialog.locator('.proposed-session-time')).toContainText('15 min')
})
