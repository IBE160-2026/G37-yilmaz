# Verifisering av Ajour

## Leveringskontroll 7. desember 2026

Codex tok utgangspunkt i GitHub `main` og produksjonens `release.json`, begge `02b1f61914932b3b2d4b683c2d3550d3e2d13b67`. Kontrollene brukte syntetiske oppgaver og egne nettleserprofiler. Prosjekteierens egenutprøving har en [egen datert rapport](../.docs/implementation-artifacts/owner-trial-2026-11-04.md).

| Brukerhandling | Før retting | Endring og kontroll |
| --- | --- | --- |
| Godkjenn et gammelt fristforslag etter å ha slettet «Rapport» og opprettet en ny med samme navn | Appen meldte «Oppgaven «Rapport» er oppdatert». Det samme skjedde etter sletting av en uttrykkelig valgt navnedublett. | [Bekreftelsen](src/main.js) krever ID-en fra forhåndsvisningen. Ved retting av et uavklart navn binder visningen målet og viser den tidligere verdien. [Chromium-prøvene](tests/e2e/text-registration-exam.spec.js) kontrollerer de to ID-ene, beholdt utkast og fokus, null skrivinger og uendret lagring etter omlasting. Et nytt forslag kan lagres én gang og angres. |
| Endre gjenstående arbeid fra 1–2 timer til «vet ikke» etter arbeidslogg | «Fra: ukjent minutter» og «Ingen endring å lagre». En endring fra 1–2 til 2–4 timer ble heller ikke oppdaget ved godkjenning av et eldre forslag. | [Domenelogikken](src/tasks.js) leser intervall, eksakt verdi og eldre estimat. [Tekstregistreringen](src/text-registration.js) bruker samme verdi ved forhåndsvisning og bekreftelse. [Nettleserprøvene](tests/e2e/own-trial-text-registration-details.spec.js) kontrollerer arbeidslogg, opprinnelig estimat, kollisjon, omlasting og Angre. De to [enhetstestfilene](tests/unit/text-registration.test.js) hadde seks røde før retting og 70/70 bestått etter, inkludert [forhåndsvisningen](tests/unit/text-registration-preview.test.js). |
| Åpne «Se realistisk forslag» fra Oversikt | Testen feilet på oppgavedialogens tittel. | [Ukeplantesten](tests/e2e/daily-guidance-ux.spec.js) består med riktig dialog, «Presentasjonen», to nye økter, mangel på 45–165 minutter og begge handlingsknappene. [Den separate oppgaveinngangen](tests/e2e/simple-planning-flow.spec.js) bestod også. |

En ekstra kontroll fant at brukeren kunne velge en navnedublett, slette den, sette rullegardinlisten tilbake til «Velg oppgave» og dermed endre den gjenværende oppgaven. Rettelsen krever et gyldig valg fra listen. En entydig oppgave beholder også den opprinnelige tittelen for å oppdage navneendring mens utkastet står åpent. De to nye kantprøvene var røde før retting. Alle fem ID-prøvene bestod etterpå. [Regresjonene](tests/e2e/text-registration-exam.spec.js)

Ved navneretting fra «Rappotr» viste to førprøver feilaktig «ingen frist» og «ukjent». Etter retting vises den lagrede fristen eller 75 minutter før brukeren godkjenner. Et nytt tastetrykk etter at oppgaven er erstattet, kan heller ikke gi det gamle forslaget tilgang til erstatningen. Fristkontrollen fanger også opp bytte fra første til andre forekomst av kl. 02.30 ved vintertid. Det lokale klokkeslettet er likt, men den lagrede fristen er flyttet én time. [Navneprøvene](tests/e2e/text-registration-exam.spec.js) · [Forekomst og kollisjon](tests/e2e/own-trial-text-registration-details.spec.js)

