/* IP Poster 帮助内容 — Magyar (Magyarország)
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["hu-HU"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Keresés a súgóban…",
    searchEmpty: "Nincs megfelelő téma",
    tocTitle: "Tartalom",
    langSearchPlaceholder: "Nyelv keresése…",
    themeLight: "Váltás világos módra",
    themeDark: "Váltás sötét módra",
    onThisPage: "Ezen az oldalon",
    prev: "Előző",
    next: "Következő",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "1. rész · Első lépések",
      items: [
        {
          id: "intro", title: "Mit csinál ez a szoftver",
          blocks: [
            { html: `<p class="lead">Az IP Poster egy hordozható Windows-eszköz, amely ütemezés szerint ellenőrzi ennek a számítógépnek a nyilvános IPv4-címét, és e-mailt küld Önnek, amint a cím megváltozik. A helyi hálózati adapterek (LAN / IPv6) címeit is képes figyelni.</p>` },
            { html: `<p>Dinamikus IP-vel rendelkező otthoni szélessávú kapcsolatra, távoli elérésre (Remote Desktop, NAS, SSH) és DDNS-forgatókönyvekre készült, amikor egy rögzített hosztnév változó címre mutat. Használhatja szokásos asztali alkalmazásként, vagy bekapcsolhatja a Beállításokban az opcionális „háttérfigyelő szolgáltatást”, hogy már a rendszer indításakor, még felhasználói bejelentkezés nélkül megkezdje a figyelést és az e-mailek küldését.</p>` },
            { note: "tip", title: "Teljesen az Ön számítógépén fut", body: "Az egyetlen kimenő kapcsolatok az Ön által beállított postaládába és a licencelés céljából a Microsoft Store-ba irányulnak. Más nem." },
          ],
        },
        {
          id: "install", title: "Telepítés és első indítás",
          blocks: [
            { html: `<p>Az IP Poster egyetlen végrehajtható fájlból, valamint egy <code>lang</code> mappából és egy írható <code>config</code> mappából áll. Kétféleképpen szerezhető be:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — telepítse, mint bármely más Áruházbeli alkalmazást; a licencelés automatikusan történik.</li>
                <li><strong>Hordozható másolat</strong> — csomagolja ki a mappát bármely írható helyre, és indítsa el az <code>IPPoster.exe</code>-t. Telepítés nem szükséges.</li>
              </ul>` },
            { html: `<p>Első indításkor a szoftver ellenőrzi az egyetlen példányt, betölti az Ön nyelvi csomagját, és körülbelül öt másodperc után megkezdi a megfigyelést. Az első ellenőrzés csak alapértéket rögzít; e-mail addig nem küldődik, amíg a cím ténylegesen meg nem változik (kivéve, ha bekapcsolja az alap-e-mail opciót).</p>` },
            { note: "warn", title: "Kerülje a védett mappákat", body: "Ha a hordozható verziót a <code>C:\\Program Files</code> alá vagy más védett helyre teszi, egy normál felhasználó nem tudja írni a <code>config</code> mappát. Helyezze írható helyre, például <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "A Monitor fül első indításkor, már mutatja az aktuális nyilvános IP-t és a helyi adaptereket." },
          ],
        },
        {
          id: "quickstart", title: "Gyors indítás (3 perc)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Nyissa meg a Beállításokat</strong>, és töltse ki az SMTP-kiszolgálót, a fiókot, az alkalmazásjelszót, a feladót és a címzetteket.</li>
              <li><strong>Kattintson a „Teszt küldése” gombra</strong>, hogy megerősítse, hogy valóban kap e-mailt.</li>
              <li><strong>Állítsa be az ellenőrzési időközt</strong> (percben), és kattintson a „Mentés” gombra.</li>
              <li><strong>Térjen vissza a Monitor fülre</strong>, és várja meg az első automatikus ellenőrzést.</li>
            </ol>` },
            { note: "info", title: "Először az alapérték", body: "Az első sikeres ellenőrzés csak az alapértéket állítja be. Csak valódi változások hoznak létre sort az előzményekben és váltanak ki e-mailt." },
          ],
        },
        {
          id: "configure-mail", title: "Postaláda beállítása",
          blocks: [
            { html: `<p>Legtöbb szolgáltatónál csak az előbeállítás szükséges. Válassza ki a szolgáltatóját, és a kiszolgáló, a port és a biztonsági mód automatikusan kitöltődik.</p>` },
            { img: "settings.png", cap: "A Beállítások fül: SMTP-kiszolgáló, megfigyelési opciók és helyi IP-megfigyelés." },
            { html: `<table>
              <thead><tr><th>Mező</th><th>Jelentés</th></tr></thead>
              <tbody>
                <tr><td>E-mail-szolgáltató</td><td>Előbeállítás, amely kitölti a kiszolgálót, a portot és a biztonságot. Kézi bevitelhez válassza az „Egyéni” opciót.</td></tr>
                <tr><td>Kiszolgáló</td><td>Az SMTP-gazda, pl. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Általában 465 (SSL/TLS) vagy 587 (STARTTLS).</td></tr>
                <tr><td>Biztonság</td><td>SSL/TLS 465, STARTTLS 587 vagy titkosítatlan 25.</td></tr>
                <tr><td>Fiók</td><td>Teljes postaládacíme, pl. <code>name@qq.com</code>.</td></tr>
                <tr><td>Jelszó / alkalmazáskód</td><td>Az alkalmazásspecifikus jelszó (engedélyezési kód), nem a bejelentkezési jelszava.</td></tr>
                <tr><td>Feladó</td><td>A feladó címe. Hagyja üresen a fiók címe használatához.</td></tr>
                <tr><td>Címzettek</td><td>Egy vagy több cím, pontosvesszővel elválasztva.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Alkalmazáskódok, nem jelszavak", body: "A QQ, 163, Gmail, Outlook és a legtöbb szolgáltató alkalmazásspecifikus jelszót igényel, amelyet a szolgáltató webes beállításai között kell létrehozni. Lásd lentebb az „Alkalmazásjelszó beszerzése” részt." },
          ],
        },
        {
          id: "test-mail", title: "Teszt-e-mail küldése",
          blocks: [
            { html: `<p>Kattintson a <strong>Teszt küldése</strong> gombra a Beállítások fülön. A szoftver valódi nyilvános IP-lekérdezést és helyi adaptervizsgálatot végez, majd a változásértesítéseknél használt egységes formátumban küld üzenetet. A sikeres párbeszédablak azt jelenti, hogy SMTP-beállításai helyesek.</p>` },
            { note: "info", title: "Ugyanaz a formátum, mint a valódi e-mail", body: "A teszte-mail az aktuális időt, a hosztnevet, az okot, a nyilvános IP részleteit és a teljes helyi adapterlistát mutatja, így pontosan láthatja, hogyan néz ki egy valódi értesítés." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "2. rész · Referencia",
      items: [
        {
          id: "ref-monitor", title: "Monitor fül (főablak)",
          blocks: [
            { html: `<p>A Monitor fül a főképernyő. Az aktuális nyilvános IP-t, a helyi hálózati adaptereket és az IP-változási előzményeket mutatja.</p>` },
            { img: "main-monitor.png", cap: "Monitor fül." },
            { html: `<h3>Nyilvános IP-kártya</h3>
              <ul>
                <li><strong>Aktuális nyilvános IP</strong> — az utoljára észlelt kimenő IPv4-cím, állapotjelvénnyel (Megfigyelés / Szüneteltetve / Ellenőrzés / Szolgáltatás figyel).</li>
                <li><strong>Helyi hálózat</strong> — a gép elsődleges LAN IPv4 címe, pl. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — a globális IPv6-cím, ha van; egyébként megjegyzés, hogy csak link-local címet talált.</li>
              </ul>
              <h3>Gombok</h3>
              <ul>
                <li><strong>Ellenőrzés most</strong> — azonnal végrehajt egy ellenőrzést, az időköz megvárása nélkül.</li>
                <li><strong>Szüneteltetés / Folytatás</strong> — leállítja vagy újraindítja az automatikus ellenőrzéseket; az időzítő szünetel.</li>
                <li><strong>IPv6-teszt</strong> — egyszeri IPv6-kapcsolódási/észlelési ellenőrzést végez.</li>
              </ul>
              <h3>Állapotsor</h3>
              <p>Az utolsó ellenőrzés idejét, a következőig hátralévő időt és az aktuális időközt mutatja, pl. <em>Következő ellenőrzés: 59:54 (60 percenként)</em>. Ha a háttérszolgáltatás fut, a sor jelzi, hogy a figyelést a szolgáltatás vette át.</p>
              <h3>Felső márkasáv</h3>
              <p>A felső színátmenetes sáv jobb oldalán „Névjegy” szövegű hivatkozás található; kattintson rá a Névjegy párbeszédablak megnyitásához. A mellette lévő állapotjelző mutatja, hogy a figyelés aktív-e.</p>` },
            { html: `<h3>Helyi hálózati kapcsolatok</h3>
              <p>Aktív, internetképes, nem virtuális adapterek táblázata: név, IPv4 és IPv6. A virtuális adapterek (VPN, Hyper-V, VMware, VirtualBox, loopback) automatikusan kizárásra kerülnek. Minden ellenőrzési eredmény a helyi adapternaplóba is beíródik.</p>` },
            { html: `<h3>IP-változási előzmények</h3>
              <p>Valódi változásonként egy sor: ellenőrzési idő, régi IP, új IP és e-mail állapot. Kattintson jobb gombbal egy sorra az IP másolásához, az értesítés újraküldéséhez vagy az összes rekord törléséhez.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Beállítások fül",
          blocks: [
            { img: "settings.png", cap: "Beállítások fül." },
            { html: `<h3>SMTP levelezőkiszolgáló</h3>
              <p>Beépített előbeállítások: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Az előbeállítás kiválasztása kitölti a kiszolgálót, a portot és a biztonságot; kézi bevitelhez válassza az „Egyéni” lehetőséget. A mezők alatti tipp emlékeztet, hogyan szerezze be az alkalmazáskódot a kiválasztott szolgáltatóhoz.</p>
              <h3>Megfigyelés</h3>
              <table>
                <thead><tr><th>Beállítás</th><th>Jelentés</th></tr></thead>
                <tbody>
                  <tr><td>Nyelv</td><td>Felület nyelve. Bármely <code>.ini</code> csomag a <code>lang</code> mappában itt jelenik meg.</td></tr>
                  <tr><td>Ellenőrzési időköz (perc)</td><td>Milyen gyakran ellenőrizze a nyilvános IP-t. Alapértelmezett 60.</td></tr>
                  <tr><td>Kapcsolati időtúllépés (másodperc)</td><td>Forrásonkénti kérések időtúllépése. Minimum 3, alapértelmezett 10.</td></tr>
                  <tr><td>Eszköz neve</td><td>A gép neve, amely az értesítő e-mailekben jelenik meg, hogy megkülönböztesse a több számítógépet.</td></tr>
                  <tr><td>Indítás a Windows rendszerrel</td><td>Regisztrálja a programot, hogy automatikusan elinduljon az aktuális felhasználónál.</td></tr>
                  <tr><td>Becsukáskor a tálcára minimalizál</td><td>Az ablak bezárása a tálcára rejti a kilépés helyett.</td></tr>
                  <tr><td>Értesítés IP-változásnál</td><td>Tálcai buborék megjelenítése, ha az IP megváltozik.</td></tr>
                  <tr><td>Alap-e-mail küldése első indításkor</td><td>Ha még nincs előzmény, küldjön egy alap-üzenetet.</td></tr>
                </tbody>
              </table>
              <h3>Helyi IP-megfigyelés</h3>
              <table>
                <thead><tr><th>Beállítás</th><th>Jelentés</th></tr></thead>
                <tbody>
                  <tr><td>Helyi IP-változás e-mail engedélyezése</td><td>E-mailt is küldjön, ha egy helyi adapter címe megváltozik. Az adapterinformáció mindig látható a főképernyőn, függetlenül ettől az opciótól.</td></tr>
                  <tr><td>Nyilvános IPv4 előnyben részesítése (nem privát)</td><td>A „helyi IPv4” kiválasztásakor a nyilvános (nem RFC1918) címet részesítse előnyben, ha létezik.</td></tr>
                </tbody>
              </table>
              <h3>Háttérfigyelő szolgáltatás</h3>
              <p>A „Háttérfigyelő szolgáltatás engedélyezése (indításkor fut, bejelentkezés nélkül)” bejelölése olyan szolgáltatást telepít, amely SYSTEM-ként fut, és már a rendszer indításakor, felhasználói bejelentkezés nélkül megkezdi a figyelést és az e-mailek küldését. Lásd a „Háttérfigyelő szolgáltatás” szakaszt.</p>` },
            { html: `<h3>Gombok</h3>
              <ul>
                <li><strong>Mentés</strong> — ellenőrzi és beírja a konfigurációt a <code>config\\config.json</code> fájlba.</li>
                <li><strong>Teszt küldése</strong> — tesztüzenetet küld az aktuális beállításokkal (először ment).</li>
                <li><strong>Adatmappa megnyitása</strong> — megnyitja a beépített mappaböngészőt a <code>config</code> számára.</li>
                <li><strong>Helyi IPv6 engedélyezése</strong> — vezetett IPv6-engedélyezés, rendszergazdai jogokat igényel.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Értesítő e-mail",
          blocks: [
            { html: `<p>Minden értesítés — nyilvános IP-változás, helyi hálózati változás és teszte-mail — egységes formátumot használ:</p>
              <ol>
                <li><strong>Idő</strong> és <strong>eszköz neve</strong> (hosztnév).</li>
                <li><strong>Változás oka</strong> (nyilvános IP megváltozott / helyi adapter megváltozott / teszt).</li>
                <li><strong>Nyilvános IP részletei</strong> — IPv4, valamint a gép globális IPv6-címe és előtagja, ha rendelkezésre áll.</li>
                <li><strong>Helyi hálózati adapterlista</strong> — minden aktív adapter az IPv4/IPv6 címével.</li>
              </ol>` },
            { note: "info", title: "Csak valódi változások küldenek e-mailt", body: "A sikertelen lekérdezés vagy a változatlan cím nem küld változásról szóló e-mailt. A hibákat naplózza és az állapotsorban jeleníti meg." },
            { note: "tip", title: "Megújítási emlékeztető", body: "Az előfizetés lejárta után az alkalmazás az IP-változási e-mailek helyett megújítási emlékeztetőt küld; a megújítás visszaállítja a rendszeres változásértesítéseket." },
          ],
        },
        {
          id: "ref-history", title: "Előzmények és adatfájlok",
          blocks: [
            { html: `<table>
              <thead><tr><th>Útvonal</th><th>Cél</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Minden beállítás. A jelszavak Windows DPAPI-val vannak titkosítva.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-változási előzmények (alapértelmezett limit 500 sor).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Futási napló, észlelési hibák, forráshibák.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturált adapter-pillanatképek, ellenőrzésenként egy.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "A beépített adatmappa-ablak (Adatmappa megnyitása)." },
            { note: "warn", title: "A jelszó ehhez a számítógéphez kötött", body: "A jelszavak DPAPI-val vannak titkosítva az aktuális felhasználó számára. Másik számítógépre költözés után újra be kell írnia az alkalmazáskódot; a régi titkosított érték máshol nem fejthető vissza." },
          ],
        },
        {
          id: "ref-tray", title: "Tálcaikon és menü",
          blocks: [
            { html: `<p>Az ablak bezárása (bekapcsolt „tálcára minimalizálás” mellett) az értesítési területre rejti. A tálcaikonra való bal kattintás visszaállítja az ablakot.</p>
              <p>A jobb kattintás megnyitja a tálcamenüt. A menü megnyitása szándékosan <strong>nem</strong> emeli fel vagy állítja vissza a főablakot.</p>
              <ul>
                <li><strong>Főablak megjelenítése</strong> — az ablak visszaállítása.</li>
                <li><strong>Ellenőrzés most</strong> — egy ellenőrzés végrehajtása.</li>
                <li><strong>Szüneteltetés / Folytatás</strong> — az automatikus ellenőrzés ki-/bekapcsolása.</li>
                <li><strong>Indítás a Windows rendszerrel</strong> — a pipa állapota az aktuális beállítást tükrözi.</li>
                <li><strong>Súgó / Felhasználói útmutató</strong> — váltás a beépített Súgó fülre.</li>
                <li><strong>Névjegy</strong> — verzió, adatmappa, licencállapot, időköz, címzettek, SMTP-kiszolgáló és az észlelési forráslista.</li>
                <li><strong>Előfizetés / Vétel…</strong> — az előfizetési oldal megnyitása a Microsoft Store-ban.</li>
                <li><strong>Háttérszolgáltatás</strong> — a pipa azt jelenti, hogy a szolgáltatás fut; kattintson az indításhoz/leállításhoz.</li>
                <li><strong>Kilépés</strong> — a program teljes bezárása.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "A tálcai jobb kattintásos menü.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Névjegy párbeszédablak",
          blocks: [
            { html: `<p>A Névjegy párbeszédablak két helyről nyitható meg: a felső márkasáv jobb oldalán lévő „Névjegy” szövegű hivatkozásról, vagy a tálcamenü → Névjegy menüpontból; mindkettő ugyanazt teszi.</p>
              <p>A párbeszédablak megmutatja a verziót, a tervezési és kódolási elismeréseket, az adatmappát, a naplómappát, az ellenőrzési időközt, a beállított címzetteket és SMTP-kiszolgálót, az IP-észlelési források rendezett listáját és az aktuális <strong>licencállapotot</strong> (próbaidőszak / hátralévő napok / hamarosan lejár / előfizetés aktív / lejárt). A források sorrendben próbálódnak ki, és az első sikeres IPv4 kerül felhasználásra.</p>` },
            { img: "about-new.png", cap: "Névjegy párbeszédablak a licencállapottal és az észlelési forráslistával.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Háttérfigyelő szolgáltatás",
          blocks: [
            { html: `<p>Alapértelmezés szerint az alkalmazás szokásos asztali program: csak akkor figyel, amikor be vagy jelentkezve és amikor fut. Ha azt szeretné, hogy már a rendszer indításakor, bejelentkezett felhasználó nélkül figyeljen (például egy felügyelet nélkül újrainduló szerver), kapcsolja be a Beállításokban a „Háttérfigyelő szolgáltatás engedélyezése” opciót.</p>
              <ul>
                <li>Engedélyezéskor az alkalmazás olyan szolgáltatást telepít, amely SYSTEM-ként fut és automatikusan elindul a rendszer indításakor.</li>
                <li>Amíg a szolgáltatás fut, addig végzi az időszakos ellenőrzéseket és az e-mailek küldését; a felület csak az állapotot és a beállításokat mutatja, a jelzés pedig „Szolgáltatás figyel”.</li>
                <li>Ha a szolgáltatás leáll, a felület automatikusan átveszi a figyelést.</li>
                <li>A szolgáltatás engedélyezése/tiltása rendszergazdai jogokat igényel (UAC-kérés).</li>
              </ul>` },
            { note: "warn", title: "Egy konfigurációs fájlt használ", body: "A szolgáltatás és a felület ugyanazt a <code>config\\config.json</code> fájlt olvassa. Töltse ki és mentse az SMTP-t, az időközt és a többi beállítást a szolgáltatás engedélyezése előtt." },
            { note: "info", title: "Kapcsolás a tálcáról is", body: "A tálca jobb kattintásos menüjében lévő „Háttérfigyelő szolgáltatás” pont szintén indítja/állítja a szolgáltatást; a pipája mutatja, hogy fut-e." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-támogatás",
          blocks: [
            { html: `<p>Az automatikus változásfigyelés csak a nyilvános kimenő <strong>IPv4</strong>-re terjed ki. A szoftver a gép globális IPv6-címét is észleli, és megjeleníti a főkártyán és az értesítésekben. Az „IPv6-teszt” gomb egyszeri ellenőrzést végez, a „Helyi IPv6 engedélyezése” pedig végigvezeti Önt az IPv6 rendszergazdai jogokkal történő engedélyezésén (emelt jogokkal újraindul, és jelentést ad az eredményről).</p>` },
            { note: "info", title: "A router-támogatás továbbra is szükséges", body: "Az IPv6 engedélyezése a számítógépen nem elég; a routernek/szolgáltatónak is biztosítania kell az IPv6-ot. Carrier-grade NAT mögött a bejövő kapcsolatok lehetetlenek maradnak." },
          ],
        },
        {
          id: "ref-language", title: "Nyelvi csomagok",
          blocks: [
            { html: `<p>A felület teljesen lokalizált a <code>lang</code> mappa <code>.ini</code> csomagjain keresztül (<code>key=value</code>, UTF-8). Kattintson a földgömb gombra a nyelv váltásához; a választás mentésre kerül és azonnal alkalmazódik. Nyelv hozzáadásához helyezzen egy új <code>&lt;locale&gt;.ini</code> fájlt a <code>lang</code> mappába; az a következő indításkor megjelenik a listában.</p>` },
            { note: "tip", title: "A hiányzó kulcsok tartalékként működnek", body: "Ha egy csomagból hiányzik egy kulcs, a szoftver a beépített angol szövegre esik vissza (vagy magát a kulcsot mutatja), így a részleges fordítás is működik." },
          ],
        },
        {
          id: "ref-license", title: "Próbaidőszak és előfizetés",
          blocks: [
            { html: `<p>Az IP Poster <strong>30 napig</strong> ingyenesen kipróbálható, minden funkció bekapcsolva. A próbaidőszak után <strong>évi 1.99 USD</strong>, a <strong>Microsoft Store</strong>-on keresztül számlázva.</p>
              <ul>
                <li><strong>Próbaidőszak</strong> — 30 nap, teljes funkcionalitás.</li>
                <li><strong>Előfizetés</strong> — évi 1.99 USD a Microsoft Store-on keresztül. A licenc a Microsoft-fiókjához kötődik, így újratelepítéskor vagy ugyanazzal a fiókkal másik számítógépre költözéskor automatikusan visszaáll.</li>
                <li><strong>Lejárat után</strong> — az új IP-változási e-mailek leállnak, helyettük megújítási emlékeztetőt küld a program; a megújítás visszaállítja az összes értesítést.</li>
                <li><strong>Állapot</strong> — a szoftver indításkor a Microsoft Store-on keresztül ellenőrzi az előfizetés állapotát; a Névjegy párbeszédablakban is látható.</li>
              </ul>` },
            { note: "info", title: "A hátralévő napok a Névjegyben", body: "A Névjegy párbeszédablak mutatja a próbaidőszak hátralévő napjait, a közelgő lejárat figyelmeztetését vagy az aktív előfizetést. Lejárat után újítsa meg az előfizetést a Store-ban a tálcamenü vagy a Névjegy párbeszédablak előfizetési pontján keresztül." },
            { note: "warn", title: "Számlázás kezelése a Store-ban", body: "A vásárlást, megújítást, lemondást és visszatérítést a Microsoft Store intézi. Az előfizetési és fizetési szabályok a Store feltételeit követik." },
          ],
        },
        {
          id: "ref-faq", title: "Hibaelhárítás / GYIK",
          blocks: [
            { faq: [
              { q: "Nem érkezik e-mail", a: "Ellenőrizze az SMTP-kiszolgálót, a portot és a biztonsági módot, és győződjön meg róla, hogy alkalmazásspecifikus jelszót használ, nem a bejelentkezési jelszavát. A pontos hiba megtekintéséhez használja a „Teszt küldése” opciót. Ellenőrizze a spam mappát is." },
              { q: "Az alkalmazáskódot elutasították", a: "A legtöbb szolgáltató alkalmazásspecifikus jelszót (engedélyezési kódot) igényel, amelyet a szolgáltató webes beállításai között hoznak létre. A QQ és a 163 esetében az SMTP-szolgáltatásnak is engedélyezve kell lennie." },
              { q: "A nyilvános IP észlelése meghiúsul", a: "Előfordulhat, hogy az összes észlelési forrás elérhetetlen. Ellenőrizze az internetkapcsolatot és a tűzfalat. A források sorrendben próbálódnak ki; a Névjegy párbeszédablak felsorolja őket." },
              { q: "A kínai karakterek olvashatatlanok", a: "A projekt /utf-8 beállítással fordul. Ha saját maga módosítja és újrafordítja, tartsa meg ezt a fordítóopciót." },
              { q: "Az „Adatmappa megnyitása” nem csinál semmit", a: "A program az Intéző helyett beépített mappaablakot használ. Ha maga az Intéző hibás, indítsa újra, vagy indítsa újra a rendszert." },
              { q: "A nyelvi lista hiányosnak tűnik", a: "A nyelvi legördülő mostantól görgetősávval rendelkezik; görgessen, hogy lássa az összes csomagot. A téma nyelvtől független megtalálásához használja az oldal tetején lévő keresőmezőt." },
              { q: "Értesítést kaptam valódi változás nélkül", a: "A helyi adapterfigyelés elkülönül a nyilvános IP-figyeléstől. Ha engedélyezve van, a LAN/IPv6 cím változása is értesítést vált ki." },
              { q: "A régi konfiguráció nem nyílik meg számítógépváltás után", a: "A jelszavak az eredeti felhasználó számára vannak DPAPI-titkosítva. Adja meg újra az alkalmazáskódot az új gépen; a többi beállítás hordozható." },
              { q: "Figyelhető a cím anélkül, hogy a program nyitva lenne?", a: "Igen. Kapcsolja be a Beállításokban a háttérfigyelő szolgáltatást; SYSTEM-ként fut a rendszer indításakor, és felhasználói bejelentkezés nélkül végzi a figyelést és az e-mailek küldését. Engedélyezéséhez rendszergazdai jogok (UAC) kellenek." },
              { q: "Mi látható, amikor a szolgáltatás fut?", a: "Az állapotjelzés „Szolgáltatás figyel”, és jelzi, hogy a figyelést a háttérszolgáltatás vette át; a felület csak az állapotot és a beállításokat mutatja." },
              { q: "Hol van a Névjegy a főablakban?", a: "A felső márkasáv jobb oldalán „Névjegy” szövegű hivatkozás van; a tálcamenüben is van Névjegy pont." },
              { q: "Használható a program a próbaidőszak lejárta után is?", a: "Lejárat után az új IP-változási e-mailek leállnak, helyettük megújítási emlékeztetőt küld a program. A Microsoft Store-ban történő megújítás visszaállítja az összes értesítést. A Névjegy párbeszédablak mutatja a hátralévő napokat és az előfizetés állapotát." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "3. rész · Jogi tudnivalók",
      items: [
        {
          id: "disclaimer", title: "Felelősségkizárás",
          blocks: [
            { html: `<h3>„Eredeti állapotban” nyújtva</h3>
              <p>A szoftver „eredeti állapotban” kerül biztosításra, bármilyen kifejezett vagy hallgatólagos, alkalmasságra, megbízhatóságra, hibamentességre vagy adott célra való megfelelőségre vonatkozó garancia nélkül.</p>
              <h3>Saját felelősségre történő használat</h3>
              <p>Ön megérti és elfogadja, hogy a szoftvert saját felelősségére használja. A jog által megengedett legnagyobb mértékben a fejlesztő nem felelős semmilyen közvetlen vagy közvetett kárért, beleértve, de nem kizárólag, az adatvesztést, a működés megszakadását, az eszközkárosodást vagy az elmulasztott vagy téves IP-változás-értesítéseket, amelyek a szoftver használatából vagy használatának képtelenségéből erednek.</p>
              <h3>Nem termelési riasztáshoz</h3>
              <p>Ez egy kényelmi eszköz dinamikus IP-forgatókönyvekhez. Ne támaszkodjon rá, mint egyetlen riasztási mechanizmusra termelési vagy biztonságkritikus rendszereknél.</p>
              <h3>Előfizetés</h3>
              <p>Az előfizetés licencet biztosít a szoftver használatára. Nem jelent kötelezettségvállalást a megfigyelési eredményekre vagy a szolgáltatás elérhetőségére vonatkozóan. A számlázást, a megújítást és a visszatérítéseket a Microsoft Store végzi saját feltételei szerint.</p>` },
          ],
        },
        {
          id: "privacy", title: "Adatvédelmi irányelvek",
          blocks: [
            { html: `<p>Ez az alkalmazás teljesen az Ön számítógépén fut, és nem tölt fel beállításokat, naplókat vagy észlelési eredményeket semmilyen kiszolgálóra. Csak a következő esetekben kapcsolódik az internethez:</p>
              <ol>
                <li><strong>A nyilvános IP beolvasása</strong> — kérések mennek az IP-kereső szolgáltatásokhoz a nyilvános cím megszerzéséhez; mint bármely webkérésnél, a szolgáltatás láthatja az IP-címét. A források a <code>config.json</code> fájlban módosíthatók.</li>
                <li><strong>Az Ön által beállított postaláda</strong> — az értesítő e-maileket (nyilvános IP, helyi adapterinformációk) csak az Ön által megadott címzetteknek küldi, az Ön által megadott SMTP-kiszolgálón keresztül.</li>
                <li><strong>Microsoft Store</strong> — normál Áruház-kommunikáció az előfizetés licenceléséhez és számlázásához.</li>
              </ol>
              <p>Minden észlelési eredmény, beállítás és napló az IPPoster adatmappájában (a Beállítások oldalról megnyitható) tárolódik. Semmi sem töltődik fel máshová. Nincs telemetria, elemzés vagy reklám.</p>` },
            { note: "tip", title: "Ön irányít", body: "Törölje az adatmappát az összes helyi adat eltávolításához. Mivel semmi nem tárolódik távolról, a program eltávolítása nem hagy kiszolgálóoldali másolatot." },
          ],
        },
      ],
    },
  ],
};
