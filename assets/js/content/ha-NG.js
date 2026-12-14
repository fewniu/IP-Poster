/* IP Poster 帮助内容 — Hausa (Najeriya)
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["ha-NG"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Nemo taimako…",
    searchEmpty: "Babu batutuwa da suka dace",
    tocTitle: "Abubuwan da ke ciki",
    langSearchPlaceholder: "Nemo harshe…",
    themeLight: "Canza zuwa yanayin haske",
    themeDark: "Canza zuwa yanayin duhu",
    onThisPage: "A wannan shafin",
    prev: "Na baya",
    next: "Na gaba",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Sashi na 1 · Fara Aiki",
      items: [
        {
          id: "intro", title: "Abin da wannan software ke yi",
          blocks: [
            { html: `<p class="lead">IP Poster kayan aiki ne na Windows mai ɗaukuwa wanda ke duba adireshin IPv4 na jama'a na wannan kwamfuta bisa tsari kuma yana aiko muku da imel a duk lokacin da wannan adireshin ya canza. Hakanan yana iya lura da adiresoshin kowane adaftar hanyar sadarwa ta gida (LAN / IPv6).</p>` },
            { html: `<p>An tsara shi don broadband na gida mai IP mai canzawa, samun dama mai nisa (Remote Desktop, NAS, SSH), da kuma yanayin DDNS inda takamaiman sunan mai masauki ke nunawa zuwa adireshi mai canzawa. Kuna iya amfani da shi a matsayin aikace-aikacen tebur na yau da kullun, ko kuma kunna zaɓin “sabis na sa ido na baya” a cikin Saituna domin ya fara sa ido da aika imel tun lokacin farawa, kafin kowa ya shiga.</p>` },
            { note: "tip", title: "Yana aiki gaba daya akan PC ɗin ku", body: "Hanyoyin haɗin da ke fita kawai sune zuwa akwatin wasiƙar da kuka saita da kuma zuwa Microsoft Store don lasisi. Babu wani abu kuma." },
          ],
        },
        {
          id: "install", title: "Shigarwa da fara aiki na farko",
          blocks: [
            { html: `<p>IP Poster fayil ɗaya ne mai iya aiwatarwa tare da babban fayil na <code>lang</code> da babban fayil na <code>config</code> da za a iya rubutawa. Kuna iya samunsa ta hanyoyi biyu:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — shigar da shi kamar kowane aikace-aikacen Store; an gudanar da lasisi ta atomatik.</li>
                <li><strong>Kwafin mai ɗaukuwa</strong> — fitar da babban fayil ɗin a duk inda za a iya rubutawa sannan kuyi amfani da <code>IPPoster.exe</code>. Ba a buƙatar shigarwa.</li>
              </ul>` },
            { html: `<p>A fara kaddamarwa software na duba don samuwar shiri guda, yana loda fakitin harshenku, kuma yana fara lura bayan kusan daƙiƙa biyar. Binciken farko kawai yana rubuta tushe; ba a aika imel har sai adireshin ya canza da gaske (sai dai idan kun kunna zaɓin imel na tushe).</p>` },
            { note: "warn", title: "Ku guji manyan fayiloli masu kariya", body: "Idan kun sanya sigar mai ɗaukuwa a ƙarƙashin <code>C:\\Program Files</code> ko wani wuri mai kariya, mai amfani na yau da kullun ba zai iya rubutawa a babban fayil na <code>config</code> ba. Sanya shi a inda za a iya rubutawa, misali <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Shafin Lura a fara aiki, ya riga ya nuna IP na jama'a na yanzu da adaftar gida." },
          ],
        },
        {
          id: "quickstart", title: "Fara aiki da sauri (minti 3)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Buɗe Saituna</strong> ku cika sabar SMTP, asusu, kalmar sirri ta app, mai aikawa, da masu karɓa.</li>
              <li><strong>Danna “Aika gwaji”</strong> don tabbatar da cewa kun karɓi imel da gaske.</li>
              <li><strong>Ɗora tazarar bincike</strong> (mintuna) kuma ku danna “Adana”.</li>
              <li><strong>Koma shafin Lura</strong> ku jira bincike na farko na atomatik.</li>
            </ol>` },
            { note: "info", title: "Tushe da farko", body: "Binciken farko da ya yi nasara kawai yana saita tushe. Canje-canjen gaske kawai ke haifar da layin tarihi da kuma haifar da imel." },
          ],
        },
        {
          id: "configure-mail", title: "Saita akwatin wasiƙarku",
          blocks: [
            { html: `<p>Yawancin masu samar da sabis suna buƙatar saiti na farko kawai. Zaɓi mai samar da sabis ɗinku, kuma an cika maka sabar, tashar, da yanayin tsaro.</p>` },
            { img: "settings.png", cap: "Shafin Saituna: sabar SMTP, zaɓuɓɓukan lura, da lura na IP na gida." },
            { html: `<table>
              <thead><tr><th>Filin</th><th>Ma'ana</th></tr></thead>
              <tbody>
                <tr><td>Mai samar da imel</td><td>Saitin farko da ke cika sabar, tashar, da tsaro. Zaɓi “Na Musamman” don shigar da su da hannu.</td></tr>
                <tr><td>Sabar</td><td>Mai masaukin SMTP, misali <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Tasha</td><td>Yawanci 465 (SSL/TLS) ko 587 (STARTTLS).</td></tr>
                <tr><td>Tsaro</td><td>SSL/TLS 465, STARTTLS 587, ko mara boye 25.</td></tr>
                <tr><td>Asusu</td><td>Cikakken adireshin akwatin wasiƙarku, misali <code>name@qq.com</code>.</td></tr>
                <tr><td>Kalmar sirri / lambar app</td><td>Kalmar sirri ta musamman ta app (lambar izini), ba kalmar sirrin shiga ba.</td></tr>
                <tr><td>Mai aikawa</td><td>Adireshin Daga. Bar shi ba komai don amfani da adireshin asusun.</td></tr>
                <tr><td>Masu karɓa</td><td>Adireshi ɗaya ko fiye, wanda aka raba da alamomin semicolons.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Lambobin app, ba kalmomin sirri ba", body: "QQ, 163, Gmail, Outlook da yawancin masu samar da sabis suna buƙatar kalmar sirri ta musamman ta app da aka ƙirƙira a saitunan yanar gizo na mai samar da sabis. Duba “Samun kalmar sirrin app” a ƙasa." },
          ],
        },
        {
          id: "test-mail", title: "Aika imel na gwaji",
          blocks: [
            { html: `<p>Danna <strong>Aika gwaji</strong> a shafin Saituna. Software zai yi bincike na gaske na IP na jama'a da kuma gwajin adaftar gida, sannan ya aiko da saƙo a cikin tsarin guda ɗaya da aka haɗa wanda ake amfani da shi don sanarwar canji. Akwatin nasara yana nufin saitunan SMTP ɗinku daidai ne.</p>` },
            { note: "info", title: "Tsari iri ɗaya da imel na gaske", body: "Imel ɗin gwaji yana nuna lokaci na yanzu, sunan mai masauki, dalili, cikakkun bayanai na IP na jama'a, da cikakken jerin adaftar gida, don haka kuna iya ganin yadda ainihin sanarwa take kama." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Sashi na 2 · Manazarta",
      items: [
        {
          id: "ref-monitor", title: "Shafin Lura (babban taga)",
          blocks: [
            { html: `<p>Shafin Lura shine babban allo. Yana nuna IP na jama'a na yanzu, adaftar hanyar sadarwa ta gida, da tarihin canjin IP.</p>` },
            { img: "main-monitor.png", cap: "Shafin Lura." },
            { html: `<h3>Katin IP na jama'a</h3>
              <ul>
                <li><strong>IP na jama'a na yanzu</strong> — adireshin egress IPv4 na ƙarshe da aka gano, tare da alamar matsayi (Yana lura / An dakatar / Yana bincika / Sabis yana lura).</li>
                <li><strong>Hanyar sadarwa ta gida</strong> — IPv4 na LAN na farko na wannan na'ura, misali <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — adireshin IPv6 na duniya idan akwai, in ba haka ba bayanin cewa adireshin link-local kawai aka samu.</li>
              </ul>
              <h3>Maɓallai</h3>
              <ul>
                <li><strong>Bincika yanzu</strong> — gudanar da bincike ɗaya nan take ba tare da jiran tazarar ba.</li>
                <li><strong>Dakatar / Ci gaba</strong> — dakatar ko sake fara bincike na atomatik; mai ƙidaya lokaci yana dakatarwa yayin da ake dakatarwa.</li>
                <li><strong>Gwada IPv6</strong> — gudanar da bincike na lokaci ɗaya na haɗin/hane IPv6.</li>
              </ul>
              <h3>Layin matsayi</h3>
              <p>Yana nuna lokacin bincike na ƙarshe, ƙidaya lokaci zuwa bincike na gaba, da tazara na yanzu, misali <em>Bincike na gaba: 59:54 (kowane minti 60)</em>. Idan sabis na baya yana gudana, yana bayyana cewa an mika lura ga sabis.</p>
              <h3>Sandar alama ta sama</h3>
              <p>A gefen dama na babban banner na sama akwai haɗin rubutu na “Game da”; danna shi don buɗe akwatin Game da. Ƙaramin alamar matsayi kusa da shi tana nuna ko lura tana aiki.</p>` },
            { html: `<h3>Haɗin hanyar sadarwa ta gida</h3>
              <p>Tebur na adaftar masu aiki, masu samun intanet, waɗanda ba na kama-da-wane ba: suna, IPv4, da IPv6. Adaftar kama-da-wane (VPN, Hyper-V, VMware, VirtualBox, loopback) ana cire su ta atomatik. Kowane sakamakon bincike kuma ana rubuta shi a cikin tarihin adaftar gida.</p>` },
            { html: `<h3>Tarihin canjin IP</h3>
              <p>Layi ɗaya ga kowane canji na gaske: lokacin bincike, tsohuwar IP, sabuwar IP, da matsayin imel. Danna dama layi don kwafin IP, sake aika wannan sanarwa, ko share duk bayanan.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Shafin Saituna",
          blocks: [
            { img: "settings.png", cap: "Shafin Saituna." },
            { html: `<h3>Sabar imel ta SMTP</h3>
              <p>Saitin farko da aka gina: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Zaɓin saitin farko yana cika sabar, tasha, da tsaro; zaɓi “Na Musamman” don shigar da su da hannu. Shawara a ƙarƙashin filayen tana tunatar da ku yadda za ku sami lambar app don mai samar da sabis ɗin da kuka zaɓa.</p>
              <h3>Lura</h3>
              <table>
                <thead><tr><th>Saiti</th><th>Ma'ana</th></tr></thead>
                <tbody>
                  <tr><td>Harshe</td><td>Harshen mu'amala. Kowane fakitin <code>.ini</code> a cikin babban fayil na <code>lang</code> yana bayyana a nan.</td></tr>
                  <tr><td>Tazarar bincike (mintuna)</td><td>Sau nawa ake duba IP na jama'a. Tsoho 60.</td></tr>
                  <tr><td>Ƙayyadadden lokacin haɗi (daƙiƙa)</td><td>Ƙayyadadden lokacin buƙata ta kowane tushe. Mafi ƙanƙanta 3, tsoho 10.</td></tr>
                  <tr><td>Sunan na'ura</td><td>Suna ga wannan na'ura, wanda ake nuni da shi a cikin imel ɗin sanarwa don ku iya rarrabe kwamfutoci da yawa.</td></tr>
                  <tr><td>Fara da Windows</td><td>Yi rijistar shirin don farawa ta atomatik don mai amfani na yanzu.</td></tr>
                  <tr><td>Rage zuwa tray idan an rufe</td><td>Rufe taga yana ɓoye shi zuwa yankin sanarwa maimakon fita.</td></tr>
                  <tr><td>Sanarwa lokacin IP ta canza</td><td>Nuna balloon tray lokacin IP ta canza.</td></tr>
                  <tr><td>Aika imel na tushe a fara aiki na farko</td><td>Lokacin da babu tarihi tukuna, aika saƙon tushe ɗaya.</td></tr>
                </tbody>
              </table>
              <h3>Lura na IP na gida</h3>
              <table>
                <thead><tr><th>Saiti</th><th>Ma'ana</th></tr></thead>
                <tbody>
                  <tr><td>Kunna imel na canjin IP na gida</td><td>Hakanan aika imel lokacin da adireshin adaftar gida ya canza. Koyaushe ana nuna bayanin adaftar a babban allo ba tare da la'akari da wannan zaɓin ba.</td></tr>
                  <tr><td>Fi son IPv4 na jama'a (mara sirri)</td><td>Lokacin zaɓar "IPv4 na gida", fi son adireshi na jama'a (mara RFC1918) idan akwai.</td></tr>
                </tbody>
              </table>
              <h3>Sabis na sa ido na baya</h3>
              <p>Duba “Kunna sabis na sa ido na baya (yana gudana a farawa, ba a buƙatar shiga)” yana shigar da sabis da ke gudana a matsayin SYSTEM kuma yana fara lura/aika imel a lokacin farawa, kafin kowa ya shiga. Duba sashin “Sabis na sa ido na baya”.</p>` },
            { html: `<h3>Maɓallai</h3>
              <ul>
                <li><strong>Adana</strong> — tabbatar da rubuta saitunan zuwa <code>config\\config.json</code>.</li>
                <li><strong>Aika gwaji</strong> — aika saƙon gwaji tare da saitunan na yanzu (yana adana da farko).</li>
                <li><strong>Buɗe babban fayil ɗin bayanai</strong> — buɗe mai bincika babban fayil da aka gina a ciki na <code>config</code>.</li>
                <li><strong>Kunna IPv6 na gida</strong> — kunna IPv6 mai jagora, yana buƙatar haƙƙin admin.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Imel na sanarwa",
          blocks: [
            { html: `<p>Duk sanarwa — canjin IP na jama'a, canjin hanyar sadarwa ta gida, da imel na gwaji — suna raba tsari guda ɗaya da aka haɗa:</p>
              <ol>
                <li><strong>Lokaci</strong> da <strong>sunan na'ura</strong> (sunan mai masauki).</li>
                <li><strong>Dalilin canji</strong> (IP na jama'a ta canza / adaftar gida ta canza / gwaji).</li>
                <li><strong>Cikakkun bayanai na IP na jama'a</strong> — IPv4, da kuma IPv6 na duniya na wannan na'ura da prefix ɗinsa idan akwai.</li>
                <li><strong>Jerin adaftar hanyar sadarwa ta gida</strong> — kowane adafta mai aiki tare da IPv4/IPv6 ɗinsa.</li>
              </ol>` },
            { note: "info", title: "Canje-canjen gaske kawai ke aika imel", body: "Binciken da ya gaza ko adireshin da bai canza ba ba ya aika imel ɗin canji. Ana rubuta gazawa kuma a nuna su a layin matsayi." },
            { note: "tip", title: "Tunatar da sabuntawa", body: "Bayan ƙarewar biyan kuɗi, app ɗin yana aika tunatar da sabuntawa maimakon imel ɗin canjin IP; sabuntawa yana dawo da sanarwar canji na yau da kullun." },
          ],
        },
        {
          id: "ref-history", title: "Tarihi da fayilolin bayanai",
          blocks: [
            { html: `<table>
              <thead><tr><th>Hanya</th><th>Manufa</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Duk saituna. An ɓoye kalmomin sirri da Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Tarihin canjin IP (iyakar tsoho layuka 500).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Tarihin gudana, gazawar gano, kurakuran tushe.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Hotunan adafta masu tsari, ɗaya ga kowane bincike.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Tagan babban fayil ɗin bayanai da aka gina a ciki (Buɗe babban fayil ɗin bayanai)." },
            { note: "warn", title: "Kalmar sirri tana ɗaure da wannan kwamfuta", body: "An ɓoye kalmomin sirri da DPAPI ga mai amfani na yanzu. Bayan ƙaura zuwa wata PC dole ne ku sake shigar da lambar app; tsohuwar ƙimarsa da aka ɓoye ba za a iya buɗe ta a wani wuri ba." },
          ],
        },
        {
          id: "ref-tray", title: "Alamar tray da menu",
          blocks: [
            { html: `<p>Rufe taga (tare da kunna "rage zuwa tray") yana ɓoye shi zuwa yankin sanarwa. Danna hagu alamar tray don mayar da taga.</p>
              <p>Danna dama yana buɗe menu na tray. Buɗe menu da gangan bai<strong>sa</strong> ɗaga ko mayar da babban taga ba.</p>
              <ul>
                <li><strong>Nuna babban taga</strong> — mayar da taga.</li>
                <li><strong>Bincika yanzu</strong> — gudanar da bincike ɗaya.</li>
                <li><strong>Dakatar / Ci gaba</strong> — sauya bincike na atomatik.</li>
                <li><strong>Fara da Windows</strong> — yanayin da aka duba yana nuna saitin na yanzu.</li>
                <li><strong>Taimako / Jagorar mai amfani</strong> — canza zuwa shafin Taimako da aka gina a ciki.</li>
                <li><strong>Game da</strong> — sigar, babban fayil ɗin bayanai, halin lasisi, tazara, masu karɓa, sabar SMTP, da jerin tushen gano.</li>
                <li><strong>Biyan kuɗi / Siya…</strong> — buɗe shafin biyan kuɗi a cikin Microsoft Store.</li>
                <li><strong>Sabis na baya</strong> — duba yana nufin sabis ɗin yana gudana; danna don farawa/dakatarwa.</li>
                <li><strong>Fita</strong> — bar shirin gaba ɗaya.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menu ɗin danna dama na tray.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Akwatin Game da",
          blocks: [
            { html: `<p>Kuna iya buɗe akwatin Game da daga wurare biyu: haɗin rubutu na “Game da” a gefen dama na babban banner na sama, ko menu na tray → Game da; dukansu suna yin abu ɗaya.</p>
              <p>Akwatin yana nuna sigar, ƙimar ƙira da lambar, babban fayil ɗin bayanai, babban fayil ɗin tarihi, tazarar bincike, masu karɓa da aka saita da sabar SMTP, jerin tushen gano IP da aka tsara, da kuma <strong>halin lasisi</strong> na yanzu (gwaji / kwanakin da suka rage / kusa da ƙarewa / an biya kuɗi / ya ƙare). Ana gwada tushen bisa tsari kuma ana amfani da IPv4 na farko da ya yi nasara.</p>` },
            { img: "about-new.png", cap: "Akwatin Game da tare da halin lasisi da jerin tushen gano.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Sabis na sa ido na baya",
          blocks: [
            { html: `<p>A matsayin tsoho, app ɗin shirin ne na tebur na yau da kullun: yana sa ido ne kawai lokacin da kuka shiga kuma yana gudana. Idan kuna son ya fara sa ido tun lokacin farawa, ba tare da wani ya shiga ba (misali, uwar garken da ake sake kunna shi ba tare da kulawa ba), kunna “Kunna sabis na sa ido na baya” a cikin Saituna.</p>
              <ul>
                <li>Lokacin da aka kunna, app ɗin yana shigar da sabis da ke gudana a matsayin SYSTEM kuma yana farawa ta atomatik a lokacin farawa.</li>
                <li>Yayin da sabis ɗin ke gudana, shi ne ke yin bincike na lokaci-lokaci da aika imel; GUI kawai yana nuna matsayi da saituna, kuma alamar tana karanta “Sabis yana lura”.</li>
                <li>Lokacin da sabis ɗin ya tsaya, GUI yana karɓar sa ido ta atomatik.</li>
                <li>Kunna/kashe sabis ɗin yana buƙatar haƙƙin mai gudanarwa (UAC).</li>
              </ul>` },
            { note: "warn", title: "Yana raba fayil ɗin saiti ɗaya", body: "Sabis ɗin da GUI suna karanta <code>config\\config.json</code> iri ɗaya. Cika kuma adana SMTP, tazara, da sauran saituna kafin kunna sabis ɗin." },
            { note: "info", title: "Hakanan canza daga tray", body: "Abun “Sabis na sa ido na baya” a cikin menu na tray shima yana farawa/dakatar da sabis ɗin; alamar dubawarsa tana nuna ko yana gudana." },
          ],
        },
        {
          id: "ref-ipv6", title: "Tallafin IPv6",
          blocks: [
            { html: `<p>Sa ido na canji na atomatik yana rufe <strong>IPv4</strong> na jama'a kawai. Software kuma yana gano adireshin IPv6 na duniya na na'urar kuma yana nuna shi a babban kati da a cikin sanarwa. Maɓallin "Gwada IPv6" yana gudanar da bincike na lokaci ɗaya, kuma "Kunna IPv6 na gida" yana jagorantar ku ta kunna IPv6 tare da haƙƙin admin (yana sake farawa da haɓaka kuma yana ba da rahoton sakamakon).</p>` },
            { note: "info", title: "Tallafin router har yanzu ana buƙata", body: "Kunna IPv6 akan PC bai isa ba; router/ISP ɗinku dole ne ma su samar da IPv6. Bayan carrier-grade NAT, haɗin shigowa ya kasance ba zai yiwu ba." },
          ],
        },
        {
          id: "ref-language", title: "Fakitin harshe",
          blocks: [
            { html: `<p>An fassara mu'amalar gaba ɗaya ta fakitin <code>.ini</code> a cikin babban fayil na <code>lang</code> (<code>key=value</code>, UTF-8). Danna maɓallin duniya don canza harshe; ana adana zaɓin kuma a yi amfani da shi nan take. Don ƙara harshe, saka sabon fayil na <code>&lt;locale&gt;.ini</code> a cikin <code>lang</code>; yana bayyana a jerin a ƙaddamarwa na gaba.</p>` },
            { note: "tip", title: "Maɓallan da suka ɓace suna koma baya", body: "Idan fakitin ya ɓace maɓalli, software na komawa ga rubutun Turanci da aka gina a ciki (ko nuna maɓallin kansa), don haka fassara mara cika har yanzu tana aiki." },
          ],
        },
        {
          id: "ref-license", title: "Gwaji da biyan kuɗi",
          blocks: [
            { html: `<p>IP Poster kyauta ne don gwadawa na <strong>kwanaki 30</strong> tare da kunna duk fasaloli. Bayan gwajin <strong>US$1.99 ne a kowace shekara</strong>, ana caje shi ta <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Gwaji</strong> — kwanaki 30, cikakken aiki.</li>
                <li><strong>Biyan kuɗi</strong> — US$1.99/shekara ta Microsoft Store. Lasisin yana bin asusun Microsoft ɗinku, don haka sake shigarwa ko ƙaura zuwa wata PC tare da asusu ɗaya yana dawo da shi ta atomatik.</li>
                <li><strong>Bayan ƙarewa</strong> — sabbin imel ɗin canjin IP suna tsayawa kuma ana aika tunatar da sabuntawa a maimakonsu; sabuntawa yana dawo da duk sanarwa.</li>
                <li><strong>Matsayi</strong> — software yana duba matsayin biyan kuɗi ta Microsoft Store a lokacin farawa; kuna iya ganin shi kuma a cikin akwatin Game da.</li>
              </ul>` },
            { note: "info", title: "Duba kwanakin da suka rage a Game da", body: "Akwatin Game da yana nuna kwanakin gwaji da suka rage, sanarwar kusa da ƙarewa, ko halin biyan kuɗi. Bayan ƙarewa, sabunta ta hanyar Store ta amfani da shigarwar biyan kuɗi a cikin menu na tray ko akwatin Game da." },
            { note: "warn", title: "Sarrafa biyan kuɗi a Store", body: "Sayi, sabuntawa, soke, da mayar da kuɗi ana gudanar da su ta Microsoft Store. Dokokin biyan kuɗi da biya suna bin sharuɗɗan Store." },
          ],
        },
        {
          id: "ref-faq", title: "Gyara matsala / Tambayoyi da ake yawan yi",
          blocks: [
            { faq: [
              { q: "Babu imel da ya iso", a: "Duba sabar SMTP, tasha, da yanayin tsaro, kuma tabbatar kuna amfani da kalmar sirri ta musamman ta app, ba kalmar sirrin shiga ba. Yi amfani da “Aika gwaji” don ganin ainihin kuskuren. Hakanan duba babban fayil ɗin spam." },
              { q: "An ƙi lambar app", a: "Yawancin masu samar da sabis suna buƙatar kalmar sirri ta musamman ta app (lambar izini) da aka ƙirƙira a saitunan yanar gizo na mai samar da sabis. QQ da 163 suma suna buƙatar kunna sabis ɗin SMTP." },
              { q: "Gano IP na jama'a ya gaza", a: "Duk tushen gano na iya zama ba a isa gare su ba. Duba haɗin intanet ɗinku da wuta (firewall). Ana gwada tushen bisa tsari; akwatin Game da ya jera su." },
              { q: "Gurbatattun Sinanci a mu'amala", a: "An haɗa aikin da /utf-8. Idan kun gyara kuma sake gina shi da kanku, kiyaye wannan zaɓin mai haɗawa." },
              { q: "“Buɗe babban fayil ɗin bayanai” baya yin komai", a: "Shirin yana amfani da taga babban fayil da aka gina a ciki maimakon Explorer. Idan Explorer ɗin kansa ya lalace, sake farar shi ko sake kunna kwamfutar." },
              { q: "Jerin harshe ya yi kamar bai cika ba", a: "Jeri mai ƙuntatawa na harshe yanzu yana da sandar gungurawa; gungura don ganin duk fakitoci. Yi amfani da akwatin nema a saman wannan shafin don nemo batutuwa a duk harsuna." },
              { q: "Na sami sanarwa ba tare da canji na gaske ba", a: "Lura na adaftar gida ya bambanta da lura na IP na jama'a. Idan an kunna shi, canji a adireshin LAN/IPv6 kuma yana haifar da sanarwa." },
              { q: "Tsohon saitunan ba sa buɗewa bayan ƙaura PC", a: "An ɓoye kalmomin sirri da DPAPI ga mai amfani na asali. Sake shigar da lambar app akan sabuwar na'ura; sauran saitunan na iya ɗaukuwa." },
              { q: "Za a iya sa ido ba tare da buɗe app ɗin ba?", a: "E. Kunna sabis na sa ido na baya a cikin Saituna; yana gudana a matsayin SYSTEM a lokacin farawa kuma yana sa ido/aika imel ba tare da wani ya shiga ba. Kunna shi yana buƙatar haƙƙin mai gudanarwa (UAC)." },
              { q: "Me ake gani lokacin da sabis ɗin ke gudana?", a: "Alamar matsayi tana karanta “Sabis yana lura” kuma tana bayyana cewa an mika lura ga sabis na baya; GUI kawai yana nuna matsayi da saituna." },
              { q: "Ina Game da a cikin babban taga?", a: "Babban banner na sama yana da haɗin rubutu na “Game da” a gefen dama; menu na tray kuma yana da abun Game da." },
              { q: "Zan iya amfani da shi bayan gwaji ya ƙare?", a: "Bayan ƙarewa, sabbin imel ɗin canjin IP suna tsayawa kuma ana aika tunatar da sabuntawa a maimakonsu. Sabuntawa a cikin Microsoft Store yana dawo da duk sanarwa. Akwatin Game da yana nuna kwanakin da suka rage da kuma halin biyan kuɗi." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Sashi na 3 · Doka",
      items: [
        {
          id: "disclaimer", title: "Rashin alhaki",
          blocks: [
            { html: `<h3>An bayar "kamar yadda yake"</h3>
              <p>An bayar da software "kamar yadda yake", ba tare da wani tabbaci na zahiri ko na ciki na dacewa, dogaro, rashin kuskure, ko dacewa da wata manufa ta musamman ba.</p>
              <h3>Yi amfani a kan haɗarin ku</h3>
              <p>Kun fahimta kuma kun yarda cewa kuna amfani da software a kan haɗarin ku. A iyakar yadda doka ta ba da izini, mai haɓakawa ba shi da alhaki ga kowane asarar kai tsaye ko wanda ba kai tsaye ba, gami da amma ba iyakance ga asarar bayanai, katsewar kasuwanci, lalacewar na'ura, ko sanarwar canjin IP da ta ɓace ko ta yi ƙarya, waɗanda suka taso daga amfani ko rashin ikon amfani da software.</p>
              <h3>Ba don faɗakarwar samarwa ba</h3>
              <p>Wannan kayan aiki ne na saukaka don yanayin IP mai canzawa. Kada ku dogara da shi a matsayin hanyar faɗakarwa tilo don tsarin samarwa ko tsaro mai mahimmanci.</p>
              <h3>Biyan kuɗi</h3>
              <p>Biyan kuɗi yana ba da lasisi don amfani da software. Ba alƙawari ba ne game da sakamakon lura ko samuwar sabis. Biya, sabuntawa, da mayar da kuɗi ana aiwatar da su ta Microsoft Store a ƙarƙashin nasa sharuɗɗa.</p>` },
          ],
        },
        {
          id: "privacy", title: "Manufofin sirri",
          blocks: [
            { html: `<p>Wannan aikace-aikacen yana aiki gaba ɗaya a kan kwamfutar ku kuma ba ya loda saituna, tarihi ko sakamakon ganowa zuwa kowace sabar. Yana shiga intanet ne kawai don:</p>
              <ol>
                <li><strong>Karanta IP na jama'a</strong> — ana aika buƙatu zuwa ayyukan neman IP don samun adireshin jama'a; kamar kowace buƙatar yanar gizo, sabis ɗin na iya ganin adireshin IP ɗinka. Ana iya canza tushen a <code>config.json</code>.</li>
                <li><strong>Akwatin wasiƙar da kuka saita</strong> — ana aika imel ɗin sanarwa (IP na jama'a, bayanin adaftar gida) kawai ga masu karɓa da kuka ƙayyade, ta sabar SMTP da kuka shigar.</li>
                <li><strong>Microsoft Store</strong> — sadarwar Store ta yau da kullun don lasisi da biyan kuɗi na biyan kuɗi.</li>
              </ol>
              <p>Duk sakamakon ganowa, saituna da tarihi ana ajiye su a babban fayil ɗin bayanai na IPPoster (ana iya buɗe shi daga shafin Saituna). Babu abin da ake lodawa wani wuri. Babu telemetry, nazari ko talla.</p>` },
            { note: "tip", title: "Kai ne ke da iko", body: "Share babban fayil ɗin bayanai don cire duk bayanan gida. Domin ba a adana komai a nesa, cire shirin ba ya barin kwafin a gefen sabar." },
          ],
        },
      ],
    },
  ],
};