På publisert `02b1f61` bestod **78/78** ordinære fjernprøver og **6/6** liveprøver. De 30 skjermbildene av fem visninger i lyst og mørkt tema ble sammenlignet ved 390, 900 og 1440 px. HiMolde-programmet overførte de tre emnene til undervisningsimport, og IBE110, IBE430 og IBE160 ble også prøvd enkeltvis. NTNU-prøvene importerte og gjenimporterte ARK1001 og EXPH0100. I separate nye produksjonsprofiler feilet begge nye fritekstregresjoner. Den erstattede oppgaven fikk fristen 9. desember 2027 etter omlasting, og intervallet kunne ikke nullstilles fra tekst. INF100-søket ga `transport-error` på samme adresse. [Fjernprøvene](tests/playwright.remote.config.js) · [Importdekningen](IMPORT-COVERAGE.md#importkontroll-2026-12-07)

### Lokal kjøring

Prøvene følger faglærerens tilbakemelding om sjekkbare kriterier. SC-04 prøves ved å endre anslaget og kontrollere logget tid, og SC-06 ved å sammenligne lagrede ID-er og relasjoner etter omstart. V1-dekningen gjelder de navngitte HiMolde- og NTNU-prøvene. UiB og Lovisenberg føres som tilleggsintegrasjoner. [Produktbrief](../brief.md) · [Faglærertilbakemelding](../tilbakemelding-product-brief.md)

Kodekandidaten er `c5a50b4e29fa0ddc459b83392705e511179f058d`. Den siste oppfølgingen fjernet en avvisningsmelding som ble stående etter en gyldig navneretting, og en skrivebeskyttet tittel viser nå oppgaven studenten har valgt fra dublettlisten. En Chromium-prøve kontrollerer også lagring av null når en fullført oppgave fortsatt har et tidligere arbeidsanslag på 75 minutter. Node 24.19.0 og låsefilen ble brukt. `npm ci` installerte 93 pakker. Den særskilte `npm audit --audit-level=high` rapporterte null kjente sårbarheter.

| Kontroll | Resultat og avgrensning |
| --- | --- |
| Enheter og bygg | 2 902/2 902 enhetstester i 160 filer. Første kjøring med to arbeidere parallelt med fjernprøver fikk tre tidsavbrudd i 525-raders lagringsprøvene. Filen alene med én arbeider fikk ett tidsavbrudd. Samme test uten parallelle nettlesersuiter og deretter hele enhetssuiten med én arbeider bestod med ordinære tidsgrenser. Releasebygget bestod med 153/153 releaseprøver og Vites varsel om pakkestørrelse. |
| Bred Vite-suite | 776 bestått, 0 feilet, 70 betinget hoppet over av 846 oppdagede. To arbeidere, 46,1 minutter. En påbegynt kjøring av den tidligere kodekandidaten ble avbrutt da siste meldingsretting skulle inn. Den er holdt utenfor opptellingen. |
| Produksjonsbygg og nettlesermotorer | 293/293 Chromium-prøver i `test:e2e:ci` på det lokale bygget. De fire avgrensede prøvene i Firefox og WebKit bestod også. Begge motorer prøvde lagring/omlasting og bekreftet gjenoppretting av syntetisk backup. |
| Lokal oppstart og SQLite | Oppstart etter README på port 80 viste Ajour i en ny Chromium-profil. 16/16 databaseprøver bestod. På stor skjerm ble en oppgave opprettet, en foreslått kveldsøkt godkjent og 18 minutter registrert på riktig økt. Angre gjenopprettet oppgave og økt. Ved lukking av både Node og Chromium og oppstart mot samme SQLite-fil var oppgaven synlig i en ny profil ved revisjon 4. En eksportert backup ble forhåndsvist, bekreftet over en endret plan og kontrollert etter omlasting ved revisjon 6. |
| Undervisning | 160/160 faste prøver i `verify:teaching`. Den bygde nettklienten og den lokale Vercel-handleren bestod alle ni navngitte livebrukerflyter i én kjøring på sluttkandidaten. |
| TP-CSV og persistens | `node tests/run-tp-csv-persistence.mjs node` fullførte 17/17 scenarioer med faktisk omstart. De 62 Chromium-kjøringene bestod og dekket 35 ulike testtitler, inkludert 18 betingede persistens- og backuptitler. Alle 62 direkte SQLite-integritetskontroller bestod, med null fremmednøkkelbrudd. |
| Docker Compose | Første forsøk stoppet ved oppstart av Linux/WSL-motoren. Etter at nettlesersuitene var ferdige, startet motoren med mer ledig minne. Den dokumenterte Compose-oppskriften svarte HTTP 200 på `127.0.0.1:59645/api/health`. Container `76302004f09f` ble erstattet med `dfb158986008`. Begge monterte samme særskilte testvolum, og en ny Chromium-profil viste samme oppgave-ID ved SQLite-revisjon 4. Bekreftet gjenoppretting av eksportert backup ga revisjon 6. Prøvens prosjekt, image og volum ble ryddet. Docker Desktop ble stående på fordi to andre containere kjørte. |

### Betingede kildeprøver

Tallene i siste kolonne kommer fra den separate `verify:teaching:live` på kodekandidaten. En bestått nettleserprøve omfatter brukerens forhåndsvisning og bekreftelse.

| Prøve høst 2026 | Lokal nettleser | Produksjon på 02b1f61 | Undervisningskontroll |
| --- | --- | --- | --- |
| HiMolde IT 2026–27 med overføring til undervisning | Bestått | Bestått | Programflyt |
| HiMolde IBE110 | Bestått | Bestått | 26 oppføringer |
| HiMolde IBE430 | Bestått | Bestått | 19 oppføringer |
| HiMolde IBE160 | Bestått isolert etter omlasting under første Vite-prøve, og i sluttkandidatens samlede kjøring | Bestått | 31 oppføringer |
| NTNU ARK1001 | Bestått | Bestått | 42 oppføringer |
| NTNU EXPH0100 | Bestått | Bestått | 141 oppføringer |
| UiB INF100 emnesøk og gjenimport | Bestått | Feilet i emnesøket | Notat, emne-ID og oppgavekobling kontrollert lokalt |
| UiB INF100 undervisning for lagret emne | Bestått | Bestått | Egen prøve for undervisning |
| Lovisenberg BSY-121A undervisning for valgt kilde | Bestått | Bestått | Valg, lagring og gjenimport |

De øvrige 43 liveprøvene i Vite-suitens opt-in-utvalg ble ikke kjørt med levende kilder i denne økten. De navngitte v1- og tilleggsprøvene og de 18 betingede lagringsprøvene har egne resultater.

## Planforslag, friststatus og årsvalg 2026-11-21

Alle tre avvikene ble gjenskapt med syntetiske data på kodeversjonen `6a8d90e`.

| Tilfelle | Før retting | Regresjonskontroll |
| --- | --- | --- |
| Statuskortets planforslag | Oversikt viste at Rapport rakk fristen, men knappen åpnet et forslag for Rapport alene som manglet 60 minutter. | Knappen åpner ukeplanforslaget med Rapport kl. 09–10 og Les kapittel flyttet fra kl. 09–10 til kl. 10–11. Åpning og avbrudd gir null lagringsforsøk. Oppgavelisten åpner fortsatt forslag for én uttrykkelig valgt oppgave. [Nettlesertest](tests/e2e/simple-planning-flow.spec.js) |
| Ufordelt studieøkt | Med en ufordelt økt kl. 09–10 foreslo Ukeplan ingen økt for oppgaven. Oversikt viste grønt når arbeidstidsfeltet manglet, og ba generelt om arbeidstid når listen var tom. | Begge lagringsformene gir nå beskjed om å registrere studietid under Planlegg uken. Prøvene med registrert arbeidstid kontrollerer fortsatt 50 minutter med pause og 60 uten. [Nettlesertester](tests/e2e/own-trial-time-capacity.spec.js) · [Enhetstester](tests/unit/daily-guidance.test.js) |
| År skrevet i fristfeltet | Årsvelgeren var fortsatt synlig etter at brukeren endret datoen fra «5. januar» til «5. januar 2028». | Med testdato 21. november 2026 forsvinner årsvelgeren ved eksplisitt år og kommer tilbake når året fjernes. Et tidligere valg av 2027 overstyrer ikke 2028. Rapport viser 5. januar 2028 etter lagring og omlasting. [Nettlesertest](tests/e2e/text-registration-exam.spec.js) |

På kodeversjon `e117e83` bestod **2 895 enhetstester i 160 filer**, det ordinære produksjonsbygget (93 moduler) og **95 Chromium-tester** mot det isolerte bygget. Nettleserutvalget omfattet de nye tilfellene og tidligere regresjoner for planlegging, frister, tidsanslag, tekstregistrering og dokumentimport. Vite viste det kjente varselet om store byggepakker. [GitHub Actions](https://github.com/IBE160-2026/G37-yilmaz/actions)

## Fristvurdering og tekstregistrering 2026-11-21

| Retting | Regresjon og resultat |
| --- | --- |
| Samme fristvurdering i Oversikt og Ukeplan | På `6467c48` viste Oversikt at planen gikk opp, mens ukeplanleggeren fikk plass til 50 av 60 minutter i tidsrommet 09.00–10.00 med 30 minutters økter, 10 minutters pause og frist kl. 11.00. Regresjonen på `b4d28b3` kontrollerer to økter på 30 og 20 minutter og 10 minutter som mangler i begge visningene. Uten pause får 30 + 30 minutter plass. Nettleserprøven sammenligner den lagrede planen byte for byte og kontrollerer at ingen skrivinger skjer. [Chromium-regresjoner](tests/e2e/own-trial-time-capacity.spec.js) · [Enhetstester](tests/unit/daily-guidance.test.js) |
| Årsvalg ved fristendring | På den gamle versjonen manglet nedtrekkslisten. En syntetisk «Rapport» med testklokken satt til 21. november 2026 viser nå 2026 og 2027 etter «Endre fristen for Rapport til 5. januar». Prøven velger 2027, lagrer og bekrefter 5. januar 2027 etter omlasting. [Chromium-regresjon](tests/e2e/text-registration-exam.spec.js) |
| Desimaltimer | Konverteringen regner på heltalls- og desimaldelene hver for seg. Testene kontrollerer 246 minutter for «4,1 timer», 90 minutter for «1,5 timer» og avvisning av «1,001 timer». [Parserprøver](tests/unit/text-registration.test.js) |

På kodeversjon `b4d28b3` bestod hele enhetssuiten med **2 894 tester i 160 filer** og produksjonsbygget med 93 moduler. Vite viste det kjente varselet om store byggepakker. **45/45 Chromium-tester** bestod mot det isolerte produksjonsbygget. Utvalget dekket kapasitet og frist, tekstregistrering, bekreftelse og omlasting, og eksisterende planleggingsflyt i `own-trial-time-capacity`, `text-registration-exam`, `own-trial-text-registration-details`, `simple-planning-flow` og `own-trial-planning`. Prøvene brukte syntetiske data. [GitHub Actions](https://github.com/IBE160-2026/G37-yilmaz/actions) · [Publisert versjonsmarkør](https://ajour-sooty.vercel.app/release.json)

## Sluttkontroll 2026-11-20

Ved oppstart viste GitHub `main` og hovednettstedets versjonsmarkør `ce8babe2f112ae63a7ebfa30286798dd0eec6d50`. Tidligere kandidat var `b0774012a2ceeb4320441fe340e55eaebfa09a2a`. **Revidert kodekandidat** er `a0ea535ac8e8668f19f7a38b9f636fd2920312d2`. Hver ny prøve nedenfor gjelder denne kandidaten med mindre en annen versjon er oppgitt. Oppfølging av integrering, publisering og nye tester på hovednettstedet ligger i PR #34. Versjonsmarkøren viser hvilken commit nettstedet kjører. [PR #34](https://github.com/IBE160-2026/G37-yilmaz/pull/34) · [Hovednettsted](https://ajour-sooty.vercel.app/) · [Versjonsmarkør](https://ajour-sooty.vercel.app/release.json)

| Punkt | Retting og ny test | Resultat |
| --- | --- | --- |
| 1. Endrede frister | Fristtolkingen gjenkjenner «forlenget til», «nå utsatt til», «ny dato» og «fremskyndet til». De fire tekstene prøves hver for seg i innliming, TXT, PDF og DOCX. Forhåndsvisningen og lagret oppgave etter omlasting skal vise 27. november 2026 kl. 23.59. Et tvetydig tilfelle i hvert format krever valg før lagring. [Dokumentprøvene](tests/e2e/delivery-document-import.spec.js) | De 28 målrettede Chromium-prøvene bestod på et isolert bygg av `3bbd5ed` med fristrettingen. Det omfatter de 16 etterspurte kombinasjonene, fire tvetydighetsprøver og åtte eksisterende regresjoner. Deretter bestod 20/20 på Vercel-forhåndsvisningen av `a0ea535`, med de 16 eksakte importene og fire tvetydighetsprøver. Videre testing på hovednettstedet følges i PR #34. |
| 2. Fjellhaug | Tre 504-svar på forhåndsvisningen av `b077401` oppstod etter PDF-oppslaget, ved henting fra EduPage. Direkte kilde ga 48 hendelser. Lokal sammenligning målte TLS-håndtrykk på 2,400 s med TLS 1.3 og 0,168 s med TLS 1.2. Begge hentet 48 hendelser. Kandidaten prøver TLS 1.2 først bare for denne kilden og prøver deretter standard TLS-oppsett med ny tilkobling. Sertifikatkontroll beholdes. [Kildeprøven](tests/e2e/connected-public-classes-live.spec.js) | På `a0ea535` bestod tre tomme lokale profiler med 48 forhåndsviste og lagrede aktiviteter. Alle tre beholdt én kilde, de samme aktivitetene og de samme ID-ene etter omlasting og gjenimport. Vercel-forhåndsvisningen viste vellykket henting og fortsatt periodiske EduPage-avbrudd. Den videre rettingen i denne revisjonen gir kalenderen et tredje avgrenset forsøk med eget DNS-oppslag og låser forbindelsen til en validert offentlig adresse. Timeout-meldingen navngir den siste etappen. PR #34 følger opp testen av den publiserte versjonen. |
| 3. Kompaktkalender | Kompaktagendaen og undervisningslisten i månedsvisningen bruker kalenderens tidspresisjon. Regresjonen prøver 10.00.07–10.00.53 og punktet ved midnatt synlig og i tilgjengelig navn. Fristknappens dato, klokkeslett og tittel danner den sammenhengende teksten «19 NOV Frist kl. 23:00 Øv på presentasjonen», med årstall etterpå. [Kalenderprøvene](tests/e2e/delivery-calendar.spec.js) | Bestått i Chromium mot både produksjonsbygget og Vite på `a0ea535`. Begge tidsfeil og ordrekkefølgen ble gjenskapt på `b077401`. |
| 4. Slettet emne | Fargetildeling og planstatus forkastes når nettleserlagringen tømmes. Et opprettet og slettet emne prøves med tømming i åpen app og fra annen fane. Testen kontrollerer at gammel ID og farge forblir borte etter fokusbytte. [Emnefargeprøvene](tests/e2e/ajour-theme.spec.js) | Bestått ved tømming i begge faner mot produksjonsbygget og Vite på `a0ea535`, også etter omlasting. Begge feilforløp ble gjenskapt på `b077401`. |
| 5. Skadde lister | Oppgaveliste med `null`, objekt som oppgaveliste og objekt som emneliste avvises med valideringsfeil. Prøvene sammenligner data og revisjon før og etter avvisning i lokal API og ved direkte SQLite-lagring. [SQLite-enhetstestene](tests/unit/database-delivery.test.js) · [API-prøvene](tests/e2e/database-delivery.spec.js) | De tre direkte lagringsprøvene bestod på `a0ea535`. Den isolerte GitHub-nettleserprøven bekreftet HTTP 400 og uendret tilstand og revisjon for både vanlig lagring og erstatning. [GitHub-kvalitet](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/44734388447) |
| 6. Ukjent arbeidsmengde | Oppgave med bare tittel får ukjent samlet øvre anslag. Fullføringsfilteret krever en kjent øvre grense som får plass. Oppgaven med minst 241 minutter og 480 minutter ledig utelates derfra. Vanlige forslag kan vise en merket deløkt på 241 minutter. [Tittel og kapasitet](tests/e2e/connected-planner.spec.js) · [Tidsfilter](tests/e2e/time-filter.spec.js) | Enhetsprøvene bestod på `a0ea535`. Målrettet Chromium bekreftet ukjent total etter omlasting, fullføringsfilter og merket deløkt. |
| 7. Repetisjonsøkt | Bare tidsfelter kopieres fra tidsmalen. Økten bruker samme nye ID som repetisjonsbeslutningen. På `b077401` gjenskapte en tidsmal med gammel ID to forskjellige ID-er etter godkjent resultat. Den nye prøven dekker godkjenning og justering med gammel ID, og nettleserprøven kontrollerer begge vanlige UI-valgene etter omlasting. [ID-prøvene](tests/unit/delivery-review-calendar.test.js) · [UI-prøvene](tests/e2e/integrated-workflow.spec.js) | ID-regresjonene bestod på `a0ea535`. Målrettet Chromium bekreftet vanlig godkjenning og justering med samme økt-ID etter omlasting. |
| 8. Emnesøk | Veiledningen viser «Søk etter emnekode eller navn» der direkte søk støttes. Ellers viser den relevante valg for studieprogram, fil, tekst, kalenderlenke og manuell registrering. [Emnesøkprøven](tests/e2e/own-trial-ntnu-campus.spec.js) | Bestått på `a0ea535` mot produksjonsbygget og Vite. Nettleserprøven omfattet NTNU, NHH og Ekko. |
| 9. Valgfri NTNU-prøve | Den frosne testklokken flyttes ett minutt frem før «Oppdater nå». Prøven beholder kontrollen av at oppdateringen får et senere tidsstempel, samt forhåndsvisning, lagring, omlasting og gjenimport. [NTNU-prøven](tests/production/acceptance.spec.js) | Bestått med ekte EXPH0100-kilde i full, isolert Node-/SQLite-kjøring av `a0ea535`. Fire fasescenarioer bestod og fire faseavhengige prøver ble hoppet over som planlagt. Begge tidsstemplene økte. Databasen bestod integritetskontrollen uten fremmednøkkelbrudd. |

### Tidligere funn og dekning

| Sak | Resultat og grunnlag |
| --- | --- |
| Planmatrisen | Den nyere matrisen er rapportert med 175 avvik på den eldste versjonen `12c8d33`, 40 på `ce8babe` og 0 på `b077401`. Dermed var de 40 avvikene i den rapporterte matrisen på `ce8babe` løst på kandidaten. Den versjonerte matrisen på `a0ea535` bestod alle 1 800 planalternativer, sammen med egne planregresjoner i en kjøring på 220/220 tester i sju filer. Den eldre loggen beskriver en ekstern prøvebakgrunn med 175 og 40 avvik. Generatoren og radene for de opprinnelige 40 enkelteksemplene har vi fortsatt ikke tilgang til. Hvert opprinnelige eksempel har derfor status uavklart. [Nyere matrise](tests/unit/delivery-plan-regressions.test.js) · [Eldre gjennomgang](../.logs/976-2026-11-19-21-31-13-ajour-leveringsregresjoner.md) |
| Dokumentimport | Tidligere kontroll rapporterte 28/28 beståtte prøver på `b077401` for innliming, TXT, PDF og DOCX. Det historiske tallet følger bestillerens rapporterte kontroll. Punkt 1 viser en ny test av de fire formuleringene for endret frist og av tvetydige frister. |
| Emnefarge og kalender | Konkret gjenskapt for tømming av nettleserdata med åpen fane og fra en annen fane, kort hendelse innen ett minutt, punkt ved midnatt og synlig tekst i fristknappens tilgjengelige navn. Punkt 3–4 beskriver rettingene og testene. Det opprinnelige materialet for de andre eksemplene, blant annet visningen av lange deløkter, er utilgjengelig. |
| F03, fritekstimport | Historisk eksempel står åpent. Mengderapporten finnes, og den separate fristregresjonen fra 2. november er prøvd. Originalen `stress-text-005.txt` mangler fortsatt, så det opprinnelige tilfellet kan ikke testes på nytt. [Fristavklaringen](#fristavklaring-oppgavebekreftelse-og-lagringshjelp--2026-11-02) |
| F05, lærestedsvalg | Kildevalg for NHH, FHS og Samisk høgskole ligger utenfor avtalt V1. Status gjelder de tre kildene fra mengderapporten. [Importdekning](IMPORT-COVERAGE.md#importkontroll-2026-11-20) |
| Dependabot #30 | Åpen med røde sjekker per 20. november. Oppdateringen av fem pakkeavhengigheter er en egen sak. [PR #30](https://github.com/IBE160-2026/G37-yilmaz/pull/30) |
| Obligatoriske GitHub-sjekker | GitHub bekreftet 20. november at `main` var ubeskyttet og at repoet hadde null grenregelsett. Prosjektets Actions-kontroller har egne resultater per commit. [Actions](https://github.com/IBE160-2026/G37-yilmaz/actions) |
| Vercel-kvoter og varsler | Kontokvoter, samtidighet og forbruksvarsler krever eiertilgang og er uverifisert. Kildeprøving og forespørselsbudsjett er dokumentert i sine avgrensede prøver. [Plattformoppfølging](../.logs/issues.md) |
| macOS | Kommandovarianter for POSIX-skall finnes. macOS-kjøring krever tilgang til en macOS-maskin og er uverifisert. [Lokal oppstart](README.md#lokal-drift-og-utvikling) |
| Byggstørrelse | Vites eksisterende varsel over 500 kB består. Produksjonsbygget på `a0ea535` bestod med hovedfil på 978,99 kB og 300,48 kB gzip. V1 har ingen avtalt numerisk grense. |

### Dokumentasjon, tester og publisering

Kontrollen av dokumentasjonen sjekket 13 `npm run`-kommandoer mot `package.json`. Relative lenker til filer og overskrifter fungerte i begge README-filene og den oppdaterte dokumentasjonen.

Den eldre ordinære Chromium-suiten på 732 beståtte og Docker-prøven gjaldt `ccefa3893f70df0ef0336c2182e9fe9fd198a39d`. Lokal enhetssuite på `a0ea535` bestod 2 888 av 2 888 tester i 160 filer. GitHub-kvalitet på `a0ea535` bestod 2 888 enhetstester, produksjonsbygg, 276 Chromium-prøver, fire Firefox-/WebKit-prøver og 16 SQLite-prøver. Avhengighetskontrollen fant null kjente sårbarheter. Publiseringskontrollen for forhåndsvisningen bestod. Den isolerte Docker-prøven på samme commit bekreftet versjonsmarkøren og 189 byteidentiske driftsfiler. Den eksporterte 500 hendelser og 11 angreoppføringer, prøvde bytegrensene rundt 20 MB og avviste to ugyldige arbeidsloggkoblinger. Data og reservekopi var identiske etter gjenskaping. SQLite rapporterte intakt database og null fremmednøkkelbrudd. Ny nettleserkjøring, versjonsmarkøren på hovednettstedet og nye tester av punkt 1–2 følges i PR #34. [GitHub-kvalitet](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/44734388447) · [Publiseringskontroll](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/44735775109) [Historisk logg og oppfølging](../.logs/975-2026-11-19-23-55-00-ajour-sluttkontroll.md#oppfølging-2026-11-20) · [PR #34 og kontrollresultater](https://github.com/IBE160-2026/G37-yilmaz/pull/34)

## Regresjonstester etter kontrollen 19. november 2026

[Oppfølgingsloggen](../.logs/976-2026-11-19-21-31-13-ajour-leveringsregresjoner.md) knytter funnene I01–I02, B01–B02, P01–P12, K01–K03, U01–U06 og D01–D06 til regresjonene og skiller førkontrollen fra de nye prøvene. Endelig testkjøring, main-versjon og offentlig versjonsmarkør spores samlet i [PR #33](https://github.com/IBE160-2026/G37-yilmaz/pull/33).

## Ukeplan med åpent arbeidsanslag — 2026-11-19

Med åtte registrerte timer og én planlagt økt setter ukeplanen av tid for det kjente minimumet ved «Mer enn 4 timer». I Chromium ble den eksisterende økten kl. 08.00–08.30 beholdt. Utkastet viste ukjent øvre grense og ble først lagret etter «Bruk planen». Etter lagring viste kapasitetsoversikten at det kjente minimumet var dekket. Enhetstestene dekker også delvis og manglende kapasitet, og at plansammenligningen fortsatt viser usikkert restarbeid. [Nettlesertesten](tests/e2e/own-trial-time-capacity.spec.js) · [Planleggingsreglene](tests/unit/daily-guidance.test.js) · [Reservasjonene](tests/unit/local-time-capacity.test.js) · [Plansammenligningen](tests/unit/integrated-workflow.test.js)

## Apptekster og eksamensimport fra HiMolde — 2026-11-19

- [Leveringsmeldingen i Chromium](tests/e2e/deadline-followup.spec.js) ble kontrollert med nettleserklokken satt til kl. 11.59 og 12.01, rundt fristen kl. 12.00 i Oslo. Meldingen var den samme på begge sider av fristen. «Bekreft levering» registrerte statusen lokalt i Ajour.
- Arbeidsregistrering i Chromium viste den nye meldingen etter lagring. «Se planforslag» åpnet forslaget for riktig oppgave både fra oppgavekortet og direkte fra tilbakemeldingen i Oversikt. [Nettlesertestene](tests/e2e/simple-planning-flow.spec.js)
- HiMolde-regresjonene bruker syntetiske rader med nøytral tittel. I TPs klient ble markørene `examformCode` og `party: "exam"` observert 19. november 2026. Klienten sjekker om minst én markør er til stede på en rad uten undervisningsmetode. Ajour utelater eksamensraden fra importforslaget når dato eller tid er skjult. Når bare rommet er skjult, beholdes tidspunktet, mens rom og fritekst utelates. Den opprinnelige testen bestod også. [Enhetstestene](tests/unit/public-tp.test.js) · [TPs offentlige nettleserklient](https://tp.educloud.no/app/assets/index-BuQMiyWi.js)

TP-kalenderen kan være ufullstendig. Ved gjenimport beholdes tidligere lagrede aktiviteter som mangler i kilden, også når dato eller tid senere er skjult. [Reglene for kalenderimport](IMPORT.md)

Alle 2 784 enhetstestene og 25 målrettede Chromium-tester mot det lokale produksjonsbygget bestod. Produksjonsbygget bestod med det eksisterende størrelsesvarselet. Kontrollene brukte syntetiske data og kan gjentas fra `studieplanlegger/`.

```sh
npm run test:unit
npm run build
npm run test:e2e:ci -- deadline-followup.spec.js simple-planning-flow.spec.js own-trial-deadline-help.spec.js
```

## Epic 4: fristimport og agendaer — 2026-11-13

[Oppfølgingen av A1–A7](../.docs/implementation-artifacts/epic-4-followup-2026-11-13.md) dokumenterer før-/ettertilstand, validering etter importens konfliktvalg, numerisk agendarekkefølge og kommende arbeid foran sikkert utløpte uavklarte frister. Regresjoner dekker også tastaturfokus ved klokkeoppdatering, reserverte minutter og dagsoversiktens forekomstvalg. Rapporten lenker til arkitekturen, den tidligere lokale gjennomgangen og prosjekteierens R-07-resultater.

## Frister ved tidsskifte og kort lokal prøve — 2026-11-12

[Fristoppfølgingen](../.docs/implementation-artifacts/deadline-occurrences-2026-11-12.md) dokumenterer eksplisitt valg av gjentatt klokkeslett, presise klokkeslettfeil og bevarte dato-frister. Rapporten skiller prosjekteierens manuelle observasjoner i den eldre lokale kopien fra automatiserte kontroller av dagens Ajour-kode. Den avklarer også gjeldende deløktregel og prøver med oppdeling på og av. Den korte prøven brukte eksempeloppgaver og gir ikke grunnlag for å konkludere om nytte over tid.

## Filimport og auditoppfølging — 2026-11-04

[Auditoppfølgingen](../.docs/implementation-artifacts/import-sequencing-audit-2026-11-04.md) retter to bekreftede feil der en eldre filavlesning kunne erstatte et nyere arbeidsstegforslag eller en nyere sikkerhetskopiforhåndsvisning. Den knytter rettingene til 15 nye nettleserregresjoner og bevarer prosjekteierens tidligere prøve som et separat bevisgrunnlag. CI får eksplisitt avhengighetskontroll, ukentlige oppdateringsforslag og fire avgrensede Firefox-/WebKit-prøver; lokal server og Vercel får `object-src 'none'; base-uri 'none'` i eksisterende CSP.

**Lokal kontroll:** Node 24.22.1, **2669/2669 enhetstester i 152 filer**, null kjente avhengighetssårbarheter og bestått produksjonsbygg. Hovedbundle **961,68 kB / 294,18 kB gzip** beholder størrelsesvarselet. Nedlastingsarkivet for den lokale nettleseren var ugyldig. Nettlesertestene ble kjørt i CI. Første kandidat fikk 169 beståtte Chromium-prøver og én feil i testens menybetjening; denne prøvefeilen er rettet uten appendring. [PR #24](https://github.com/IBE160-2026/G37-yilmaz/pull/24) samler endelig kvalitets-, forhåndsvisnings- og produksjonsbevis, mens rapporten bevarer første kjøring. Plattforminnstillingene som krever administrator- eller eiertilgang, står fortsatt åpne.

## Prosjekteierens sjuscenarioprøve — 2026-11-04

Prosjekteieren gjennomførte og besto scenario 1–7 (SC-07/R-07) og en ekstra prøve av **Start** med et bestemt arbeidssteg 3.–4. november. Prøvene brukte testdata. [Prøverapporten](../.docs/implementation-artifacts/owner-trial-2026-11-04.md) beskriver hva prosjekteieren gjorde og hvordan Codex sammenlignet de eksporterte filene. [Prøveplanen](../.docs/planning-artifacts/USER-TRIAL-PLAN.md#egenutproving-2026-11-04) viser hva som ble prøvd.

Gjenopprettingen ble avsluttet i en tom Chrome-gjesteøkt, synlig i skjermbildene før import. Prosjekteieren bekreftet omlasting og etterkontroll. Slutteksporten 4. november kl. **09:23:51.366 Europe/Oslo** har identisk `data` med kildekopien: to emner, tre oppgaver, én studieøkt, tre arbeidslogger, arbeids-/opptattvinduer, stegidentiteter, historikk og kalenderinnstillinger er bevart.

Det for tidlig registrerte første utfallet i scenario 3 ble angret og registrert på nytt etter øktslutt; både forsøket og korrigeringen er dokumentert. Navngitt Start ble prøvd med ett minutts økt og 70 sekunders faktisk ventetid. Stegkoblingen overlevde navneendring, omordning, omplanlegging/Angre, omlasting og gjenoppretting. Prøven gjaldt de beskrevne scenarioene med testdata.

**Dokumentkontroll 4. november:** Full lokal enhetssuite bestod med **2664/2664 tester i 151 filer**, og produksjonsbygget bestod. Bygget beholdt hovedbundle **961,20 kB / 293,91 kB gzip** og det eksisterende størrelsesvarselet. Dette er en ny teknisk kjøring; daterte nettleser-/SQLite- og publiseringsresultater nedenfor tilhører sine oppgitte versjoner. Gjeldende publiseringsoppfølging føres i [sesjonsloggen](../.logs/987-2026-11-04-09-50-17-eierprove-og-dokumentstatus.md).

## Publiseringskontroll av dokumentoppdateringen — 2026-11-04

[PR #23](https://github.com/IBE160-2026/G37-yilmaz/pull/23) integrerte egenutprøvingen og samordnet gjeldende dokumentstatus som `9c55fd68bd9b4d33b01061aa60148c89d9237a2f`. Både [PR-kontrollen](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41807195868) og [main-kontrollen](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41808544888) bestod med **2664 enhetstester, produksjonsbygg, 155 faktiske Chromium-prøver og 14 SQLite-/nettleserprøver**. [Forhåndsvisningen](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41808385203) og [produksjonsdeploymenten](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41809430923) bestod hver **60 runtimeprøver og seks faktiske kildeprøver**. Produksjonsprøvens siste kildefase var ferdig **4. november kl. 10:48:20 Europe/Oslo**.

Vercel rapporterte vellykket publisering i eksisterende prosjekt **ajour**. Den offentlige [produksjonsadressen](https://ajour-sooty.vercel.app/) og `/release.json` svarte HTTP 200; versjonsmarkøren viste samme main-SHA ved kontroll **kl. 10:43:59 Europe/Oslo**. HTTP-hentet JavaScript og CSS var byteidentisk med det lokale bygget. Dokumentasjonen endret ikke appkode eller avhengigheter. **915 relative lenker og 240 ankerlenker**, beviskontroll og staged diff-kontroll bestod før integrering.

Senere dokumentasjonscommiter har egne kjøringer i [GitHub Actions](https://github.com/IBE160-2026/G37-yilmaz/actions). [Versjonsmarkøren](https://ajour-sooty.vercel.app/release.json) viser hvilken commit nettstedet kjører.

## Avklaringssteg og lokal forespørselsvalidering — 2026-11-03

[Den tekniske rapporten](../.docs/implementation-artifacts/completion-and-local-request-validation-2026-11-03.md) beskriver to reproduksjoner, retting og dokumentasjon. En faktisk fullføring av et eksisterende avklaringssteg opphever nå venting gjennom felles steglogikk; vanlig arbeid, historisk fullføring og avbrutte utkast gjør det ikke. Ugyldige forespørselsadresser avvises med HTTP 400 før lokal database-/kildetilgang, og samme tjeneste fortsetter å svare normalt. README og importveiledningen er avstemt mot faktisk fullføringsomfang og forskjellen mellom lokal og publisert lenkeimport.

**Lokal kontroll 3. november:** 2664/2664 enhetstester i 151 filer, 141/141 undervisningsfixturer og produksjonsbygg bestod. Hovedbundle er 961,20 kB / 293,91 kB gzip; eksisterende størrelsesvarsel består. To nye nettleserregresjoner er skrevet, men lokal kjøring var blokkert av manglende Chromium og mislykket nedlasting. Dette er ikke en ny sjuscenarioprøve eller prosjekteierens egenutprøving. Dette daterte kontrollpunktet ligger før nye GitHub-kontroller og publisering.

En separat kontroll med en faktisk isolert lokal app-prosess ga HTTP 400 for `http://[`, deretter HTTP 200 fra `/api/health`, bevart databaserevisjon og fortsatt kjørende prosess. Før rettingen avsluttet den isolerte prosessen med kode 1. Dette er lokal serverkontroll, adskilt fra nettleserprøver og Vercel.

**GitHub- og forhåndsvisningsoppfølging 3. november:** Kandidat `a01391e0ee9df1aaf3626fa8d5aba5540f5c94a8` bestod [GitHub-kvalitet](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41694420525) med **2664 enhetstester, bygg, 155 faktiske Chromium-prøver og 14 SQLite-/nettleserprøver**, inkludert de to nye nettleserregresjonene. Den tidligere lokale blokkeringen er dermed fulgt opp med faktisk nettleserkontroll i CI. [Forhåndsvisningens publiseringskontroll](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41695410618) bestod med **60 runtimeprøver og seks faktiske kildeprøver**. [PR #21](https://github.com/IBE160-2026/G37-yilmaz/pull/21) er integrert som `a58a93d0c65d0fc68bcda9a999ff0018bdbcb393`. [Rapporten](../.docs/implementation-artifacts/completion-and-local-request-validation-2026-11-03.md#github-og-faktisk-forhåndsvisning--2026-11-03) oppgir kontroller, tider og publiseringsgrense. Dette er tekniske resultater, ikke personlig R-07.

**Produksjonsoppfølging 3. november:** Den integrerte funksjonsrettingen `a58a93d0c65d0fc68bcda9a999ff0018bdbcb393` bestod [main-kvalitet](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41696509142) med **2664 enhetstester, bygg, 155 Chromium-prøver og 14 SQLite-/nettleserprøver**; Vercel rapporterte vellykket publisering. Den offentlige `/release.json` viste samme SHA kl. **19:50:10 Europe/Oslo**. [Produksjonskontrollen](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41697481789) bestod kl. **19:50:11–19:53:58** med **60 runtimeprøver og seks faktiske kildeprøver** på den eksakte deploymenten. HTTP-hentet JavaScript og CSS var byteidentisk med det lokale bygget. [Daterte produksjonsdetaljer og filhasher](../.docs/implementation-artifacts/completion-and-local-request-validation-2026-11-03.md#produksjon-etter-integrering--2026-11-03) avgrenser funksjonsleveransen fra senere dokumentasjonscommiter.

## Omfang og hvordan resultatene skal leses

Ajour lar studenten opprette en oppgave, legge til arbeidssteg, godkjenne en studieøkt og justere planen etter økten. Å fullføre et steg, gjøre ferdig oppgaven og markere oppgaven som levert er tre egne handlinger. Tiden studenten brukte og anslaget for gjenstående arbeid registreres hver for seg. Appen bruker lokale regler og gjør ingen kall til språkmodeller.

Avtalt V1 er de navngitte HiMolde-/NTNU-prøvene i [briefen](../brief.md). Flere eksisterende adaptere betyr ikke full nasjonal dekning. [Sporbarheten](../.docs/planning-artifacts/TRACEABILITY.md) kobler krav og stories til kode og tester. Nettutgaven lagrer planen i nettleserprofilen på den nøyaktige adressen, uten konto eller skysynk; lokal Node-/Docker-drift bruker SQLite. Disse driftsformene har forskjellige lagringsgrenser.

Hvert resultat gjelder versjonen, kildene og oppsettet som ble prøvd. Se prøven 3.–4. november for prosjekteierens erfaringer. De automatiske testene oppgir når de bruker syntetiske data, og når de gjør faktiske oppslag i offentlige kilder. Hvordan studenter har nytte av Ajour over tid, er fortsatt åpent.

## Oppgavearbeid og navngitt arbeidssteg — 2026-11-02

Den opprinnelige tekniske rapporten mot `285dfac8e8513ce969da50017531622f40f15a7f` brukte oppgaveplanlegging og dokumenterte ikke tap av et valgt steg. Separat reproduksjon viste at **Oversikt → Start** presenterte et bestemt steg, men mistet denne identiteten i utfallet og ignorerte et nytt eksakt gjenstående anslag. [Avklaringen, førbevisene og nye kontroller](../.docs/implementation-artifacts/work-step-identity-2026-11-02.md) skiller de to flytene.

Rettingen bevarer det navngitte stegets identitet i arbeidsloggens historiske oppgavekopi, mens oppgavereservasjoner fortsatt kan gjelde hele oppgaven. Faktisk tid, nytt gjenstående oppgavearbeid, stegfullføring, oppgavefullføring og levering forblir forskjellige opplysninger/handlinger. Eldre logger får ingen konstruerte koblinger; backupens personvernbehandling må bevare kjente identiteter. [Enhets-/SQLite-regresjonene](tests/unit/work-step-identity.test.js), [backupkontrollene](tests/unit/connected-backup-privacy.test.js) og [sju målrettede Chromium-prøver](tests/e2e/own-trial-work-step-identity.spec.js) dekker dette gjennom observerbar oppførsel og lagrede relasjoner.

Dette er **Codex-utførte tekniske kontroller, inkludert nettlesertester**, ikke prosjekteierens personlige egenutprøving eller alene full oppfyllelse av R-07. Daterte tidligere resultater nedenfor beholdes.

Kodekandidat `a929c412341a38e786a68b0740f7b80c402a8614` bestod **2652/2652 enhetstester i 150 filer, 153/153 faktiske Chromium-prøver, 14/14 Chromium-/SQLite-prøver, 145/145 releasekontroller og produksjonsbygg**. Undervisningskontrollen bestod med 141 fixturetester og fem separate faktiske HiMolde-/NTNU-oppslag. Sju målrettede stegprøver samt UI-eksport/gjenoppretting i to tomme kontekster bestod også på faktisk Vercel-forhåndsvisning med bekreftet SHA. [Rapporten](../.docs/implementation-artifacts/work-step-identity-2026-11-02.md#kvalitetskontroller) oppgir metode, tider og et mellomliggende testoppsettavbrudd. Ny bundlemåling er **961,13 kB / 293,89 kB gzip**; størrelsesvarselet består.

Den separate [sju-scenarioprøven](../.docs/implementation-artifacts/work-step-identity-2026-11-02.md#sjuscenarioprøve) bestod alle 20 delkontroller kl. **23:21:23–23:57:25 Europe/Oslo**, med dokumenterte dato-/UI-tilpasninger. Økten var faktisk 23:27–23:57; simulert utfall 30 faktiske/75 gjenstående ble lagret kl. 23:57:09.891. To nye tomme Chromium-kontekster, ekte tid, UI-eksport/gjenoppretting og omlasting bevarte data og koblinger. Alle scenario 6-delkrav ble kontrollert med den beskrevne native-modal-/System-temametoden. Den ekstra Start-flyten beholdt stegidentitet etter navneendring og omrekkefølge. GitHub-kvalitet og forhåndsvisningens deploykontroll bestod også; sistnevnte kjørte 60 runtimeprøver og seks faktiske kildeprøver.

**Produksjonsoppfølging 3. november:** [PR #19](https://github.com/IBE160-2026/G37-yilmaz/pull/19) ble integrert som `b60455b808d3e3a3c92cf52fe8671db3e9c0d67a`. Main-kvalitet bestod med 2652 enhetstester, 153 bygde nettleserprøver og 14 SQLite-prøver; Vercel-prosjekt `ajour` rapporterte Ready. Den målrettede produksjonsprøven kl. **00:26:45–00:26:59 Europe/Oslo** beholdt stegkobling, separate 0/75 minutter og gyldig oppgaveplanlegging. Eksport/gjenoppretting i to nye tomme kontekster og omlasting bevarte dataene; produksjonens SHA var lik main før og etter. Appfilen var byteidentisk med sjuscenariokandidaten. [Daterte publiseringsresultater og syntetiske bevis](../.docs/implementation-artifacts/work-step-identity-2026-11-02.md#produksjon-etter-integrering--2026-11-03) avgrenser dette fra den fullstendige sjuscenarioprøven og fra senere dokumentcommiter.

## Fristavklaring, oppgavebekreftelse og lagringshjelp — 2026-11-02

Førtilstanden er reprodusert mot commit `0e58fc72b057beb41a9b3bedb9805d567ac7a60e`: parser/modell tillot lagring med tom frist for `Les kapittel 4 innen fredag kl. 14`, både alene og sammen med `Innlevering syntetisk test, frist 2026-11-06 kl. 14:00`. En ny isolert Chromium-profil mot daværende produksjon viste **«2 av 2 oppføringer klare · 0 må avklares»**. `/release.json` bekreftet samme commit. Produksjonsprøven lagret ingen import.

Rettelsen markerer tydelige, ufortolkede fristuttrykk som uavklart, med forklaring også i lukket rad. Valgt dato, dato uten klokkeslett, **Uten frist** eller utelatelse avklarer oppgaven; importen skriver ingenting mens en valgt rad krever avklaring. Tilfeldige ukedagsomtaler og vanlige oppgaver uten frist blokkeres ikke. En tidligere lydløs utelatelse regnes ikke som et dokumentert brukerønske ved gjenimport. Uttrykkelige valg og eksisterende data bevares. Dette er avklaring, ikke ny generell datotolking.

«Kontroller før lagring» viser hele den effektive fristen og oppdateres etter redigering, også etter årvalg. Ingen frist, bare dato og dato med klokkeslett forblir forskjellige verdier. Hjelp og Innstillinger bruker samme eksisterende driftsflagg: nettleserprofil/adresse, slettingsfare, ingen synkronisering og sikkerhetskopi i nettutgaven; lokal SQLite-/serverinformasjon i Node-/Docker-utgaven.

Regresjonene finnes i [fristparser og atomisk import](tests/unit/document-deadline-clarification.test.js), [oppgavesammendrag](tests/unit/text-registration-preview.test.js) og [faktiske Chromium-prøver](tests/e2e/own-trial-deadline-help.spec.js). Nettleserprøvene kjøres mot bygd app og isolert SQLite-server, ved 1440 og 390 piksler, med syntetiske data. De måler avvist lagring, bevaring av tidligere oppgaver/importkilder, omlasting, redigert frist og hjelpetekst i begge driftsformer. Dette er tekniske prøver, ikke eierens manuelle egenutprøving.

**F03, fritekstimport.** Den lokale HTML-rapporten fra 29. oktober beskriver tekst som ble tolket som oppgaver fremfor kalenderaktiviteter. Den nye fristtesten gjelder et annet eksempel. Filen `stress-text-005.txt` mangler, så den opprinnelige prøven står fortsatt åpen. De tidligere 40 enhetstestene og sju simulerte nettleserprøvene tilhører kontrollen 29. oktober.

Lokal kontroll 2. november: **2604/2604 enhetstester i 149 filer**, produksjonsbygg, **146/146 faktiske Chromium-prøver mot bygd app** og **14/14 Chromium-/SQLite-prøver** bestod. Av enhetstestene er 60 nye importregresjoner og 15 nye sammendragsregresjoner; SQLite-kjøringen omfatter de tre eksisterende databaseprøvene og elleve nye brukerflyter. Vanlig skjermbredde (1440 px) og mobilbredde (390 px) er prøvd, med visuell gjennomgang av skjermbilder. Hovedbundle er 959,61 kB / 293,45 kB gzip; eksisterende størrelsesvarsel består. Markdown-lenker, dokument-/fixturekontroll med utfoldede ICS-linjer og staged whitespace-kontroll bestod. Refleksjonsrapporten, fontdata og eksisterende testfiler er uendret.

Første produksjonspublisering av rettingene, 2. november: [PR #15](https://github.com/IBE160-2026/G37-yilmaz/pull/15) ble integrert som `8617f1fb5f5d811e7e06a50f484086c3e6d20d78`. [Kvalitetskontrollen på main](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41436652804) bestod, Vercel rapporterte ferdig produksjonspublisering, og produksjonens `/release.json` viste samme SHA. **11/11 målrettede Chromium-prøver** bestod både på faktisk forhåndsvisning og på produksjonsadressen, med nye isolerte profiler, syntetiske data og begge skjermbredder. [Forhåndsvisningens øvrige publiseringskontroll](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41435806477) bestod med 60 funksjonsprøver og seks faktiske offentlige kildeprøver. Dette er et datert resultat for funksjonscommiten; senere dokumentasjonscommiter og endelig publiseringsstatus følges i [sesjonsloggen](../.logs/991-2026-11-02-12-11-30-ajour-frist-og-hjelp.md).

## Dokumenterte resultater

| Grunnlag | Resultat og avgrensning | Detaljer |
| --- | --- | --- |
| Publisert teknisk kontroll, 1. november | **2529 enhetstester**, produksjonsbygg, **127 bygde nettleserprøver** og **3 SQLite-prøver** bestod for daværende publiserte versjon. | [CI 41328182714](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41328182714) |
| Automatisk kontroll av faktisk deploy, 1. november | **60 funksjonsprøver og 6 faktiske kildeprøver** bestod. Dette er ikke nye eierresultater. | [Kjøring 41328761071](https://github.com/IBE160-2026/G37-yilmaz/actions/runs/41328761071) |
| Fontretting, 1. november | **2529/2529 enhetstester i 147 filer**, bygg og **3/3 SQLite-/nettleserprøver** bestod. Tre fontvekter ga identiske fontdata, tekstmål og kontrollbilder før/etter. | [Testkode for fontformat og levering](tests/e2e/database-delivery.spec.js) |
| Egenutprøving, 1. november | Prosjekteieren bekreftet resultatene nedenfor. **SC-07/1200–30** og **Outlook 30. oktober** bestod også for de beskrevne prøveoppsettene. | [Prøveplan og kildegrunnlag](../.docs/planning-artifacts/USER-TRIAL-PLAN.md) |

Prosjekteieren gjentok fire prøver.

- **Identisk import:** 500 aktiviteter og 25 emner ga 0 nye, 0 oppdaterte og 525 uendrede, uten lagringsfeil. Angre-historikken beholdt 28 oppføringer og 3 049 990 byte: **0 byte vekst**, også etter omlasting.
- **Faktisk gjenoppretting:** En backup på **6 624 803 byte (ca. 6,62 MB)** erstattet en endret profil fra 7 til 6 oppgaver. Data, historikk, papirkurv og ID-er ble bevart; `rekeyedIds: 0`. Etterkopiene samsvarte med førkopien bortsett fra eksporttidspunktet utenfor `data`.
- **Tid og forklaringer:** Manglende sommertime, tvetydig vintertime og ugyldig klokkeslett ble avvist på norsk uten lagring. Den tidligere seksdoble kapasitetsforklaringen ble vist én gang.
- **AHO/F06:** Vår 2031 ble vist som studiesemester 10 og høst 2031 som 11. Etikettene i forhåndsvisningen stemte. Årshoppet ligger i kilden. Ingen AHO-emner ble lagret i denne prøven.

Prosjekteieren bekreftet at hen gjennomførte prøvene selv. Den tidligere omtalen av prøvene som agentutført var feil. Kildegrunnlag og avgrensning står i [prøveplanen](../.docs/planning-artifacts/USER-TRIAL-PLAN.md#egenutprøving-utført-av-prosjekteier--2026-11-01). Underliggende private backupfiler ble ikke lest i dokumentarbeidet.

Outlook-resultatet gjelder eierens viste import av **37 hendelser**, ikke alle sluttider, oppdateringsatferd, gjentatt import eller alle Outlook-klienter. Omprøvingen **1. november** omfattet omlasting i samme profil, men ikke full nettleseromstart, separat tom profil, alle backupstørrelser eller aktivering av «Gjenopprett forrige kopi». Separat tomt målmiljø og omlasting etter gjenoppretting ble senere kontrollert i [eierprøven 3.–4. november](#prosjekteierens-sjuscenarioprøve--2026-11-04). Full nettleseravslutning og «Gjenopprett forrige kopi» er ikke ferdigmeldt av denne oppfølgingen og er ikke tilleggskrav til de sju scenarioene. Interne skriveoperasjoner ble ikke målt manuelt. Automatiske prøver er et eget grunnlag og erstatter ikke egenutprøvingen.

## Hva som ble rettet og kontrollert

| Periode og tema | Arbeid, begrunnelse og bevart kontekst |
| --- | --- |
| September: grunnlag, import og lagring | Program-/undervisningsimport, oppgaveflyt, kalender, arbeidssteg og lokal fullstack-drift ble utviklet og kontrollert. Migrasjon, stabile ID-er, backup og gjenoppretting ble prøvd med isolert Node/SQLite og Docker. |
| Oktober: kalender og import | Parserdatoer, kalendergeometri, eksport, kildeendringer, reimport, CSV-avklaring og bevaring av egne valg/notater ble rettet. Offentlige fixturer og syntetiske regresjoner ble kontrollert; faktiske kildeprøver og utilgjengelige private originaler er særskilt angitt. |
| 25.–26. oktober: Ajour og tema | Navn, oversikt, lokale illustrasjoner, lys/mørk modus og tolv stabile emnefarger ble samordnet. Data-/backupkontrakter ble bevart, og visuelle, tastatur-, nettleser- og isolerte Docker-kontroller er datert hver for seg. |
| 29. oktober: nettutgave og publiseringssperre | Nettleserutgaven ble publisert i det godkjente Vercel-prosjektet med avgrenset stateless import. CI, domenesperre, syntetiske profiler, live-import og produksjonscommit ble kontrollert; blokkerte sikkerhetsprøver er ikke gjort om til beståtte. |
| 29. oktober: feilrapport og mengdetesting | Rapporterte feil i import, kalender og eksport fikk teknisk oppfølging. KI-assistert mengdetesting er ført separat fra eierens erfaringer; åpne F03/F05 og kildebegrensninger består. |
| 1. november: SC-07 | En delbar oppgave med 1200 minutter gjenstående kunne ikke foreslås ved 30 minutters ledig tid. Eksisterende deløktstøtte ble aktivert i anbefalingen; økttid, totalanslag, blokkeringer og ikke-delbart arbeid skilles fortsatt. Forslag/start endrer ikke fremdrift. |
| 1. november: lagring og gjenoppretting | Tidsstempelendringer utløste store angrekopier ved identisk reimport; recovery doblet store datasett. Identisk innhold unngår unødvendig historikk, recovery bruker kontrollert tapsfri DEFLATE, og kvote-/tilgangs-/konfliktfeil skilles. Reelle endringer forblir angrebare; tidligere data bevares ved prøvde feil. |
| 1. november: font og rapport | Manrope-filer fikk korrekt `.ttf`-navn/MIME uten endrede fontdata eller lisens. Refleksjonsrapporten ble innarbeidet; Word-kopien ble senere fjernet etter eierens ønske. Markdown-rapportens tekst ble bevart. |

## Begrensninger og gjenstående arbeid

[Kjente begrensninger](README.md#kjente-begrensninger) og [åpne saker](../.logs/issues.md) har flere detaljer.

- **Kilder:** NTNU-programkilden var tom før filtrering; en fungerende TDT4109-prøve erstatter ikke de navngitte V1-prøvene. De konkrete UiT-tabellene kan ikke tolkes sikkert. BI mangler automatisk undervisningshenting. F03 (fri tekst) og F05 (NHH/FHS/Samisk kildevalg) er åpne. Manuell registrering og støttede filkilder er reserveflyter; kildevern beholdes.
- **Lagring og ytelse:** Nettleserkvoten er ikke økt. Store backuper kan fortsatt feile; komprimering er ikke kryptering. Bruk én redigerende fane og oppbevar egne backuper. Hovedbundle var **957,30 kB / 292,79 kB gzip** i det daterte bygget 1. november; [fristrettingen 2. november](#fristavklaring-oppgavebekreftelse-og-lagringshjelp--2026-11-02) målte **959,61 kB / 293,45 kB gzip**. [Stegidentitetsrettingen](#oppgavearbeid-og-navngitt-arbeidssteg--2026-11-02) målte **961,13 kB / 293,89 kB gzip**. Størrelsesvarselet består uten avtalt numerisk V1-grense.
- **Bevisgrenser:** Funksjonsprøver er ingen full sikkerhetsrevisjon eller dokumentasjon på generell studentnytte. Verktøyblokkerte sikkerhetsprøver er ikke gjennomført. Kontroll av dagens filer beviser ikke ren Git-historikk; tidligere eksponering og eieroppfølging er dokumentert i [kontrollen av Git-historikken](../.docs/implementation-artifacts/submission-audit-2026-11-01.md#git-historikk-og-gjenstående-oppfølging).

## Finne og gjenta kontrollene

[README](README.md#tester-og-bygg) beskriver forutsetninger, Chromium-installasjon og komplette PowerShell-kommandoer. Fra `studieplanlegger/` kjøres `npm.cmd ci`, `npm.cmd run test:unit`, `npm.cmd run build`, `npm.cmd run test:e2e:ci` og `npm.cmd run test:e2e:database`. Den bygde nettlesersuiten bruker nettleserlagring; databasesuiten starter sin egen midlertidige lokale Node-/SQLite-server. Faktiske kildeprøver er eksplisitt nettverksavhengige og telles separat. Testene bruker syntetiske data og isolerte profiler/databaser.

For en publisert versjon må [GitHub Actions](https://github.com/IBE160-2026/G37-yilmaz/actions), Vercel-status og produksjonens `/release.json` knyttes til **samme commit**. Eldre hasher er historiske. [Sesjonsloggene](../.logs) dokumenterer senere oppfølging.
