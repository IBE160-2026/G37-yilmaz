# Ajour – leveringskontroll 7. desember

## 2026-12-07 kl. 10:33 — Codex for G37

### Oppgave

Gjenskape to feil i tekstregistreringen, kontrollere inngangen til ukeplanforslaget og følge opp eksisterende UiB- og Lovisenberg-importer. Faglærerens punkter om avgrenset importløfte, sjekkbare suksesskriterier og kontroll av KI-arbeid var grunnlaget for prøvene.

### Plan

- Bruk den installerte BMAD Build-flyten og én lokal feilrettingsspesifikasjon. Start fra GitHub main og produksjonens samsvarende versjonsmarkør.
- Gi hvert funn en førprøve, en rettelse og en etterprøve gjennom brukergrensesnittet. Bruk separate syntetiske profiler, kilder og databaser.
- Kontroller låsefil, bygg, nettlesere, lagring og kildekall. Før resultatene i [verifikasjonen](../studieplanlegger/VERIFICATION.md#leveringskontroll-7-desember-2026) og [importdekningen](../studieplanlegger/IMPORT-COVERAGE.md#importkontroll-2026-12-07).

### Resultat

Den åpne VS Code-kopien lå på `fix/ajour-sluttkontroll-20261119`, HEAD `a0ea535ac8e8668f19f7a38b9f636fd2920312d2`, med sju endrede filer. Arbeidet ble gjort i en separat arbeidskopi fra `02b1f61914932b3b2d4b683c2d3550d3e2d13b67`.

- `afb5af1` rettet ID-binding, gamle frister/arbeidsanslag, «vet ikke» og den utdaterte testen for ukeplanen. Etterprøvene kontrollerte også navneretting, dubletter, endret vintertidsforekomst, null skriving ved avvisning og Angre etter omlasting.
- `daf223b` rettet UiB-katalogens vertsnavn og gjorde Lovisenbergs kildevalg og forklaringen på avviste kalenderoppføringer etterprøvbare. `c5a50b4` fulgte opp en foreldet feilmelding, synlig valgt oppgave og måling av tidligere anslag og antall oppføringer.
- Kodekandidaten `c5a50b4e29fa0ddc459b83392705e511179f058d` bestod 2 902 enhetstester, 293 Chromium-prøver mot produksjonsbygget, 16 SQLite-prøver og fire Firefox/WebKit-prøver. Bred Vite ga 776 bestått, null feil og 70 betingede hopp. De ni navngitte liveprøvene bestod på kandidatens lokale nettutgave. Alle 18 betingede persistens-/backuptitler ble prøvd i et eget oppsett med 17 omstartsscenarioer.
- Både Node og Docker Compose bestod brukerreisen oppgave → godkjent økt → 18 loggede minutter → Angre → omstart og gjenoppretting av eksportert backup. En ny container med samme testvolum og en ny Chromium-profil viste samme oppgave-ID. Testressursene ble ryddet. Docker Desktop ble stående i drift siden to andre containere kjørte.
- På nettstedet bestod 78 ordinære fjernprøver og seks v1-liveprøver. Begge nye fritekstprøver og INF100-emnesøket feilet på publisert `02b1f61`. Undervisningsimportene for lagret INF100 og eksplisitt valgt BSY-121A bestod også der.

Sensorvedleggets sju sider og sjekksum samsvarte med [planindeksen](../.docs/planning-artifacts/README.md). Vedlegget knytter vurderingen til siste repo-commit før innleveringsfristen. De tilgjengelige prosjektforslagsfilene beskriver generelle ideer. Prosjekteierens [refleksjonsrapport](../.docs/submission/reflection-report.md) og [egenutprøving](../.docs/implementation-artifacts/owner-trial-2026-11-04.md) er separate fra denne tekniske kontrollen.

### Åpne punkter

- Produksjonens to fritekstfeil og UiB-emnesøk krever en autorisert publisering med kontroll av forhåndsvisning, før/etter-persistens, repository-sjekker og produksjons-SHA.
- Prosjekteieren må kontrollere godkjent G37-forslag, individuell leveringsplikt, gjeldende frist, adgang til ny levering, påkrevd filformat og kvittering i innleveringsrommet. En eldre lokal gren omtaler en bekreftelse fra november. Det foreligger ingen kvittering for desemberkandidaten i denne kontrollen.
