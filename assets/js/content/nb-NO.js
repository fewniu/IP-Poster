/* IP Poster hjelp — Norsk bokmål (Norge) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["nb-NO"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Søk i hjelpen…",
    searchEmpty: "Ingen samsvarende emner",
    tocTitle: "Innhold",
    langSearchPlaceholder: "Søk etter språk…",
    themeLight: "Bytt til lys modus",
    themeDark: "Bytt til mørk modus",
    onThisPage: "På denne siden",
    prev: "Forrige",
    next: "Neste",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Del 1 · Komme i gang",
      items: [
        {
          id: "intro", title: "Hva denne programvaren gjør",
          blocks: [
            { html: `<p class="lead">IP Poster er et bærbart Windows-verktøy som etter en tidsplan sjekker denne datamaskinens offentlige IPv4-adresse og sender deg en e-post når som helst adressen endres. Det kan også overvåke adressene til hvert lokale nettverkskort (LAN / IPv6).</p>` },
            { html: `<p>Det er utformet for hjemmebredbånd med en dynamisk IP, ekstern tilgang (Ekstern skrivebord, NAS, SSH) og DDNS-scenarier der et fast vertsnavn peker på en skiftende adresse. Det finnes ingen server og ingen konto: alt kjører lokalt på maskinen din. Du kan bruke det som et vanlig skrivebordsprogram, eller aktivere den valgfrie "bakgrunnsovervåkings-tjenesten" i Innstillinger så den starter med å overvåke og sende e-post ved oppstart, selv før noen logger på.</p>` },
            { note: "tip", title: "Kjører helt på PC-en din", body: "De eneste utgående forbindelsene går til postkassen du konfigurerer og til Microsoft Store for lisensiering. Ingenting annet." },
          ],
        },
        {
          id: "install", title: "Installering og første kjøring",
          blocks: [
            { html: `<p>IP Poster består av en enkelt kjørbar fil pluss en <code>lang</code>-mappe og en skrivbar <code>config</code>-mappe. Du kan få det på to måter:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installer det som enhver annen Store-app; lisensieringen håndteres automatisk.</li>
                <li><strong>Bærbar kopi</strong> — pakk ut mappen et sted du kan skrive, og kjør <code>IPPoster.exe</code>. Ingen installasjon er nødvendig.</li>
              </ul>` },
            { html: `<p>Ved første oppstart sjekker programvaren en enkelt forekomst, laster inn språkpakken din og begynner å overvåke etter omtrent fem sekunder. Den første kontrollen registrerer bare en grunnlinje; ingen e-post sendes før adressen faktisk endres (med mindre du aktiverer alternativet for grunnlinje-e-post).</p>` },
            { note: "warn", title: "Unngå beskyttede mapper", body: "Hvis du plasserer den bærbare versjonen under <code>C:\\Program Files</code> eller et annet beskyttet sted, kan en vanlig bruker ikke skrive til <code>config</code>-mappen. Legg den et sted du kan skrive, for eksempel <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Overvåk-fanen ved første kjøring, som allerede viser gjeldende offentlig IP og lokale nettverkskort." },
          ],
        },
        {
          id: "quickstart", title: "Rask start (3 minutter)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Åpne Innstillinger</strong> og fyll inn SMTP-serveren, kontoen, app-passordet, avsenderen og mottakerne.</li>
              <li><strong>Klikk på “Send test”</strong> for å bekrefte at du faktisk mottar e-post.</li>
              <li><strong>Angi sjekkintervallet</strong> (minutter) og klikk på “Lagre”.</li>
              <li><strong>Gå tilbake til Overvåk-fanen</strong> og vent på den første automatiske kontrollen.</li>
            </ol>` },
            { note: "info", title: "Grunnlinje først", body: "Den første vellykkede kontrollen setter bare grunnlinjen. Bare reelle endringer oppretter en historikkrad og utløser en e-post." },
          ],
        },
        {
          id: "configure-mail", title: "Konfigurer postkassen din",
          blocks: [
            { html: `<p>De fleste leverandører trenger bare forhåndsinnstillingen. Velg leverandøren din, så fylles serveren, porten og sikkerhetsmodusen ut for deg.</p>` },
            { img: "settings.png", cap: "Innstillinger-fanen: SMTP-server, overvåkingsalternativer og overvåking av lokalt IP." },
            { html: `<table>
              <thead><tr><th>Felt</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td>E-postleverandør</td><td>En forhåndsinnstilling som fyller inn server, port og sikkerhet. Velg “Egendefinert” for å angi dem manuelt.</td></tr>
                <tr><td>Server</td><td>SMTP-verten, f.eks. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Vanligvis 465 (SSL/TLS) eller 587 (STARTTLS).</td></tr>
                <tr><td>Sikkerhet</td><td>SSL/TLS 465, STARTTLS 587 eller ukryptert 25.</td></tr>
                <tr><td>Konto</td><td>Den fullstendige postkasseadressen din, f.eks. <code>name@qq.com</code>.</td></tr>
                <tr><td>Passord / app-kode</td><td>Det appspesifikke passordet (autorisasjonskoden), ikke innloggingspassordet ditt.</td></tr>
                <tr><td>Avsender</td><td>Fra-adressen. La stå tom for å bruke kontoens adresse.</td></tr>
                <tr><td>Mottakere</td><td>En eller flere adresser, atskilt med semikolon.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App-koder, ikke passord", body: "QQ, 163, Gmail, Outlook og de fleste leverandører krever et appspesifikt passord som genereres i leverandørens webinnstillinger. Se «Få et app-passord» nedenfor." },
          ],
        },
        {
          id: "test-mail", title: "Send en teste-post",
          blocks: [
            { html: `<p>Klikk på <strong>Send test</strong> på Innstillinger-fanen. Programvaren utfører et reelt oppslag av offentlig IP og en skanning av lokale nettverkskort, og sender deretter en melding i det samme enhetlige formatet som brukes for endringsvarsler. En suksessdialog betyr at SMTP-innstillingene dine er riktige.</p>` },
            { note: "info", title: "Samme format som ekte e-post", body: "Teste-posten viser gjeldende klokkeslett, vertsnavn, årsak, detaljer om offentlig IP og den fullstendige listen over lokale nettverkskort, slik at du kan forhåndsvise nøyaktig hvordan et ekte varsel ser ut." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Del 2 · Referanse",
      items: [
        {
          id: "ref-monitor", title: "Overvåk-fanen (hovedvindu)",
          blocks: [
            { html: `<p>Overvåk-fanen er hovedskjermen. Den viser gjeldende offentlig IP, de lokale nettverkskortene og IP-endringshistorikken.</p>` },
            { img: "main-monitor.png", cap: "Overvåk-fanen." },
            { html: `<h3>Kortet Offentlig IP</h3>
              <ul>
                <li><strong>Gjeldende offentlig IP</strong> — den sist oppdagede utgående IPv4-adressen, med en statusmerking (Overvåkes / Pauset / Kontrolleres / Tjeneste overvåker).</li>
                <li><strong>Lokalt nettverk</strong> — den primære LAN-IPv4-en til denne maskinen, f.eks. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — den globale IPv6-adressen hvis en slik er tilgjengelig, ellers et notat om at bare en link-lokal adresse ble funnet.</li>
              </ul>
              <h3>Knapper</h3>
              <ul>
                <li><strong>Kontroller nå</strong> — kjør en kontroll umiddelbart uten å vente på intervallet.</li>
                <li><strong>Pause / Fortsett</strong> — stopp eller start automatiske kontroller på nytt; tidtakeren er suspendert mens den er pauset.</li>
                <li><strong>IPv6-test</strong> — kjør en engangskontroll av IPv6-tilkobling/deteksjon.</li>
              </ul>
              <h3>Statuslinje</h3>
              <p>Viser siste kontrolltid, nedtellingen til neste kontroll og gjeldende intervall, f.eks. <em>Neste kontroll: 59:54 (hvert 60. min)</em>. Hvis bakgrunnstjenesten kjører, noteres at overvåkning er overgitt til tjenesten.</p>
              <h3>Øverste merkelinje</h3>
              <p>Den øverste gradientbanneren har en "Om"-tekstlenke til høyre; klikk på den for å åpne Om-dialogboksen. Statuspillen ved siden av viser om overvåkning er aktiv.</p>` },
            { html: `<h3>Lokale nettverkstilkoblinger</h3>
              <p>En tabell over aktive, internetkompatible, ikke-virtuelle nettverkskort: navn, IPv4 og IPv6. Virtuelle nettverkskort (VPN, Hyper-V, VMware, VirtualBox, loopback) ekskluderes automatisk. Hvert kontrollresultat skrives også til loggen for lokale nettverkskort.</p>` },
            { html: `<h3>IP-endringshistorikk</h3>
              <p>En rad per reell endring: kontrolltid, gammel IP, ny IP og e-poststatus. Høyreklikk på en rad for å kopiere IP-en, sende det varselet på nytt eller slette alle oppføringer.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Innstillinger-fanen",
          blocks: [
            { img: "settings.png", cap: "Innstillinger-fanen." },
            { html: `<h3>SMTP-e-postserver</h3>
              <p>Innebygde forhåndsinnstillinger: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Å velge en forhåndsinnstilling fyller inn server, port og sikkerhet; velg “Egendefinert” for å angi dem manuelt. Et tips under feltene minner deg på hvordan du får app-koden for den valgte leverandøren.</p>
              <h3>Overvåking</h3>
              <table>
                <thead><tr><th>Innstilling</th><th>Betydning</th></tr></thead>
                <tbody>
                  <tr><td>Språk</td><td>Grensesnittspråk. Enhver <code>.ini</code>-pakke i <code>lang</code>-mappen vises her.</td></tr>
                  <tr><td>Sjekkintervall (minutter)</td><td>Hvor ofte den offentlige IP-en kontrolleres. Standard 60.</td></tr>
                  <tr><td>Tilkoblingstidsavbrudd (sekunder)</td><td>Tidsavbrudd per kilde. Minimum 3, standard 10.</td></tr>
                  <tr><td>Enhetsnavn</td><td>Et navn for denne maskinen, vist i meldings-e-poster for å skille flere PC-er.</td></tr>
                  <tr><td>Start med Windows</td><td>Registrerer programmet for automatisk start for gjeldende bruker.</td></tr>
                  <tr><td>Minimer til skuffen ved lukking</td><td>Lukking av vinduet skjuler det til varslingsområdet i stedet for å avslutte.</td></tr>
                  <tr><td>Varsle ved IP-endring</td><td>Vis en skuff-boble når IP-en endres.</td></tr>
                  <tr><td>Send grunnlinje-e-post ved første kjøring</td><td>Når det ennå ikke finnes noen historikk, send én grunnlinjemelding.</td></tr>
                </tbody>
              </table>
              <h3>Overvåking av lokalt IP</h3>
              <table>
                <thead><tr><th>Innstilling</th><th>Betydning</th></tr></thead>
                <tbody>
                  <tr><td>Aktiver e-post ved lokal IP-endring</td><td>Sender også e-post når et lokalt nettverkskorts adresse endres. Nettverkskortinfo vises alltid på hovedskjermen uavhengig av dette alternativet.</td></tr>
                  <tr><td>Foretrekk offentlig IPv4 (ikke-privat)</td><td>Ved valg av "lokal IPv4", foretrekk en offentlig (ikke-RFC1918) adresse hvis en slik finnes.</td></tr>
                </tbody>
              </table>
              <h3>Bakgrunnsovervåkingstjeneste</h3>
              <p>Å aktivere "Aktiver bakgrunnsovervåkingstjeneste (kjører ved oppstart, ingen pålogging nødvendig)" installerer en tjeneste som kjører som SYSTEM og starter overvåking/sending ved oppstart, før noen logger på. Se delen "Bakgrunnsovervåkingstjeneste".</p>` },
            { html: `<h3>Knapper</h3>
              <ul>
                <li><strong>Lagre</strong> — validerer og skriver konfigurasjonen til <code>config\\config.json</code>.</li>
                <li><strong>Send test</strong> — sender en testmelding med gjeldende innstillinger (lagrer først).</li>
                <li><strong>Åpne datamappen</strong> — åpner den innebygde mappeleseren for <code>config</code>.</li>
                <li><strong>Aktiver lokalt IPv6</strong> — guidet IPv6-aktivering, krever administratorrettigheter.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Varslings-e-post",
          blocks: [
            { html: `<p>Alle varsler — offentlig IP-endring, lokal nettverksendring og testepost — deler ett enhetlig format:</p>
              <ol>
                <li><strong>Tid</strong> og <strong>vertsnavn</strong>.</li>
                <li><strong>Endringsårsak</strong> (offentlig IP endret / lokalt nettverkskort endret / test).</li>
                <li><strong>Detaljer om offentlig IP</strong> — IPv4 og, hvis tilgjengelig, IPv6 med deteksjonskilden.</li>
                <li><strong>Liste over lokale nettverkskort</strong> — hvert aktive nettverkskort med IPv4/IPv6-en sin.</li>
              </ol>` },
            { note: "info", title: "Bare reelle endringer sender e-post", body: "Et mislykket oppslag eller en uendret adresse sender ikke en endrings-e-post. Feil logges i stedet og vises på statuslinjen." },
            { note: "tip", title: "Fornyelsespåminnelse", body: "Etter at abonnementet utløper, sender appen en fornyelsespåminnelse i stedet for IP-endringsmails; fornyelse gjenoppretter normale endringsvarsler." },
          ],
        },
        {
          id: "ref-history", title: "Historikk og datafiler",
          blocks: [
            { html: `<table>
              <thead><tr><th>Sti</th><th>Formål</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Alle innstillinger. Passord krypteres med Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-endringshistorikk (standardgrense 500 rader).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Kjøringslogg, deteksjonsfeil, kildefeil.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturerte øyeblikksbilder av nettverkskort, ett per kontroll.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Det innebygde datamappevinduet (Åpne datamappen)." },
            { note: "warn", title: "Passordet er knyttet til denne datamaskinen", body: "Passord krypteres med DPAPI for gjeldende bruker. Etter flytting til en annen PC må du angi app-koden på nytt; den gamle krypterte verdien kan ikke dekrypteres andre steder." },
          ],
        },
        {
          id: "ref-tray", title: "Skuff-ikon og meny",
          blocks: [
            { html: `<p>Lukking av vinduet (med «minimer til skuffen» på) skjuler det til varslingsområdet. Venstreklikk på skuff-ikonet for å gjenopprette vinduet.</p>
              <p>Høyreklikk åpner skuff-menyen. Det å åpne menyen løfter eller gjenoppretter <strong>ikke</strong> hovedvinduet med vilje.</p>
              <ul>
                <li><strong>Vis hovedvindu</strong> — gjenopprett vinduet.</li>
                <li><strong>Kontroller nå</strong> — kjør én kontroll.</li>
                <li><strong>Pause / Fortsett</strong> — veksle automatisk kontroll.</li>
                <li><strong>Start med Windows</strong> — merket status gjenspeiler gjeldende innstilling.</li>
                <li><strong>Hjelp / Brukerveiledning</strong> — bytt til innebygd Hjelp-fane.</li>
                <li><strong>Om</strong> — versjon, datamappe, lisensstatus, intervall, mottakere, SMTP-server og listen over deteksjonskilder.</li>
                <li><strong>Abonnér / Kjøp…</strong> — åpne abonnementssiden i Microsoft Store.</li>
                <li><strong>Bakgrunnstjeneste</strong> — merket betyr at tjenesten kjører; klikk for å starte/stoppe.</li>
                <li><strong>Avslutt</strong> — avslutt programmet fullstendig.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Skuff-menyen ved høyreklikk.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Om-dialogboksen",
          blocks: [
            { html: `<p>Du kan åpne Om-dialogboksen fra to steder: "Om"-tekstlenken til høyre i den øverste merkebanneren, eller skuff-menyen → Om; begge gjør det samme.</p>
              <p>Dialogboksen viser versjonen, design- og kodekreditter, datamappen, loggmappen, sjekkintervallet, konfigurerte mottakere og SMTP-server samt den ordnede listen over IP-deteksjonskilder, og den nåværende <strong>lisensstatusen</strong> (prøve / dager igjen / snart utløpt / abonnert / utløpt). Kildene prøves i rekkefølge, og den første vellykkede IPv4-en brukes.</p>` },
            { img: "about-new.png", cap: "Om-dialogboksen med lisensstatus og listen over deteksjonskilder.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Bakgrunnsovervåkingstjeneste",
          blocks: [
            { html: `<p>Som standard er appen et vanlig skrivebordsprogram: den overvåker bare mens du er logget på og den kjører. Hvis du vil at den skal overvåke rett ved oppstart, uten at noen logger på (f.eks. en server som starter om utovervåkET), aktiver "Aktiver bakgrunnsovervåkingstjeneste" i Innstillinger.</p>
              <ul>
                <li>Når aktivert, installerer appen en tjeneste som kjører som SYSTEM og starter automatisk ved oppstart.</li>
                <li>Mens tjenesten kjører, utfører tjenesten de periodiske sjekkene og sender e-post; GUI-en viser bare status og innstillinger, og merket sier "Tjeneste overvåker".</li>
                <li>Når tjenesten stopper, tar GUI-en over overvåkningen automatisk.</li>
                <li>Aktivere/deaktivere tjenesten krever administratorrettigheter (UAC-prompt).</li>
              </ul>` },
            { note: "warn", title: "Deler én konfigurasjonsfil", body: "Tjenesten og GUI-en leser samme <code>config\\config.json</code>. Fyll ut og lagre SMTP, intervall og andre innstillinger før du aktiverer tjenesten." },
            { note: "info", title: "Veksle også fra skuffen", body: "Elementet 'Bakgrunnsovervåkingstjeneste' i skuff-høyreklikkmenyen starter/stopper også tjenesten; dets merke viser om den kjører." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-støtte",
          blocks: [
            { html: `<p>Automatisk endringsovervåking dekker bare den utgående offentlige <strong>IPv4</strong>-en. Programvaren detekterer også maskinens globale IPv6-adresse og viser den på hovedkortet og i varsler. Knappen «IPv6-test» kjører en engangskontroll, og «Aktiver lokalt IPv6» veileder deg gjennom å aktivere IPv6 med administratorrettigheter (starter på nytt forhøyet og rapporterer resultatet).</p>` },
            { note: "info", title: "Ruterstøtte fortsatt nødvendig", body: "Det er ikke nok å aktivere IPv6 på PC-en; ruteren/ISP-en må også levere IPv6. Bak carrier-grade NAT forblir innkommende tilkoblinger umulige." },
          ],
        },
        {
          id: "ref-language", title: "Språkpakker",
          blocks: [
            { html: `<p>Grensesnittet er fullstendig lokalisert gjennom <code>.ini</code>-pakker i <code>lang</code>-mappen (<code>key=value</code>, UTF-8). Klikk på globusknappen for å bytte språk; valget lagres og brukes umiddelbart. For å legge til et språk, slipp en ny <code>&lt;locale&gt;.ini</code>-fil i <code>lang</code>; den vises i listen ved neste oppstart.</p>` },
            { note: "tip", title: "Manglende nøkler faller tilbake", body: "Hvis en pakke mangler en nøkkel, faller programvaren tilbake på den innebygde engelske teksten (eller viser selve nøkkelen), slik at en delvis oversettelse fortsatt fungerer." },
          ],
        },
        {
          id: "ref-license", title: "Prøveperiode og abonnement",
          blocks: [
            { html: `<p>IP Poster kan prøves gratis i <strong>30 dager</strong> med alle funksjoner aktivert. Etter prøveperioden koster det <strong>1,99 US-dollar per år</strong>, fakturert gjennom <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Prøveperiode</strong> — 30 dager, full funksjonalitet.</li>
                <li><strong>Abonnement</strong> — 1,99 US$/år via Microsoft Store. Lisensieringen følger Microsoft-kontoen din, så reinstallasjon eller flytting til en annen PC med samme konto gjenoppretter det automatisk.</li>
                <li><strong>Etter utløp</strong> — nye IP-endringsmails stopper og en fornyelsespåminnelse sendes i stedet; fornyelse gjenoppretter alle meldinger.</li>
                <li><strong>Status</strong> — programvaren sjekker abonnementsstatusen gjennom Microsoft Store ved oppstart; du kan også se den i Om-dialogboksen.</li>
              </ul>` },
            { note: "info", title: "Se dager igjen i Om", body: "Om-dialogboksen viser prøvedager igjen, en snart-utløpt-advarsel eller abonnert status. Etter utløp, forny via Store ved hjelp av Abonnér-posten i skuff-menyen eller Om-dialogboksen." },
            { note: "warn", title: "Administrer fakturering i Store", body: "Kjøp, fornyelse, kansellering og refusjoner håndteres av Microsoft Store. Abonnements- og betalingsregler følger Storens vilkår." },
          ],
        },
        {
          id: "ref-faq", title: "Feilsøking / FAQ",
          blocks: [
            { faq: [
              { q: "Ingen e-post kommer frem", a: "Sjekk SMTP-serveren, porten og sikkerhetsmodusen, og forsikre deg om at du bruker et appspesifikt passord, ikke innloggingspassordet ditt. Bruk «Send test» for å se den nøyaktige feilen. Sjekk også søppelpostmappen." },
              { q: "App-kode avvises", a: "De fleste leverandører krever et appspesifikt passord (autorisasjonskode) som genereres i leverandørens webinnstillinger. QQ og 163 krever også at SMTP-tjenesten er aktivert." },
              { q: "Deteksjon av offentlig IP feiler", a: "Alle deteksjonskilder kan være utilgjengelige. Sjekk internettforbindelsen og brannmuren din. Kildene prøves i rekkefølge; Om-dialogboksen viser dem." },
              { q: "Uleselig kinesisk i grensesnittet", a: "Prosjektet kompileres med /utf-8. Hvis du endrer og bygger det på nytt selv, behold den kompilatorinnstillingen." },
              { q: "«Åpne datamappen» gjør ingenting", a: "Programmet bruker et innebygd mappevindu i stedet for Explorer. Hvis Explorer selv er ødelagt, start det på nytt eller start datamaskinen på nytt." },
              { q: "Språklisten ser ufullstendig ut", a: "Språknedtrekksmenyen har nå en rullefelt; rull for å se alle pakkene. Bruk søkefeltet øverst på denne siden for å finne emner på tvers av språk." },
              { q: "Fikk et varsel uten en reell endring", a: "Overvåking av lokale nettverkskort er atskilt fra overvåking av offentlig IP. Hvis det er aktivert, utløser en endring av en LAN/IPv6-adresse også et varsel." },
              { q: "Gammel konfigurasjon åpnes ikke etter PC-byte", a: "Passord er DPAPI-kryptert for den opprinnelige brukeren. Angi app-koden på nytt på den nye maskinen; resten av innstillingene er bærbare." },
              { q: "Kan det overvåke uten at appen er åpen?", a: "Ja. Aktiver bakgrunnsovervåkingstjenesten i Innstillinger; den kjører som SYSTEM ved oppstart og overvåker/sender e-post uten at noen logger på. Aktivering krever administratorrettigheter (UAC)." },
              { q: "Hva vises når tjenesten kjører?", a: "Statusmerket sier 'Tjeneste overvåker' og angir at overvåking er overgitt til bakgrunnstjenesten; GUI-en viser bare status og innstillinger." },
              { q: "Hvor er Om i hovedvinduet?", a: "Den øverste merkebanneren har en 'Om'-tekstlenke til høyre; skuff-menyen har også et Om-element." },
              { q: "Kan jeg fortsatt bruke det etter at prøveperioden utløper?", a: "Etter utløp stopper nye IP-endringsmails og en fornyelsespåminnelse sendes i stedet. Fornyelse i Microsoft Store gjenoppretter alle meldinger. Om-dialogboksen viser dager igjen og abonnementsstatus." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Del 3 · Juridisk",
      items: [
        {
          id: "disclaimer", title: "Ansvarsfraskrivelse",
          blocks: [
            { html: `<h3>Levert «som den er»</h3>
              <p>Programvaren leveres «som den er», uten noen uttrykkelig eller underforstått garanti om egnethet, pålitelighet, feilfrihet eller egnethet for et bestemt formål.</p>
              <h3>Bruk på egen risiko</h3>
              <p>Du forstår og samtykker i at du bruker programvaren på egen risiko. I den utstrekning loven tillater, er utvikleren ikke ansvarlig for noe direkte eller indirekte tap, inkludert men ikke begrenset til datatap, driftsavbrudd, enhetsskade eller tapte eller feilaktige IP-endringsvarsler, som oppstår som følge av bruken av eller manglende evne til å bruke programvaren.</p>
              <h3>Ikke for produksjonsalarmer</h3>
              <p>Dette er et bekvemmelighetsverktøy for dynamiske IP-scenarier. Stol ikke på det som det eneste alarmmekanismen for produksjons- eller sikkerhetskritiske systemer.</p>
              <h3>Abonnement</h3>
              <p>Et abonnement gir en lisens til å bruke programvaren. Det er ikke et løfte om overvåkingsresultater eller tjenestetilgjengelighet. Fakturering, fornyelse og refusjoner utføres av Microsoft Store under sine egne vilkår.</p>` },
          ],
        },
        {
          id: "privacy", title: "Personvernpolicy",
          blocks: [
            { html: `<p>Denne applikasjonen kjører helt på din egen datamaskin og laster ikke opp innstillinger, logger eller deteksjonsresultater til noen server. Den kobler til internett bare når:</p>
              <ol>
                <li><strong>Leser offentlig IP</strong> — forespørsler sendes til IP-oppslagstjenester for å hente din offentlige adresse; som ved enhver nettleserforespørsel kan tjenesten se IP-adressen din. Kildene kan endres i <code>config.json</code>.</li>
                <li><strong>Postkassen du konfigurerer</strong> — varslings-e-poster (offentlig IP, informasjon om lokale nettverkskort) sendes bare til mottakerne du angir, gjennom SMTP-serveren du angir.</li>
                <li><strong>Microsoft Store</strong> — standard Store-kommunikasjon for lisensiering og fakturering av abonnementet.</li>
              </ol>
              <p>Alle deteksjonsresultater, innstillinger og logger lagres i IPPoster-datamappen (åpnes fra Innstillinger). Ingenting lastes opp noe annet sted. Det finnes ingen telemetri, analyser eller reklame.</p>` },
            { note: "tip", title: "Du har kontrollen", body: "Slett datamappen for å fjerne alle lokale data. Fordi ingenting lagres eksternt, etterlater avinstallering ingen serverkopi." },
          ],
        },
      ],
    },
  ],
};