/* IP Poster helpinhoud — Nederlands (Nederland) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["nl-NL"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Zoeken in de help…",
    searchEmpty: "Geen overeenkomende onderwerpen",
    tocTitle: "Inhoud",
    langSearchPlaceholder: "Taal zoeken…",
    themeLight: "Naar licht thema",
    themeDark: "Naar donker thema",
    onThisPage: "Op deze pagina",
    prev: "Vorige",
    next: "Volgende",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Deel 1 · Aan de slag",
      items: [
        {
          id: "intro", title: "Wat deze software doet",
          blocks: [
            { html: `<p class="lead">IP Poster is een draagbare Windows-tool die volgens een schema het openbare IPv4-adres van deze computer controleert en u een e-mail stuurt zodra dat adres verandert. Het kan ook de adressen van elke lokale netwerkadapter bewaken (LAN / IPv6).</p>` },
            { html: `<p>Het is bedoeld voor thuisbreedband met een dynamisch IP, externe toegang (Extern bureaublad, NAS, SSH) en DDNS-scenario's waarbij een vaste hostnaam naar een wisselend adres verwijst. Er is geen server en geen account: alles draait lokaal op uw machine. U kunt het gebruiken als een normale desktop-app, of de optionele "achtergrond-bewakingsservice" in Instellingen inschakelen zodat het bij het opstarten begint met bewaken en mailen, nog voordat iemand inlogt.</p>` },
            { note: "tip", title: "Draait volledig op uw pc", body: "De enige uitgaande verbindingen gaan naar de mailbox die u configureert en naar de Microsoft Store voor licenties. Verder niets." },
          ],
        },
        {
          id: "install", title: "Installeren en eerste start",
          blocks: [
            { html: `<p>IP Poster bestaat uit één uitvoerbaar bestand plus een <code>lang</code>-map en een beschrijfbare <code>config</code>-map. U kunt het op twee manieren verkrijgen:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installeer het zoals elke andere Store-app; licenties worden automatisch afgehandeld.</li>
                <li><strong>Draagbare kopie</strong> — pak de map ergens uit waar u kunt schrijven en voer <code>IPPoster.exe</code> uit. Er is geen installatie nodig.</li>
              </ul>` },
            { html: `<p>Bij de eerste start controleert de software op een enkele instantie, laadt uw taalpakket en begint na ongeveer vijf seconden met bewaken. De eerste controle registreert alleen een basislijn; er wordt geen e-mail gestuurd totdat het adres daadwerkelijk verandert (tenzij u de optie voor de basislijn-e-mail inschakelt).</p>` },
            { note: "warn", title: "Vermijd beveiligde mappen", body: "Als u de draagbare versie onder <code>C:\\Program Files</code> of op een andere beveiligde locatie plaatst, kan een normale gebruiker de <code>config</code>-map niet schrijven. Zet het op een beschrijfbare plek, bijvoorbeeld <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Het tabblad Bewaken bij de eerste start, dat al de huidige openbare IP en lokale adapters toont." },
          ],
        },
        {
          id: "quickstart", title: "Snel starten (3 minuten)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Open Instellingen</strong> en vul de SMTP-server, het account, het app-wachtwoord, de afzender en de ontvangers in.</li>
              <li><strong>Klik op “Test verzenden”</strong> om te bevestigen dat u daadwerkelijk mail ontvangt.</li>
              <li><strong>Stel het controle-interval</strong> (minuten) in en klik op “Opslaan”.</li>
              <li><strong>Ga terug naar het tabblad Bewaken</strong> en wacht op de eerste automatische controle.</li>
            </ol>` },
            { note: "info", title: "Eerst de basislijn", body: "De eerste geslaagde controle stelt alleen de basislijn in. Alleen echte wijzigingen maken een geschiedenisrij aan en activeren een e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Uw mailbox configureren",
          blocks: [
            { html: `<p>De meeste providers hebben alleen de voorinstelling nodig. Kies uw provider en de server, poort en beveiligingsmodus worden voor u ingevuld.</p>` },
            { img: "settings.png", cap: "Het tabblad Instellingen: SMTP-server, bewakingsopties en bewaking van het lokale IP." },
            { html: `<table>
              <thead><tr><th>Veld</th><th>Betekenis</th></tr></thead>
              <tbody>
                <tr><td>Mailprovider</td><td>Een voorinstelling die server, poort en beveiliging invult. Kies “Aangepast” om ze handmatig in te voeren.</td></tr>
                <tr><td>Server</td><td>De SMTP-host, bijv. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Poort</td><td>Meestal 465 (SSL/TLS) of 587 (STARTTLS).</td></tr>
                <tr><td>Beveiliging</td><td>SSL/TLS 465, STARTTLS 587 of onversleuteld 25.</td></tr>
                <tr><td>Account</td><td>Uw volledige mailboxadres, bijv. <code>name@qq.com</code>.</td></tr>
                <tr><td>Wachtwoord / app-code</td><td>Het app-specifieke wachtwoord (autorisatiecode), niet uw inlogwachtwoord.</td></tr>
                <tr><td>Afzender</td><td>Het Afzender-adres. Laat leeg om het accountadres te gebruiken.</td></tr>
                <tr><td>Ontvangers</td><td>Een of meer adressen, gescheiden door puntkomma's.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App-codes, geen wachtwoorden", body: "QQ, 163, Gmail, Outlook en de meeste providers vereisen een app-specifiek wachtwoord dat in de webinstellingen van de provider wordt gegenereerd. Zie “Een app-wachtwoord verkrijgen” hieronder." },
          ],
        },
        {
          id: "test-mail", title: "Een test-e-mail verzenden",
          blocks: [
            { html: `<p>Klik op het tabblad Instellingen op <strong>Test verzenden</strong>. De software voert een echte openbare-IP-opzoekactie en een lokale adapterscan uit en stuurt vervolgens een bericht in hetzelfde uniforme formaat dat voor wijzigingsmeldingen wordt gebruikt. Een succesdialoog betekent dat uw SMTP-instellingen correct zijn.</p>` },
            { note: "info", title: "Zelfde formaat als echte mail", body: "De testmail toont de huidige tijd, hostnaam, reden, openbare-IP-details en de volledige lijst met lokale adapters, zodat u precies kunt voorvertonen hoe een echte melding eruitziet." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Deel 2 · Naslag",
      items: [
        {
          id: "ref-monitor", title: "Tabblad Bewaken (hoofdvenster)",
          blocks: [
            { html: `<p>Het tabblad Bewaken is het hoofdscherm. Het toont het huidige openbare IP, de lokale netwerkadapters en de IP-wijzigingsgeschiedenis.</p>` },
            { img: "main-monitor.png", cap: "Tabblad Bewaken." },
            { html: `<h3>Kaart Openbaar IP</h3>
              <ul>
                <li><strong>Huidig openbaar IP</strong> — het laatst gedetecteerde uitgaande IPv4-adres, met een statusbadge (Bewaking / Gepauzeerd / Controleren / Service bewaking).</li>
                <li><strong>Lokaal netwerk</strong> — het primaire LAN-IPv4 van deze machine, bijv. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — het globale IPv6-adres als dat beschikbaar is, anders een melding dat alleen een link-lokaal adres is gevonden.</li>
              </ul>
              <h3>Knoppen</h3>
              <ul>
                <li><strong>Nu controleren</strong> — voer onmiddellijk een controle uit zonder te wachten op het interval.</li>
                <li><strong>Pauzeren / Hervatten</strong> — stop of herstart automatische controles; de timer wordt opgeschort tijdens pauzeren.</li>
                <li><strong>IPv6-test</strong> — voer een eenmalige IPv6-connectiviteits-/detectiecontrole uit.</li>
              </ul>
              <h3>Statusregel</h3>
              <p>Toont de laatste controletijd, de afteltijd tot de volgende controle en het huidige interval, bijv. <em>Volgende controle: 59:54 (elke 60 min)</em>. Als de achtergrondservice draait, wordt vermeld dat bewaking is overgedragen aan de service.</p>
              <h3>Bovenste merkbalk</h3>
              <p>De bovenste gradiëntbalk heeft een "Over"-tekstlink rechts; klik erop om het dialoogvenster Over te openen. De statuspil ernaast toont of bewaking actief is.</p>` },
            { html: `<h3>Lokale netwerkverbindingen</h3>
              <p>Een tabel met actieve, internetgeschikte, niet-virtuele adapters: naam, IPv4 en IPv6. Virtuele adapters (VPN, Hyper-V, VMware, VirtualBox, loopback) worden automatisch uitgesloten. Elk controleresultaat wordt ook naar het lokale adapterlogboek geschreven.</p>` },
            { html: `<h3>IP-wijzigingsgeschiedenis</h3>
              <p>Eén rij per echte wijziging: controletijd, oud IP, nieuw IP en mailstatus. Klik met de rechtermuisknop op een rij om het IP te kopiëren, die melding opnieuw te verzenden of alle records te wissen.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Tabblad Instellingen",
          blocks: [
            { img: "settings.png", cap: "Tabblad Instellingen." },
            { html: `<h3>SMTP-mailserver</h3>
              <p>Ingebouwde voorinstellingen: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Het kiezen van een voorinstelling vult server, poort en beveiliging in; kies “Aangepast” om ze handmatig in te voeren. Een hint onder de velden herinnert u eraan hoe u de app-code voor de geselecteerde provider verkrijgt.</p>
              <h3>Bewaking</h3>
              <table>
                <thead><tr><th>Instelling</th><th>Betekenis</th></tr></thead>
                <tbody>
                  <tr><td>Taal</td><td>Interfacetaal. Elk <code>.ini</code>-pakket in de <code>lang</code>-map verschijnt hier.</td></tr>
                  <tr><td>Controle-interval (minuten)</td><td>Hoe vaak het openbare IP wordt gecontroleerd. Standaard 60.</td></tr>
                  <tr><td>Verbindingstime-out (seconden)</td><td>Time-out per bron. Minimum 3, standaard 10.</td></tr>
                  <tr><td>Apparaatnaam</td><td>Een naam voor deze machine, getoond in meldings-e-mails om meerdere pc's te onderscheiden.</td></tr>
                  <tr><td>Starten met Windows</td><td>Registreert het programma voor automatisch starten voor de huidige gebruiker.</td></tr>
                  <tr><td>Minimaliseren naar systeemvak bij sluiten</td><td>Het sluiten van het venster verbergt het naar het meldingsgebied in plaats van af te sluiten.</td></tr>
                  <tr><td>Melden bij IP-wijziging</td><td>Toont een systeemvakballon wanneer het IP verandert.</td></tr>
                  <tr><td>Basislijnmail verzenden bij eerste start</td><td>Wanneer er nog geen geschiedenis is, één basislijnbericht verzenden.</td></tr>
                </tbody>
              </table>
              <h3>Bewaking van het lokale IP</h3>
              <table>
                <thead><tr><th>Instelling</th><th>Betekenis</th></tr></thead>
                <tbody>
                  <tr><td>E-mail bij lokale IP-wijziging inschakelen</td><td>E-mailt ook wanneer een lokaal adapteradres verandert. Adapterinfo wordt altijd op het hoofdscherm getoond, ongeacht deze optie.</td></tr>
                  <tr><td>Openbaar IPv4 verkiezen (niet-privaat)</td><td>Kies bij het selecteren van het "lokale IPv4" een openbaar (niet-RFC1918) adres als dat bestaat.</td></tr>
                </tbody>
              </table>
              <h3>Achtergrond-bewakingsservice</h3>
              <p>Het inschakelen van "Achtergrond-bewakingsservice inschakelen (draait bij opstart, geen inlog nodig)" installeert een service die als SYSTEM draait en bij opstart begint met bewaken/mailen, voordat iemand inlogt. Zie de sectie "Achtergrond-bewakingsservice".</p>` },
            { html: `<h3>Knoppen</h3>
              <ul>
                <li><strong>Opslaan</strong> — valideert en schrijft de configuratie naar <code>config\\config.json</code>.</li>
                <li><strong>Test verzenden</strong> — verzendt een testbericht met de huidige instellingen (slaat eerst op).</li>
                <li><strong>Gegevensmap openen</strong> — opent de ingebouwde mappenbrowser voor <code>config</code>.</li>
                <li><strong>Lokaal IPv6 inschakelen</strong> — begeleide IPv6-inschakeling, vereist beheerdersrechten.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Meldingse-mail",
          blocks: [
            { html: `<p>Alle meldingen — openbare IP-wijziging, lokale netwerkwijziging en testmail — delen één uniform formaat:</p>
              <ol>
                <li><strong>Tijd</strong> en <strong>hostnaam</strong>.</li>
                <li><strong>Wijzigingsreden</strong> (openbaar IP gewijzigd / lokaal adapter gewijzigd / test).</li>
                <li><strong>Openbare-IP-details</strong> — IPv4 en, indien beschikbaar, IPv6 met de detectiebron.</li>
                <li><strong>Lijst met lokale netwerkadapters</strong> — elke actieve adapter met zijn IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Alleen echte wijzigingen sturen mail", body: "Een mislukte opzoeking of een ongewijzigd adres stuurt geen wijzigings-e-mail. Fouten worden in plaats daarvan gelogd en in de statusregel getoond." },
            { note: "tip", title: "Verlengingsherinnering", body: "Na afloop van het abonnement stuurt de app een verlengingsherinnering in plaats van IP-wijzigingsmails; verlengen herstelt normale wijzigingsmeldingen." },
          ],
        },
        {
          id: "ref-history", title: "Geschiedenis en gegevensbestanden",
          blocks: [
            { html: `<table>
              <thead><tr><th>Pad</th><th>Doel</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Alle instellingen. Wachtwoorden worden versleuteld met Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-wijzigingsgeschiedenis (standaardlimiet 500 rijen).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Uitvoerlogboek, detectiefouten, bronfouten.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Gestructureerde adaptermomentopnamen, één per controle.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Het ingebouwde venster van de gegevensmap (Gegevensmap openen)." },
            { note: "warn", title: "Het wachtwoord is aan deze computer gekoppeld", body: "Wachtwoorden worden versleuteld met DPAPI voor de huidige gebruiker. Na verplaatsing naar een andere pc moet u de app-code opnieuw invoeren; de oude versleutelde waarde kan elders niet worden ontsleuteld." },
          ],
        },
        {
          id: "ref-tray", title: "Systeemvakpictogram en menu",
          blocks: [
            { html: `<p>Het sluiten van het venster (met “minimaliseren naar systeemvak” aan) verbergt het naar het meldingsgebied. Klik met de linkermuisknop op het systeemvakpictogram om het venster te herstellen.</p>
              <p>Klik met de rechtermuisknop om het systeemvakmenu te openen. Het openen van het menu brengt het hoofdvenster bewust <strong>niet</strong> naar voren of herstelt het niet.</p>
              <ul>
                <li><strong>Hoofdvenster tonen</strong> — herstelt het venster.</li>
                <li><strong>Nu controleren</strong> — voert een controle uit.</li>
                <li><strong>Pauzeren / Hervatten</strong> — schakelt automatische controle om.</li>
                <li><strong>Starten met Windows</strong> — aangevinkte status weerspiegelt de huidige instelling.</li>
                <li><strong>Help / Gebruikershandleiding</strong> — schakelt naar het ingebouwde Help-tabblad.</li>
                <li><strong>Over</strong> — versie, gegevensmap, licentiestatus, interval, ontvangers, SMTP-server en de detectiebronnenlijst.</li>
                <li><strong>Abonneren / Kopen…</strong> — opent de abonnements pagina in de Microsoft Store.</li>
                <li><strong>Achtergrondservice</strong> — aangevinkt betekent dat de service draait; klik om te starten/stoppen.</li>
                <li><strong>Afsluiten</strong> — beëindigt het programma volledig.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Het systeemvakmenu bij rechtsklik.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialoogvenster Over",
          blocks: [
            { html: `<p>U kunt het dialoogvenster Over openen vanaf twee plekken: de "Over"-tekstlink rechts in de bovenste merkbanner, of het systeemvakmenu → Over; beide doen hetzelfde.</p>
              <p>Het dialoogvenster toont de versie, ontwerp- en codecredits, gegevensmap, logmap, controle-interval, geconfigureerde ontvangers en SMTP-server, de geordende lijst van IP-detectiebronnen, en de huidige <strong>licentiestatus</strong> (proef / dagen over / bijna verlopen / geabonneerd / verlopen). Bronnen worden in volgorde geprobeerd en de eerste geslaagde IPv4 wordt gebruikt.</p>` },
            { img: "about-new.png", cap: "Dialoogvenster Over met licentiestatus en de detectiebronnenlijst.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Achtergrond-bewakingsservice",
          blocks: [
            { html: `<p>Standaard is de app een normaal bureaubladprogramma: het bewaakt alleen terwijl u bent ingelogd en het draait. Als u wilt dat het direct bij opstart bewaakt, zonder dat iemand inlogt (bijv. een server die onbeaufsichtigd herstart), schakel "Achtergrond-bewakingsservice inschakelen" in in Instellingen.</p>
              <ul>
                <li>Bij inschakelen installeert de app een service die als SYSTEM draait en automatisch bij opstart start.</li>
                <li>Terwijl de service draait, voert de service de periodieke controles uit en stuurt mail; de GUI toont alleen status en instellingen, en de badge luidt "Service bewaking".</li>
                <li>Wanneer de service stopt, neemt de GUI de bewaking automatisch over.</li>
                <li>In-/uitschakelen van de service vereist beheerdersrechten (UAC-prompt).</li>
              </ul>` },
            { note: "warn", title: "Deelt één configuratiebestand", body: "De service en de GUI lezen hetzelfde <code>config\\config.json</code>. Vul SMTP, interval en andere instellingen in en sla ze op voordat u de service inschakelt." },
            { note: "info", title: "Ook via het systeemvak wisselbaar", body: "Het item 'Achtergrond-bewakingsservice' in het systeemvak-rechtsklikmenu start/stopt de service ook; zijn vinkje toont of hij draait." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-ondersteuning",
          blocks: [
            { html: `<p>Automatische wijzigingsbewaking dekt alleen de uitgaande openbare <strong>IPv4</strong>. De software detecteert ook het globale IPv6-adres van de machine en toont het op de hoofdkaart en in meldingen. De knop “IPv6-test” voert een eenmalige controle uit en “Lokaal IPv6 inschakelen” begeleidt u bij het inschakelen van IPv6 met beheerdersrechten (start opnieuw met verhoogde rechten en meldt het resultaat).</p>` },
            { note: "info", title: "Routerondersteuning nog steeds vereist", body: "IPv6 alleen op de pc inschakelen is niet genoeg; uw router/ISP moet ook IPv6 leveren. Achter carrier-grade NAT blijven inkomende verbindingen onmogelijk." },
          ],
        },
        {
          id: "ref-language", title: "Taalpakketten",
          blocks: [
            { html: `<p>De interface wordt volledig gelokaliseerd via <code>.ini</code>-pakketten in de <code>lang</code>-map (<code>key=value</code>, UTF-8). Klik op de globe-knop om van taal te wisselen; de keuze wordt opgeslagen en direct toegepast. Voeg een taal toe door een nieuw <code>&lt;locale&gt;.ini</code>-bestand in <code>lang</code> te plaatsen; het verschijnt bij de volgende start in de lijst.</p>` },
            { note: "tip", title: "Ontbrekende sleutels vallen terug", body: "Als een pakket een sleutel mist, valt de software terug op de ingebouwde Engelse tekst (of toont de sleutel zelf), zodat een gedeeltelijke vertaling nog steeds werkt." },
          ],
        },
        {
          id: "ref-license", title: "Proefperiode en abonnement",
          blocks: [
            { html: `<p>IP Poster is <strong>30 dagen</strong> gratis te proberen met alle functies ingeschakeld. Na de proefperiode kost het <strong>1,99 US-dollar per jaar</strong>, gefactureerd via de <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Proefperiode</strong> — 30 dagen, volledige functionaliteit.</li>
                <li><strong>Abonnement</strong> — 1,99 US$/jaar via Microsoft Store. Licenties volgen uw Microsoft-account, dus opnieuw installeren of verplaatsen naar een andere pc met hetzelfde account herstelt het automatisch.</li>
                <li><strong>Na verlopen</strong> — nieuwe IP-wijzigingsmails stoppen en een verlengingsherinnering wordt in plaats daarvan verstuurd; verlengen herstelt alle meldingen.</li>
                <li><strong>Status</strong> — de software controleert de abonnementstatus via de Microsoft Store bij het starten; u kunt het ook in het dialoogvenster Over zien.</li>
              </ul>` },
            { note: "info", title: "Dagen over in Over zien", body: "Het dialoogvenster Over toont proefdagen over, een bijna-verlopen-waarschuwing of de geabonneerde status. Na verlopen, verleng via de Store met het Abonneren-item in het systeemvakmenu of het dialoogvenster Over." },
            { note: "warn", title: "Facturatie in de Store beheren", body: "Aankoop, verlenging, annulering en terugbetalingen worden afgehandeld door de Microsoft Store. Abonnements- en betalingsregels volgen de voorwaarden van de Store." },
          ],
        },
        {
          id: "ref-faq", title: "Probleemoplossing / FAQ",
          blocks: [
            { faq: [
              { q: "Er komt geen e-mail aan", a: "Controleer de SMTP-server, poort en beveiligingsmodus en zorg dat u een app-specifiek wachtwoord gebruikt, niet uw inlogwachtwoord. Gebruik “Test verzenden” om de exacte fout te zien. Controleer ook de spammap." },
              { q: "App-code geweigerd", a: "De meeste providers vereisen een app-specifiek wachtwoord (autorisatiecode) dat in de webinstellingen van de provider wordt gegenereerd. QQ en 163 vereisen ook dat de SMTP-service is ingeschakeld." },
              { q: "Detectie van openbaar IP mislukt", a: "Mogelijk zijn alle detectiebronnen onbereikbaar. Controleer uw internetverbinding en firewall. Bronnen worden in volgorde geprobeerd; het dialoogvenster Over lijst ze op." },
              { q: "Onleesbaar Chinees in de interface", a: "Het project is gecompileerd met /utf-8. Als u het zelf wijzigt en opnieuw bouwt, behoud dan die compileroptie." },
              { q: "“Gegevensmap openen” doet niets", a: "Het programma gebruikt een ingebouwde mapvenster in plaats van Explorer. Als Explorer zelf kapot is, herstart u het of start u opnieuw." },
              { q: "Taallijst lijkt onvolledig", a: "De taalvervolgkeuzelijst heeft nu een schuifbalk; scroll om alle pakketten te zien. Gebruik het zoekvak boven aan deze pagina om onderwerpen in talen te vinden." },
              { q: "Melding zonder echte wijziging ontvangen", a: "Bewaking van lokale adapters is gescheiden van bewaking van het openbare IP. Als het is ingeschakeld, activeert een wijziging van een LAN/IPv6-adres ook een melding." },
              { q: "Oude configuratie opent niet na verhuizing van pc's", a: "Wachtwoorden zijn DPAPI-versleuteld voor de oorspronkelijke gebruiker. Voer de app-code op de nieuwe machine opnieuw in; de rest van de instellingen is draagbaar." },
              { q: "Kan het bewaken zonder de app open te hebben?", a: "Ja. Schakel de achtergrond-bewakingsservice in in Instellingen; die draait als SYSTEM bij opstart en bewaakt/mailt zonder dat iemand inlogt. Inschakelen vereist beheerdersrechten (UAC)." },
              { q: "Wat wordt getoond wanneer de service draait?", a: "De statusbadge luidt 'Service bewaking' en geeft aan dat bewaking is overgedragen aan de achtergrondservice; de GUI toont alleen status en instellingen." },
              { q: "Waar is Over in het hoofvenster?", a: "De bovenste merkbanner heeft een 'Over'-tekstlink rechts; het systeemvakmenu heeft ook een Over-item." },
              { q: "Kan ik het nog gebruiken na afloop van de proefperiode?", a: "Na afloop stoppen nieuwe IP-wijzigingsmails en er wordt een verlengingsherinnering verstuurd. Verlengen in Microsoft Store herstelt alle meldingen. Het dialoogvenster Over toont dagen over en abonnementsstatus." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Deel 3 · Juridisch",
      items: [
        {
          id: "disclaimer", title: "Vrijwaring",
          blocks: [
            { html: `<h3>Geleverd “zoals het is”</h3>
              <p>De software wordt “zoals het is” geleverd, zonder enige expliciete of impliciete garantie van geschiktheid, betrouwbaarheid, foutloosheid of geschiktheid voor een bepaald doel.</p>
              <h3>Gebruik op eigen risico</h3>
              <p>U begrijpt en stemt ermee in dat u de software op eigen risico gebruikt. Voor zover de wet dit toestaat, is de ontwikkelaar niet aansprakelijk voor enig direct of indirect verlies, inclusief maar niet beperkt tot gegevensverlies, bedrijfsonderbreking, apparaatschade of gemiste of onjuiste IP-wijzigingsmeldingen, die voortvloeien uit het gebruik van of het onvermogen om de software te gebruiken.</p>
              <h3>Niet voor productie-alerting</h3>
              <p>Dit is een gemakstool voor dynamische-IP-scenario's. Vertrouw er niet op als enig alertmechanisme voor productie- of veiligheidskritieke systemen.</p>
              <h3>Abonnement</h3>
              <p>Een abonnement verleent een licentie om de software te gebruiken. Het is geen toezegging over bewakingsresultaten of beschikbaarheid van de dienst. Facturatie, verlenging en terugbetalingen worden uitgevoerd door de Microsoft Store onder zijn eigen voorwaarden.</p>` },
          ],
        },
        {
          id: "privacy", title: "Privacybeleid",
          blocks: [
            { html: `<p>Deze toepassing draait volledig op uw eigen computer en uploadt geen instellingen, logboeken of detectieresultaten naar een server. Ze gaat alleen online voor:</p>
              <ol>
                <li><strong>Uw openbare IP lezen</strong> — er worden verzoeken naar IP-zoekservices gestuurd om uw openbare adres te verkrijgen; zoals bij elk webverzoek kan de service uw IP-adres zien. De bronnen zijn aan te passen in <code>config.json</code>.</li>
                <li><strong>De mailbox die u configureert</strong> — meldingse-mails (openbaar IP, lokale adapterinfo) worden alleen naar de door u opgegeven ontvangers gestuurd, via de SMTP-server die u invoert.</li>
                <li><strong>Microsoft Store</strong> — standaard Store-communicatie voor licenties en facturering van het abonnement.</li>
              </ol>
              <p>Alle detectieresultaten, instellingen en logboeken worden opgeslagen in de IPPoster-gegevensmap (te openen via Instellingen). Niets wordt elders geüpload. Er is geen telemetrie, analyse of reclame.</p>` },
            { note: "tip", title: "U heeft de controle", body: "Verwijder de gegevensmap om alle lokale gegevens te wissen. Omdat er niets op afstand wordt opgeslagen, laat het verwijderen van het programma geen kopie op de server achter." },
          ],
        },
      ],
    },
  ],
};