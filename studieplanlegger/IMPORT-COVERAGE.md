# Importdekning og tilgangskrav

[Importveiledningen](IMPORT.md) forklarer hvordan du henter og oppdaterer emner, kalender og oppgaver. Denne oversikten viser hvilke kilder og konkrete oppslag som ble prøvd. [Testoversikten](VERIFICATION.md) viser hvilke tester som brukte lokale testfiler og hvilke som gjorde faktiske oppslag. Testfilene beholder feltene parserne trenger, med minst mulig personinformasjon.

## Importkontroll 2026-12-07

**Avtalt v1.** På hovednettstedet bestod programimporten for HiMolde IT og undervisningen for IBE110, IBE430 og IBE160. Begge NTNU-prøvene, ARK1001 og EXPH0100, bestod med faktisk emne- og undervisningsimport. De samme seks prøvene bestod lokalt. IBE160 krevde en isolert omprøving etter at testsiden lastet på nytt under første kjøring. [Nettleserprøvene](tests/e2e/connected-public-teaching-live.spec.js)

**UiB INF100, høst 2026.** Det tidligere katalogvertsnavnet videresendte til `www.uib.no`. Katalogen svarte med emnekort, og den valgte semesterversjonen bekreftet INF100 «Programmering 1», 10 studiepoeng. På hovednettstedets `02b1f61` avviste importfunksjonen videresendingen. Den lokale kandidaten bruker det nåværende vertsnavnet for emnesøk og godtar kataloglenker fra begge offisielle adresser under samme sti-, parameter- og identitetskontroller. Faktisk søk, forhåndsvisning, lagring, omlasting og gjenimport beholdt emne-ID, notat og oppgavekobling. Et detaljoppslag fra en eldre www4-lenke gjennom den lokale publiseringsfunksjonen beholdt også emne-ID, semesterversjon 2026H og ti studiepoeng. Undervisningsimport for et lagret INF100 bestod separat. På den eldre nettutgaven kan brukeren registrere emnet manuelt fra emnesiden og hente undervisning for det lagrede emnet. [UiBs emneside](https://www.uib.no/studier/emner/inf100?start_semester=2026H) · [Emneprøven](tests/e2e/targeted-improvements.spec.js)

**Lovisenberg BSY-121A, høst 2026.** TimeEdit tilbød to særskilte kilder. «BSY-121A 2026 Høst» ga 170 rå oppføringer og 164 validerte, og «BSY-121A 20267Høst» ga 62 og 56. I hver kalender manglet seks oppføringer tittel. Fem var heldagsoppføringer med lik start- og sluttdato, og den sjette hadde klokkeslett. Alle seks hadde kilde-ID. Ingen oppføringer ble filtrert bort på semester. Brukeren velger selv publisert objekt og aktivitetsgruppe. For en kalender hvor alle oppføringene blir avvist, viser kandidaten antall og konkrete parserårsaker, og eksisterende plan bevares. Brukeren kan velge en annen publisert kalender eller registrere undervisningen manuelt fra en bekreftet timeplan. Et eget fast testtilfelle dekker en gyldig import fulgt av en ubrukelig kalender. [Liveprøven](tests/e2e/connected-public-teaching-live.spec.js) · [Fast nettleserprøve](tests/e2e/connected-public-teaching.spec.js)

## Importkontroll 2026-11-20

Commit `a0ea535ac8e8668f19f7a38b9f636fd2920312d2` rettet import av endrede frister og fulgte opp tidsavbrudd ved Fjellhaugs BTFL 1. år høsten 2026. På `b077401` oppsto avbruddet da appen hentet kalenderen fra EduPage etter PDF-oppslaget. [Testene 20. november](VERIFICATION.md#sluttkontroll-2026-11-20) viser hvilke dokumenter, kilder og versjoner som ble prøvd.

F03 står åpent fordi den opprinnelige tekstfilen mangler. F05 gjelder kildevalg for NHH, FHS og Samisk høgskole, som ligger utenfor den avtalte dekningen for første versjon.

## Avgrenset kildeoppfølging — 2026-11-01

Disse oppslagene gikk til offentlige kilder kl. 16:21–16:25 Europe/Oslo. NTNUs samlede programindeks svarte HTTP 200 med null dokumenter før søkefiltrering; komplett 2026-katalog er derfor ikke bekreftet. UI-en sier nå at kilden er tom, gir offentlig kildelenke og viser alternativet for ett emne. Direkte MTDT-kull/plan var fortsatt tilgjengelig, uten bekreftet programcampus. TDT4109-emnesøk ga Trondheim og faktisk lenket undervisning ga **115 beholdte hendelser**. Resultatet gjelder TDT4109. [Verifikasjonsoversikten](VERIFICATION.md#begrensninger-og-gjenstående-arbeid) oppsummerer de gjenværende kildebegrensningene.

AHOs arkitekturplan har selv årshoppet høst 2029 → vår 2031. De publiserte årstallene og 44 emneforekomstene beholdes, mens studiesemesternummer følger kalenderavstanden (**1–7, 10, 11**) og manglende 2030-perioder forklares. F06 gjaldt visningen av dette årshoppet i forhåndsvisningen.

UiTs Applied Computer Science-PDF 941723, publisert som 2026-utgave og revidert 07.09.2026, er faktisk lest: ti sider og en lesbar tabell med åtte terminer. Engelsk forside gjenkjennes. Termin-/ECTS-tabellen støttes fortsatt ikke som semesterfordeling; appen forklarer grensen og lenker til akkurat den valgte PDF-en. Den eldre sykepleieutgaven med bildetabell har en annen, fortsatt bevart begrensning. Ingen kildevern eller grenser er fjernet, og full støtte for alle læresteder er ikke innført.

Outlook-prøven 30. oktober besto for den viste importen. [Prøveplanen](../.docs/planning-artifacts/USER-TRIAL-PLAN.md) beskriver hva prøven dekket.

## Hel HiMolde-programgjentakelse med syntetiske kilder — 2026-10-29

Det tekniske restpunktet for hel HiMolde-programgjentakelse er kontrollert med syntetiske kilder: [himolde-program-repeat.spec.js](tests/e2e/himolde-program-repeat.spec.js) bestod **1/1, 7,3 s** på [faktisk Vercel-preview](https://ajour-klao1js30-ajour1.vercel.app), commit `ce6d410a47581ace22577b167a6f4257cb634f0d`. Appens bygde grensesnitt kjøres fra denne deployen; program- og undervisningssvar erstattes av tydelig syntetiske fixturer basert på den avgrensede HiMolde IT 2026-valgkontrakten.

Prøven velger IBE110/IBE430 og alternativet IBE160, kontrollerer undervisning for alle tre, bekrefter, legger til et eget syntetisk emnenotat, laster om og gjentar hele programflyten. Begge forløp bevarer tre emner, tre kilder og tre hendelser uten duplikater. Emne-/kilde-/hendelses-ID-er, emnenotatet, valgt forelesning og fravalgt seminar beholdes. Ingen lagring skjer før godkjenning; hver bekreftelse gir én samlet skriving, og omlasting beholder eksakt tilstand.

Denne prøven dekket gjentatt programimport med syntetiske kilder. De daterte oppslagene nedenfor viser hvilke deler som ble prøvd mot offentlige kilder. Gjentatt import av hele programmet med offentlige kilder er fortsatt uavklart. [Krav og testdekning](../.docs/planning-artifacts/TRACEABILITY.md#hel-himolde-programgjentakelse--2026-10-29)

## Gjeldende v1 og historisk dekning — 2026-10-16

V1 er avgrenset i [briefen](../brief.md) og [PRD](../.docs/planning-artifacts/PRD.md): HiMolde IT 2026–27 med IBE110/IBE430 og enten IBE160 eller IBE102+IBE152, undervisning bare IBE110/IBE430/IBE160 høst 2026, og NTNU ARK1001/EXPH0100 emnemetadata og emnelenket undervisning høst 2026. Ingen komplett NTNU-program-, eksamens- eller personlig gruppedekning loves. Nasjonal dekning og de tidligere «T3/restkravene» hører til framtidsvisjonen. Andre adaptere beholdes med sine begrensninger.

Tabellene nedenfor gjelder undersøkelsene på de oppgitte datoene. Oppslagene fra 1. oktober ble ikke gjentatt 16. oktober. De tidligere nettlesertestene for enkeltemner dekket omlasting og gjentatt import av emnet. [Krav og tester](../.docs/planning-artifacts/TRACEABILITY.md) viser hvilke lokale tester som ble kjørt 16. oktober.

## Ny nasjonal kontroll — 2026-10-01

[NOKUTs gjeldende liste](https://www.nokut.no/hogare-utdanning/akkrediterte-institusjonar/) har **48 navn: 11 universiteter, 9 vitenskapelige høyskoler, 15 akkrediterte høyskoler og 13 med akkrediterte studietilbud**. Appens **49 lokale identiteter** beholdes, inkludert historiske Ekko, slik at eksisterende relasjoner og data bevares. De 48 gjeldende identitetene har registrert programadapter og minst én tidligere avgrenset ekte programprøve. Dette er fortsatt ikke full nasjonal dekning; dagens kontroll gjentar ikke alle programprøvene.

Matrisen er beregnet på nytt fra gjeldende `institutions` og datatypebevis. For de 48 programadapterne er studieår **22 V / 3 L / 23 N**, kull **25 V / 1 L / 22 N**, studiesemester **36 V / 2 L / 10 N**, kalendersemester **23 V / 1 L / 24 N**, obligatorisk **22 V / 8 L / 18 N**, valgemner **8 V / 23 L / 16 N / 1 Ø**, programemneinformasjon **48 V**. Ekko har separat Ø for program og U for disse sju øvrige programfeltene. For alle 49 lokale identiteter er undervisning **27 V / 6 M / 5 A / 2 F / 8 Ø / 1 T** (kodens 9 Ø presiseres til 8 Ø og ett vellykket tomt historisk oppslag nedenfor), campus **20 V / 3 F / 25 N / 1 Ø**, grupper **1 V / 4 L / 23 N / 6 A / 4 M / 11 Ø**, personlig timeplan **25 A / 24 Ø**. V beholder sin opprinnelige prøvedato og avgrensning; en ny kildehenting er ikke ny full UI-aksept.

| Kontrakt | Faktisk støtte og avgrensning |
| --- | --- |
| Separat emnesøk | **7 institusjoner:** NTNU, NMBU, HVL, UiB, UiT, NMH og Sámi. Programemner ved 48 institusjoner gir ikke 48 selvstendige emnesøk. HVLs TimeEdit gir etiketter, ikke full beskrivelse/studiepoeng. |
| Periodebestemte emnedetaljer | **9 provider-ruter:** NTNU, NMBU, UiB, UiT, NMH, Sámi, Kristiania, KHiO og PHS. De tre siste er detaljruter for kildevalgte programemner, uten separat emnesøk. 48 V i Emneinfo betyr publisert programemneinformasjon, ikke komplette beskrivelser ved alle læresteder. |
| Program/modell/semester | 48 adaptere med ulike HTML-/JSON-/PDF-kontrakter. Modell, planutgave, kull, studieår, studiesemester og kalendersemester er separate valg. Manglende felt, upubliserte semestre, åpne valg og studentavklarte perioder telles ikke som direkte kildeimport. |
| Undervisning | 10 offentlige TP-adaptere, 13 TimeEdit-adaptere samt NTNUs emnelenkede TP-kalender. Sámi-adapteren har fortsatt ingen gyldig aktivitet i den prøvde kilden. Ansgar/FIH/Gestalt/HØFY bruker egne klasse-/samlingskontrakter. 27 V dokumenterer historiske representative undervisningsprøver, ikke alle emner/campus/grupper. |
| Eksamen/innlevering | PHS har separat blandet eksamens-/fristoversikt; offentlig TP håndhever publiseringsflagg og strukturerte eksamen/vurdering-merker. Dette er ingen full nasjonal eksamensdekning eller personlig eksamensoppmelding. Generell vurdering og eksamensforberedelse blir ikke eksamen; undervisningstitler blir ikke oppgaver automatisk. |
| Lenke/fil | Generell offentlig HTTPS/webcal- og lokal ICS-import er tilgjengelig uavhengig av institusjon. Lokal TXT/PDF/DOCX/CSV/ICS-dokumentimport er separat; XLSX støttes ikke. Privat institusjonskalender krever studentens eget uttrykkelige fil-/lenkevalg, og bekrefter ikke anonym personlig tilgang. |

**Nye, avgrensede apptransportprøver 1. oktober:** `verify:teaching:live` avsluttet med exit 0: HiMolde IBE110/IBE430/IBE160, høst 2026, valgte objekter `IBE110¤1`/`IBE430¤1`/`IBE160¤1`, ga **26/13/32** gyldige hendelser. NTNU ARK1001/EXPH0100, høst 2026, emnesidens faktiske kalenderlenke, ga **42/141**. Dette tester kildehenting/parsing, ikke nye program- eller personlige gruppevalg. De første sandbox-forsøkene ga EACCES før kilden; den samme avgrensede kjøringen med godkjent nettverkstilgang bestod. Den frakoblede undervisningsmatrisen bestod **89/89 i 10 filer**, exit 0; fixturer er ikke live-bevis.

**Nye ekte nettleserforløp:** Kristiania PGR102/161320.5 og NIH IDR107/25097.10, høst 2026, bestod **2/2**, normal exit 0, på isolert loopback-port 5337 etter retting av en reprodusert lagringsfeil: vanlig undervisnings `activityKind: ''` fra kildesnapshot ble avvist av lagringsvalideringen. Den tomme normaliserte typen godtas nå, mens ukjente typer fortsatt avvises; fixturregresjonen bekrefter gyldig lagring og stabile ID-er ved gjentakelse. Kristiania ga 58 rå/49 gyldige aktiviteter; NIH 26 rå, med ett eksplisitt aktivitetsvalg lagret. Begge forløp kontrollerte ekte kildevalg, forhåndsvisning, uttrykkelig valg, lagring, omlasting og gjentakelse. Første kjøring feilet ved Kristiania-bekreftelsen og NIH kjørte ikke; den er ikke telt som bestått. Sluttbildene ble åpnet: Kristiania 390/1440 px er lesbar. Første NIH-bilde ved 390 px avdekket overlappende kildeetiketter som den gamle etikettboks-målingen ikke fanget. Etter retting til automatisk radhøyde og tekstbryting bestod NIH alene 1/1, normal exit 0, på 8,0 sekunder. Testen måler nå faktisk gjengitt tekst inne i hver etikett med Range-geometri. Det nye NIH-bildet ble åpnet og viste lesbar tekst uten overlapp; aktivitetslisten beholder lokal rulling.

**Uavklarte offentlige undervisningsinnganger:** Ett nytt anonymt forsøk per inngang gjennom appens avgrensede transport ga AHO [semesterliste](https://tp.educloud.no/aho/ws/services/semesters.php) **404**, FHS [semesterliste](https://tp.educloud.no/fhs/ws/services/semesters.php) **401**, NLA [TimeEdit](https://cloud.timeedit.net/nla/web/) **412**, KRUS [TimeEdit](https://cloud.timeedit.net/krus/web/) **412** og NBI [publisert kortlenke](https://goo.gl/ObktP9) **401**. Årsakene er fortsatt ukjente; kodene brukes ikke som bevis for innloggingsplikt. Avgrensede søk i offisielle alternative innganger fant ingen implementert erstatning: AHO har eldre offentlig samlings-PDF, FHS offentlig programinformasjon/arrangementer, NLA beskriver separat personlig Canvas, KRUS separat studentportal. Disse er ikke løftet til fungerende undervisningsimport.

**HLT-korreksjon:** [Semesterplansiden](https://hlt.no/semesterplan/) publiserer nå høst 2026 som [offisiell Excel-utgave](https://hlt.no/wp-content/uploads/2026/06/Semesterplan-H26.xlsx), HTTP 200, 63 743 byte. Regnearket har dato-/ukekolonner, emner og en uttrykkelig forklaring om antall undervisningstimer på angitt dato; ingen start/slutt er utledet. Det gamle «nyeste vår 2026»-utsagnet er historisk. XLSX har ingen implementert parser eller HLT-undervisningsadapter og forblir **F**, ikke L/V. En sikker ny adapter må skille daterte timer, obligatoriske fargemarkeringer, eksamener og motstridende arkinnhold; dagens datopresisjon alene løser ikke tabellkontrakten.

Nasjonale restkrav er fortsatt åpne: historisk Ekko-planarkiv, alle svake felt/varianter i matrisen, de fem mislykkede offentlige undervisningskildene, Sámi med null gyldige aktiviteter, HLT XLSX, Noroff startinformasjon uten full intervallplan, de dokumenterte tilgangskildene og personlig gruppetilhørighet. Fil/manuell registrering er et alternativ, ikke ferdig direkte institusjonsdekning. Denne bestillingen gjenopptar kontrollen av restene; eldre omtale av pause betyr ikke at kravet er oppfylt.

## Supplerende institusjonsmatrise — emnesøk, detaljer og eksamen, 2026-10-01

Denne matrisen følger de faktiske `search`/`details`-rutene i `server/providers/index.js`, TP-kontrakten, PHS-eksamensadapteren og de daterte prøvene ovenfor. **N** betyr ingen implementert separat rute, ikke fravær av en offentlig institusjonskatalog. **U** betyr at direkte offentlig eksamensimport ikke er undersøkt til en egen kontrakt; undervisningsimport gir ikke automatisk eksamensbevis. **L** er implementert med lokale kontrakttester 1. oktober (inkludert 388/388 adaptertester); **V** beholder den tidligere dokumenterte ekte flyten. Programinfo V gjelder programemnets publiserte felt, ikke en separat detaljrute eller komplett beskrivelse.

Emnesøk/-detaljer V gjelder tidligere avgrensede prøver: NTNU 9. september og NMBU/HVL/UiB/UiT 12. september 2026. NMH/Sámi og detaljvalg for Kristiania/KHiO/PHS merkes konservativt L her; et ekte programforløp alene løfter ikke en separat detaljrute til V. TP-eksamen L gjelder publiseringsflagg og semantikk i lokale offentlige TP-fixturer; NTNUs emnelenkede kalender og smale eksamensgjenkjenning er en separat L-kontrakt. PHS V gjelder den blandede offentlige eksamens-/fristflyten 12. september 2026, uten personlig eksamensoppmelding.

**Fil/lenke L*** er den felles brukerinitierte ICS-/offentlige HTTPS-flyten, lokalt regresjonstestet 1. oktober, tilgjengelig ved alle lokale identiteter. Stjernen betyr et alternativ brukeren selv velger; den er ikke integrasjon med institusjonen eller bevis for en tilgjengelig offentlig/personlig feed. Selvstendige institusjonsfeil og tilgangskrav beholdes i hovedmatrisen.

| Lokal institusjonsidentitet | Emnesøk | Separat emnedetaljrute | Programemneinfo | Offentlig eksamen | Brukerfil / lenke |
| --- | --- | --- | --- | --- | --- |
| Nord universitet | N | N | V | L (TP) | L* / L* |
| Norges miljø- og biovitenskapelige universitet | V | V | V | U | L* / L* |
| NTNU Norges teknisk-naturvitenskapelige universitet | V | V | V | L (NTNU) | L* / L* |
| OsloMet - storbyuniversitetet | N | N | V | L (TP) | L* / L* |
| UiT Norges arktiske universitet | V | V | V | L (TP) | L* / L* |
| Universitetet i Agder | N | N | V | L (TP) | L* / L* |
| Universitetet i Bergen | V | V | V | L (TP) | L* / L* |
| Universitetet i Innlandet | N | N | V | L (TP) | L* / L* |
| Universitetet i Oslo | N | N | V | L (TP) | L* / L* |
| Universitetet i Stavanger | N | N | V | L (TP) | L* / L* |
| Universitetet i Sørøst-Norge | N | N | V | U | L* / L* |
| Arkitektur- og designhøgskolen i Oslo | N | N | V | U | L* / L* |
| MF vitenskapelig høyskole for teologi, religion og samfunn | N | N | V | U | L* / L* |
| Handelshøyskolen BI | N | N | V | U | L* / L* |
| Høgskolen i Molde - vitenskapelig høgskole i logistikk | N | N | V | L (TP) | L* / L* |
| Kunsthøgskolen i Oslo | N | L | V | U | L* / L* |
| Norges Handelshøyskole | N | N | V | U | L* / L* |
| Norges idrettshøgskole | N | N | V | U | L* / L* |
| Norges musikkhøgskole | L | L | V | U | L* / L* |
| VID vitenskapelige høgskole | N | N | V | U | L* / L* |
| Ansgar Høyskole | N | N | V | U | L* / L* |
| Bergen Arkitekthøgskole | N | N | V | U | L* / L* |
| Dronning Mauds Minne Høgskole for barnehagelærerutdanning | N | N | V | U | L* / L* |
| Fjellhaug Internasjonale Høgskole | N | N | V | U | L* / L* |
| Forsvarets høgskole | N | N | V | U | L* / L* |
| Høgskulen i Volda | N | N | V | U | L* / L* |
| Høgskolen i Østfold | N | N | V | L (TP) | L* / L* |
| Høyskolen for ledelse og teologi | N | N | V | U | L* / L* |
| Høyskolen Kristiania | N | L | V | U | L* / L* |
| Høgskulen på Vestlandet | V | N | V | U | L* / L* |
| Lovisenberg diakonale høgskole | N | N | V | U | L* / L* |
| NLA Høgskolen | N | N | V | U | L* / L* |
| Politihøgskolen | N | L | V | V (PHS) | L* / L* |
| Sámi allaskuvla/Samisk høgskole | L | L | V | U | L* / L* |
| Steinerhøyskolen | N | N | V | U | L* / L* |
| Barratt Due Musikkinstitutt | N | N | V | U | L* / L* |
| Ekko Digitale AS | N | N | U | U | L* / L* |
| Høgskulen for grøn utvikling (HGUt) | N | N | V | U | L* / L* |
| Høyskolen for dansekunst | N | N | V | U | L* / L* |
| Høyskolen for yrkesfag | N | N | V | U | L* / L* |
| Kriminalomsorgens høgskole og utdanningssenter KRUS | N | N | V | U | L* / L* |
| Lillehammer Institute of Music Production and Industries (LIMPI) | N | N | V | U | L* / L* |
| Norges Høyskole for Helsefag | N | N | V | U | L* / L* |
| Noroff | N | N | V | U | L* / L* |
| Norsk barnebokinstitutt | N | N | V | U | L* / L* |
| Norsk Gestaltinstitutt | N | N | V | U | L* / L* |
| NSKI Høyskole | N | N | V | U | L* / L* |
| Oslo Nye Høyskole | N | N | V | U | L* / L* |
| Skrivekunstakademiet | N | N | V | U | L* / L* |

Emnesøk: **5 V / 2 L / 42 N**. Separate detaljer: **4 V / 5 L / 40 N**. Programinfo: **48 V / 1 U**. Eksamen: **1 V / 11 L / 37 U**. Disse ekstra aksene er dokumentasjon av reelle ruter og avgrenset evidens, ikke nye påstander om nasjonal dekning.

## Gjeldende full datatypeoversikt — 2026-10-01

**Datatypeoversikt.** V = ekte import verifisert i avgrenset prøve; L = implementert/lokalt testet; F = offentlig kilde funnet; N = datatypen ikke direkte implementert/bekreftet; M = observert kildefeil med konkret ukjent årsak; A = dokumentert særskilt tilgang; T = vellykket offentlig oppslag med tomt resultat i den undersøkte perioden (dokumentasjonsstatus); Ø = ingen egnet kilde i avgrenset undersøkelse; U = fortsatt uundersøkt for denne datatypen. O/V-kolonnene gjelder obligatoriske/valgfrie emner, ikke total studiepoengdekning. Datoen for hver enkelt observasjon og presist omfang står i appens kildefelt.

| Lærested og programkilde | Program | År | Kull | Modell† | Studiesem. | Kalender | O | V | Emneinfo | Undervisning | Campus | Grupper | Personlig |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Nord universitet](https://www.nord.no/studier/studieplaner) | V | V | V | L | V | V | V | V | V | V | V | N | A |
| [Norges miljø- og biovitenskapelige universitet](https://www.nmbu.no/studier) | V | V | V | L | V | V | V | N | V | V | V | N | Ø |
| [NTNU Norges teknisk-naturvitenskapelige universitet](https://www.ntnu.no/studier/studieplan) | V | V | V | L | V | V | V | L | V | V | V | V | A |
| [OsloMet - storbyuniversitetet](https://student.oslomet.no/studier) | V | V | V | L | V | V | V | L | V | V | F | N | A |
| [UiT Norges arktiske universitet](https://uit.no/utdanning) | V | V | L | L | V | V | V | L | V | V | V | N | A |
| [Universitetet i Agder](https://www.uia.no/studier/program/) | V | V | V | L | V | V | V | V | V | V | V | N | Ø |
| [Universitetet i Bergen](https://www4.uib.no/studier/program) | V | L | N | L | V | N | L | L | V | V | N | N | A |
| [Universitetet i Innlandet](https://studiekatalog.edutorium.no/inn/nb/program) | V | V | V | L | V | V | V | L | V | V | V | N | Ø |
| [Universitetet i Oslo](https://www.uio.no/studier/program/) | V | N | N | L | V | N | V | V | V | V | N | N | A |
| [Universitetet i Stavanger](https://www.uis.no/nb/student/studieprogram-og-emner) | V | V | N | L | V | N | V | L | V | V | N | N | A |
| [Universitetet i Sørøst-Norge](https://www.usn.no/studier/studie-og-emneplaner/) | V | V | V | L | V | V | V | L | V | V | F | N | A |
| [Arkitektur- og designhøgskolen i Oslo](https://www.aho.no/studier/program/) | V | V | V | L | V | V | V | V | V | M | V | Ø | Ø |
| [MF vitenskapelig høyskole for teologi, religion og samfunn](https://mf.no/studier/programmer) | V | N | N | L | V | N | N | L | V | V | N | N | A |
| [Handelshøyskolen BI](https://www.bi.no/studier-og-kurs/) | V | N | N | L | V | N | N | N | V | A | V | A | A |
| [Høgskolen i Molde - vitenskapelig høgskole i logistikk](https://www.himolde.no/studier/programmer/) | V | N | V | L | N | V | V | V | V | V | N | N | A |
| [Kunsthøgskolen i Oslo](https://khio.no/studieprogrammer) | V | N | N | L | N | N | N | N | V | V | N | N | Ø |
| [Norges Handelshøyskole](https://www.nhh.no/studier/) | V | N | V | L | L | N | N | N | V | V | N | N | A |
| [Norges idrettshøgskole](https://www.nih.no/studier/programmer/) | V | N | N | L | N | N | V | V | V | V | N | N | Ø |
| [Norges musikkhøgskole](https://student.nmh.no/studiene/studiehandboker) | V | N | V | L | N | N | N | N | V | V | N | N | Ø |
| [VID vitenskapelige høgskole](https://www.vid.no/studier/studieplaner) | V | V | V | L | V | V | V | L | V | A | V | A | A |
| [Ansgar Høyskole](https://www.ansgarhoyskole.no/student/kalender) | V | V | N | L | V | V | N | L | V | V | N | L | Ø |
| [Bergen Arkitekthøgskole](https://bas.org/en/master-i-arkitektur/) | V | N | N | L | V | N | N | N | V | Ø | N | Ø | Ø |
| [Dronning Mauds Minne Høgskole for barnehagelærerutdanning](https://studier.dmmh.no/nb/program) | V | V | V | L | V | V | L | V | V | A | N | A | A |
| [Fjellhaug Internasjonale Høgskole](https://fih.fjellhaug.no/studier/) | V | N | N | L | V | N | N | L | V | V | V | L | Ø |
| [Forsvarets høgskole](https://www.forsvaret.no/utdanning/utdanninger) | V | V | V | L | V | V | V | L | V | M | V | M | A |
| [Høgskulen i Volda](https://www.hivolda.no/studieplaner/2026) | V | V | V | L | V | V | L | L | V | V | N | N | Ø |
| [Høgskolen i Østfold](https://www.hiof.no/studier/programmer/) | V | N | V | L | N | V | V | V | V | V | N | N | A |
| [Høyskolen for ledelse og teologi](https://hlt.no/studietilbud/) | V | N | N | L | V | N | N | L | V | F | N | Ø | A |
| [Høyskolen Kristiania](https://www.kristiania.no/studieportal/) | V | V | V | L | V | V | N | N | V | V | V | N | A |
| [Høgskulen på Vestlandet](https://www.hvl.no/studier/studieprogram/studietilbod/) | V | V | V | L | V | V | V | L | V | V | V | N | Ø |
| [Lovisenberg diakonale høgskole](https://ldh.no/studietilbud) | V | N | V | L | V | N | N | N | V | V | N | N | Ø |
| [NLA Høgskolen](https://www.nla.no/for-studenter/Studie-%20og%20emneplaner) | V | N | V | L | V | N | L | L | V | M | V | M | A |
| [Politihøgskolen](https://www.politihogskolen.no/studier/) | V | V | V | L | V | V | V | L | V | Ø | V | Ø | A |
| [Sámi allaskuvla/Samisk høgskole](https://samas.no/nb/studier) | V | L | V | L | V | L | L | L | V | M | N | N | Ø |
| [Steinerhøyskolen](https://www.steinerhoyskolen.no/for-studenter/ressurser) | V | N | N | L | V | N | N | N | V | V | V | N | Ø |
| [Barratt Due Musikkinstitutt](https://barrattdue.no/studier/) | V | N | N | L | N | N | N | L | V | Ø | N | Ø | Ø |
| [Ekko Digitale AS](https://virksomhet.brreg.no/nb/oppslag/enheter/929768671) | Ø | U | U | N | U | U | U | U | U | Ø | Ø | Ø | Ø |
| [Høgskulen for grøn utvikling (HGUt)](https://hgut.no/) | V | N | N | L | N | N | L | L | V | Ø | N | Ø | Ø |
| [Høyskolen for dansekunst](https://www.hfdk.no/for-studenter/studieplan-og-emner) | V | N | N | L | N | N | N | N | V | A | N | A | A |
| [Høyskolen for yrkesfag](https://hfy.no/) | V | N | N | L | L | N | N | N | V | V | N | L | Ø |
| [Kriminalomsorgens høgskole og utdanningssenter KRUS](https://www.krus.no/for-aspiranter-og-studenter) | V | V | V | L | V | V | L | L | V | M | N | M | A |
| [Lillehammer Institute of Music Production and Industries (LIMPI)](https://limpimusic.com/program) | V | V | V | L | V | V | V | L | V | Ø | N | Ø | Ø |
| [Norges Høyskole for Helsefag](https://nhfh.no/studier/) | V | N | N | L | V | N | N | N | V | Ø | V | A | A |
| [Noroff](https://studiekatalog.edutorium.no/nuc/en/programme) | V | V | V | L | V | V | N | N | V | F | F | Ø | A |
| [Norsk barnebokinstitutt](https://barnebokinstituttet.no/utdanninger-og-kurs/) | V | N | N | L | V | N | V | N | V | M | N | M | Ø |
| [Norsk Gestaltinstitutt](https://gestalt.no/) | V | N | N | L | N | N | V | N | V | V | V | L | Ø |
| [NSKI Høyskole](https://www.nski.no/studietilbud) | V | N | N | L | N | N | N | N | V | Ø | N | Ø | Ø |
| [Oslo Nye Høyskole](https://oslonyehoyskole.no/studier) | V | L | N | L | V | N | L | L | V | A | V | A | A |
| [Skrivekunstakademiet](https://www.skrivekunst.no/arsstudium/) | V | V | N | L | V | V | V | Ø | V | T | V | Ø | Ø |


† **Studiemodell føres separat:** 48 L / 1 N gjelder adapterens implementerte og lokalt kontrakttestede `models`-struktur med perioder, emner og valg, ikke en påstand om komplett offisiell studiemodell eller alle modellvarianter. En enkelt adaptermodell kan være en normalisert årsoversikt eller et ufullstendig kildeutdrag. Offisielt navngitte modellvalg, planutgaver, heltid/deltid og retninger må vurderes mot de daterte prøvene og kildebegrensningene nedenfor; programstatus V løfter ikke automatisk denne aksen til V. Manglende eller uverifiserte modeller/varianter er fortsatt nasjonale restkrav.

**Tomt resultat holdes adskilt:** Skrivekunsts historiske, vellykkede kalenderoppslag september 2026–februar 2027 har T, uten påstand om at kalenderen alltid er tom. Sámi har derimot råoppføringer som alle ble forkastet og beholder M for ugyldige kildeaktiviteter, ikke et vellykket tomt oppslag. Dokumentasjonens undervisningstotal er 27 V / 6 M / 5 A / 2 F / 8 Ø / 1 T = 49. Kodens eldre evidenssymboler har 9 Ø fordi T er et presisert dokumentasjonsunderutfall av én av disse radene; kodestatusene er ikke blitt omdefinert.

## Historiske kildekontrakter og datatypebevis, 2026-09-20

**Historisk status 20. september (tidligere pause er opphevet av dette oppdraget):** 48 av de 49 kartlagte institusjonene har nå en registrert programadapter. AHO er lagt til etter de sju R27-kontraktene for Nord, UiA, UiO, Høgskolen i Molde, NIH, Høgskolen i Østfold og Skrivekunstakademiet. Alle 48 identiteter går gjennom den faktiske middleware-grensen, men «adapter registrert» betyr fortsatt ikke at alle programmer, kull eller datatyper er ekte verifisert. Videre utvidelse av institusjonsdekningen er satt på pause; nasjonal full dekning og alle datatypevarianter er derfor uttrykkelig åpne krav, ikke skjult ferdigstatus.

AHOs offisielle studieplansider løste det tidligere programrestkravet. Programoversikten, programsidene, planarkivet og planutgavene svarte HTTP 200 fra appmiljøet. Master i design 2026–2031 ga 10 perioder og 31 emner og bestod ekte kildevalg, forhåndsvisning, lagring, omlasting og gjentakelse; Master i arkitektur 2026–2031 ga 9 publiserte perioder og 44 emner gjennom den ekte serverkjeden. Moodle er ikke grunnlaget for adapteren. Den separate offentlige TP-undervisningsinngangen beholder status `M` etter den tidligere HTTP 404-observasjonen.

Ekko Digitale AS er det ene gjenværende institusjonsvise programrestkravet. Brønnøysundregistrenes slettingskunngjøring fastslår at selskapet ble slettet 3. september 2026 etter fusjon med **Oslo Nye Høyskole AS, org.nr. 992 061 030**. NOKUTs akkrediteringer gjelder Ekko Digitale AS som høyere utdanning; dette er ikke Ekko Digitale Fagskole. ONHs offentlige katalog viste 19. september aktive høyere tilbud for blant annet årsstudium i psykologi og digitale samspill og bachelor i miljøterapeutisk arbeid, og disse behandles under ONH med egne ONH-kilder. Det er ikke funnet en gjeldende selvstendig Ekko-kullkatalog eller et offisielt historisk Ekko-planarkiv. NOKUTs akkrediteringsrapporter beskriver godkjente/søkte program, men brukes ikke som bevis for aktivt kull eller semesterplan.

**Avsluttede kildeprøver 19. september:** UiTs faktisk lenkede PDF-utgaver er implementert. 13 av 14 undersøkte planer kan leses; sykepleie 2025 har bildelagt emnetabell og gir presis alternativflyt. Fire ekte nettleserforløp bestod: informatikkens semestertabell, sykepleiens kullmatrise, elektronikkens årsfordeling og den negative bildeflyten. Studentkull valideres mot kildegrenser, og studiesemester må tilhøre valgt studieår. Kristiania PGR102/161320.5/H2026 bestod ekte forhåndsvisning, uttrykkelig valg, lagring, omlasting og gjentakelse: 49 gyldige av 58 rå aktiviteter, med ni synlig avviste varigheter. Oslo-/Bergen-aktiviteter krever studentens egne avvalg; ingen personlig campus eller gruppe er bekreftet. ONH SIR1010/2026–27 har også bestått faktisk PDF-arkivimport 12. september. Disse prøvene inngår nå i de 48 registrerte programadapterne, men dokumenterer fortsatt bare de konkret prøvde variantene.

Dette avsnittet erstatter de historiske statuspåstandene nedenfor. NOKUT-listen ble kontrollert 12. september: **49 institusjoner** (11 universiteter, 9 vitenskapelige høyskoler, 15 akkrediterte høyskoler og 14 med akkrediterte programmer). Inventaret er ikke importdekning. Hver av de 13 datatypene har egen dato, kildeadresse, status og avgrensning i appen, fra `src/institution-evidence.js` og `src/institution-teaching-evidence.js`.

**48 programadaptere er registrert og har nå minst én avgrenset ekte importprøve.** Det betyr fortsatt ikke komplette institusjoner eller alle programvarianter. Publisert planutgave, studentens opptakskull, studiesemester og kalendersemester holdes adskilt. Studentavklaringer telles ikke som direkte import. Kataloger følger faktiske resultatsider; manglende emneplassering, koder, studiepoeng, valg og periodeinformasjon beholdes ukjent eller som synlige krav.

**Tverrsnitt 25. september.** Programkolonnen har 48 avgrensede ekte importprøver; Ekko står separat som Ø. Blant de 48 adapterne er studieår 22 V / 3 L / 23 N, opptakskull 25 V / 1 L / 22 N, studiesemester 36 V / 2 L / 10 N og kalendersemester 23 V / 1 L / 24 N. Obligatoriske emner er 22 V / 8 L / 18 N; valgemner er 8 V / 23 L / 16 N / 1 Ø; emneinformasjon er 48 V. For hele 49-institusjonsinventaret er offentlig undervisning 27 V / 6 M / 5 A / 2 F / 9 Ø. Campus er 20 V / 3 F / 25 N / 1 Ø; grupper er 1 V / 4 L / 23 N / 6 A / 4 M / 11 Ø; personlig timeplan er 25 A / 24 Ø. De tidligere 4 + 19 + 36 `U`-feltene er undersøkt til en konkret, datert status. Statusene betyr ikke at datatypen finnes: `N`, `M`, `A` og `Ø` beholder hver sin presise begrunnelse i appens kildebevis.

| Kildekontrakt | Faktisk innhold og vesentlig begrensning |
| --- | --- |
| NTNU, Innlandet, DMMH, OsloMet, USN, HVL, NLA, UiB | Publiserte kataloger, modeller og semester-/emnetabeller. De åtte opprinnelige connected-programprøvene har faktisk nettleserbevis 9. september. UiB-kull og kalender, samt NLA-kalender, er studentavklart. Åpne valg og senere upubliserte studiesemestre oppfinnes ikke. |
| Nord, UiA | Versjonerte offentlige planarkiver med eksplisitt opptakstermin. Nord følger alle katalogsidene og kontrollerer kildens total; MAENM-H26 ble ekte importert, lastet om og gjentatt uten duplikat. En språklenke som tidligere kunne overskrive kullnavnet er rettet. UiAs 2026-plan publiserer tre opptaksveier og to senere studieretninger som uavhengige valggrupper; adapteren bevarer de seks reelle kombinasjonene, og studenten velger selv. Dataingeniørens første semester med seks obligatoriske emner bestod ekte lagring, omlasting og gjentakelse. |
| UiO | Offentlig programkatalog med 188 observerte programmer og gjeldende oppbyggingssider. Informatikk: programmering og systemarkitektur ga seks perioder og 13 emner i ekte kontroll. Kull og kalendersemester oppgis av studenten fordi siden ikke er kullversjonert; overgangsordninger må kontrolleres. |
| Molde, NIH, HiØ | Felles konservativ Vortex-adapter med separate programidentiteter og bare kildepubliserte planvalg. Ekte valgte planer ga henholdsvis 9 perioder/53 emner, 6/23 og 2/6. Kalendertermin beholdes når den er publisert; studiesemester krever studentavklaring dersom kilden ikke oppgir det uttrykkelig, og er derfor `N` i matrisen. Tre NIH-rader manglet gyldig lenke, kode eller navn og ble synlig utelatt. NIH-arkivet 2005–2023 krever uttrykkelig historisk valg. |
| Skrivekunstakademiet | Ett faktisk 60-studiepoengs årsstudium over høst og vår i Bergen. Det lagres som én samlet flersemester-programenhet; prosentvise undervisningsdeler, oppgaver og frister blir ikke oppdiktede underemner. |
| AHO | Offentlig programoversikt og planarkiv med gjeldende og historiske planutgaver. Planutgave/opptaksår, studiesemester og kalendersemester holdes separat. Emnekode, navn, studiepoeng og studiested leses fra planen; studio-, fordypnings- og valgemnegrupper krever studentens valg. Design 2026–2031 er ekte nettleserverifisert, arkitektur 2026–2031 er ekte serververifisert. Dette dekker ikke alle programvarianter eller undervisning. |
| NMBU, VID, Volda, Noroff | Tidligere uregistrerte adaptere er koblet til UI/API. Volda følger sin faktisk kanoniske adresse. Fire ekte programprøver med lagring, omlasting og gjentakelse bestod 12. september. Noroff gjelder høyskolen, ikke fagskolen. |
| UiS, MF, HLT, FIH, Ansgar, Steiner, HFDK | Publiserte emne-/semester-/årstabeller og eksplisitte alternativer. Dagens side er normalt ikke kullarkiv. Årsplassering krever studiesemestervalg. Ansgar publiserer høst 2026/vår 2027 i emneoversikten. Alle har ekte programnettleserbevis. |
| BI, NHH, Kristiania | Dynamiske kataloger/modeller. BI returnerte 223 av oppgitte 234 rader, hvorav 57 programnivårader; prøvde sideparametre ga samme utvalg og katalogen merkes fortsatt ufullstendig. NHHs kullvelger er reell, men dagens BØA-diagram krever manuell bekreftelse mot kull og masterprofiler krever studiesemester. Kristiania henter valgte periodebestemte emnebeskrivelser; fagskole utelates. |
| LDH, KRUS, LIMPI, NBI, HØFY | Kildekoblede PDF-er leses lokalt. LDH bachelor-HTML og barsel-PDF har ekte nettleserbevis. KRUS har seks PDF-utgaver; fire har bekreftet kull/kalender, bachelorpåbygg har gyldighetsgrenser som håndheves. LIMPI har ni faktiske emner i 2026/27. NBI mangler emnekoder, og nettstudiets modulnavn er ikke publisert. HØFY bevarer heltid/deltid og semesterintervaller. |
| KHiO, Barratt Due, ONH | Års-/semesterstrukturer med eksplisitte studentavklaringer og kildeutgaver. KHiO henter detaljsiden for valgt emne; Barratt Dues daterte valgemner begrenses til publisert tilbudsperiode. ONH har 157 høyere tilbud/undervisningssted-varianter av 187 katalograder og faktisk lenkede PDF-utgaver. Fem komplette 2026/27-PDF-er på 40–102 sider med 10–33 navngitte emner er serverprøvd. Planutgave er ikke studentkull; flere fordypninger gjør også obligatoriske emner til uttrykkelige valg. |
| FHS, PHS, Sámi | Faktiske kataloger og HTML/PDF-planer. FHS bruker fortsatt tilgjengelig offisiell katalog/planer når ny katalogvert har DNS-feil. PHS bachelor/master og Sámi bekrefter enkelte kildekull; motstridende PDF-årstall og sammenslåtte årsceller blir eksplisitte avklaringer. Politihøgskolens eksamenskalender er separat fra undervisning. |
| Høgskolen i Molde | Den daterte IT-planen 2026–27 bevarer høstkravet IBE110 og IBE430 samt kildens uttrykkelige valg mellom IBE160 og kombinasjonen IBE102 + IBE152. Grenene lagres som kilde-ID-er og emne-ID-er; lik studiepoengsum vises informativt og brukes ikke som bevis eller validering. Denne programstrukturen sier ikke hvilken gren studenten følger. Den anonyme Molde-TP-flyten er verifisert for IBE110, IBE430 og IBE160 som beskrevet nedenfor. |
| BAS, Gestalt, HGUt | Offentlige navngitte fag/årsemner. BAS generelle år 1–3 og daterte masterkursarkiv 2020–2025 er adskilt; ingen 2026-masterplan er oppfunnet. Gestalt har obligatoriske 30-poengsårsemner. HGUt parallelle moduler fordeles ikke automatisk i semestre; Hest/Landskap kan ikke velges for kildens uttrykkelig utilgjengelige 2026/27. |
| NSKI, NHFH | NSKI har fire offentlig lenkede bachelor-PDF-er, med 8/10/14/14 konkrete fag og avstemt 180 studiepoeng; femte tilbud mangler tilsvarende plan. NHFH har åtte publiserte tilbud; de prøvde bachelortabellene har seks 30-poengsemner. Psykologioversikten navngir bare to av fem emner entydig og vises delvis. Ernæringsfysiologi-siden sier uttrykkelig at studiet ikke tilbys i studieåret 2026/2027. Lokal fixture og nettleserprøve bekrefter at høst 2026 og vår 2027 avvises uten å endre lagrede data. NHFHs tidligere ekte programprøve gjelder bachelor i medisin, kull 2026/studiesemester 1, ikke ernæring. Begge institusjonene har avgrenset ekte nettleserbevis. |
| NMH, UiT | NMH 2026-katalog har 44 programmer/428 emnelenker, men tomme gjeldende programtabeller; kildekoblede 2022-arkivplaner kan velges uttrykkelig og er nettleserprøvd. UiT har 276 publiserte programmer og dynamiske retnings-/semesterstrukturer; B-INF har fire faktiske emner lagret/omlastet/importert igjen. De senere ferdige PDF-prøvene er oppgitt øverst. Gammelt FYS-3000-transportavvik er erstattet av ekte bestått emneaksept 12. september. |

**Offentlig undervisning og andre kalendere.** TimeEdit og TP følger kildens publiserte semester-/objekt-/emnevalg. Studenten velger kildeobjekt og aktiviteter uttrykkelig, i programforhåndsvisningen eller «Finn offentlig undervisning for et lagret emne». Aktivitetsnavn og terminkode er ikke personlig gruppe eller studiesemester. Lange aktivitetslister har lokalt tastaturrullefelt og alle/ingen.

NTNU, NMBU, HVL, USN, MF, NHH, NMH, LDH, Steiner, Volda og KHiO har ekte undervisningsnettleserbevis. NTNU ARK1001 og EXPH0100 høst 2026 bestod dessuten kildevalg, forhåndsvisning, ett uttrykkelig aktivitetsvalg, lagring, synlig undervisning, omlasting og identisk gjentatt import uten at alle grupper ble antatt. Det har også tretten TP-/TimeEdit-utvalg: UiT INF-0101, UiB INF100, OsloMet DAPE1400, Nord FIN5002, Innlandet PSY1009, UiS BST120, UiO IN1000, UiA IS-100, HiØ ITF10219, NIH IDR107 og HiMolde IBE110, IBE430 og IBE160 høst 2026. De tre HiMolde-emnene bestod samme direkte lagrede-emneflyt med stabile hendelses- og kildeidentiteter ved gjentakelse. Den faktiske IT 2026-programflyten sendte i tillegg de eksakte emnekodene til undervisningssøket, hentet kildeobjektene `IBE110¤1`, `IBE430¤1` og `IBE160¤1`, lagret ett uttrykkelig aktivitetsvalg per emne og viste alle tre i state og kalender etter omlasting. Full programimport ble ikke gjentatt; duplikat-/identitetskontrollen ved gjentakelse ligger i de tre direkte live-sakene. Dette bekrefter prøvene, ikke alle emner eller personlig gruppetilhørighet. NIH brukte den offisielt annonserte anonyme inngangen `/nih/web/nih/`, kildeobjekt 25097.10 og en ICS med 26 hendelser; kildevalg, forhåndsvisning, uttrykkelig aktivitetsvalg, lagring, omlasting og gjentatt import bestod. Sámi DUL-1001 ga **sju rå, men null gyldige** hendelser: to uten tittel og fem med lik heldagsstart/slutt. Dette er en synlig kildebegrensning, ikke verifisert undervisning. Felles TP har offentlig semester-/emneliste og iCalendar-lesing; bekreftet ustabile eksport-ID-er normaliseres uten å endre ekte UID-er. Endret rom, slutt eller beskrivelse bevarer identitet; endret start/navn krever kontroll, og gamle økter fjernes ikke automatisk. Publiseringsflagg for eksamensdato, klokke og rom håndheves; en sekundlang vurderingsmarkør blir informasjon, ikke påstått undervisningsvarighet eller frist.

Institusjonskalenderen støtter Plandisc som kapasitetsfri informasjon, HØFY og Gestalt som eksplisitte samlinger, FIH som kildevalgte klassekalendere, Ansgar som faktisk uketimeplan-PDF, og PHS som eksamens-/innleveringsoversikter. PHS VTODO-frister utenfor valgt semester utelates; uklare dato-/ukedagsrader beholdes synlig. Alle nye rader er uvalgt. Gjentakelse bevarer tidligere bekreftet emnekobling. Plandisc, HØFY samlingsdag, Gestalt helg, PHS blandet eksamen/frist/info, FIH og Ansgar har faktiske nettleserbevis. Kristianias offentlig lenkede TimeEdit bestod også ekte nettleseraksept 19. september med PGR102: 49 gyldige av 58 rå aktiviteter; ni ugyldige varigheter varsles. [Verifikasjonsoversikten](VERIFICATION.md#omfang-og-hvordan-resultatene-skal-leses) forklarer avgrensningen mellom faktiske kildeprøver og syntetiske kontroller.

**Daterte kildebegrensninger.** NLA og KRUS offentlig lenket TimeEdit svarte HTTP 412 i de daterte prøvene. NIHs tidligere 412 gjaldt rotadressen; den offisielle siden annonserer to konkrete anonyme innganger, og `/nih/web/nih/ri1Q4.html` løste undervisningsrestkravet som beskrevet over. HiMolde-avviket er løst ved å følge den offisielle klientens komplette anonyme bootstrap: appside, institusjonsdata, sesjon og deretter `/himolde/ws/timeplan/?type=course&id[]=KODE¤TERMIN&sem=26h`, med midlertidige cookies bare i én forespørselslokal beholder. En live-kontroll 25. september ga IBE110 26, IBE430 13 og IBE160 32 gyldige oppføringer. Null-lange vurderingsmarkører utelates uten oppdiktet varighet. AHOs semesterliste ga 404 og FHS' ga 401; årsakene er fortsatt ukjente. DMMH og VID dokumenterer Feide også for undersøkt emne-/klassesøk. BI viser til studentportal, ONH til Qybele og HFDK til personlig Googlekalender; studentens egen fil/abonnementslenke er et separat alternativ. HLT nyeste offentlige semesterplan er vår 2026 med datoer og antall timer, uten klokkeslett. NBI publisert kortlenke svarte HTTP 401 én gang med ukjent årsak. BAS/LIMPI, NSKI, HGUt og NHFH har ingen egnet konkret undervisningskalender i de faktisk undersøkte inngangene: generell dagsrytme, gamle samlingsbeskrivelser og rekrutteringsmøter telles ikke som undervisning. Noroff har offentlig studiestart med bare starttid. PHS offentlig eksamen er implementert, mens undervisningsfeed ikke er funnet i studentinngangen. Skrivekunst har ett 60-poengsårsstudium uten navngitte formelle underemner og en tom undersøkt kalenderperiode september 2026–februar 2027. Ekko står uten nettside i NOKUT-inventaret og er senere registrert slettet hos Brønnøysundregistrene.

**Campus, grupper og personlig timeplan.** De fire åpne campusfeltene er avklart uten å trekke campus fra romnavn eller hovedadresse: UiB, DMMH og Volda står `N`, mens historiske Ekko står `Ø`. De 19 åpne gruppefeltene er fordelt etter faktisk kilde: HFDK/NHFH `A`; FHS/NLA/KRUS/NBI `M`; AHO/NIH/HiMolde `N`; og BAS/HLT/PHS/Barratt Due/Ekko/HGUt/LIMPI/Noroff/NSKI/Skrivekunst `Ø`. For personlig timeplan skiller appen nå mellom 25 dokumenterte innloggingskrevende institusjonskilder (`A`) og 24 avgrensede undersøkelser uten egnet anonym personlig kilde (`Ø`). En offentlig emne-/gruppeplan kan fortsatt settes sammen lokalt fra studentens bekreftede valg, men omtales ikke som institusjonens private personlige timeplan. Studentens egen kalenderfil eller abonnementslenke er fortsatt et separat alternativ.

**Programimportens ene institusjonsrestkrav.** AHO-restkravet er løst med offisielle studieplansider og verifisert anonym transport. Ekko har ingen gjeldende selvstendig program-/kullkatalog etter den dokumenterte fusjonen med ONH; historisk Ekko-import krever et offisielt arkiv eller studentens dokument. De tidligere 403-observasjonene for Nord, UiA, UiO, Molde, NIH og HiØ er erstattet av HTTP 200-kontroller og implementerte adaptere. Skrivekunstakademiets faktiske struktur er implementert uten kunstige underemner. Manuell registrering og dokumentimport er fortsatt alternativer og telles ikke som direkte institusjonsintegrasjon.

**Historisk status 20. september 2026 ved `354a9ab9`.** På denne versjonen stod T3, manglende kildefelt og historisk Ekko-import åpne. Offentlige fixturer gir regresjonsgrunnlag. [Verifikasjonen](VERIFICATION.md) oppgir daterte nettleser- og serverkontroller, med nyeste status 20. november øverst.

Den strømlinjeformede importen endrer ikke institusjonsdekningen i tabellen. Den gjenbruker allerede støttede offentlige undervisningskilder: bare ett unikt, eksakt emnekodetreff kan forberedes automatisk, mens nummererte eller mangelfullt identifiserte grupper forblir eksplisitte studentvalg. Lagrede serievalg, utelatelser og nye ventende grupper er kildeavgrenset og beholdes ved oppdatering.

- **T3 / full nasjonal dekning.** Satt på pause 20. september. Per 20. november er nasjonal dekning fortsatt en visjon utenfor V1. [V1-avgrensningen](../brief.md)
- **Manglende kildefelt.** Status gjelder hver rad i den daterte matrisen. Et felt kan oppdateres når en egnet offentlig kilde eller studentens uttrykkelig valgte data dokumenterer det.
- **Ekko.** Historisk kildebehov ved 20. september-kontrollen. Historisk import kan bruke et offisielt program-/kullarkiv eller et studentdokument med synlig kilde. Ekko ligger utenfor avtalt V1 per 20. november.

## Historisk materiale

Detaljerte mellomrapporter, lokale råresultater og tidligere statusvurderinger er tatt ut av gjeldende leveranse. De finnes fortsatt i Git-historikken ved commit `1a39aaf450c3ff4a59908fd8caba9de10230b9a6`. Rårapporter og skjermbilder under lokale `artifacts/`-mapper var ignorerte arbeidsfiler og er ikke nødvendige for å bygge eller kontrollere appen. Tabellen og begrensningene ovenfor, versjonerte testfixturer, kildekoden og [VERIFICATION.md](VERIFICATION.md) er det gjeldende grunnlaget.
