/* IP Poster 帮助内容 — Filipino (Pilipinas)
   Istraktura: tekstong UI + mga seksyon ng dokumento. Iba pang wika ay kailangan lang magbigay ng parehong istraktura ng string
   HTML snippet na pinapayagan: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   Espesyal na bloke: {img:"pangalan-ng-file", cap:"caption", cls:"tight|narrow"} larawan; {note:"info|warn|tip|danger", title:"", body:"" } tala
   Seksyon: {id, title, blocks:[...]} Grupo: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["tl-PH"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Maghanap sa tulong…",
    searchEmpty: "Walang tumutugmang paksa",
    tocTitle: "Mga Nilalaman",
    langSearchPlaceholder: "Maghanap ng wika…",
    themeLight: "Lumipat sa light mode",
    themeDark: "Lumipat sa dark mode",
    onThisPage: "Sa pahinang ito",
    prev: "Nauna",
    next: "Susunod",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Bahagi 1 · Pagsisimula",
      items: [
        {
          id: "intro", title: "Ano ang ginagawa ng software na ito",
          blocks: [
            { html: `<p class="lead">Ang IP Poster ay isang portable na tool sa Windows na sinusuri ang pampublikong IPv4 address ng computer na ito ayon sa iskedyul at nagpapadala sa iyo ng email sa tuwing nagbabago ang address na iyon. Maaari din nitong subaybayan ang mga address ng bawat lokal na network adapter (LAN / IPv6).</p>` },
            { html: `<p>Dinisenyo ito para sa broadband sa bahay na may dynamic na IP, remote access (Remote Desktop, NAS, SSH), at mga DDNS na sitwasyon kung saan ang isang nakapirming hostname ay tumuturo sa isang nagbabagong address. Walang server at walang account: lahat ay tumatakbo nang lokal sa iyong makina. Maaari mo itong gamitin bilang isang normal na desktop app, o paganahin ang opsyonal na "background monitoring service" sa Settings upang magsimula itong mag-monitor at magpadala ng mail sa pag-boot, kahit bago pa may mag-log in.</p>` },
            { note: "tip", title: "Tumatakbo nang buo sa iyong PC", body: "Ang tanging papalabas na koneksyon ay sa mailbox na iyong kino-configure at sa Microsoft Store para sa paglilisensya. Wala nang iba." },
          ],
        },
        {
          id: "install", title: "Pag-install at unang pagpapatakbo",
          blocks: [
            { html: `<p>Ang IP Poster ay isang executable kasama ang isang folder na <code>lang</code> at isang writable na folder na <code>config</code>. Maaari mo itong makuha sa dalawang paraan:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — i-install ito tulad ng anumang app sa Store; awtomatikong hinahawakan ang paglilisensya.</li>
                <li><strong>Portable na kopya</strong> — i-extract ang folder sa kahit saang writable na lugar at patakbuhin ang <code>IPPoster.exe</code>. Hindi kailangan ng pag-install.</li>
              </ul>` },
            { html: `<p>Sa unang paglunsad, sinusuri ng software ang isang instance, nilo-load ang iyong language pack, at magsisimula ng pagsubaybay pagkatapos ng mga limang segundo. Ang unang tseke ay nagre-record lamang ng baseline; walang email na ipinapadala hanggang sa talagang magbago ang address (maliban kung paganahin mo ang baseline email option).</p>` },
            { note: "warn", title: "Iwasan ang mga protektadong folder", body: "Kung ilalagay mo ang portable na bersyon sa ilalim ng <code>C:\\Program Files</code> o iba pang protektadong lokasyon, hindi maaaring isulat ng isang normal na user ang folder na <code>config</code>. Ilagay ito sa isang lugar na writable, halimbawa <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Ang Monitor tab sa unang pagpapatakbo, na nagpapakita na ng kasalukuyang pampublikong IP at mga lokal na adapter." },
          ],
        },
        {
          id: "quickstart", title: "Mabilis na pagsisimula (3 minuto)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Buksan ang Settings</strong> at punan ang SMTP server, account, app password, sender, at mga receiver.</li>
              <li><strong>I-click ang “Send test”</strong> upang kumpirmahin na talagang nakakatanggap ka ng mail.</li>
              <li><strong>Itakda ang check interval</strong> (minuto) at i-click ang “Save”.</li>
              <li><strong>Bumalik sa Monitor tab</strong> at maghintay sa unang awtomatikong tseke.</li>
            </ol>` },
            { note: "info", title: "Baseline muna", body: "Ang unang matagumpay na tseke ay nagtatakda lamang ng baseline. Ang mga totoong pagbabago lamang ang lumilikha ng history row at nag-trigger ng email." },
          ],
        },
        {
          id: "configure-mail", title: "I-configure ang iyong mailbox",
          blocks: [
            { html: `<p>Karamihan sa mga provider ay nangangailangan lamang ng preset. Piliin ang iyong provider, at ang server, port, at security mode ay pupunan para sa iyo.</p>` },
            { img: "settings.png", cap: "Ang Settings tab: SMTP server, monitoring options, at local IP monitoring." },
            { html: `<table>
              <thead><tr><th>Field</th><th>Kahulugan</th></tr></thead>
              <tbody>
                <tr><td>Mail provider</td><td>Isang preset na pumupuno sa server, port, at security. Piliin ang “Custom” upang ilagay ang mga ito nang manu-mano.</td></tr>
                <tr><td>Server</td><td>Ang SMTP host, hal. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Karaniwang 465 (SSL/TLS) o 587 (STARTTLS).</td></tr>
                <tr><td>Security</td><td>SSL/TLS 465, STARTTLS 587, o hindi naka-encrypt na 25.</td></tr>
                <tr><td>Account</td><td>Ang iyong buong mailbox address, hal. <code>name@qq.com</code>.</td></tr>
                <tr><td>Password / app code</td><td>Ang app-specific na password (authorization code), hindi ang iyong login password.</td></tr>
                <tr><td>Sender</td><td>Ang From address. Iwanang blangko upang gamitin ang account address.</td></tr>
                <tr><td>Receiver</td><td>Isa o higit pang mga address, pinaghihiwalay ng mga semicolon.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App codes, hindi passwords", body: "Ang QQ, 163, Gmail, Outlook at karamihan sa mga provider ay nangangailangan ng app-specific na password na ginawa sa web settings ng provider. Tingnan ang “Kumuha ng app password” sa ibaba." },
          ],
        },
        {
          id: "test-mail", title: "Magpadala ng test email",
          blocks: [
            { html: `<p>I-click ang <strong>Send test</strong> sa Settings tab. Ang software ay magsasagawa ng totoong public-IP lookup at local adapter scan, pagkatapos ay magpapadala ng mensahe sa parehong pinag-isang format na ginagamit para sa mga pagbabagong notifikasyon. Ang success dialog ay nangangahulugang tama ang iyong SMTP settings.</p>` },
            { note: "info", title: "Parehong format ng totoong mail", body: "Ang test mail ay nagpapakita ng kasalukuyang oras, host name, dahilan, public IP details, at ang buong local adapter list, kaya maaari mong tingnan nang eksakto kung ano ang hitsura ng isang totoong notifikasyon." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Bahagi 2 · Sanggunian",
      items: [
        {
          id: "ref-monitor", title: "Monitor tab (pangunahing window)",
          blocks: [
            { html: `<p>Ang Monitor tab ay ang pangunahing screen. Ipinapakita nito ang kasalukuyang pampublikong IP, ang mga lokal na network adapter, at ang IP change history.</p>` },
            { img: "main-monitor.png", cap: "Monitor tab." },
            { html: `<h3>Public IP card</h3>
              <ul>
                <li><strong>Kasalukuyang pampublikong IP</strong> — ang huling nakitang egress IPv4 address, may status badge (Monitoring / Paused / Checking / Service monitoring).</li>
                <li><strong>Lokal na network</strong> — ang pangunahing LAN IPv4 ng makina na ito, hal. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — ang global na IPv6 address kung mayroon, kung hindi ay isang tala na link-local address lamang ang natagpuan.</li>
              </ul>
              <h3>Mga button</h3>
              <ul>
                <li><strong>Check now</strong> — magpatakbo ng isang tseke kaagad nang hindi naghihintay sa interval.</li>
                <li><strong>Pause / Resume</strong> — itigil o i-restart ang mga awtomatikong tseke; ang timer ay sinuspinde habang naka-pause.</li>
                <li><strong>IPv6 test</strong> — magpatakbo ng one-off na IPv6 connectivity/detection check.</li>
              </ul>
              <h3>Status line</h3>
              <p>Ipinapakita ang huling oras ng tseke, ang countdown ng susunod na tseke, at ang kasalukuyang interval, hal. <em>Susunod na tseke: 59:54 (tuwing 60 min)</em>. Kung tumatakbo ang background service, sinasabi nito na ang monitoring ay ibinigay na sa service.</p>
              <h3>Top brand bar</h3>
              <p>Ang gradient banner sa itaas ay may "About" text link sa kanan; i-click ito upang buksan ang About dialog. Ang status pill sa tabi nito ay nagpapakita kung aktibo ang monitoring.</p>` },
            { html: `<h3>Mga lokal na koneksyon sa network</h3>
              <p>Isang talahanayan ng mga aktibo, kaya ng internet, hindi virtual na adapter: pangalan, IPv4, at IPv6. Ang mga virtual adapter (VPN, Hyper-V, VMware, VirtualBox, loopback) ay awtomatikong ibinubukod. Bawat resulta ng tseke ay isinusulat din sa local adapter log.</p>` },
            { html: `<h3>IP change history</h3>
              <p>Isang row bawat totoong pagbabago: oras ng tseke, lumang IP, bagong IP, at status ng mail. I-right-click ang isang row upang kopyahin ang IP, muling ipadala ang notifikasyong iyon, o i-clear ang lahat ng record.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Settings tab",
          blocks: [
            { img: "settings.png", cap: "Settings tab." },
            { html: `<h3>SMTP mail server</h3>
              <p>Built-in na presets: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Ang pagpili ng preset ay pumupuno sa server, port, at security; piliin ang "Custom" upang ilagay ang mga ito nang manu-mano. Ang isang pahiwatig sa ilalim ng mga field ay nagpapaalala sa iyo kung paano kumuha ng app code para sa napiling provider.</p>
              <h3>Monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Kahulugan</th></tr></thead>
                <tbody>
                  <tr><td>Wika</td><td>Wika ng interface. Anumang <code>.ini</code> pack sa folder na <code>lang</code> ay lalabas dito.</td></tr>
                  <tr><td>Check interval (minuto)</td><td>Gaano kadalas i-check ang pampublikong IP. Default 60.</td></tr>
                  <tr><td>Connection timeout (segundo)</td><td>Per-source na request timeout. Minimum 3, default 10.</td></tr>
                  <tr><td>Pangalan ng device</td><td>Isang pangalan para sa makina na ito, ipinapakita sa mga notification email upang ma-distinguish mo ang mga PC.</td></tr>
                  <tr><td>Start with Windows</td><td>Irehistro ang program upang awtomatikong magsimula para sa kasalukuyang user.</td></tr>
                  <tr><td>Minimize to tray on close</td><td>Ang pagsasara ng window ay itinatago ito sa notification area sa halip na mag-exit.</td></tr>
                  <tr><td>Notify on IP change</td><td>Magpakita ng tray balloon kapag nagbago ang IP.</td></tr>
                  <tr><td>Send baseline mail on first run</td><td>Kapag wala pang history, magpadala ng isang baseline na mensahe.</td></tr>
                </tbody>
              </table>
              <h3>Local IP monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Kahulugan</th></tr></thead>
                <tbody>
                  <tr><td>Paganahin ang local IP change email</td><td>Mag-email din kapag nagbago ang isang local adapter address. Ang impormasyon ng adapter ay palaging ipinapakita sa pangunahing screen anuman ang opsyong ito.</td></tr>
                  <tr><td>Mas gusto ang public IPv4 (non-private)</td><td>Kapag pinipili ang "local IPv4", mas gusto ang isang public (non-RFC1918) address kung mayroon.</td></tr>
                </tbody>
              </table>
              <h3>Background monitoring service</h3>
              <p>Ang pag-check sa "Paganahin ang background monitoring service (tumatakbo sa pagsisimula, hindi kailangan ng login)" ay nag-i-install ng isang service na tumatakbo bilang SYSTEM at nagsisimula ng monitoring/pagpapadala sa boot, bago pa may mag-log in. Tingnan ang "Background monitoring service" na seksyon.</p>` },
            { html: `<h3>Mga button</h3>
              <ul>
                <li><strong>Save</strong> — i-validate at isulat ang configuration sa <code>config\\config.json</code>.</li>
                <li><strong>Send test</strong> — magpadala ng test na mensahe gamit ang kasalukuyang settings (mag-save muna).</li>
                <li><strong>Open data folder</strong> — buksan ang built-in na folder browser para sa <code>config</code>.</li>
                <li><strong>Paganahin ang local IPv6</strong> — ginagabayan na pagpapagana ng IPv6, nangangailangan ng administrator rights.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Notification email",
          blocks: [
            { html: `<p>Lahat ng notifikasyon — public IP change, local network change, at test mail — ay nagbabahagi ng isang pinag-isang format:</p>
              <ol>
                <li><strong>Oras</strong> at <strong>pangalan ng device</strong> (host name).</li>
                <li><strong>Dahilan ng pagbabago</strong> (public IP changed / local adapter changed / test).</li>
                <li><strong>Public IP details</strong> — IPv4, kasama ang global na IPv6 address at prefix ng makina na ito kung mayroon.</li>
                <li><strong>Local network adapter list</strong> — bawat aktibong adapter na may IPv4/IPv6 nito.</li>
              </ol>` },
            { note: "info", title: "Ang mga totoong pagbabago lamang ang nagpapadala ng mail", body: "Ang isang nabigong lookup o isang hindi nagbabagong address ay hindi nagpapadala ng change email. Ang mga pagkabigo ay nilo-log at ipinapakita sa status line." },
            { note: "tip", title: "Paalala sa pag-renew", body: "Pagkatapos mag-expire ang subscription, nagpapadala ang app ng renewal reminder sa halip na IP-change mail; ang pag-renew ay nagpapanumbalik ng mga normal na change notification." },
          ],
        },
        {
          id: "ref-history", title: "History at mga data file",
          blocks: [
            { html: `<table>
              <thead><tr><th>Path</th><th>Layunin</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Lahat ng settings. Ang mga password ay naka-encrypt gamit ang Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP change history (default na limitasyon 500 row).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Run log, detection failures, source errors.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Structured adapter snapshots, isa bawat tseke.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Ang built-in na data folder window (Open data folder)." },
            { note: "warn", title: "Ang password ay naka-tali sa computer na ito", body: "Ang mga password ay naka-encrypt gamit ang DPAPI para sa kasalukuyang user. Pagkatapos lumipat sa ibang PC, kailangan mong muling ilagay ang app code; ang lumang naka-encrypt na halaga ay hindi maaaring ma-decrypt sa ibang lugar." },
          ],
        },
        {
          id: "ref-tray", title: "Tray icon at menu",
          blocks: [
            { html: `<p>Ang pagsasara ng window (na naka-on ang “minimize to tray”) ay itinatago ito sa notification area. I-left-click ang tray icon upang ibalik ang window.</p>
              <p>Ang right-click ay magbubukas ng tray menu. Ang pagbubukas ng menu ay sadyang <strong>hindi</strong> nag-aangat o nagre-restore ng pangunahing window.</p>
              <ul>
                <li><strong>Ipakita ang pangunahing window</strong> — ibalik ang window.</li>
                <li><strong>Check now</strong> — magpatakbo ng isang tseke.</li>
                <li><strong>Pause / Resume</strong> — i-toggle ang awtomatikong pag-check.</li>
                <li><strong>Start with Windows</strong> — ang naka-check na estado ay sumasalamin sa kasalukuyang setting.</li>
                <li><strong>Help / User guide</strong> — lumipat sa built-in na Help tab.</li>
                <li><strong>Tungkol sa</strong> — bersyon, data folder, license status, interval, mga receiver, SMTP server, at ang detection source list.</li>
                <li><strong>Subscribe / Buy…</strong> — buksan ang subscription page sa Microsoft Store.</li>
                <li><strong>Background service</strong> — ang naka-check ay nangangahulugang tumatakbo ang service; i-click upang i-start/stop.</li>
                <li><strong>Exit</strong> — ganap na isara ang program.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Ang tray right-click menu.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Tungkol sa dialog",
          blocks: [
            { html: `<p>Maaari mong buksan ang About dialog mula sa dalawang lugar: ang "About" text link sa kanan ng top brand banner, o ang tray menu → Tungkol sa; pareho ang ginagawa ng dalawa.</p>
              <p>Ipinapakita ng dialog ang bersyon, design at code credits, data folder, log folder, check interval, mga naka-configure na receiver at SMTP server, ang nakaayos na listahan ng mga IP detection source, at ang kasalukuyang <strong>license status</strong> (trial / days left / expiring soon / subscribed / expired). Ang mga source ay susubukan sa pagkakasunod-sunod at ang unang matagumpay na IPv4 ang gagamitin.</p>` },
            { img: "about-new.png", cap: "Tungkol sa dialog na may license status at ang detection source list.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Background monitoring service",
          blocks: [
            { html: `<p>Sa default, ang app ay isang normal na desktop program: nagmo-monitor lamang ito habang ikaw ay naka-log in at ito ay tumatakbo. Kung gusto mong mag-monitor ito kaagad sa boot, nang walang sinumang naka-log in (halimbawa, isang server na nagre-reboot nang walang nagbabantay), paganahin ang "Paganahin ang background monitoring service" sa Settings.</p>
              <ul>
                <li>Kapag pinagana, nag-i-install ang app ng isang service na tumatakbo bilang SYSTEM at awtomatikong nagsisimula sa boot.</li>
                <li>Habang tumatakbo ang service, ginagawa ng service ang mga pana-panahong tseke at nagpapadala ng mail; ang GUI ay nagpapakita lamang ng status at settings, at ang badge ay nagsasabing "Service monitoring".</li>
                <li>Kapag huminto ang service, awtomatikong pumapalit ang GUI sa monitoring.</li>
                <li>Ang pagpapagana/pagpapatay sa service ay nangangailangan ng administrator rights (UAC prompt).</li>
              </ul>` },
            { note: "warn", title: "Nagbabahagi ng isang config file", body: "Ang service at ang GUI ay parehong bumabasa sa parehong <code>config\\config.json</code>. Punan at i-save ang SMTP, interval, at iba pang settings bago paganahin ang service." },
            { note: "info", title: "I-toggle din mula sa tray", body: "Ang 'Background monitoring service' na item sa tray right-click menu ay nag-i-start/stop din ng service; ang check mark nito ay nagpapakita kung ito ay tumatakbo." },
          ],
        },
        {
          id: "ref-ipv6", title: "Suporta sa IPv6",
          blocks: [
            { html: `<p>Ang awtomatikong pagbabago ng monitoring ay sumasaklaw lamang sa pampublikong <strong>IPv4</strong> egress. Nakikita rin ng software ang global na IPv6 address ng makina at ipinapakita ito sa pangunahing card at sa mga notifikasyon. Ang “IPv6 test” button ay nagpapatakbo ng isang tseke, at ang “Paganahin ang local IPv6” ay gumagabay sa iyo sa pagpapagana ng IPv6 na may administrator rights (ito ay nagre-relaunch nang may nakataas na pribilehiyo at nag-uulat ng resulta).</p>` },
            { note: "info", title: "Kailangan pa rin ang suporta sa router", body: "Ang pagpapagana ng IPv6 sa PC ay hindi sapat; ang iyong router/ISP ay dapat ding magbigay ng IPv6. Sa likod ng carrier-grade NAT, ang mga papasok na koneksyon ay nananatiling imposible." },
          ],
        },
        {
          id: "ref-language", title: "Mga language pack",
          blocks: [
            { html: `<p>Ang interface ay ganap na naka-localize sa pamamagitan ng mga <code>.ini</code> pack sa folder na <code>lang</code> (<code>key=value</code>, UTF-8). I-click ang globe button upang lumipat ng wika; ang pagpili ay nai-save at agad na inilalapat. Upang magdagdag ng wika, mag-drop ng bagong <code>&lt;locale&gt;.ini</code> file sa <code>lang</code>; ito ay lalabas sa listahan sa susunod na paglunsad.</p>` },
            { note: "tip", title: "Ang mga nawawalang key ay mag-fall back", body: "Kung ang isang pack ay nawawalan ng key, ang software ay bumabalik sa built-in na English text (o ipinapakita ang key mismo), kaya ang isang bahagyang pagsasalin ay gumagana pa rin." },
          ],
        },
        {
          id: "ref-license", title: "Trial at subscription",
          blocks: [
            { html: `<p>Ang IP Poster ay libreng subukan sa loob ng <strong>30 araw</strong> na ang lahat ng feature ay pinagana. Pagkatapos ng trial ito ay <strong>1.99 dolyar ng US bawat taon</strong>, na ibinabayad sa pamamagitan ng <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Trial</strong> — 30 araw, buong functionality.</li>
                <li><strong>Subscription</strong> — 1.99 dolyar ng US/taon sa pamamagitan ng Microsoft Store. Sinusundan ng paglilisensya ang iyong Microsoft account, kaya ang muling pag-install o paglipat sa ibang PC na may parehong account ay awtomatikong nagre-restore nito.</li>
                <li><strong>Pagkatapos mag-expire</strong> — humihinto ang mga bagong IP-change email at isang renewal reminder ang ipinapadala sa halip; ang pag-renew ay nagpapanumbalik ng lahat ng notifikasyon.</li>
                <li><strong>Status</strong> — sinusuri ng software ang estado ng subscription sa pamamagitan ng Microsoft Store sa pagsisimula; makikita mo rin ito sa About dialog.</li>
              </ul>` },
            { note: "info", title: "Tingnan ang mga araw na natitira sa About", body: "Ang About dialog ay nagpapakita ng mga trial days left, isang expiring-soon notice, o ang subscribed state. Pagkatapos mag-expire, mag-renew sa pamamagitan ng Store gamit ang Subscribe na entry sa tray menu o ang About dialog." },
            { note: "warn", title: "Pamahalaan ang pagsingil sa Store", body: "Ang pagbili, pag-renew, pagkansela at mga refund ay hinahawakan ng Microsoft Store. Ang mga patakaran sa subscription at pagbabayad ay sumusunod sa mga tuntunin ng Store." },
          ],
        },
        {
          id: "ref-faq", title: "Pagtugon sa problema / FAQ",
          blocks: [
            { faq: [
              { q: "Walang dumadating na email", a: "Suriin ang SMTP server, port, at security mode, at tiyakin na gumagamit ka ng app-specific na password, hindi ang iyong login password. Gamitin ang “Send test” upang makita ang eksaktong error. Suriin din ang spam folder." },
              { q: "Tinatanggihan ang app code", a: "Karamihan sa mga provider ay nangangailangan ng app-specific na password (authorization code) na ginawa sa web settings ng provider. Ang QQ at 163 ay nangangailangan din na paganahin ang SMTP service." },
              { q: "Nabibigo ang public IP detection", a: "Maaaring hindi ma-access ang lahat ng detection source. Suriin ang iyong koneksyon sa internet at firewall. Ang mga source ay susubukan sa pagkakasunod-sunod; ang About dialog ay naglilista ng mga ito." },
              { q: "Garbled na Chinese sa UI", a: "Ang proyekto ay naka-compile gamit ang /utf-8. Kung binago at muling binuo mo ito mismo, panatilihin ang compiler option na iyon." },
              { q: "Ang “Open data folder” ay walang ginagawa", a: "Ang program ay gumagamit ng built-in na folder window sa halip na Explorer. Kung ang Explorer mismo ay sira, i-restart ito o mag-reboot." },
              { q: "Mukhang hindi kumpleto ang listahan ng wika", a: "Ang language dropdown ay mayroon na ngayong scroll bar; mag-scroll upang makita ang lahat ng pack. Gamitin ang search box sa itaas ng pahinang ito upang makahanap ng mga paksa sa iba't ibang wika." },
              { q: "Nakakuha ng abiso nang walang totoong pagbabago", a: "Ang local adapter monitoring ay hiwalay sa public IP monitoring. Kung ito ay pinagana, ang pagbabago sa LAN/IPv6 address ay nagti-trigger din ng notifikasyon." },
              { q: "Ang lumang config ay hindi bumubukas pagkatapos magpalit ng PC", a: "Ang mga password ay DPAPI-encrypted para sa orihinal na user. Muling ilagay ang app code sa bagong makina; ang iba pang mga setting ay portable." },
              { q: "Makakapag-monitor ba ito nang hindi bukas ang app?", a: "Oo. Paganahin ang background monitoring service sa Settings; tumatakbo ito bilang SYSTEM sa boot at nagmo-monitor/nagpapadala ng mail nang walang sinumang naka-log in. Ang pagpapagana ay nangangailangan ng administrator rights (UAC)." },
              { q: "Ano ang ipinapakita kapag tumatakbo ang service?", a: "Ang status badge ay nagsasabing 'Service monitoring' at sinasabi na ang monitoring ay ibinigay sa background service; ang GUI ay nagpapakita lamang ng status at settings." },
              { q: "Saan ang About sa pangunahing window?", a: "Ang top brand banner ay may 'About' text link sa kanan; ang tray menu ay mayroon ding About na item." },
              { q: "Maaari ko pa bang gamitin ito pagkatapos mag-expire ang trial?", a: "Pagkatapos mag-expire, humihinto ang mga bagong IP-change email at isang renewal reminder ang ipinapadala sa halip. Ang pag-renew sa Microsoft Store ay nagpapanumbalik ng lahat ng notifikasyon. Ang About dialog ay nagpapakita ng mga araw na natitira at ang estado ng subscription." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Bahagi 3 · Legal",
      items: [
        {
          id: "disclaimer", title: "Disclaimer",
          blocks: [
            { html: `<h3>Ibinibigay “as is”</h3>
              <p>Ang software ay ibinibigay “as is”, nang walang anumang malinaw o ipinahiwatig na warranty ng kaangkupan, pagiging maaasahan, kawalan ng error, o kaangkupan para sa isang partikular na layunin.</p>
              <h3>Gamitin sa iyong sariling peligro</h3>
              <p>Nauunawaan at sumasang-ayon ka na ginagamit mo ang software sa iyong sariling peligro. Sa pinakamataas na lawak na pinahihintulutan ng batas, ang developer ay hindi mananagot para sa anumang direkta o hindi direktang pagkawala, kabilang ngunit hindi limitado sa pagkawala ng data, pagkaantala ng negosyo, pinsala sa device, o mga napalampas o maling IP-change na notifikasyon, na lumilitaw mula sa paggamit o kawalan ng kakayahang gamitin ang software.</p>
              <h3>Hindi para sa production alerting</h3>
              <p>Ito ay isang kaginhawaang tool para sa mga dynamic-IP na sitwasyon. Huwag umasa dito bilang ang tanging mekanismo ng alert para sa mga production o safety-critical na sistema.</p>
              <h3>Subscription</h3>
              <p>Ang isang subscription ay nagbibigay ng lisensya upang gamitin ang software. Hindi ito isang pangako tungkol sa mga resulta ng pagsubaybay o availability ng serbisyo. Ang pagsingil, pag-renew, at mga refund ay isinasagawa ng Microsoft Store sa ilalim ng sarili nitong mga tuntunin.</p>` },
          ],
        },
        {
          id: "privacy", title: "Patakaran sa privacy",
          blocks: [
            { html: `<p>Ang application na ito ay tumatakbo nang buo sa iyong sariling computer at hindi nag-a-upload ng settings, log, o resulta ng detection sa anumang server. Konektado lamang ito sa internet para sa:</p>
              <ol>
                <li><strong>Pagbasa ng public IP</strong> — may mga request na ipinapadala sa mga serbisyo ng paghahanap ng IP upang makuha ang iyong public address; tulad ng anumang web request, nakikita ng serbisyo ang iyong IP address. Mababago ang mga source sa <code>config.json</code>.</li>
                <li><strong>Ang mailbox na iyong kino-configure</strong> — ang mga notification email (public IP, local adapter info) ay ipinapadala lamang sa mga receiver na iyong tinukoy, sa pamamagitan ng SMTP server na iyong inilagay.</li>
                <li><strong>Microsoft Store</strong> — karaniwang komunikasyon sa Store para sa paglilisensya at pagsingil ng subscription.</li>
              </ol>
              <p>Lahat ng resulta ng detection, settings, at log ay nakaimbak sa IPPoster data folder (mabubuksan mula sa Settings). Walang na-uupload sa ibang lugar. Walang telemetry, analytics, o advertising.</p>` },
            { note: "tip", title: "Ikaw ang may kontrol", body: "Burahin ang data folder upang alisin ang lahat ng lokal na data. Dahil walang iniimbak nang malayuan, ang pag-uninstall ng programa ay walang iniiwan na kopya sa server." },
          ],
        },
      ],
    },
  ],
};
