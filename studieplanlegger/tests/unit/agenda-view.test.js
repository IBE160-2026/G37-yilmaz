import { describe, it, expect } from 'vitest'
import { upcomingAgenda } from '../../src/agenda-view.js'
import { calendarEntries, entriesForDay } from '../../src/calendar-model.js'

const course = { id: 'test-course', name: 'Matematikk', code: 'TEST101' }
const event = (id, start, end, patch = {}) => ({ id, title: id, courseId: course.id, start, end, ...patch })
const model = { now: new Date('2026-09-30T08:00:00Z'), tasks: [], sessions: [], planner: { courses: [course], events: [] } }

describe('rolling agenda from registered data', () => {
  it('propagates stable course IDs for teaching, deadlines and sessions without assigning ambiguous legacy text', () => {
    const data = structuredClone(model)
    data.planner.courses.push({ ...course, id: 'other-institution', university: 'Synthetic B' })
    data.planner.events = [event('teaching', '2026-10-01T10:00:00Z', '2026-10-01T11:00:00Z')]
    data.tasks = [
      { id: 'linked', title: 'Linked task', course: course.code, courseId: 'other-institution', deadlineLocal: '2026-10-01T15:00' },
      { id: 'ambiguous', title: 'Legacy task', course: course.code, deadlineLocal: '2026-10-01T16:00' },
    ]
    data.sessions = [{ id: 'session', taskId: 'linked', dateLocal: '2026-10-01', startTime: '10:00', endTime: '11:00' }]
    const original = structuredClone(data), entries = upcomingAgenda(data)
    expect(entries.find(entry => entry.id === 'teaching').courseId).toBe(course.id)
    expect(entries.find(entry => entry.id === 'linked').courseId).toBe('other-institution')
    expect(entries.find(entry => entry.id === 'session').courseId).toBe('other-institution')
    expect(entries.find(entry => entry.id === 'ambiguous').courseId).toBeNull()
    data.planner.courses.pop()
    expect(upcomingAgenda(data).find(entry => entry.id === 'ambiguous').courseId).toBe(course.id)
    data.planner.courses.push(original.planner.courses[1])
    expect(data).toEqual(original)
  })
  it('includes all event types across months, keeps ongoing teaching first and preserves source data', () => {
    const data = structuredClone(model)
    data.planner.events = [event('next-month', '2026-10-01T10:00:00Z', '2026-10-01T11:00:00Z', { location: 'Rom Æ' }), event('ongoing', '2026-09-30T07:30:00Z', '2026-09-30T08:30:00Z')]
    data.tasks = [{ id: 'task', title: 'Frist', course: 'TEST101', deadlineLocal: '2026-09-30T15:00', completed: false }]
    data.sessions = [{ id: 'session', dateLocal: '2026-11-01', startTime: '10:00', endTime: '11:00' }]
    const original = structuredClone(data)
    const rows = upcomingAgenda(data)
    expect(rows.map(row => row.id)).toEqual(['ongoing', 'task', 'next-month', 'session'])
    expect(rows[0].ongoing).toBe(true)
    expect(rows[2]).toMatchObject({ date: '2026-10-01', time: '12:00', endTime: '13:00', course: 'TEST101', location: 'Rom Æ' })
    expect(data).toEqual(original)
  })
  it('shows Norwegian summer and winter time', () => {
    const data = structuredClone(model)
    data.planner.events = [event('summer', '2026-10-19T08:00:00Z', '2026-10-19T09:00:00Z'), event('winter', '2026-10-26T09:00:00Z', '2026-10-26T10:00:00Z')]
    expect(upcomingAgenda(data).map(row => [row.time, row.endTime])).toEqual([['10:00', '11:00'], ['10:00', '11:00']])
  })
  it('keeps a date-only deadline through its Oslo due date and sorts by the actual boundary', () => {
    const data = structuredClone(model); data.now = new Date('2026-09-30T12:00:00Z')
    data.tasks = [
      { id: 'date', title: 'Hele dagen', course: 'TEST101', deadlineLocal: '2026-09-30', completed: false },
      { id: 'timed', title: 'Sen kveld', course: 'TEST101', deadlineLocal: '2026-09-30T23:30', completed: false },
    ]
    expect(upcomingAgenda(data).map(row => row.id)).toEqual(['timed', 'date'])
    expect(upcomingAgenda({ ...data, now: new Date('2026-09-30T22:00:00Z') }).map(row => row.id)).toEqual([])
  })
  it('excludes finished, cancelled, deleted and past entries while retaining delivery reminders', () => {
    const data = structuredClone(model)
    data.planner.events = [event('ended', '2026-09-30T06:00:00Z', '2026-09-30T08:00:00Z'), event('cancelled', '2026-10-01T08:00:00Z', '2026-10-01T09:00:00Z', { cancelled: true }), event('deleted', '2026-10-01T08:00:00Z', '2026-10-01T09:00:00Z', { deleted: true })]
    const task = { title: 'Test', course: 'TEST101', deadlineLocal: '2026-10-01T12:00', completed: true }
    data.tasks = [{ ...task, id: 'done' }, { ...task, id: 'ready', requiresSubmission: true }, { ...task, id: 'delivered', requiresSubmission: true, submitted: true }]
    expect(upcomingAgenda(data).map(row => row.id)).toEqual(['ready'])
  })
  it('keeps ambiguous repeated-hour deadlines visible for repair and expires date-only personal entries by Oslo date', () => {
    const data = structuredClone(model); data.now = new Date('2026-10-05T12:00:00Z')
    data.tasks = [
      { id: 'ambiguous', title: 'Tvetydig', course: '', deadlineLocal: '2026-10-25T02:30', completed: false },
      { id: 'valid', title: 'Gyldig', course: '', deadlineLocal: '2026-10-26T12:00', completed: false },
    ]
    data.planner.events = [{ id: 'old-personal', title: 'I går', activityKind: 'personal', courseId: '', dateLocal: '2026-10-04' }]
    const entries = upcomingAgenda(data)
    expect(entries.map(row => row.id)).toEqual(['ambiguous', 'valid'])
    expect(entries[0].warning).toMatch(/må presiseres/)
  })
  it('filters course events and legacy task text, without misattributing general study sessions', () => {
    const data = structuredClone(model)
    data.courseFilter = course.id
    data.planner.events = [event('matching', '2026-10-01T08:00:00Z', '2026-10-01T09:00:00Z'), event('other', '2026-10-01T08:00:00Z', '2026-10-01T09:00:00Z', { courseId: 'other' })]
    data.tasks = [{ id: 'legacy', title: 'Task', course: 'TEST101', deadlineLocal: '2026-10-01T15:00' }]
    data.sessions = [{ id: 'general', dateLocal: '2026-10-01', startTime: '10:00', endTime: '11:00' }]
    expect(upcomingAgenda(data).map(row => row.id)).toEqual(['matching', 'legacy'])
  })
  it.each([[undefined, 'other-course'], [course.id, course.id]])('uses the review topic course %s or falls back to the session task', (topicCourseId, courseId) => {
    const other = { id: 'other-course', name: 'Other', code: 'TEST102' }
    const dateLocal = '2026-10-01'
    const data = {
      ...model,
      planner: { events: [], courses: [course, other] },
      tasks: [{ id: 'unassigned', title: 'Course-less topic task' }, { id: 'linked', title: 'Session task', courseId: other.id }],
      topics: [{ id: 'topic', title: 'Datamodeller', taskId: 'unassigned', courseId: topicCourseId }],
      sessions: [{ id: 'session', reviewTopicId: 'topic', taskId: 'linked', dateLocal, startTime: '10:00', endTime: '10:30' }],
    }
    const expected = [{ title: 'Repetisjon: Datamodeller', courseId }]
    expect(entriesForDay(calendarEntries(data), dateLocal, { courseId })).toMatchObject(expected)
    expect(upcomingAgenda({ ...data, courseFilter: courseId })).toMatchObject(expected)
  })
})
