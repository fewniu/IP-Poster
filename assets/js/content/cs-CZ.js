/* IP Poster nápověda — Čeština (Česko) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["cs-CZ"] = {
  ui: {
    brand: "IP Poster", searchPlaceholder: "Hledat v nápovědě…", searchEmpty: "Žádná odpovídající témata",
    tocTitle: "Obsah", langSearchPlaceholder: "Hledat jazyk…",
    themeLight: "Přepnout na světlý režim", themeDark: "Přepnout na tmavý režim",
    onThisPage: "Na této stránce", prev: "Předchozí", next: "Další",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Část 1 · Začínáme",
      items: [
        {
          id: "intro", title: "Co tento software dělá",
          blocks: [
            { html: `<p class="lead">IP Poster je přenosný nástroj pro Windows, který podle plánu kontroluje veřejnou adresu IPv4 tohoto počítače a pošle vám e-mail, jakmile se tato adresa změní. Může také sledovat adresy každého místního síťového adaptéru (LAN / IPv6).</p>` },
            { html: `<p>Hodí se pro domácí širokopásmové připojení s dynamickou IP, vzdálený přístup (Vzdálená plocha, NAS, SSH) a scénáře DDNS, kdy pevný název hostitele ukazuje na měnící se adresu. Můžete jej používat jako běžnou aplikaci na ploše nebo v Nastavení povolit volitelnou „službu sledování na pozadí“, aby začínala sledovat a posílat poštu při spuštění systému, ještě před přihlášením uživatele.</p>` },
            { note: "tip", title: "Běží zcela na vašem PC", body: "Jediná odchozí připojení směřují do nakonfigurované poštovní schránky a do Microsoft Store kvůli licencování. Nic jiného." },
          ],
        },
        {
          id: "install", title: "Instalace a první spuštění",
          blocks: [
            { html: `<p>IP Poster tvoří jeden spustitelný soubor, složka <code>lang</code> a zapisovatelná složka <code>config</code>. Lze ho získat dvěma způsoby:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — nainstalujte jako kteroukoli aplikaci ze Storu; licencování probíhá automaticky.</li>
                <li><strong>Přenosná kopie</strong> — rozbalte složku na libovolné zapisovatelné místo a spusťte <code>IPPoster.exe</code>. Instalace není nutná.</li>
              </ul>` },
            { html: `<p>Při prvním spuštění software ověří jednu instanci, načte váš jazykový balíček a po pár sekundách začne sledovat. První kontrola pouze zaznamená výchozí hodnotu; e-mail se neposílá, dokud se adresa skutečně nezmění (pokud neaktivujete e-mail s výchozí hodnotou).</p>` },
            { note: "warn", title: "Vyhněte se chráněným složkám", body: "Pokud přenosnou verzi umístíte do <code>C:\\Program Files</code> nebo jiného chráněného místa, běžný uživatel nemůže zapisovat do složky <code>config</code>. Umístěte ji na zapisovatelné místo, např. <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Karta Sledovat při prvním spuštění, už s aktuální veřejnou IP a místními adaptéry." },
          ],
        },
        {
          id: "quickstart", title: "Rychlý start (3 minuty)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Otevřete Nastavení</strong> a vyplňte server SMTP, účet, heslo aplikace, odesílatele a příjemce.</li>
              <li><strong>Klikněte na „Odeslat test“</strong> a ověřte, že skutečně dostáváte poštu.</li>
              <li><strong>Nastavte interval kontroly</strong> (minuty) a klikněte na „Uložit“.</li>
              <li><strong>Vraťte se na kartu Sledovat</strong> a počkejte na první automatickou kontrolu.</li>
            </ol>` },
            { note: "info", title: "Nejprve výchozí hodnota", body: "První úspěšná kontrola pouze nastaví výchozí hodnotu. Jen skutečné změny vytvoří řádek v historii a vyvolají e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Nastavení poštovní schránky",
          blocks: [
            { html: `<p>U většiny poskytovatelů stačí předvolba. Vyberte poskytovatele a server, port i režim zabezpečení se vyplní za vás.</p>` },
            { img: "settings.png", cap: "Karta Nastavení: server SMTP, možnosti sledování a sledování místní IP." },
            { html: `<table>
              <thead><tr><th>Pole</th><th>Význam</th></tr></thead>
              <tbody>
                <tr><td>Poskytovatel pošty</td><td>Předvolba, která vyplní server, port a zabezpečení. Pro ruční zadání zvolte „Vlastní“.</td></tr>
                <tr><td>Server</td><td>Hostitel SMTP, např. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Obvykle 465 (SSL/TLS) nebo 587 (STARTTLS).</td></tr>
                <tr><td>Zabezpečení</td><td>SSL/TLS 465, STARTTLS 587 nebo nešifrované 25.</td></tr>
                <tr><td>Účet</td><td>Celá adresa schránky, např. <code>name@qq.com</code>.</td></tr>
                <tr><td>Heslo / kód aplikace</td><td>Heslo specifické pro aplikaci (autorizační kód), nikoli přihlašovací heslo.</td></tr>
                <tr><td>Odesílatel</td><td>Adresa Od. Nechte prázdné, aby se použila adresa účtu.</td></tr>
                <tr><td>Příjemci</td><td>Jedna nebo více adres oddělených středníkem.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Kódy aplikací, ne hesla", body: "QQ, 163, Gmail, Outlook a většina poskytovatelů vyžaduje heslo specifické pro aplikaci vytvořené ve webovém nastavení. Viz „Získání hesla aplikace“." },
          ],
        },
        {
          id: "test-mail", title: "Odeslání testovacího e-mailu",
          blocks: [
            { html: `<p>Na kartě Nastavení klikněte na <strong>Odeslat test</strong>. Software provede skutečný dotaz na veřejnou IP a sken místních adaptérů, poté odešle zprávu ve stejném jednotném formátu jako upozornění. Dialog úspěchu znamená, že je nastavení SMTP správné.</p>` },
            { note: "info", title: "Stejný formát jako skutečná pošta", body: "Testovací e-mail ukazuje čas, název hostitele, důvod, podrobnosti o veřejné IP a úplný seznam místních adaptérů, takže si prohlédnete, jak skutečné upozornění vypadá." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Část 2 · Referenční příručka",
      items: [
        {
          id: "ref-monitor", title: "Karta Sledovat (hlavní okno)",
          blocks: [
            { html: `<p>Karta Sledovat je hlavní obrazovkou. Zobrazuje aktuální veřejnou IP, místní síťové adaptéry a historii změn IP.</p>` },
            { img: "main-monitor.png", cap: "Karta Sledovat." },
            { html: `<h3>Karta veřejné IP</h3>
              <ul>
                <li><strong>Aktuální veřejná IP</strong> — poslední zjištěná odchozí adresa IPv4 se stavovým označením (Sledování / Pozastaveno / Kontrola / Sledování službou).</li>
                <li><strong>Místní síť</strong> — primární LAN IPv4 tohoto počítače, např. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — globální adresa IPv6, je-li k dispozici, jinak poznámka, že byla nalezena pouze adresa link-local.</li>
              </ul>
              <h3>Tlačítka</h3>
              <ul>
                <li><strong>Zkontrolovat nyní</strong> — provede kontrolu okamžitě, bez čekání na interval.</li>
                <li><strong>Pozastavit / Pokračovat</strong> — zastaví nebo spustí automatické kontroly; časovač se pozastaví.</li>
                <li><strong>Test IPv6</strong> — jednorázová kontrola konektivity/zjištění IPv6.</li>
              </ul>
              <h3>Řádek stavu</h3>
              <p>Zobrazuje čas poslední kontroly, odpočet do další a aktuální interval, např. <em>Další kontrola: 59:54 (každých 60 min)</em>. Pokud služba na pozadí běží, řádek uvádí, že sledování bylo předáno službě.</p>
              <h3>Horní lišta značky</h3>
              <p>Na horním pruhu s přechodem barev je vpravo textový odkaz „O aplikaci“; kliknutím otevřete dialog. Vedle něj je stavový ukazatel, který ukazuje, zda je sledování aktivní.</p>` },
            { html: `<h3>Místní síťová připojení</h3>
              <p>Tabulka aktivních, internetem dostupných a nevirtuálních adaptérů: název, IPv4 a IPv6. Virtuální adaptéry (VPN, Hyper-V, VMware, VirtualBox, loopback) jsou automaticky vyloučeny. Každý výsledek je také zapsán do protokolu místních adaptérů.</p>` },
            { html: `<h3>Historie změn IP</h3>
              <p>Jeden řádek na každou skutečnou změnu: čas kontroly, stará IP, nová IP a stav e-mailu. Pravým tlačítkem na řádek IP zkopírujete, toto upozornění odešlete znovu nebo smažete všechny záznamy.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Karta Nastavení",
          blocks: [
            { img: "settings.png", cap: "Karta Nastavení." },
            { html: `<h3>Poštovní server SMTP</h3>
              <p>Vestavěné předvolby: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Výběr předvolby vyplní server, port a zabezpečení; pro ruční zadání zvolte „Vlastní“. Nápověda pod poli připomíná, jak získat kód aplikace pro vybraného poskytovatele.</p>
              <h3>Sledování</h3>
              <table>
                <thead><tr><th>Nastavení</th><th>Význam</th></tr></thead>
                <tbody>
                  <tr><td>Jazyk</td><td>Jazyk rozhraní. Každý balíček <code>.ini</code> ve složce <code>lang</code> se zde zobrazí.</td></tr>
                  <tr><td>Interval kontroly (min)</td><td>Jak často kontrolovat veřejnou IP. Výchozí 60.</td></tr>
                  <tr><td>Časový limit připojení (s)</td><td>Časový limit požadavku na zdroj. Minimum 3, výchozí 10.</td></tr>
                  <tr><td>Název zařízení</td><td>Název pro tento počítač, zobrazovaný v e-mailech s upozorněním, abyste odlišili více počítačů.</td></tr>
                  <tr><td>Spouštět s Windows</td><td>Zaregistruje automatické spouštění pro aktuálního uživatele.</td></tr>
                  <tr><td>Minimalizovat do oznamovací oblasti při zavření</td><td>Zavřením okna se skryje do oznamovací oblasti místo ukončení.</td></tr>
                  <tr><td>Upozornit při změně IP</td><td>Při změně IP zobrazí bublinu v oznamovací oblasti.</td></tr>
                  <tr><td>Odeslat e-mail s výchozí hodnotou při prvním spuštění</td><td>Pokud ještě není historie, odešle jednu zprávu s výchozí hodnotou.</td></tr>
                </tbody>
              </table>
              <h3>Sledování místní IP</h3>
              <table>
                <thead><tr><th>Nastavení</th><th>Význam</th></tr></thead>
                <tbody>
                  <tr><td>Povolit e-mail při změně místní IP</td><td>Také pošle e-mail, když se změní adresa místního adaptéru. Informace o adaptéru se vždy zobrazují na hlavní obrazovce, bez ohledu na tuto možnost.</td></tr>
                  <tr><td>Preferovat veřejnou IPv4 (ne privátní)</td><td>Při výběru „místní IPv4“ upřednostnit veřejnou (ne RFC1918) adresu, pokud existuje.</td></tr>
                </tbody>
              </table>
              <h3>Služba sledování na pozadí</h3>
              <p>Zaškrtnutí „Povolit službu sledování na pozadí (běží při spuštění, bez přihlášení)“ nainstaluje službu, která běží jako SYSTEM a začíná sledovat a posílat poštu při spuštění systému, před přihlášením uživatele. Viz oddíl „Služba sledování na pozadí“.</p>` },
            { html: `<h3>Tlačítka</h3>
              <ul>
                <li><strong>Uložit</strong> — ověří a zapíše konfiguraci do <code>config\\config.json</code>.</li>
                <li><strong>Odeslat test</strong> — odešle testovací zprávu s aktuálním nastavením (nejdříve uloží).</li>
                <li><strong>Otevřít datovou složku</strong> — otevře vestavěný prohlížeč složek pro <code>config</code>.</li>
                <li><strong>Povolit místní IPv6</strong> — průvodce povolením IPv6, vyžaduje práva správce.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Upozornění e-mailem",
          blocks: [
            { html: `<p>Všechna upozornění — změna veřejné IP, změna místní sítě a testovací e-mail — sdílejí jednotný formát:</p>
              <ol>
                <li><strong>Čas</strong> a <strong>název zařízení</strong> (název hostitele).</li>
                <li><strong>Důvod změny</strong> (změněna veřejná IP / změněn místní adaptér / test).</li>
                <li><strong>Podrobnosti o veřejné IP</strong> — IPv4 a globální adresa IPv6 s předponou tohoto počítače, jsou-li k dispozici.</li>
                <li><strong>Seznam místních síťových adaptérů</strong> — každý aktivní adaptér s IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Skutečné změny pošlou e-mail", body: "Neúspěšný dotaz nebo nezměněná adresa neodešle e-mail o změně. Chyby se zaznamenávají a zobrazují v řádku stavu." },
            { note: "tip", title: "Připomenutí obnovení", body: "Po vypršení předplatného software posílá místo e-mailů o změně IP připomenutí o obnovení; obnovení obnoví běžná upozornění na změny." },
          ],
        },
        {
          id: "ref-history", title: "Historie a datové soubory",
          blocks: [
            { html: `<table>
              <thead><tr><th>Cesta</th><th>Účel</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Veškeré nastavení. Hesla jsou šifrována pomocí DPAPI systému Windows.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Historie změn IP (výchozí limit 500 řádků).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Provozní protokol, chyby zjišťování, chyby zdrojů.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturované snímky adaptérů, jeden za kontrolu.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Vestavěné okno datové složky (Otevřít datovou složku)." },
            { note: "warn", title: "Heslo je vázáno na tento počítač", body: "Hesla jsou šifrována DPAPI aktuálního uživatele. Po přechodu na jiný počítač musíte kód aplikace zadat znovu; starou šifrovanou hodnotu nelze jinde dešifrovat." },
          ],
        },
        {
          id: "ref-tray", title: "Ikona a nabídka v oznamovací oblasti",
          blocks: [
            { html: `<p>Při zavření okna (s aktivní „minimalizací do oznamovací oblasti“) se skryje do oznamovací oblasti. Levé kliknutí na ikonu okno obnoví.</p>
              <p>Pravé kliknutí otevře nabídku v oznamovací oblasti. Otevření nabídky hlavní okno záměrně <strong>nevynese</strong> ani neobnoví.</p>
              <ul>
                <li><strong>Zobrazit hlavní okno</strong> — obnoví okno.</li>
                <li><strong>Zkontrolovat nyní</strong> — provede kontrolu.</li>
                <li><strong>Pozastavit / Pokračovat</strong> — přepne automatickou kontrolu.</li>
                <li><strong>Spouštět s Windows</strong> — zaškrtnutý stav odráží aktuální nastavení.</li>
                <li><strong>Nápověda / Uživatelská příručka</strong> — přejde na vestavěnou kartu Nápovědy.</li>
                <li><strong>O aplikaci</strong> — verze, datová složka, stav licence, interval, příjemci, server SMTP a seznam zdrojů zjišťování.</li>
                <li><strong>Předplatné / Koupit…</strong> — otevře stránku předplatného v Microsoft Store.</li>
                <li><strong>Služba na pozadí</strong> — zaškrtnutí znamená, že služba běží; kliknutím ji spustíte/zastavíte.</li>
                <li><strong>Ukončit</strong> — zcela ukončí program.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Nabídka po pravém kliknutí v oznamovací oblasti.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialog O aplikaci",
          blocks: [
            { html: `<p>Dialog O aplikaci lze otevřít ze dvou míst: z textového odkazu „O aplikaci“ vpravo na horní liště značky nebo z nabídky v oznamovací oblasti → O aplikaci; oba úkony dělají totéž.</p>
              <p>Dialog zobrazuje verzi, autory návrhu a kódu, datovou složku, složku protokolů, interval, nakonfigurované příjemce a server SMTP, seřazený seznam zdrojů zjišťování IP a aktuální <strong>stav licence</strong> (zkoušební verze / zbývá dnů / brzy vyprší / předplatné aktivní / vypršelo). Zdroje se zkoušejí v pořadí a použije se první úspěšně zjištěná IPv4.</p>` },
            { img: "about-new.png", cap: "Dialog O aplikaci se stavem licence a seznamem zdrojů zjišťování.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Služba sledování na pozadí",
          blocks: [
            { html: `<p>Výchozím nastavením je software běžným programem na ploše: sleduje pouze tehdy, když jste přihlášeni a když běží. Chcete-li, aby sledoval hned při spuštění systému, bez přihlášeného uživatele (například server restartovaný bez dohledu), povolte v Nastavení „Povolit službu sledování na pozadí“.</p>
              <ul>
                <li>Po povolení software nainstaluje službu, která běží jako SYSTEM a automaticky se spustí při startu systému.</li>
                <li>Zatímco služba běží, provádí pravidelné kontroly a posílá poštu; rozhraní zobrazuje pouze stav a nastavení a označení zní „Sledování službou“.</li>
                <li>Pokud se služba zastaví, rozhraní automaticky převezme sledování.</li>
                <li>Povolení nebo zakázání služby vyžaduje práva správce (výzva UAC).</li>
              </ul>` },
            { note: "warn", title: "Sdílí jeden konfigurační soubor", body: "Služba i rozhraní čtou stejný soubor <code>config\\config.json</code>. Před povolením služby vyplňte a uložte SMTP, interval a další nastavení." },
            { note: "info", title: "Přepínání také z oznamovací oblasti", body: "Položka „Služba sledování na pozadí“ v nabídce pravého tlačítka v oznamovací oblasti také spouští a zastavuje službu; její zaškrtnutí ukazuje, zda běží." },
          ],
        },
        {
          id: "ref-ipv6", title: "Podpora IPv6",
          blocks: [
            { html: `<p>Automatické sledování změn pokrývá pouze veřejný <strong>IPv4</strong> provoz. Software také zjišťuje globální adresu IPv6 počítače a zobrazuje ji na hlavní kartě a v upozorněních. Tlačítko „Test IPv6“ provede jednorázovou kontrolu a „Povolit místní IPv6“ provede průvodcem povolením IPv6 s právy správce (znovu se spustí zvýšeně a ohlásí výsledek).</p>` },
            { note: "info", title: "Podpora routeru je stále nutná", body: "Zapnout IPv6 pouze na počítači nestačí; router/ISP musí IPv6 rovněž poskytovat. Za CGNAT zůstávají příchozí připojení nemožná." },
          ],
        },
        {
          id: "ref-language", title: "Jazykové balíčky",
          blocks: [
            { html: `<p>Rozhraní je plně lokalizováno balíčky <code>.ini</code> ve složce <code>lang</code> (<code>klíč=hodnota</code>, UTF-8). Kliknutím na tlačítko globusu změníte jazyk; volba se uloží a okamžitě použije. Pro přidání jazyka vložte nový <code>&lt;locale&gt;.ini</code> do <code>lang</code>; při příštím spuštění se objeví v seznamu.</p>` },
            { note: "tip", title: "Chybějící klíče spadnou zpět", body: "Pokud balíčku chybí klíč, software přejde na vestavěný anglický text (nebo zobrazí samotný klíč), takže funguje i částečný překlad." },
          ],
        },
        {
          id: "ref-license", title: "Zkušební verze a předplatné",
          blocks: [
            { html: `<p>IP Poster lze <strong>30 dní</strong> zdarma vyzkoušet se všemi funkcemi. Po zkušební době stojí <strong>1.99 USD ročně</strong> a platí se přes <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Zkušební verze</strong> — 30 dní, plná funkčnost.</li>
                <li><strong>Předplatné</strong> — 1.99 USD/rok přes Microsoft Store. Licence sleduje váš účet Microsoft, takže po přeinstalaci nebo přechodu na jiný počítač (stejný účet) se automaticky obnoví.</li>
                <li><strong>Po vypršení</strong> — nové e-maily o změně IP se zastaví a místo nich se posílá připomenutí o obnovení; obnovení obnoví všechna upozornění.</li>
                <li><strong>Stav</strong> — software při spuštění zkontroluje stav předplatného přes Microsoft Store; můžete jej vidět také v dialogu O aplikaci.</li>
              </ul>` },
            { note: "info", title: "Zbývající dny v dialogu O aplikaci", body: "Dialog O aplikaci zobrazuje zbývající dny zkušební verze, upozornění na brzké vypršení nebo aktivní předplatné. Po vypršení obnovte předplatné ve Storu pomocí položky v nabídce v oznamovací oblasti nebo v dialogu O aplikaci." },
            { note: "warn", title: "Platby spravujte v obchodě", body: "Nákup, obnovení, zrušení a vrácení zajišťuje Microsoft Store. Pravidla předplatného a plateb se řídí jeho podmínkami." },
          ],
        },
        {
          id: "ref-faq", title: "Řešení problémů / Časté dotazy",
          blocks: [
            { faq: [
              { q: "Žádný e-mail nedorazí", a: "Zkontrolujte server SMTP, port a režim zabezpečení a ujistěte se, že používáte heslo specifické pro aplikaci, nikoli přihlašovací heslo. Pomocí „Odeslat test“ uvidíte přesnou chybu. Zkontrolujte také složku hromadné pošty." },
              { q: "Kód aplikace je odmítnut", a: "Většina poskytovatelů vyžaduje heslo specifické pro aplikaci (autorizační kód) vytvořené ve webovém nastavení. QQ a 163 rovněž vyžadují zapnutí služby SMTP." },
              { q: "Zjišťování veřejné IP selhává", a: "Možná jsou všechny zdroje nedostupné. Zkontrolujte připojení k internetu a firewall. Zdroje se zkoušejí v pořadí; seznam najdete v dialogu O aplikaci." },
              { q: "Čínské znaky v rozhraní jsou nečitelné", a: "Projekt se kompiluje s /utf-8. Pokud jej sami měníte a znovu kompilujete, zachovejte tuto volbu kompilátoru." },
              { q: "„Otevřít datovou složku“ nic nedělá", a: "Program používá vestavěné okno složek místo Průzkumníka. Pokud je Průzkumník rozbitý, restartujte jej nebo restartujte systém." },
              { q: "Seznam jazyků vypadá neúplně", a: "Rozbalovací seznam jazyků má nyní rolovací lištu; přejíždějte a uvidíte všechny balíčky. Vyhledávacím polem na této stránce můžete hledat témata napříč jazyky." },
              { q: "Upozornění bez skutečné změny", a: "Sledování místních adaptérů je oddělené od sledování veřejné IP. Pokud je zapnuté, změna adresy LAN/IPv6 také vyvolá upozornění." },
              { q: "Po změně počítače se stará konfigurace neotevře", a: "Hesla jsou šifrována DPAPI původního uživatele. Na novém počítači zadejte kód aplikace znovu; ostatní se přenese." },
              { q: "Lze sledovat bez otevřené aplikace?", a: "Ano. V Nastavení povolte službu sledování na pozadí; běží jako SYSTEM při spuštění systému a sleduje a posílá poštu bez přihlášeného uživatele. Povolení vyžaduje práva správce (UAC)." },
              { q: "Co se zobrazuje, když služba běží?", a: "Stavové označení zní „Sledování službou“ a uvádí, že sledování bylo předáno službě na pozadí; rozhraní zobrazuje pouze stav a nastavení." },
              { q: "Kde je O aplikaci v hlavním okně?", a: "Horní lišta značky má vpravo textový odkaz „O aplikaci“; stejnou položku má i nabídka v oznamovací oblasti." },
              { q: "Mohu software používat i po vypršení zkušební verze?", a: "Po vypršení se nové e-maily o změně IP zastaví a místo nich se posílá připomenutí o obnovení. Obnovení v Microsoft Store obnoví všechna upozornění. Dialog O aplikaci zobrazuje zbývající dny a stav předplatného." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Část 3 · Právní informace",
      items: [
        {
          id: "disclaimer", title: "Prohlášení o vyloučení odpovědnosti",
          blocks: [
            { html: `<h3>Poskytováno „tak jak je“</h3>
              <p>Software je poskytován „tak jak je“, bez jakýchkoli výslovných či implicitních záruk vhodnosti, spolehlivosti, bezchybnosti nebo vhodnosti pro konkrétní účel.</p>
              <h3>Použití na vlastní riziko</h3>
              <p>Rozumíte a souhlasíte s tím, že software používáte na vlastní riziko. V nejvyšší míře povolené zákonem nenese vývojář odpovědnost za žádnou přímou či nepřímou ztrátu, včetně, mimo jiné, ztráty dat, přerušení činnosti, poškození zařízení nebo zmeškaných či chybných upozornění o změně IP, vyplývajících z použití nebo nemožnosti použití softwaru.</p>
              <h3>Ne pro produkční upozorňování</h3>
              <p>Je to pomůcka pro scénáře s dynamickou IP. Nespoléhejte na ni jako na jediný mechanismus upozorňování pro produkční nebo bezpečnostně kritické systémy.</p>
              <h3>Předplatné</h3>
              <p>Předplatné uděluje licenci k použití softwaru. Nejedná se o závazek ohledně výsledků sledování ani dostupnosti služby. Fakturaci, obnovení a vrácení provádí Microsoft Store podle svých vlastních podmínek.</p>` },
          ],
        },
        {
          id: "privacy", title: "Zásady ochrany soukromí",
          blocks: [
            { html: `<p>Tato aplikace běží zcela na vašem počítači a nenahrává nastavení, protokoly ani výsledky zjišťování na žádný server. K internetu se připojuje pouze když:</p>
              <ol>
                <li><strong>Čte veřejnou IP</strong> – odesílá požadavky službám pro zjištění IP, aby získala vaši veřejnou adresu; jako u každého webového požadavku může služba vidět vaši IP adresu. Zdroje lze změnit v <code>config.json</code>.</li>
                <li><strong>Poštovní schránka, kterou nakonfigurujete</strong> — upozornění e-mailem (veřejná IP, informace o místních adaptérech) se posílají pouze zadaným příjemcům prostřednictvím zadaného serveru SMTP.</li>
                <li><strong>Microsoft Store</strong> — standardní komunikace se Storem pro licencování a fakturaci předplatného.</li>
              </ol>
              <p>Všechny výsledky zjišťování, nastavení a protokoly se ukládají do datové složky IPPoster (otevřete ji ze stránky Nastavení). Nic se nenahrává nikam jinam. Neexistuje telemetrie, analýzy ani reklama.</p>` },
            { note: "tip", title: "Máte pod kontrolou svá data", body: "Smazáním datové složky odstraníte všechna místní data. Protože se nic neukládá vzdáleně, po odinstalaci programu nezůstane na serveru žádná kopie." },
          ],
        },
      ],
    },
  ],
};
