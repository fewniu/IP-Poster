/* IP Poster 帮助内容 — Kiswahili (Kenya)
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["sw-KE"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Tafuta usaidizi…",
    searchEmpty: "Hakuna mada inayolingana",
    tocTitle: "Yaliyomo",
    langSearchPlaceholder: "Tafuta lugha…",
    themeLight: "Badilisha hadi hali nyepesi",
    themeDark: "Badilisha hadi hali nyeusi",
    onThisPage: "Kwenye ukurasa huu",
    prev: "Iliyopita",
    next: "Ijayo",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Sehemu ya 1 · Kuanza",
      items: [
        {
          id: "intro", title: "Programu hii hufanya nini",
          blocks: [
            { html: `<p class="lead">IP Poster ni zana ya Windows inayoweza kubebeka ambayo huangalia anwani ya IPv4 ya umma ya kompyuta hii kwa ratiba na kukutumia barua pepe kila anwani inapobadilika. Inaweza pia kufuatilia anwani za kila adapta ya mtandao wa ndani (LAN / IPv6).</p>` },
            { html: `<p>Imeundwa kwa ajili ya mtandao wa nyumbani wenye IP inayobadilika, ufikiaji wa mbali (Remote Desktop, NAS, SSH), na mazingira ya DDNS ambapo hostname maalum huelekeza kwenye anwani inayobadilika. Unaweza kuitumia kama programu ya kawaida ya mezani, au kuwezesha chaguo la hiari la “huduma ya ufuatiliaji wa usuli” katika Mipangilio ili ianze kufuatilia na kutuma barua pepe wakati wa kuwasha, kabla ya mtu yeyote kuingia.</p>` },
            { note: "tip", title: "Inafanya kazi kabisa kwenye PC yako", body: "Miunganisho pekee inayotoka ni kwa sanduku la barua ulilolisanidi na kwa Microsoft Store kwa ajili ya leseni. Hakuna kingine." },
          ],
        },
        {
          id: "install", title: "Usakinishaji na uanzishaji wa kwanza",
          blocks: [
            { html: `<p>IP Poster ni faili moja inayoweza kutekelezwa pamoja na folda ya <code>lang</code> na folda ya <code>config</code> inayoweza kuandikwa. Unaweza kuipata kwa njia mbili:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — isakinishe kama programu yoyote ya Store; leseni inashughulikiwa kiotomatiki.</li>
                <li><strong>Nakala inayobebeka</strong> — toa folda popote panapoweza kuandikwa na uendeshe <code>IPPoster.exe</code>. Hakuna usakinishaji unaohitajika.</li>
              </ul>` },
            { html: `<p>Wakati wa uanzishaji wa kwanza programu huangalia tukio moja, hupakia kifurushi chako cha lugha, na huanza kufuatilia baada ya takriban sekunde tano. Ukaguzi wa kwanza unarekodi tu msingi; hakuna barua pepe inayotumwa mpaka anwani ijabadilike kweli (isipokuwa uwezeshe chaguo la barua pepe la msingi).</p>` },
            { note: "warn", title: "Epuka folda zilizolindwa", body: "Ukiweka toleo linalobebeka chini ya <code>C:\\Program Files</code> au eneo lingine lililolindwa, mtumiaji wa kawaida hawezi kuandika folda ya <code>config</code>. Weka mahali panapoweza kuandikwa, kwa mfano <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Kichupo cha Ufuatiliaji wakati wa uanzishaji wa kwanza, kikiwa tayari kinaonyesha IP ya umma ya sasa na adapta za ndani." },
          ],
        },
        {
          id: "quickstart", title: "Kuanza haraka (dakika 3)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Fungua Mipangilio</strong> na ujaze seva ya SMTP, akaunti, nenosiri la programu, mtumaji, na wapokeaji.</li>
              <li><strong>Bonyeza “Tuma mtihani”</strong> ili kuthibitisha kwamba unapokea barua pepe kweli.</li>
              <li><strong>Weka muda wa ukaguzi</strong> (dakika) na ubonyeze “Hifadhi”.</li>
              <li><strong>Rudi kwenye kichupo cha Ufuatiliaji</strong> na usubiri ukaguzi wa kwanza wa kiotomatiki.</li>
            </ol>` },
            { note: "info", title: "Msingi kwanza", body: "Ukaguzi wa kwanza uliofaulu unaweka msingi tu. Mabadiliko halisi pekee huunda rekodi ya historia na kuchochea barua pepe." },
          ],
        },
        {
          id: "configure-mail", title: "Sanidi sanduku lako la barua",
          blocks: [
            { html: `<p>Watoa huduma wengi wanahitaji tu mpangilio wa awali. Chagua mtoa huduma wako, na seva, lango, na hali ya usalama hujazwa kwako.</p>` },
            { img: "settings.png", cap: "Kichupo cha Mipangilio: seva ya SMTP, chaguo za ufuatiliaji, na ufuatiliaji wa IP ya ndani." },
            { html: `<table>
              <thead><tr><th>Sehemu</th><th>Maana</th></tr></thead>
              <tbody>
                <tr><td>Mtoa huduma wa barua</td><td>Mpangilio wa awali unaojaza seva, lango, na usalama. Chagua “Maalum” ili kujaza kwa mikono.</td></tr>
                <tr><td>Seva</td><td>Seva ya SMTP, k.m. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Lango</td><td>Kwa kawaida 465 (SSL/TLS) au 587 (STARTTLS).</td></tr>
                <tr><td>Usalama</td><td>SSL/TLS 465, STARTTLS 587, au isiyo na usimbaji 25.</td></tr>
                <tr><td>Akaunti</td><td>Anwani yako kamili ya sanduku la barua, k.m. <code>name@qq.com</code>.</td></tr>
                <tr><td>Nenosiri / nambari ya programu</td><td>Nenosiri maalum la programu (nambari ya idhini), si nenosiri lako la kuingia.</td></tr>
                <tr><td>Mtumaji</td><td>Anwani ya Kutoka. Acha tupu ili utumie anwani ya akaunti.</td></tr>
                <tr><td>Wapokeaji</td><td>Anwani moja au zaidi, zikitenganishwa na semicolons.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Nambari za programu, si nenosiri", body: "QQ, 163, Gmail, Outlook na watoa huduma wengi wanahitaji nenosiri maalum la programu linalotengenezwa kwenye mipangilio ya wavuti ya mtoa huduma. Tazama “Pata nenosiri la programu” hapa chini." },
          ],
        },
        {
          id: "test-mail", title: "Tuma barua pepe ya mtihani",
          blocks: [
            { html: `<p>Bonyeza <strong>Tuma mtihani</strong> kwenye kichupo cha Mipangilio. Programu itafanya utafutaji halisi wa IP ya umma na uchunguzi wa adapta za ndani, kisha tutume ujumbe katika muundo ule ule uliounganishwa unaotumika kwa taarifa za mabadiliko. Sanduku la mafanikio lina maana kwamba mipangilio yako ya SMTP ni sahihi.</p>` },
            { note: "info", title: "Muundo sawa na barua halisi", body: "Barua ya mtihani inaonyesha muda wa sasa, jina la seva, sababu, maelezo ya IP ya umma, na orodha kamili ya adapta za ndani, ili uweze kuona jinsi taarifa halisi inavyoonekana." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Sehemu ya 2 · Rejea",
      items: [
        {
          id: "ref-monitor", title: "Kichupo cha Ufuatiliaji (dirisha kuu)",
          blocks: [
            { html: `<p>Kichupo cha Ufuatiliaji ndicho skrini kuu. Inaonyesha IP ya umma ya sasa, adapta za mtandao wa ndani, na historia ya mabadiliko ya IP.</p>` },
            { img: "main-monitor.png", cap: "Kichupo cha Ufuatiliaji." },
            { html: `<h3>Kadi ya IP ya umma</h3>
              <ul>
                <li><strong>IP ya umma ya sasa</strong> — anwani ya mwisho ya IPv4 ya egress iliyogunduliwa, yenye beji ya hali (Inafuatilia / Imesitishwa / Inachunguza / Huduma inafuatilia).</li>
                <li><strong>Mtandao wa ndani</strong> — IPv4 kuu ya LAN ya mashine hii, k.m. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — anwani ya kimataifa ya IPv6 ikiwa inapatikana, vinginevyo taarifa kwamba anwani ya link-local pekee ilipatikana.</li>
              </ul>
              <h3>Vifungo</h3>
              <ul>
                <li><strong>Chunguza sasa</strong> — endesha ukaguzi mmoja mara moja bila kusubiri muda.</li>
                <li><strong>Simamisha / Endelea</strong> — simamisha au anza upya ukaguzi wa kiotomatiki; kipima muda kinasimamishwa ukiwa umesimama.</li>
                <li><strong>Jaribu IPv6</strong> — endesha ukaguzi wa mara moja wa muunganisho/utambuzi wa IPv6.</li>
              </ul>
              <h3>Mstari wa hali</h3>
              <p>Unaonyesha muda wa ukaguzi wa mwisho, hesabu ya muda hadi ukaguzi ujao, na muda wa sasa, k.m. <em>Ukaguzi ujao: 59:54 (kila dakika 60)</em>. Ikiwa huduma ya usuli inafanya kazi, inabainisha kuwa ufuatiliaji umekabidhiwa kwa huduma hiyo.</p>
              <h3>Baa la chapa ya juu</h3>
              <p>Kwenye bendera ya juu yenye rangi ya gradient, upande wa kulia kuna kiungo cha maandishi cha “Kuhusu”; bonyeza ili kufungua sanduku la Kuhusu. Kidonge cha hali kilicho karibu nacho kinaonyesha kama ufuatiliaji unafanya kazi.</p>` },
            { html: `<h3>Miunganisho ya mtandao wa ndani</h3>
              <p>Jedwali la adapta zinazofanya kazi, zinazoweza kufikia intaneti, zisizo za kawaida: jina, IPv4, na IPv6. Adapta za kawaida (VPN, Hyper-V, VMware, VirtualBox, loopback) hutengwa kiotomatiki. Kila matokeo ya ukaguzi pia huandikwa kwenye kumbukumbu ya adapta za ndani.</p>` },
            { html: `<h3>Historia ya mabadiliko ya IP</h3>
              <p>Mstari mmoja kwa kila mabadiliko halisi: muda wa ukaguzi, IP ya zamani, IP mpya, na hali ya barua pepe. Bonyeza kulia mstari ili kunakili IP, kutuma tena taarifa hiyo, au kufuta rekodi zote.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Kichupo cha Mipangilio",
          blocks: [
            { img: "settings.png", cap: "Kichupo cha Mipangilio." },
            { html: `<h3>Seva ya barua ya SMTP</h3>
              <p>Vipangilio vya awali vilivyojengwa ndani: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Kuchagua kipangilio cha awali hujaza seva, lango, na usalama; chagua “Maalum” ili kujaza kwa mikono. Kidokezo chini ya sehemu hukukumbusha jinsi ya kupata nambari ya programu kwa mtoa huduma uliochagua.</p>
              <h3>Ufuatiliaji</h3>
              <table>
                <thead><tr><th>Mpangilio</th><th>Maana</th></tr></thead>
                <tbody>
                  <tr><td>Lugha</td><td>Lugha ya kiolesura. Kifurushi chochote cha <code>.ini</code> kwenye folda ya <code>lang</code> kinaonekana hapa.</td></tr>
                  <tr><td>Muda wa ukaguzi (dakika)</td><td>Mara ngapi kuangalia IP ya umma. Chaguo-msingi 60.</td></tr>
                  <tr><td>Muda wa kuisha wa muunganisho (sekunde)</td><td>Muda wa kuisha wa ombi kwa kila chanzo. Kiwango cha chini 3, chaguo-msingi 10.</td></tr>
                  <tr><td>Jina la kifaa</td><td>Jina la mashine hii, linaloonyeshwa kwenye barua pepe za taarifa ili uweze kutofautisha kompyuta nyingi.</td></tr>
                  <tr><td>Anza na Windows</td><td>Andikisha programu kuanza kiotomatiki kwa mtumiaji wa sasa.</td></tr>
                  <tr><td>Punguza kwenye tray ukifunga</td><td>Kufunga dirisha kunaficha hadi eneo la taarifa badala ya kutoka.</td></tr>
                  <tr><td>Taarifa wakati IP inabadilika</td><td>Onyesha baluni ya tray wakati IP inabadilika.</td></tr>
                  <tr><td>Tuma barua pepe ya msingi kwenye uanzishaji wa kwanza</td><td>Wakati hakuna historia bado, tuma ujumbe mmoja wa msingi.</td></tr>
                </tbody>
              </table>
              <h3>Ufuatiliaji wa IP ya ndani</h3>
              <table>
                <thead><tr><th>Mpangilio</th><th>Maana</th></tr></thead>
                <tbody>
                  <tr><td>Washa barua pepe ya mabadiliko ya IP ya ndani</td><td>Pia tuma barua pepe wakati anwani ya adapta ya ndani inabadilika. Taarifa ya adapta huonyeshwa kila wakati kwenye skrini kuu bila kujali chaguo hili.</td></tr>
                  <tr><td>Pendelea IPv4 ya umma (isiyo ya faragha)</td><td>Wakati wa kuchagua "IPv4 ya ndani", pendelea anwani ya umma (isiyo ya RFC1918) ikiwa ipo.</td></tr>
                </tbody>
              </table>
              <h3>Huduma ya ufuatiliaji wa usuli</h3>
              <p>Kuchagua “Washa huduma ya ufuatiliaji wa usuli (inafanya kazi wakati wa kuwasha, hakuna kuingia kunahitajika)” husakinisha huduma inayoendeshwa kama SYSTEM na kuanza kufuatilia/kutuma barua pepe wakati wa kuwasha, kabla ya mtu yeyote kuingia. Tazama sehemu ya “Huduma ya ufuatiliaji wa usuli”.</p>` },
            { html: `<h3>Vifungo</h3>
              <ul>
                <li><strong>Hifadhi</strong> — thibitisha na uandike usanidi kwenye <code>config\\config.json</code>.</li>
                <li><strong>Tuma mtihani</strong> — tuma ujumbe wa mtihani na mipangilio ya sasa (huhifadhi kwanza).</li>
                <li><strong>Fungua folda ya data</strong> — fungua kivinjari cha folda kilichojengwa ndani cha <code>config</code>.</li>
                <li><strong>Washa IPv6 ya ndani</strong> — uwezeshaji wa IPv6 wenye mwongozo, unahitaji haki za msimamizi.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Barua pepe ya taarifa",
          blocks: [
            { html: `<p>Taarifa zote — mabadiliko ya IP ya umma, mabadiliko ya mtandao wa ndani, na barua ya mtihani — zinashiriki muundo mmoja uliounganishwa:</p>
              <ol>
                <li><strong>Muda</strong> na <strong>jina la kifaa</strong> (jina la seva).</li>
                <li><strong>Sababu ya mabadiliko</strong> (IP ya umma ilibadilika / adapta ya ndani ilibadilika / mtihani).</li>
                <li><strong>Maelezo ya IP ya umma</strong> — IPv4, na IPv6 ya kimataifa ya mashine hii na kiambishi chake ikiwa inapatikana.</li>
                <li><strong>Orodha ya adapta za mtandao wa ndani</strong> — kila adapta inayofanya kazi pamoja na IPv4/IPv6 yake.</li>
              </ol>` },
            { note: "info", title: "Mabadiliko halisi pekee hutuma barua", body: "Utafutaji ulioshindwa au anwani isiyobadilika hautumi barua pepe ya mabadiliko. Kushindwa hurekodiwa na kuonyeshwa kwenye mstari wa hali." },
            { note: "tip", title: "Ukumbusho wa kusasisha", body: "Baada ya usajili kuisha, programu hutuma ukumbusho wa kusasisha badala ya barua pepe za mabadiliko ya IP; kusasisha hurejesha taarifa za kawaida za mabadiliko." },
          ],
        },
        {
          id: "ref-history", title: "Historia na faili za data",
          blocks: [
            { html: `<table>
              <thead><tr><th>Njia</th><th>Madhumuni</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Mipangilio yote. Nenosiri husimbwa kwa Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Historia ya mabadiliko ya IP (kikomo cha chaguo-msingi mistari 500).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Kumbukumbu ya uendeshaji, kushindwa kwa utambuzi, makosa ya chanzo.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Picha za muundo wa adapta, moja kwa kila ukaguzi.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Dirisha la folda ya data lililojengwa ndani (Fungua folda ya data)." },
            { note: "warn", title: "Nenosiri limefungwa kwenye kompyuta hii", body: "Nenosiri husimbwa kwa DPAPI kwa mtumiaji wa sasa. Baada ya kuhamia PC nyingine lazima uingie nambari ya programu tena; thamani ya zamani iliyosimbwa haiwezi kusimbuliwa mahali pengine." },
          ],
        },
        {
          id: "ref-tray", title: "Ikoni ya tray na menyu",
          blocks: [
            { html: `<p>Kufunga dirisha (na "punguza kwenye tray" ikiwa imewashwa) kunaficha hadi eneo la taarifa. Bonyeza kushoto ikoni ya tray ili kurejesha dirisha.</p>
              <p>Bonyeza kulia kunafungua menyu ya tray. Kufungua menyu kwa makusudi haku<strong>ki</strong>inua au kurejesha dirisha kuu.</p>
              <ul>
                <li><strong>Onyesha dirisha kuu</strong> — rejesha dirisha.</li>
                <li><strong>Chunguza sasa</strong> — endesha ukaguzi mmoja.</li>
                <li><strong>Simamisha / Endelea</strong> — badilisha ukaguzi wa kiotomatiki.</li>
                <li><strong>Anza na Windows</strong> — hali iliyoangaziwa inaonyesha mpangilio wa sasa.</li>
                <li><strong>Usaidizi / Mwongozo wa mtumiaji</strong> — badilisha kwenda kwenye kichupo cha Usaidizi kilichojengwa ndani.</li>
                <li><strong>Kuhusu</strong> — toleo, folda ya data, hali ya leseni, muda, wapokeaji, seva ya SMTP, na orodha ya vyanzo vya utambuzi.</li>
                <li><strong>Jisajili / Nunua…</strong> — fungua ukurasa wa usajili katika Microsoft Store.</li>
                <li><strong>Huduma ya usuli</strong> — kutikiwa kunamaanisha huduma inafanya kazi; bonyeza kuanzisha/kusimamisha.</li>
                <li><strong>Toka</strong> — acha programu kabisa.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menyu ya kubofya kulia kwa tray.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Sanduku la Kuhusu",
          blocks: [
            { html: `<p>Unaweza kufungua sanduku la Kuhusu kutoka maeneo mawili: kiungo cha maandishi cha “Kuhusu” upande wa kulia wa bendera ya chapa ya juu, au menyu ya tray → Kuhusu; zote mbili hufanya kitu kimoja.</p>
              <p>Sanduku linaonyesha toleo, sifa za kubuni na msimbo, folda ya data, folda ya kumbukumbu, muda wa ukaguzi, wapokeaji waliosanidiwa na seva ya SMTP, orodha iliyopangwa ya vyanzo vya utambuzi wa IP, na <strong>hali ya leseni</strong> ya sasa (jaribio / siku zilizobaki / karibu kuisha / imesajiliwa / imeisha). Vyanzo hujaribiwa kwa mpangilio na IPv4 ya kwanza iliyofaulu hutumiwa.</p>` },
            { img: "about-new.png", cap: "Sanduku la Kuhusu pamoja na hali ya leseni na orodha ya vyanzo vya utambuzi.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Huduma ya ufuatiliaji wa usuli",
          blocks: [
            { html: `<p>Kwa chaguo-msingi, programu ni ya mezani ya kawaida: hufuatilia tu unapoingia na inapofanya kazi. Ikipenda ifuatilie tangu kuwashwa, bila mtu yeyote kuingia (kwa mfano, seva inayowashwa upya bila uangalizi), wezesha “Washa huduma ya ufuatiliaji wa usuli” katika Mipangilio.</p>
              <ul>
                <li>Ikiwezeshwa, programu husakinisha huduma inayofanya kazi kama SYSTEM na kuanza kiotomatiki wakati wa kuwasha.</li>
                <li>Huduma inapofanya kazi, hiyo hufanya ukaguzi wa mara kwa mara na kutuma barua pepe; GUI huonyesha tu hali na mipangilio, na beji husoma “Huduma inafuatilia”.</li>
                <li>Huduma ikisimama, GUI huchukua ufuatiliaji kiotomatiki.</li>
                <li>Kuwezesha/kuzima huduma kunahitaji haki za msimamizi (UAC).</li>
              </ul>` },
            { note: "warn", title: "Hushiriki faili moja ya usanidi", body: "Huduma na GUI husoma <code>config\\config.json</code> ile ile. Jaza na uhifadhi SMTP, muda, na mipangilio mingine kabla ya kuwezesha huduma." },
            { note: "info", title: "Pia badilisha kutoka kwenye tray", body: "Kipengee cha “Huduma ya ufuatiliaji wa usuli” kwenye menyu ya kubofya kulia ya tray pia huanzisha/kusimamisha huduma; alama yake ya kutikiwa inaonyesha kama inafanya kazi." },
          ],
        },
        {
          id: "ref-ipv6", title: "Msaada wa IPv6",
          blocks: [
            { html: `<p>Ufuatiliaji wa kiotomatiki wa mabadiliko unashughulikia tu egress ya <strong>IPv4</strong> ya umma. Programu pia hutambua anwani ya kimataifa ya IPv6 ya mashine na kuionyesha kwenye kadi kuu na kwenye taarifa. Kifungo cha "Jaribu IPv6" kinaendesha ukaguzi wa mara moja, na "Washa IPv6 ya ndani" hukuongoza katika kuwezesha IPv6 kwa haki za msimamizi (huwasha upya kwa kiwango cha juu na kuripoti matokeo).</p>` },
            { note: "info", title: "Msaada wa router bado unahitajika", body: "Kuwezesha IPv6 kwenye PC hakutoshi; router/ISP yako lazima pia itoe IPv6. Nyuma ya carrier-grade NAT, miunganisho ya kuingia inabakia haiwezekani." },
          ],
        },
        {
          id: "ref-language", title: "Vifurushi vya lugha",
          blocks: [
            { html: `<p>Kiolesura kinatafsiriwa kabisa kupitia vifurushi vya <code>.ini</code> kwenye folda ya <code>lang</code> (<code>key=value</code>, UTF-8). Bonyeza kifungo cha globe kubadilisha lugha; chaguo huhifadhiwa na kutumika mara moja. Kuongeza lugha, weka faili mpya ya <code>&lt;locale&gt;.ini</code> kwenye <code>lang</code>; inaonekana kwenye orodha wakati wa uanzishaji ujao.</p>` },
            { note: "tip", title: "Vitufe vinavyokosekana vinarejea nyuma", body: "Kifurushi kikikosekana ufunguo, programu inarejea kwenye maandishi ya Kiingereza yaliyojengwa ndani (au inaonyesha ufunguo yenyewe), kwa hivyo tafsiri isiyokamilika bado inafanya kazi." },
          ],
        },
        {
          id: "ref-license", title: "Jaribio na usajili",
          blocks: [
            { html: `<p>IP Poster ni bure kujaribu kwa <strong>siku 30</strong> huku vipengele vyote vikiwa vimewashwa. Baada ya jaribio ni <strong>US$1.99 kwa mwaka</strong>, kudengenezwa kupitia <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Jaribio</strong> — siku 30, utendakazi kamili.</li>
                <li><strong>Usajili</strong> — US$1.99/mwaka kupitia Microsoft Store. Leseni inafuata akaunti yako ya Microsoft, kwa hivyo kusakinisha tena au kuhamia PC nyingine kwa akaunti ile ile huirejesha kiotomatiki.</li>
                <li><strong>Baada ya kuisha</strong> — barua pepe mpya za mabadiliko ya IP zinasimama na ukumbusho wa kusasisha hutumiwa badala yake; kusasisha hurejesha taarifa zote.</li>
                <li><strong>Hali</strong> — programu huangalia hali ya usajili kupitia Microsoft Store wakati wa kuanza; unaweza kuiona pia kwenye sanduku la Kuhusu.</li>
              </ul>` },
            { note: "info", title: "Angalia siku zilizobaki kwenye Kuhusu", body: "Sanduku la Kuhusu linaonyesha siku za jaribio zilizobaki, taarifa ya karibu kuisha, au hali iliyosajiliwa. Baada ya kuisha, sasisha kupitia Store kwa kutumia kipengee cha usajili kwenye menyu ya tray au sanduku la Kuhusu." },
            { note: "warn", title: "Simamia malipo kwenye Store", body: "Ununuzi, usasisho, kughairi na urejeshaji wa fedha hushughulikiwa na Microsoft Store. Kanuni za usajili na malipo zinafuata masharti ya Store." },
          ],
        },
        {
          id: "ref-faq", title: "Utatuzi wa matatizo / Maswali ya mara kwa mara",
          blocks: [
            { faq: [
              { q: "Hakuna barua pepe inayofika", a: "Angalia seva ya SMTP, lango, na hali ya usalama, na hakikisha unatumia nenosiri maalum la programu, si nenosiri lako la kuingia. Tumia “Tuma mtihani” kuona kosa halisi. Pia angalia folda ya spam." },
              { q: "Nambari ya programu imekataliwa", a: "Watoa huduma wengi wanahitaji nenosiri maalum la programu (nambari ya idhini) linalotengenezwa kwenye mipangilio ya wavuti ya mtoa huduma. QQ na 163 pia zinahitaji huduma ya SMTP iwe imewashwa." },
              { q: "Utambuzi wa IP ya umma unashindwa", a: "Vyanzo vyote vya utambuzi vinaweza kuwa visivyofikiwa. Angalia muunganisho wako wa intaneti na firewall. Vyanzo hujaribiwa kwa mpangilio; sanduku la Kuhusu linaviorodhesha." },
              { q: "Kichina chenye mchafuko kwenye kiolesura", a: "Mradi umeundwa kwa /utf-8. Ukirekebisha na kuujenga upya mwenyewe, weka chaguo hilo la mkusanyaji." },
              { q: "“Fungua folda ya data” haifanyi chochote", a: "Programu hutumia dirisha la folda lililojengwa ndani badala ya Explorer. Explorer yenyewe ikiwa imeharibika, ianzishe tena au iwashe tena kompyuta." },
              { q: "Orodha ya lugha inaonekana haijakamilika", a: "Menyu kunjuzi ya lugha sasa ina bar ya kusogeza; sogeza kuona vifurushi vyote. Tumia kisanduku cha utafutaji juu ya ukurasa huu kupata mada katika lugha zote." },
              { q: "Umepata taarifa bila mabadiliko halisi", a: "Ufuatiliaji wa adapta za ndani ni tofauti na ufuatiliaji wa IP ya umma. Ukiwashwa, mabadiliko ya anwani ya LAN/IPv6 pia huchochea taarifa." },
              { q: "Usanidi wa zamani haufunguki baada ya kuhamia PC nyingine", a: "Nenosiri husimbwa kwa DPAPI kwa mtumiaji wa asili. Ingiza tena nambari ya programu kwenye mashine mpya; mipangilio iliyobaki inaweza kubebeka." },
              { q: "Je, inaweza kufuatilia bila kufungua programu?", a: "Ndio. Wezesha huduma ya ufuatiliaji wa usuli katika Mipangilio; inafanya kazi kama SYSTEM wakati wa kuwasha na kufuatilia/kutuma barua pepe bila mtu yeyote kuingia. Kuwezesha kunahitaji haki za msimamizi (UAC)." },
              { q: "Nini kinaonekana huduma inapofanya kazi?", a: "Beji ya hali husoma “Huduma inafuatilia” na kubainisha kuwa ufuatiliaji umekabidhiwa kwa huduma ya usuli; GUI huonyesha tu hali na mipangilio." },
              { q: "Kuhusu iko wapi kwenye dirisha kuu?", a: "Bendera ya chapa ya juu ina kiungo cha maandishi cha “Kuhusu” upande wa kulia; menyu ya tray pia ina kipengee cha Kuhusu." },
              { q: "Naweza kuitumia baada ya jaribio kuisha?", a: "Baada ya kuisha, barua pepe mpya za mabadiliko ya IP zinasimama na ukumbusho wa kusasisha hutumiwa badala yake. Kusasisha katika Microsoft Store hurejesha taarifa zote. Sanduku la Kuhusu linaonyesha siku zilizobaki na hali ya usajili." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Sehemu ya 3 · Sheria",
      items: [
        {
          id: "disclaimer", title: "Kukanusha dhima",
          blocks: [
            { html: `<h3>Imetolewa "kama ilivyo"</h3>
              <p>Programu imetolewa "kama ilivyo", bila dhamana yoyote ya wazi au iliyodokezwa ya kufaa, kuegemea, kutokuwa na makosa, au kufaa kwa madhumuni mahususi.</p>
              <h3>Tumia kwa hatari yako mwenyewe</h3>
              <p>Unaelewa na unakubali kwamba unatumia programu kwa hatari yako mwenyewe. Kwa kiwango cha juu kinachoruhusiwa na sheria, mwanzo-programu hawawajibiki kwa hasara yoyote ya moja kwa moja au isiyo ya moja kwa moja, ikijumuisha lakini sio tu upotezaji wa data, kukatizwa kwa biashara, uharibifu wa kifaa, au taarifa za mabadiliko ya IP zilizokosa au zisizo sahihi, zinazotokana na matumizi au kutoweza kutumia programu.</p>
              <h3>Si kwa arifa za uzalishaji</h3>
              <p>Hii ni zana ya urahisi kwa mazingira ya IP inayobadilika. Usiitegemee kama utaratibu pekee wa arifa kwa mifumo muhimu ya uzalishaji au usalama.</p>
              <h3>Usajili</h3>
              <p>Usajili hutoa leseni ya kutumia programu. Si ahadi kuhusu matokeo ya ufuatiliaji au upatikanaji wa huduma. Malipo, usasisho, na urejeshaji wa fedha hutekelezwa na Microsoft Store kwa masharti yake yenyewe.</p>` },
          ],
        },
        {
          id: "privacy", title: "Sera ya faragha",
          blocks: [
            { html: `<p>Programu hii inafanya kazi kabisa kwenye kompyuta yako mwenyewe na haipaki mipangilio, kumbukumbu au matokeo ya utambuzi kwenye seva yoyote. Inaunganisha mtandao tu kwa:</p>
              <ol>
                <li><strong>Kusoma IP ya umma</strong> — maombi hutumwa kwa huduma za utafutaji wa IP ili kupata anwani yako ya umma; kama ombi lolote la wavuti, huduma inaweza kuona anwani yako ya IP. Vyanzo vinaweza kubadilishwa katika <code>config.json</code>.</li>
                <li><strong>Sanduku la barua ulilolisanidi</strong> — barua pepe za taarifa (IP ya umma, taarifa za adapta za ndani) hutumwa tu kwa wapokeaji uliowabainisha, kupitia seva ya SMTP unayoiingiza.</li>
                <li><strong>Microsoft Store</strong> — mawasiliano ya kawaida ya Store kwa leseni na malipo ya usajili.</li>
              </ol>
              <p>Matokeo yote ya utambuzi, mipangilio na kumbukumbu huhifadhiwa kwenye folda ya data ya IPPoster (inafunguliwa kutoka Mipangilio). Hakuna kinachopakiwa mahali pengine. Hakuna telemetry, uchanganuzi au utangazaji.</p>` },
            { note: "tip", title: "Wewe ndiye unayesimamia", body: "Futa folda ya data ili kuondoa data yote ya ndani. Kwa sababu hakuna kinachohifadhiwa kwa mbali, kuondoa programu hakuachi nakala yoyote kwenye seva." },
          ],
        },
      ],
    },
  ],
};
