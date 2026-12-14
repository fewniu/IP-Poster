/* IP Poster hjælp — Dansk (Danmark) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["da-DK"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Søg i hjælpen…",
    searchEmpty: "Ingen matchende emner",
    tocTitle: "Indhold",
    langSearchPlaceholder: "Søg sprog…",
    themeLight: "Skift til lys tilstand",
    themeDark: "Skift til mørk tilstand",
    onThisPage: "På denne side",
    prev: "Forrige",
    next: "Næste",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Del 1 · Kom i gang",
      items: [
        {
          id: "intro", title: "Hvad denne software gør",
          blocks: [
            { html: `<p class="lead">IP Poster er et bærbart Windows-værktøj, der efter en tidsplan kontrollerer denne computers offentlige IPv4-adresse og sender dig en e-mail, hver gang adressen ændres. Det kan også overvåge adresserne på hvert lokalt netværkskort (LAN / IPv6).</p>` },
            { html: `<p>Det er designet til hjemmebredbånd med en dynamisk IP, fjernadgang (Fjernskrivebord, NAS, SSH) og DDNS-scenarier, hvor et fast værtsnavn peger på en skiftende adresse. Der er ingen server og ingen konto: alt kører lokalt på din maskine. Du kan bruge det som et normalt skrivebordsprogram, eller aktivere den valgfrie "baggrundsovervågnings-tjeneste" i Indstillinger, så den starter med at overvåge og sende mail ved opstart, endnu før nogen logger ind.</p>` },
            { note: "tip", title: "Kører helt på din pc", body: "De eneste udgående forbindelser går til den postkasse, du konfigurerer, og til Microsoft Store til licensering. Ikke andet." },
          ],
        },
        {
          id: "install", title: "Installation og første kørsel",
          blocks: [
            { html: `<p>IP Poster er en enkelt eksekverbar fil plus en <code>lang</code>-mappe og en skrivbar <code>config</code>-mappe. Du kan få det på to måder:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installér det som enhver anden Store-app; licenseringen håndteres automatisk.</li>
                <li><strong>Bærbar kopi</strong> — pak mappen ud et sted, hvor du kan skrive, og kør <code>IPPoster.exe</code>. Ingen installation er nødvendig.</li>
              </ul>` },
            { html: `<p>Ved første start kontrollerer softwaren en enkelt forekomst, indlæser dit sprogpakke og begynder at overvåge efter cirka fem sekunder. Den første kontrol registrerer kun en basislinje; der sendes ingen e-mail, før adressen faktisk ændres (medmindre du aktiverer indstillingen for basislinje-e-mail).</p>` },
            { note: "warn", title: "Undgå beskyttede mapper", body: "Hvis du placerer den bærbare version under <code>C:\\Program Files</code> eller et andet beskyttet sted, kan en normal bruger ikke skrive til <code>config</code>-mappen. Læg den et sted, hvor der kan skrives, f.eks. <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Fanen Overvåg ved første kørsel, som allerede viser den aktuelle offentlige IP og lokale netværkskort." },
          ],
        },
        {
          id: "quickstart", title: "Hurtig start (3 minutter)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Åbn Indstillinger</strong> og udfyld SMTP-serveren, kontoen, app-adgangskoden, afsenderen og modtagerne.</li>
              <li><strong>Klik på “Send test”</strong> for at bekræfte, at du faktisk modtager mail.</li>
              <li><strong>Angiv kontrolintervallet</strong> (minutter) og klik på “Gem”.</li>
              <li><strong>Vend tilbage til fanen Overvåg</strong> og vent på den første automatiske kontrol.</li>
            </ol>` },
            { note: "info", title: "Basislinje først", body: "Den første vellykkede kontrol angiver kun basislinjen. Kun reelle ændringer opretter en historikrække og udløser en e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Konfigurer din postkasse",
          blocks: [
            { html: `<p>De fleste udbydere har kun brug for forudindstillingen. Vælg din udbyder, så udfyldes serveren, porten og sikkerhedstilstanden for dig.</p>` },
            { img: "settings.png", cap: "Fanen Indstillinger: SMTP-server, overvågningsindstillinger og overvågning af lokalt IP." },
            { html: `<table>
              <thead><tr><th>Felt</th><th>Betydning</th></tr></thead>
              <tbody>
                <tr><td>Mailudbyder</td><td>En forudindstilling, der udfylder server, port og sikkerhed. Vælg “Brugerdefineret” for at angive dem manuelt.</td></tr>
                <tr><td>Server</td><td>SMTP-værten, f.eks. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Normalt 465 (SSL/TLS) eller 587 (STARTTLS).</td></tr>
                <tr><td>Sikkerhed</td><td>SSL/TLS 465, STARTTLS 587 eller ukrypteret 25.</td></tr>
                <tr><td>Konto</td><td>Din fulde postkasseadresse, f.eks. <code>name@qq.com</code>.</td></tr>
                <tr><td>Adgangskode / appkode</td><td>Den app-specifikke adgangskode (autorisationskoden), ikke din loginadgangskode.</td></tr>
                <tr><td>Afsender</td><td>Fra-adressen. Lad den være tom for at bruge kontoens adresse.</td></tr>
                <tr><td>Modtagere</td><td>En eller flere adresser, adskilt med semikolon.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Appkoder, ikke adgangskoder", body: "QQ, 163, Gmail, Outlook og de fleste udbydere kræver en app-specifik adgangskode, der genereres i udbyderens webindstillinger. Se “Få en appadgangskode” nedenfor." },
          ],
        },
        {
          id: "test-mail", title: "Send en testmail",
          blocks: [
            { html: `<p>Klik på <strong>Send test</strong> på fanen Indstillinger. Softwaren udfører et reelt opslag af offentlig IP og en scanning af lokale netværkskort og sender derefter en besked i det samme ensartede format, der bruges til ændringsmeddelelser. En dialogboks for succes betyder, at dine SMTP-indstillinger er korrekte.</p>` },
            { note: "info", title: "Samme format som rigtig mail", body: "Testmailen viser det aktuelle klokkeslæt, værtsnavn, årsag, detaljer om offentlig IP og den fulde liste over lokale netværkskort, så du kan forhåndsvise præcis, hvordan en rigtig meddelelse ser ud." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Del 2 · Reference",
      items: [
        {
          id: "ref-monitor", title: "Fanen Overvåg (hovedvindue)",
          blocks: [
            { html: `<p>Fanen Overvåg er hovedskærmen. Den viser den aktuelle offentlige IP, de lokale netværkskort og IP-ændringshistorikken.</p>` },
            { img: "main-monitor.png", cap: "Fanen Overvåg." },
            { html: `<h3>Kortet Offentlig IP</h3>
              <ul>
                <li><strong>Aktuel offentlig IP</strong> — den senest detekterede udgående IPv4-adresse med et statusmærke (Overvåges / Pauset / Kontrolleres / Tjeneste overvåger).</li>
                <li><strong>Lokalt netværk</strong> — den primære LAN-IPv4 på denne maskine, f.eks. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — den globale IPv6-adresse, hvis en sådan er tilgængelig, ellers en note om, at kun en link-lokal adresse blev fundet.</li>
              </ul>
              <h3>Knapper</h3>
              <ul>
                <li><strong>Kontrollér nu</strong> — kør en kontrol straks uden at vente på intervallet.</li>
                <li><strong>Pause / Genoptag</strong> — stop eller genstart automatiske kontroller; timeren suspenderes, mens den er pauset.</li>
                <li><strong>IPv6-test</strong> — kør en engangskontrol af IPv6-forbindelse/detektering.</li>
              </ul>
              <h3>Statuslinje</h3>
              <p>Viser den sidste kontroltid, nedtællingen til næste kontrol og det aktuelle interval, f.eks. <em>Næste kontrol: 59:54 (hver 60. min)</em>. Hvis baggrundstjenesten kører, noteres det, at overvågning er overgivet til tjenesten.</p>
              <h3>Øverste mærkelinje</h3>
              <p>Den øverste gradient-banner har et "Om"-tekstlink til højre; klik på det for at åbne dialogboksen Om. Statuspillen ved siden af viser, om overvågning er aktiv.</p>` },
            { html: `<h3>Lokale netværksforbindelser</h3>
              <p>En tabel over aktive, internetkompatible, ikke-virtuelle netværkskort: navn, IPv4 og IPv6. Virtuelle netværkskort (VPN, Hyper-V, VMware, VirtualBox, loopback) udelukkes automatisk. Hvert kontrolresultat skrives også til loggen for lokale netværkskort.</p>` },
            { html: `<h3>IP-ændringshistorik</h3>
              <p>En række pr. reel ændring: kontroltid, gammel IP, ny IP og mailstatus. Højreklik på en række for at kopiere IP-adressen, gensende den meddelelse eller rydde alle poster.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Fanen Indstillinger",
          blocks: [
            { img: "settings.png", cap: "Fanen Indstillinger." },
            { html: `<h3>SMTP-mailserver</h3>
              <p>Indbyggede forudindstillinger: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. At vælge en forudindstilling udfylder server, port og sikkerhed; vælg “Brugerdefineret” for at angive dem manuelt. Et tip under felterne minder dig om, hvordan du får appkoden til den valgte udbyder.</p>
              <h3>Overvågning</h3>
              <table>
                <thead><tr><th>Indstilling</th><th>Betydning</th></tr></thead>
                <tbody>
                  <tr><td>Sprog</td><td>Grænsefladesprog. Enhver <code>.ini</code>-pakke i <code>lang</code>-mappen vises her.</td></tr>
                  <tr><td>Kontrolinterval (minutter)</td><td>Hvor ofte den offentlige IP kontrolleres. Standard 60.</td></tr>
                  <tr><td>Forbindelsestimeout (sekunder)</td><td>Timeout pr. kilde. Minimum 3, standard 10.</td></tr>
                  <tr><td>Enhedsnavn</td><td>Et navn til denne maskine, vist i meddelelse-e-mails for at skelne flere pc'er.</td></tr>
                  <tr><td>Start med Windows</td><td>Registrerer programmet til automatisk start for den aktuelle bruger.</td></tr>
                  <tr><td>Minimér til systembakken ved lukning</td><td>Lukning af vinduet skjuler det i meddelelsesområdet i stedet for at afslutte.</td></tr>
                  <tr><td>Giv besked ved IP-ændring</td><td>Vis en systembakkeboble, når IP-adressen ændres.</td></tr>
                  <tr><td>Send basislinjemail ved første kørsel</td><td>Når der endnu ikke er nogen historik, send en basislinjebesked.</td></tr>
                </tbody>
              </table>
              <h3>Overvågning af lokalt IP</h3>
              <table>
                <thead><tr><th>Indstilling</th><th>Betydning</th></tr></thead>
                <tbody>
                  <tr><td>Aktiver e-mail ved lokal IP-ændring</td><td>Sender også mail, når et lokalt netværkskorts adresse ændres. Netværkskortinfo vises altid på hovedskærmen uanset denne indstilling.</td></tr>
                  <tr><td>Foretræk offentlig IPv4 (ikke-privat)</td><td>Ved valg af "lokal IPv4", foretræk en offentlig (ikke-RFC1918) adresse, hvis en sådan findes.</td></tr>
                </tbody>
              </table>
              <h3>Baggrundsovervågnings-tjeneste</h3>
              <p>At aktivere "Aktivér baggrundsovervågnings-tjeneste (kører ved opstart, ingen login nødvendig)" installerer en tjeneste, der kører som SYSTEM og starter overvågning/sending ved opstart, før nogen logger ind. Se afsnittet "Baggrundsovervågnings-tjeneste".</p>` },
            { html: `<h3>Knapper</h3>
              <ul>
                <li><strong>Gem</strong> — validerer og skriver konfigurationen til <code>config\\config.json</code>.</li>
                <li><strong>Send test</strong> — sender en testbesked med de aktuelle indstillinger (gemmer først).</li>
                <li><strong>Åbn datamappe</strong> — åbner den indbyggede mappebrowser til <code>config</code>.</li>
                <li><strong>Aktiver lokalt IPv6</strong> — guidet IPv6-aktivering, kræver administratorrettigheder.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Meddelelses-e-mail",
          blocks: [
            { html: `<p>Alle meddelelser — offentlig IP-ændring, lokal netværksændring og testmail — deler et ensartet format:</p>
              <ol>
                <li><strong>Tid</strong> og <strong>værtsnavn</strong>.</li>
                <li><strong>Ændringsårsag</strong> (offentlig IP ændret / lokalt netværkskort ændret / test).</li>
                <li><strong>Detaljer om offentlig IP</strong> — IPv4 og, hvis tilgængelig, IPv6 med detekteringskilden.</li>
                <li><strong>Liste over lokale netværkskort</strong> — hvert aktivt netværkskort med dets IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Kun reelle ændringer sender mail", body: "En mislykket opslag eller en uændret adresse sender ikke en ændrings-e-mail. Fejl logges i stedet og vises på statuslinjen." },
            { note: "tip", title: "Fornyelsespåmindelse", body: "Efter abonnementet udløber, sender app'en en fornyelsespåmindelse i stedet for IP-ændringsmails; fornyelse genopliver normale ændringsmeddelelser." },
          ],
        },
        {
          id: "ref-history", title: "Historik og datafiler",
          blocks: [
            { html: `<table>
              <thead><tr><th>Sti</th><th>Formål</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Alle indstillinger. Adgangskoder krypteres med Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-ændringshistorik (standardgrænse 500 rækker).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Kørselslog, detekteringsfejl, kildefejl.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturerede øjebliksbilleder af netværkskort, et pr. kontrol.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Det indbyggede vindue til datamappen (Åbn datamappe)." },
            { note: "warn", title: "Adgangskoden er bundet til denne computer", body: "Adgangskoder krypteres med DPAPI for den aktuelle bruger. Efter flytning til en anden pc skal du angive appkoden igen; den gamle krypterede værdi kan ikke dekrypteres andre steder." },
          ],
        },
        {
          id: "ref-tray", title: "Systembakkeikon og menu",
          blocks: [
            { html: `<p>Lukning af vinduet (med “minimér til systembakken” til) skjuler det i meddelelsesområdet. Venstre-klik på systembakkeikonet for at gendanne vinduet.</p>
              <p>Højre-klik åbner systembakkemenuen. Det at åbne menuen løfter eller gendanner <strong>ikke</strong> hovedvinduet med vilje.</p>
              <ul>
                <li><strong>Vis hovedvindue</strong> — gendan vinduet.</li>
                <li><strong>Kontrollér nu</strong> — kør en kontrol.</li>
                <li><strong>Pause / Genoptag</strong> — skift automatisk kontrol.</li>
                <li><strong>Start med Windows</strong> — afkrydset status afspejler den aktuelle indstilling.</li>
                <li><strong>Hjælp / Brugervejledning</strong> — skift til det indbyggede Hjælp-faneblad.</li>
                <li><strong>Om</strong> — version, datamappe, licensstatus, interval, modtagere, SMTP-server og listen over detekteringskilder.</li>
                <li><strong>Abonnér / Køb…</strong> — åbn abonnementsiden i Microsoft Store.</li>
                <li><strong>Baggrundstjeneste</strong> — afkrydset betyder, at tjenesten kører; klik for at starte/stoppe.</li>
                <li><strong>Afslut</strong> — afslut programmet helt.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Systembakkemenuen ved højre-klik.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialogboksen Om",
          blocks: [
            { html: `<p>Du kan åbne dialogboksen Om fra to steder: "Om"-tekstlinket til højre i den øverste mærkebanner, eller systembakkemenuen → Om; begge gør det samme.</p>
              <p>Dialogboksen viser versionen, design- og kodekreditter, datamappen, logmappen, kontrolintervallet, konfigurerede modtagere og SMTP-server samt den ordnede liste over IP-detekteringskilder, og den aktuelle <strong>licensstatus</strong> (prøve / dage tilbage / snart udløbet / abonnement / udløbet). Kilderne afprøves i rækkefølge, og den første vellykkede IPv4 bruges.</p>` },
            { img: "about-new.png", cap: "Dialogboksen Om med licensstatus og listen over detekteringskilder.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Baggrundsovervågnings-tjeneste",
          blocks: [
            { html: `<p>Standardmæssigt er app'en et normalt skrivebordsprogram: den overvåger kun, mens du er logget ind, og den kører. Hvis du vil have den til at overvåge lige ved opstart, uden nogen logger ind (f.eks. en server, der genstarter uden overvågning), skal du aktivere "Aktivér baggrundsovervågnings-tjeneste" i Indstillinger.</p>
              <ul>
                <li>Når aktiveret, installerer app'en en tjeneste, der kører som SYSTEM og starter automatisk ved opstart.</li>
                <li>Mens tjenesten kører, udfører tjenesten de periodiske kontroller og sender mail; GUI'en viser kun status og indstillinger, og badge'et læser "Tjeneste overvåger".</li>
                <li>Når tjenesten stopper, overtar GUI'en overvågningen automatisk.</li>
                <li>Aktivere/deaktivere tjenesten kræver administratorrettigheder (UAC-prompt).</li>
              </ul>` },
            { note: "warn", title: "Deler én konfigurationsfil", body: "Tjenesten og GUI'en læser den samme <code>config\\config.json</code>. Udfyld og gem SMTP, interval og andre indstillinger, før du aktiverer tjenesten." },
            { note: "info", title: "Skift også fra systembakken", body: "Elementet 'Baggrundsovervågnings-tjeneste' i systembakke-højreklikmenuen starter/stopper også tjenesten; dets afkrydsning viser, om den kører." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-understøttelse",
          blocks: [
            { html: `<p>Automatisk ændringsovervågning dækker kun den udgående offentlige <strong>IPv4</strong>. Softwaren detekterer også maskinens globale IPv6-adresse og viser den på hovedkortet og i meddelelser. Knappen “IPv6-test” kører en engangskontrol, og “Aktiver lokalt IPv6” guider dig gennem aktivering af IPv6 med administratorrettigheder (genstarter forhøjet og rapporterer resultatet).</p>` },
            { note: "info", title: "Routerunderstøttelse er stadig nødvendig", body: "Det er ikke nok at aktivere IPv6 på pc'en; din router/ISP skal også levere IPv6. Bag carrier-grade NAT forbliver indgående forbindelser umulige." },
          ],
        },
        {
          id: "ref-language", title: "Sprogpakker",
          blocks: [
            { html: `<p>Grænsefladen er fuldt lokaliseret gennem <code>.ini</code>-pakker i <code>lang</code>-mappen (<code>key=value</code>, UTF-8). Klik på globusknappen for at skifte sprog; valget gemmes og anvendes med det samme. For at tilføje et sprog, læg en ny <code>&lt;locale&gt;.ini</code>-fil i <code>lang</code>; den vises på listen ved næste start.</p>` },
            { note: "tip", title: "Manglende nøgler falder tilbage", body: "Hvis en pakke mangler en nøgle, falder softwaren tilbage på den indbyggede engelske tekst (eller viser selve nøglen), så en delvis oversættelse stadig virker." },
          ],
        },
        {
          id: "ref-license", title: "Prøveperiode og abonnement",
          blocks: [
            { html: `<p>IP Poster kan prøves gratis i <strong>30 dage</strong> med alle funktioner aktiveret. Efter prøveperioden koster det <strong>1,99 US-dollar om året</strong>, faktureret via <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Prøveperiode</strong> — 30 dage, fuld funktionalitet.</li>
                <li><strong>Abonnement</strong> — 1,99 US$/år via Microsoft Store. Licenseringen følger din Microsoft-konto, så geninstallation eller flytning til en anden pc med den samme konto gendanner det automatisk.</li>
                <li><strong>Efter udløb</strong> — nye IP-ændringsmails stopper og en fornyelsespåmindelse sendes i stedet; fornyelse genopliver alle meddelelser.</li>
                <li><strong>Status</strong> — softwaren kontrollerer abonnementsstatusen via Microsoft Store ved start; du kan også se den i dialogboksen Om.</li>
              </ul>` },
            { note: "info", title: "Se dage tilbage i Om", body: "Dialogboksen Om viser prøvedage tilbage, en snart-udløber-advarsel eller abonnementsstatus. Efter udløb, forny via Store ved hjælp af Abonnér-punktet i systembakkemenuen eller dialogboksen Om." },
            { note: "warn", title: "Administrér fakturering i Store", body: "Køb, fornyelse, annullering og refunderinger håndteres af Microsoft Store. Abonnements- og betalingsregler følger Storens vilkår." },
          ],
        },
        {
          id: "ref-faq", title: "Fejlfinding / FAQ",
          blocks: [
            { faq: [
              { q: "Der kommer ingen e-mail", a: "Kontrollér SMTP-serveren, porten og sikkerhedstilstanden, og sørg for, at du bruger en app-specifik adgangskode, ikke din loginadgangskode. Brug “Send test” til at se den nøjagtige fejl. Kontrollér også spam-mappen." },
              { q: "Appkode afvises", a: "De fleste udbydere kræver en app-specifik adgangskode (autorisationskode), der genereres i udbyderens webindstillinger. QQ og 163 kræver også, at SMTP-tjenesten er aktiveret." },
              { q: "Detektering af offentlig IP fejler", a: "Alle detekteringskilder kan være utilgængelige. Kontrollér din internetforbindelse og firewall. Kilderne afprøves i rækkefølge; dialogboksen Om viser dem." },
              { q: "Uforståelig kinesisk i grænsefladen", a: "Projektet kompileres med /utf-8. Hvis du selv ændrer og genopbygger det, så behold den kompilatorindstilling." },
              { q: "“Åbn datamappe” gør ingenting", a: "Programmet bruger et indbygget mappevindue i stedet for Explorer. Hvis Explorer selv er i stykker, genstart det eller genstart computeren." },
              { q: "Sproglisten ser ufuldstændig ud", a: "Sprogrullelisten har nu en rullebjælke; rul for at se alle pakker. Brug søgefeltet øverst på denne side til at finde emner på tværs af sprog." },
              { q: "Fik en meddelelse uden en reel ændring", a: "Overvågning af lokale netværkskort er adskilt fra overvågning af offentlig IP. Hvis det er aktiveret, udløser en ændring af en LAN/IPv6-adresse også en meddelelse." },
              { q: "Gammel konfiguration åbner ikke efter pc-skift", a: "Adgangskoder er DPAPI-krypteret for den oprindelige bruger. Angiv appkoden igen på den nye maskine; resten af indstillingerne er bærbare." },
              { q: "Kan det overvåge uden at app'en er åben?", a: "Ja. Aktiver baggrundsovervågnings-tjenesten i Indstillinger; den kører som SYSTEM ved opstart og overvåger/sender mail uden nogen logger ind. Aktivering kræver administratorrettigheder (UAC)." },
              { q: "Hvad vises, når tjenesten kører?", a: "Statusmærket læser 'Tjeneste overvåger' og noterer, at overvågning er overgivet til baggrundstjenesten; GUI'en viser kun status og indstillinger." },
              { q: "Hvor er Om i hovedvinduet?", a: "Den øverste mærkebanner har et 'Om'-tekstlink til højre; systembakkemenuen har også et Om-element." },
              { q: "Kan jeg stadig bruge det efter prøveperioden udløber?", a: "Efter udløb stopper nye IP-ændringsmails og en fornyelsespåmindelse sendes i stedet. Fornyelse i Microsoft Store genopliver alle meddelelser. Dialogboksen Om viser dage tilbage og abonnementsstatus." },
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
            { html: `<h3>Leveres “som det er”</h3>
              <p>Softwaren leveres “som det er”, uden nogen udtrykkelig eller underforstået garanti for egnethed, pålidelighed, fejlfrihed eller egnethed til et bestemt formål.</p>
              <h3>Brug på eget ansvar</h3>
              <p>Du forstår og accepterer, at du bruger softwaren på eget ansvar. I det omfang loven tillader, er udvikleren ikke ansvarlig for noget direkte eller indirekte tab, herunder men ikke begrænset til datatab, driftsafbrydelse, enhedsskade eller mislykkedes eller forkerte IP-ændringsmeddelelser, der opstår som følge af brugen af eller manglende evne til at bruge softwaren.</p>
              <h3>Ikke til produktionsalarmer</h3>
              <p>Dette er et bekvemmelighedsværktøj til dynamiske IP-scenarier. Stol ikke på det som den eneste alarmmekanisme for produktion- eller sikkerhedskritiske systemer.</p>
              <h3>Abonnement</h3>
              <p>Et abonnement giver en licens til at bruge softwaren. Det er ikke et løfte om overvågningsresultater eller tjenestetilgængelighed. Fakturering, fornyelse og refunderinger udføres af Microsoft Store under sine egne vilkår.</p>` },
          ],
        },
        {
          id: "privacy", title: "Privatlivspolitik",
          blocks: [
            { html: `<p>Denne applikation kører helt på din egen computer og uploader ingen indstillinger, logfiler eller detekteringsresultater til nogen server. Den går kun online når:</p>
              <ol>
                <li><strong>Læser din offentlige IP</strong> — der sendes anmodninger til IP-opslagstjenester for at hente din offentlige adresse; som ved enhver webanmodning kan tjenesten se din IP-adresse. Kilderne kan ændres i <code>config.json</code>.</li>
                <li><strong>Den postkasse, du konfigurerer</strong> — meddelelses-e-mails (offentlig IP, info om lokale netværkskort) sendes kun til de modtagere, du angiver, via den SMTP-server, du angiver.</li>
                <li><strong>Microsoft Store</strong> — standard Store-kommunikation til licensering og fakturering af abonnementet.</li>
              </ol>
              <p>Alle detekteringsresultater, indstillinger og logfiler gemmes i IPPoster-datamappen (åbnes fra Indstillinger). Intet uploades andre steder. Der er ingen telemetri, analyser eller reklamer.</p>` },
            { note: "tip", title: "Du har kontrollen", body: "Slet datamappen for at fjerne alle lokale data. Fordi intet gemmes eksternt, efterlader afinstallation af programmet ingen serverkopi." },
          ],
        },
      ],
    },
  ],
};