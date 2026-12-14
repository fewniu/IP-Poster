/* IP Poster hjälp — Svenska (Sverige) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["sv-SE"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Sök i hjälpen…",
    searchEmpty: "Inga matchande ämnen",
    tocTitle: "Innehåll",
    langSearchPlaceholder: "Sök språk…",
    themeLight: "Växla till ljust läge",
    themeDark: "Växla till mörkt läge",
    onThisPage: "På den här sidan",
    prev: "Föregående",
    next: "Nästa",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Del 1 · Komma igång",
      items: [
        {
          id: "intro", title: "Vad den här programvaran gör",
          blocks: [
            { html: `<p class="lead">IP Poster är ett bärbart Windows-verktyg som enligt ett schema kontrollerar den här datorns offentliga IPv4-adress och skickar dig ett e-postmeddelande närhelst den adressen ändras. Det kan också övervaka adresserna till varje lokalt nätverkskort (LAN / IPv6).</p>` },
            { html: `<p>Det är utformat för hembrettband med dynamisk IP, fjärråtkomst (Fjärrskrivbord, NAS, SSH) och DDNS-scenarier där ett fast värdnamn pekar på en föränderlig adress. Det finns ingen server och inget konto: allt körs lokalt på din dator. Du kan använda det som ett vanligt skrivbordsprogram, eller aktivera den valfria "bakgrundsövervakningstjänsten" i Inställningar så att den börjar övervaka och skicka mail vid start, även innan någon loggar in.</p>` },
            { note: "tip", title: "Körs helt på din dator", body: "De enda utgående anslutningarna går till den postlåda du konfigurerar och till Microsoft Store för licensiering. Inget annat." },
          ],
        },
        {
          id: "install", title: "Installera och första körning",
          blocks: [
            { html: `<p>IP Poster består av en enda körbar fil plus en <code>lang</code>-mapp och en skrivbar <code>config</code>-mapp. Du kan skaffa det på två sätt:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installera det som vilken Store-app som helst; licensieringen hanteras automatiskt.</li>
                <li><strong>Bärbar kopia</strong> — packa upp mappen var du än kan skriva och kör <code>IPPoster.exe</code>. Ingen installation krävs.</li>
              </ul>` },
            { html: `<p>Vid första start kontrollerar programvaran en enda instans, laddar ditt språkpaket och börjar övervaka efter ungefär fem sekunder. Den första kontrollen registrerar bara en baslinje; inget e-postmeddelande skickas förrän adressen faktiskt ändras (om du inte aktiverar alternativet för baslinje-e-post).</p>` },
            { note: "warn", title: "Undvik skyddade mappar", body: "Om du placerar den bärbara versionen under <code>C:\\Program Files</code> eller på en annan skyddad plats kan en vanlig användare inte skriva till <code>config</code>-mappen. Lägg den någonstans där du kan skriva, till exempel <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Fliken Övervaka vid första körning, som redan visar den aktuella offentliga IP:n och lokala nätverkskort." },
          ],
        },
        {
          id: "quickstart", title: "Snabbstart (3 minuter)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Öppna Inställningar</strong> och fyll i SMTP-servern, kontot, applösenordet, avsändaren och mottagarna.</li>
              <li><strong>Klicka på “Skicka test”</strong> för att bekräfta att du faktiskt får e-post.</li>
              <li><strong>Ställ in kontrollintervallet</strong> (minuter) och klicka på “Spara”.</li>
              <li><strong>Gå tillbaka till fliken Övervaka</strong> och vänta på den första automatiska kontrollen.</li>
            </ol>` },
            { note: "info", title: "Baslinje först", body: "Den första lyckade kontrollen ställer bara in baslinjen. Endast verkliga ändringar skapar en historikrad och utlöser ett e-postmeddelande." },
          ],
        },
        {
          id: "configure-mail", title: "Konfigurera din postlåda",
          blocks: [
            { html: `<p>De flesta leverantörer behöver bara förinställningen. Välj din leverantör så fylls servern, porten och säkerhetsläget i åt dig.</p>` },
            { img: "settings.png", cap: "Fliken Inställningar: SMTP-server, övervakningsalternativ och övervakning av lokalt IP." },
            { html: `<table>
              <thead><tr><th>Fält</th><th>Betydelse</th></tr></thead>
              <tbody>
                <tr><td>E-postleverantör</td><td>En förinställning som fyller i server, port och säkerhet. Välj “Anpassad” för att ange dem manuellt.</td></tr>
                <tr><td>Server</td><td>SMTP-värden, t.ex. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Vanligtvis 465 (SSL/TLS) eller 587 (STARTTLS).</td></tr>
                <tr><td>Säkerhet</td><td>SSL/TLS 465, STARTTLS 587 eller okrypterat 25.</td></tr>
                <tr><td>Konto</td><td>Din fullständiga postlådeadress, t.ex. <code>name@qq.com</code>.</td></tr>
                <tr><td>Lösenord / appkod</td><td>Det appspecifika lösenordet (auktoriseringskoden), inte ditt inloggningslösenord.</td></tr>
                <tr><td>Avsändare</td><td>Från-adressen. Lämna tom för att använda kontoadressen.</td></tr>
                <tr><td>Mottagare</td><td>En eller flera adresser, åtskilda med semikolon.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Appkoder, inte lösenord", body: "QQ, 163, Gmail, Outlook och de flesta leverantörer kräver ett appspecifikt lösenord som genereras i leverantörens webbinställningar. Se “Få ett applösenord” nedan." },
          ],
        },
        {
          id: "test-mail", title: "Skicka ett testmejl",
          blocks: [
            { html: `<p>Klicka på <strong>Skicka test</strong> på fliken Inställningar. Programvaran utför en riktig uppslagning av offentlig IP och en skanning av lokala nätverkskort och skickar sedan ett meddelande i samma enhetliga format som används för ändringsmeddelanden. En dialogruta för framgång betyder att dina SMTP-inställningar är korrekta.</p>` },
            { note: "info", title: "Samma format som riktig e-post", body: "Testmejlet visar aktuell tid, värdnamn, anledning, detaljer om offentlig IP och den fullständiga listan över lokala nätverkskort, så att du kan förhandsgranska exakt hur ett riktigt meddelande ser ut." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Del 2 · Referens",
      items: [
        {
          id: "ref-monitor", title: "Fliken Övervaka (huvudfönster)",
          blocks: [
            { html: `<p>Fliken Övervaka är huvudskärmen. Den visar den aktuella offentliga IP:n, de lokala nätverkskorten och IP-ändringshistoriken.</p>` },
            { img: "main-monitor.png", cap: "Fliken Övervaka." },
            { html: `<h3>Kortet Offentlig IP</h3>
              <ul>
                <li><strong>Aktuell offentlig IP</strong> — den senast upptäckta utgående IPv4-adressen, med en statusmärkning (Övervakas / Pausad / Kontrolleras / Tjänst övervakar).</li>
                <li><strong>Lokalt nätverk</strong> — den primära LAN-IPv4:an för den här datorn, t.ex. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — den globala IPv6-adressen om sådan finns, annars en notis om att endast en länklokal adress hittades.</li>
              </ul>
              <h3>Knappar</h3>
              <ul>
                <li><strong>Kontrollera nu</strong> — kör en kontroll omedelbart utan att vänta på intervallet.</li>
                <li><strong>Pausa / Fortsätt</strong> — stoppa eller starta om automatiska kontroller; timern hålls vilande medan den är pausad.</li>
                <li><strong>IPv6-test</strong> — kör en engångskontroll av IPv6-anslutning/detektering.</li>
              </ul>
              <h3>Statusrad</h3>
              <p>Visar senaste kontrolltiden, nedräkningen till nästa kontroll och det aktuella intervallet, t.ex. <em>Nästa kontroll: 59:54 (var 60:e min)</em>. Om bakgrundstjänsten körs, anges att övervakning har övertagits av tjänsten.</p>
              <h3>Övre varumärkesrad</h3>
              <p>Den övre gradientbannern har en "Om"-textlänk till höger; klicka på den för att öppna dialogrutan Om. Statuspillen bredvid visar om övervakning är aktiv.</p>` },
            { html: `<h3>Lokala nätverksanslutningar</h3>
              <p>En tabell över aktiva, internetkompatibla, icke-virtuella nätverkskort: namn, IPv4 och IPv6. Virtuella nätverkskort (VPN, Hyper-V, VMware, VirtualBox, loopback) exkluderas automatiskt. Varje kontrollresultat skrivs också till loggen för lokala nätverkskort.</p>` },
            { html: `<h3>IP-ändringshistorik</h3>
              <p>En rad per verklig ändring: kontrolltid, gammal IP, ny IP och e-poststatus. Högerklicka på en rad för att kopiera IP:n, skicka om det meddelandet eller rensa alla poster.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Fliken Inställningar",
          blocks: [
            { img: "settings.png", cap: "Fliken Inställningar." },
            { html: `<h3>SMTP-e-postserver</h3>
              <p>Inbyggda förinställningar: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Att välja en förinställning fyller i server, port och säkerhet; välj “Anpassad” för att ange dem manuellt. En ledtråd under fälten påminner dig om hur du skaffar appkoden för den valda leverantören.</p>
              <h3>Övervakning</h3>
              <table>
                <thead><tr><th>Inställning</th><th>Betydelse</th></tr></thead>
                <tbody>
                  <tr><td>Språk</td><td>Gränssnittsspråk. Alla <code>.ini</code>-paket i <code>lang</code>-mappen visas här.</td></tr>
                  <tr><td>Kontrollintervall (minuter)</td><td>Hur ofta den offentliga IP:n kontrolleras. Standard 60.</td></tr>
                  <tr><td>Anslutningstimeout (sekunder)</td><td>Timeout per källa. Minimum 3, standard 10.</td></tr>
                  <tr><td>Enhetsnamn</td><td>Ett namn för den här datorn, visas i meddelande-e-post för att skilja flera datorer åt.</td></tr>
                  <tr><td>Starta med Windows</td><td>Registrerar programmet för autostart för den aktuella användaren.</td></tr>
                  <tr><td>Minimera till systemfältet vid stängning</td><td>Att stänga fönstret döljer det i meddelandefältet i stället för att avsluta.</td></tr>
                  <tr><td>Meddela vid IP-ändring</td><td>Visar en systemfältssåpbubbla när IP:n ändras.</td></tr>
                  <tr><td>Skicka baslinjemejl vid första körning</td><td>När det inte finns någon historik ännu, skicka ett baslinjemeddelande.</td></tr>
                </tbody>
              </table>
              <h3>Övervakning av lokalt IP</h3>
              <table>
                <thead><tr><th>Inställning</th><th>Betydelse</th></tr></thead>
                <tbody>
                  <tr><td>Aktivera e-post vid lokal IP-ändring</td><td>Skickar även e-post när ett lokalt nätverkskorts adress ändras. Information om nätverkskort visas alltid på huvudskärmen oavsett detta alternativ.</td></tr>
                  <tr><td>Föredra offentlig IPv4 (icke-privat)</td><td>Vid val av "lokal IPv4", föredra en offentlig (icke-RFC1918) adress om sådan finns.</td></tr>
                </tbody>
              </table>
              <h3>Bakgrundsövervakningstjänst</h3>
              <p>Att aktivera "Aktivera bakgrundsövervakningstjänst (körs vid start, inget inlogg krävs)" installerar en tjänst som körs som SYSTEM och börjar övervaka/skicka vid start, innan någon loggar in. Se avsnittet "Bakgrundsövervakningstjänst".</p>` },
            { html: `<h3>Knappar</h3>
              <ul>
                <li><strong>Spara</strong> — validerar och skriver konfigurationen till <code>config\\config.json</code>.</li>
                <li><strong>Skicka test</strong> — skickar ett testmeddelande med de aktuella inställningarna (sparar först).</li>
                <li><strong>Öppna datamapp</strong> — öppnar den inbyggda mappwebbläsaren för <code>config</code>.</li>
                <li><strong>Aktivera lokalt IPv6</strong> — guidad IPv6-aktivering, kräver administratörsrättigheter.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Meddelande-e-post",
          blocks: [
            { html: `<p>Alla meddelanden — offentlig IP-ändring, lokal nätverksändring och testmejl — delar ett enhetligt format:</p>
              <ol>
                <li><strong>Tid</strong> och <strong>värdnamn</strong>.</li>
                <li><strong>Ändringsanledning</strong> (offentlig IP ändrad / lokalt nätverkskort ändrat / test).</li>
                <li><strong>Detaljer om offentlig IP</strong> — IPv4 och, om tillgängligt, IPv6 med detekteringskällan.</li>
                <li><strong>Lista över lokala nätverkskort</strong> — varje aktivt nätverkskort med dess IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Endast verkliga ändringar skickar e-post", body: "En misslyckad uppslagning eller en oförändrad adress skickar ingen ändrings-e-post. Fel loggas och visas i stället på statusraden." },
            { note: "tip", title: "Förnyelsepåminnelse", body: "Efter att prenumerationen har gått ut skickar appen en förnyelsepåminnelse istället för IP-ändringsmail; förnyelse återställer normala ändringsmeddelanden." },
          ],
        },
        {
          id: "ref-history", title: "Historik och datafiler",
          blocks: [
            { html: `<table>
              <thead><tr><th>Sökväg</th><th>Syfte</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Alla inställningar. Lösenord krypteras med Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-ändringshistorik (standardgräns 500 rader).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Körlogg, detekteringsfel, källfel.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturerade ögonblicksbilder av nätverkskort, en per kontroll.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Det inbyggda fönstret för datamapp (Öppna datamapp)." },
            { note: "warn", title: "Lösenordet är knutet till den här datorn", body: "Lösenord krypteras med DPAPI för den aktuella användaren. Efter flytt till en annan dator måste du ange appkoden igen; det gamla krypterade värdet kan inte dekrypteras någon annanstans." },
          ],
        },
        {
          id: "ref-tray", title: "Systemfältsikon och meny",
          blocks: [
            { html: `<p>Att stänga fönstret (med “minimera till systemfältet” på) döljer det i meddelandefältet. Vänsterklicka på systemfältsikonen för att återställa fönstret.</p>
              <p>Högerklick öppnar systemfältsmenyn. Att öppna menyn tar medvetet <strong>inte</strong> upp eller återställer huvudfönstret.</p>
              <ul>
                <li><strong>Visa huvudfönster</strong> — återställer fönstret.</li>
                <li><strong>Kontrollera nu</strong> — kör en kontroll.</li>
                <li><strong>Pausa / Fortsätt</strong> — växlar automatisk kontroll.</li>
                <li><strong>Starta med Windows</strong> — markerad status återspeglar den aktuella inställningen.</li>
                <li><strong>Hjälp / Användarhandbok</strong> — byt till inbyggda Hjälp-fliken.</li>
                <li><strong>Om</strong> — version, datamapp, licensstatus, intervall, mottagare, SMTP-server och listan över detekteringskällor.</li>
                <li><strong>Prenumerera / Köp…</strong> — öppna prenumerationssidan i Microsoft Store.</li>
                <li><strong>Bakgrundstjänst</strong> — markerad betyder att tjänsten körs; klicka för att starta/stoppa.</li>
                <li><strong>Avsluta</strong> — avslutar programmet helt.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Systemfältsmenyn vid högerklick.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialogrutan Om",
          blocks: [
            { html: `<p>Du kan öppna dialogrutan Om från två platser: "Om"-textlänken till höger i den övre varumärkesbannern, eller systemfältsmenyn → Om; båda gör samma sak.</p>
              <p>Dialogrutan visar versionen, design- och kodkrediteringar, datamapp, loggmapp, kontrollintervall, konfigurerade mottagare och SMTP-server samt den ordnade listan över IP-detekteringskällor, och den aktuella <strong>licensstatusen</strong> (utvärdering / dagar kvar / snart utgången / prenumerant / utgången). Källorna prövas i ordning och den första lyckade IPv4:n används.</p>` },
            { img: "about-new.png", cap: "Dialogrutan Om med licensstatus och listan över detekteringskällor.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Bakgrundsövervakningstjänst",
          blocks: [
            { html: `<p>Som standard är appen ett vanligt skrivbordsprogram: den övervakar bara medan du är inloggad och den körs. Om du vill att den övervakar direkt vid start, utan att någon loggar in (t.ex. en server som startar om obevakad), aktivera "Aktivera bakgrundsövervakningstjänst" i Inställningar.</p>
              <ul>
                <li>När aktiverad installerar appen en tjänst som körs som SYSTEM och startar automatiskt vid start.</li>
                <li>Medan tjänsten körs utför tjänsten de periodiska kontrollerna och skickar mail; GUI:n visar bara status och inställningar, och märkningen läser "Tjänst övervakar".</li>
                <li>När tjänsten stoppas tar GUI:n över övervakningen automatiskt.</li>
                <li>Aktivering/avaktivering av tjänsten kräver administratörsrättigheter (UAC-varning).</li>
              </ul>` },
            { note: "warn", title: "Delar en enda konfigurationsfil", body: "Tjänsten och GUI:n läser samma <code>config\\config.json</code>. Fyll i och spara SMTP, intervall och andra inställningar innan du aktiverar tjänsten." },
            { note: "info", title: "Växla även från systemfältet", body: "Posten 'Bakgrundsövervakningstjänst' i systemfältets högerklicksmeny startar/stoppar även tjänsten; dess kryss visar om den körs." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-stöd",
          blocks: [
            { html: `<p>Automatisk ändringsövervakning omfattar endast utgående offentlig <strong>IPv4</strong>. Programvaran detekterar också datorns globala IPv6-adress och visar den på huvudkortet och i meddelanden. Knappen “IPv6-test” kör en engångskontroll och “Aktivera lokalt IPv6” guidar dig genom att aktivera IPv6 med administratörsrättigheter (startar om med förhöjda rättigheter och rapporterar resultatet).</p>` },
            { note: "info", title: "Routerstöd krävs fortfarande", body: "Att bara aktivera IPv6 på datorn räcker inte; din router/ISP måste också tillhandahålla IPv6. Bakom carrier-grade NAT förblir inkommande anslutningar omöjliga." },
          ],
        },
        {
          id: "ref-language", title: "Språkpaket",
          blocks: [
            { html: `<p>Gränssnittet är fullständigt lokaliserat genom <code>.ini</code>-paket i <code>lang</code>-mappen (<code>key=value</code>, UTF-8). Klicka på jordglobknappen för att byta språk; valet sparas och tillämpas omedelbart. För att lägga till ett språk, släpp en ny <code>&lt;locale&gt;.ini</code>-fil i <code>lang</code>; den visas i listan vid nästa start.</p>` },
            { note: "tip", title: "Saknade nycklar faller tillbaka", body: "Om ett paket saknar en nyckel faller programvaran tillbaka på den inbyggda engelska texten (eller visar själva nyckeln), så en partiell översättning fungerar fortfarande." },
          ],
        },
        {
          id: "ref-license", title: "Utvärdering och prenumeration",
          blocks: [
            { html: `<p>IP Poster kan provas gratis i <strong>30 dagar</strong> med alla funktioner aktiverade. Efter utvärderingen kostar det <strong>1,99 US-dollar per år</strong>, fakturerat via <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Utvärdering</strong> — 30 dagar, full funktionalitet.</li>
                <li><strong>Prenumeration</strong> — 1,99 US$/år via Microsoft Store. Licensieringen följer ditt Microsoft-konto, så ominstallering eller flytt till en annan dator med samma konto återställer det automatiskt.</li>
                <li><strong>Efter utgången</strong> — nya IP-ändringsmail stoppas och en förnyelsepåminnelse skickas istället; förnyelse återställer alla meddelanden.</li>
                <li><strong>Status</strong> — programvaran kontrollerar prenumerationsstatusen via Microsoft Store vid start.</li>
              </ul>` },
            { note: "info", title: "Se dagar kvar i Om", body: "Dialogrutan Om visar utvärderingsdagar kvar, en snart-utgången-varning eller prenumerantstatus. Efter utgången, förnya via Store med Prenumerera-posten i systemfältsmenyn eller dialogrutan Om." },
            { note: "warn", title: "Hantera fakturering i Store", body: "Köp, förnyelse, avbokning och återbetalningar hanteras av Microsoft Store. Prenumerations- och betalningsregler följer Storens villkor." },
          ],
        },
        {
          id: "ref-faq", title: "Felsökning / FAQ",
          blocks: [
            { faq: [
              { q: "Inget e-postmeddelande kommer fram", a: "Kontrollera SMTP-servern, porten och säkerhetsläget, och se till att du använder ett appspecifikt lösenord, inte ditt inloggningslösenord. Använd “Skicka test” för att se det exakta felet. Kontrollera även skräppostmappen." },
              { q: "Appkod avvisas", a: "De flesta leverantörer kräver ett appspecifikt lösenord (auktoriseringskod) som genereras i leverantörens webbinställningar. QQ och 163 kräver också att SMTP-tjänsten är aktiverad." },
              { q: "Detektering av offentlig IP misslyckas", a: "Alla detekteringskällor kan vara oåtkomliga. Kontrollera din internetanslutning och brandvägg. Källorna prövas i ordning; dialogrutan Om listar dem." },
              { q: "Oläslig kinesiska i gränssnittet", a: "Projektet kompileras med /utf-8. Om du ändrar och bygger om det själv, behåll den kompilatorflaggan." },
              { q: "“Öppna datamapp” gör ingenting", a: "Programmet använder ett inbyggt mappfönster i stället för Explorer. Om Explorer själv är trasigt, starta om det eller starta om datorn." },
              { q: "Språklistan verkar ofullständig", a: "Språkrullgardinsmenyn har nu en rullningslist; rulla för att se alla paket. Använd sökrutan överst på den här sidan för att hitta ämnen på olika språk." },
              { q: "Fick ett meddelande utan en verklig ändring", a: "Övervakning av lokala nätverkskort är separat från övervakning av offentlig IP. Om den är aktiverad utlöser en ändring av en LAN/IPv6-adress också ett meddelande." },
              { q: "Gammal konfiguration öppnas inte efter byte av dator", a: "Lösenord är DPAPI-krypterade för den ursprungliga användaren. Ange appkoden igen på den nya datorn; resten av inställningarna är bärbara." },
              { q: "Kan den övervaka utan att appen är öppen?", a: "Ja. Aktivera bakgrundsövervakningstjänsten i Inställningar; den körs som SYSTEM vid start och övervakar/skickar mail utan att någon loggar in. Aktivering kräver administratörsrättigheter (UAC)." },
              { q: "Vad visas när tjänsten körs?", a: "Statusmärkningen läser 'Tjänst övervakar' och anger att övervakning har övertagits av bakgrundstjänsten; GUI:n visar bara status och inställningar." },
              { q: "Var finns Om i huvudfönstret?", a: "Den övre varumärkesbannern har en 'Om'-textlänk till höger; systemfältsmenyn har också en Om-post." },
              { q: "Kan jag fortfarande använda den efter att utvärderingen gått ut?", a: "Efter utgången stoppas nya IP-ändringsmail och en förnyelsepåminnelse skickas istället. Förnyelse i Microsoft Store återställer alla meddelanden. Dialogrutan Om visar dagar kvar och prenumerationsstatus." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Del 3 · Juridiskt",
      items: [
        {
          id: "disclaimer", title: "Ansvarsfriskrivning",
          blocks: [
            { html: `<h3>Tillhandahålls “i befintligt skick”</h3>
              <p>Programvaran tillhandahålls “i befintligt skick”, utan någon uttrycklig eller underförstådd garanti om lämplighet, tillförlitlighet, felfrihet eller lämplighet för ett särskilt ändamål.</p>
              <h3>Använd på egen risk</h3>
              <p>Du förstår och samtycker till att du använder programvaran på egen risk. I den utsträckning lagen tillåter är utvecklaren inte ansvarig för någon direkt eller indirekt förlust, inklusive men inte begränsat till dataförlust, avbrott i verksamheten, skada på enhet eller missade eller felaktiga IP-ändringsmeddelanden, som uppstår till följd av användningen av eller oförmågan att använda programvaran.</p>
              <h3>Inte för produktionslarm</h3>
              <p>Detta är ett bekvämlighetsverktyg för dynamiska IP-scenarier. Förlita dig inte på det som enda larmmekanism för produktions- eller säkerhetskritiska system.</p>
              <h3>Prenumeration</h3>
              <p>En prenumeration ger en licens att använda programvaran. Det är inte ett åtagande om övervakningsresultat eller tjänstetillgänglighet. Fakturering, förnyelse och återbetalningar utförs av Microsoft Store under dess egna villkor.</p>` },
          ],
        },
        {
          id: "privacy", title: "Integritetspolicy",
          blocks: [
            { html: `<p>Det här programmet körs helt på din egen dator och laddar inte upp inställningar, loggar eller detekteringsresultat till någon server. Det ansluter till internet endast för:</p>
              <ol>
                <li><strong>Läsa din offentliga IP</strong> — förfrågningar skickas till IP-söktjänster för att hämta din offentliga adress; som vid varje webbförfrågan kan tjänsten se din IP-adress. Källorna kan ändras i <code>config.json</code>.</li>
                <li><strong>Den postlåda du konfigurerar</strong> — meddelande-e-postmeddelanden (offentlig IP, information om lokala nätverkskort) skickas endast till de mottagare du anger, via den SMTP-server du anger.</li>
                <li><strong>Microsoft Store</strong> — standard Store-kommunikation för licensiering och fakturering av prenumerationen.</li>
              </ol>
              <p>Alla detekteringsresultat, inställningar och loggar lagras i IPPosters datamapp (öppnas från Inställningar). Inget laddas upp någon annanstans. Det finns ingen telemetri, analys eller reklam.</p>` },
            { note: "tip", title: "Du har kontrollen", body: "Ta bort datamappen för att radera alla lokala data. Eftersom inget lagras på distans lämnar avinstallationen ingen serverkopia." },
          ],
        },
      ],
    },
  ],
};