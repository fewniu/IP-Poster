/* IP Poster 帮助内容 — Naija Pidgin (Nigeria)
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["pcm-NG"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Search help…",
    searchEmpty: "No topic wey match",
    tocTitle: "Wetin dey inside",
    langSearchPlaceholder: "Search language…",
    themeLight: "Switch go light mode",
    themeDark: "Switch go dark mode",
    onThisPage: "For dis page",
    prev: "Previous",
    next: "Next",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Part 1 · How To Begin",
      items: [
        {
          id: "intro", title: "Wetin dis software dey do",
          blocks: [
            { html: `<p class="lead">IP Poster na portable Windows tool wey dey check dis computer public IPv4 address from time to time and dey send you email anytime that address change. E fit also monitor the addresses of every local network adapter (LAN / IPv6).</p>` },
            { html: `<p>E dey make for home broadband wey get dynamic IP, remote access (Remote Desktop, NAS, SSH), and DDNS scenarios where one fixed hostname dey point to address wey dey change. You fit use am like normal desktop app, or enable the optional “background monitoring service” in Settings so e go start monitoring and sending mail at boot, before anybody log in.</p>` },
            { note: "tip", title: "E dey run well well for your PC", body: "The only connections wey dey go out na to the mailbox wey you configure and to Microsoft Store for licensing. Nothing else." },
          ],
        },
        {
          id: "install", title: "Install and first run",
          blocks: [
            { html: `<p>IP Poster na one single executable plus a <code>lang</code> folder and a writable <code>config</code> folder. You fit get am two ways:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — install am like any other Store app; licensing dey handle automatic.</li>
                <li><strong>Portable copy</strong> — extract the folder anywhere wey you fit write and run <code>IPPoster.exe</code>. No need to install am.</li>
              </ul>` },
            { html: `<p>For first launch the software dey check for single instance, e dey load your language pack, and e dey start monitoring after about five seconds. The first check only record baseline; no email go com out until the address really change (unless you enable the baseline email option).</p>` },
            { note: "warn", title: "Avoid protected folders", body: "If you put the portable build under <code>C:\\Program Files</code> or another protected place, normal user no go fit write the <code>config</code> folder. Put am for somewhere you fit write, for example <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "The Monitor tab for first run, e don already show the current public IP and local adapters." },
          ],
        },
        {
          id: "quickstart", title: "Quick start (3 minutes)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Open Settings</strong> and fill the SMTP server, account, app password, sender, and recipients.</li>
              <li><strong>Click “Send test”</strong> to confirm say you really receive mail.</li>
              <li><strong>Set the check interval</strong> (minutes) and click “Save”.</li>
              <li><strong>Return to the Monitor tab</strong> and wait for the first automatic check.</li>
            </ol>` },
            { note: "info", title: "Baseline first", body: "The first check wey e do well only set the baseline. Only real changes go create history row and trigger email." },
          ],
        },
        {
          id: "configure-mail", title: "Configure your mailbox",
          blocks: [
            { html: `<p>Most providers only need the preset. Pick your provider, and the server, port, and security mode go fill dem for you.</p>` },
            { img: "settings.png", cap: "The Settings tab: SMTP server, monitoring options, and local IP monitoring." },
            { html: `<table>
              <thead><tr><th>Field</th><th>Meaning</th></tr></thead>
              <tbody>
                <tr><td>Mail provider</td><td>Preset wey dey fill server, port, and security. Choose “Custom” to enter dem by hand.</td></tr>
                <tr><td>Server</td><td>The SMTP host, e.g. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Usually 465 (SSL/TLS) or 587 (STARTTLS).</td></tr>
                <tr><td>Security</td><td>SSL/TLS 465, STARTTLS 587, or unencrypted 25.</td></tr>
                <tr><td>Account</td><td>Your full mailbox address, e.g. <code>name@qq.com</code>.</td></tr>
                <tr><td>Password / app code</td><td>The app-specific password (authorization code), not your login password.</td></tr>
                <tr><td>Sender</td><td>The From address. Leave am blank to use the account address.</td></tr>
                <tr><td>Recipients</td><td>One or more addresses, separated by semicolons.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App codes, not passwords", body: "QQ, 163, Gmail, Outlook and most providers need app-specific password wey you go generate for the provider's web settings. See “Get an app password” below." },
          ],
        },
        {
          id: "test-mail", title: "Send a test email",
          blocks: [
            { html: `<p>Click <strong>Send test</strong> on the Settings tab. The software go do real public-IP lookup and local adapter scan, then e go send message in the same unified format wey dem use for change notifications. Success dialog mean say your SMTP settings dey correct.</p>` },
            { note: "info", title: "Same format as real mail", body: "The test mail dey show current time, host name, reason, public IP details, and the full local adapter list, so you fit preview exactly how real notification go look like." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Part 2 · Reference",
      items: [
        {
          id: "ref-monitor", title: "Monitor tab (main window)",
          blocks: [
            { html: `<p>The Monitor tab na the main screen. E dey show the current public IP, the local network adapters, and the IP change history.</p>` },
            { img: "main-monitor.png", cap: "Monitor tab." },
            { html: `<h3>Public IP card</h3>
              <ul>
                <li><strong>Current public IP</strong> — the last detected egress IPv4 address, with a status badge (Monitoring / Paused / Checking / Service monitoring).</li>
                <li><strong>Local network</strong> — the primary LAN IPv4 of this machine, e.g. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — the global IPv6 address if one dey available, otherwise note say only a link-local address dem find.</li>
              </ul>
              <h3>Buttons</h3>
              <ul>
                <li><strong>Check now</strong> — run one check right now without waiting for the interval.</li>
                <li><strong>Pause / Resume</strong> — stop or restart automatic checks; the timer dey suspend while e dey paused.</li>
                <li><strong>IPv6 test</strong> — run one-off IPv6 connectivity/detection check.</li>
              </ul>
              <h3>Status line</h3>
              <p>E dey show the last check time, the next check countdown, and the current interval, e.g. <em>Next check: 59:54 (every 60 min)</em>. If the background service dey run, e note say monitoring don hand over to the service.</p>
              <h3>Top brand bar</h3>
              <p>The top gradient banner get an "About" text link for the right; click am to open the About dialog. The status pill beside am dey show whether monitoring dey active.</p>` },
            { html: `<h3>Local network connections</h3>
              <p>A table of active, internet-capable, non-virtual adapters: name, IPv4, and IPv6. Virtual adapters (VPN, Hyper-V, VMware, VirtualBox, loopback) dey exclude automatic. Every check result also dey write to the local adapter log.</p>` },
            { html: `<h3>IP change history</h3>
              <p>One row per real change: check time, old IP, new IP, and mail status. Right-click a row to copy the IP, resend that notification, or clear all records.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Settings tab",
          blocks: [
            { img: "settings.png", cap: "Settings tab." },
            { html: `<h3>SMTP mail server</h3>
              <p>Built-in presets: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Picking a preset dey fill server, port, and security; choose "Custom" to enter dem by hand. Hint under the fields dey remind you how to get the app code for the provider wey you choose.</p>
              <h3>Monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Language</td><td>Interface language. Any <code>.ini</code> pack for the <code>lang</code> folder go show here.</td></tr>
                  <tr><td>Check interval (minutes)</td><td>How often to check the public IP. Default 60.</td></tr>
                  <tr><td>Connection timeout (seconds)</td><td>Per-source request timeout. Minimum 3, default 10.</td></tr>
                  <tr><td>Device name</td><td>A name for this machine, wey dem dey show for notification emails so you fit tell different PCs apart.</td></tr>
                  <tr><td>Start with Windows</td><td>Register the program to auto-start for the current user.</td></tr>
                  <tr><td>Minimize to tray on close</td><td>Closing the window dey hide am to the notification area instead of exit.</td></tr>
                  <tr><td>Notify on IP change</td><td>Show a tray balloon when the IP dey change.</td></tr>
                  <tr><td>Send baseline mail on first run</td><td>When no history yet, send one baseline message.</td></tr>
                </tbody>
              </table>
              <h3>Local IP monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Enable local IP change email</td><td>Also email when a local adapter address dey change. Adapter info always dey show on the main screen no matter dis option.</td></tr>
                  <tr><td>Prefer public IPv4 (non-private)</td><td>When e dey choose the "local IPv4", prefer a public (non-RFC1918) address if one dey exist.</td></tr>
                </tbody>
              </table>
              <h3>Background monitoring service</h3>
              <p>Checking "Enable background monitoring service (runs at startup, no login needed)" dey install a service wey dey run as SYSTEM and dey start monitoring/sending mail at boot, before anybody logs in. See the "Background monitoring service" section.</p>` },
            { html: `<h3>Buttons</h3>
              <ul>
                <li><strong>Save</strong> — validate and write the configuration to <code>config\\config.json</code>.</li>
                <li><strong>Send test</strong> — send a test message with the current settings (e dey save first).</li>
                <li><strong>Open data folder</strong> — open the built-in folder browser for <code>config</code>.</li>
                <li><strong>Enable local IPv6</strong> — guided IPv6 enabling, e need administrator rights.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Notification email",
          blocks: [
            { html: `<p>All notifications — public IP change, local network change, and test mail — dey share one unified format:</p>
              <ol>
                <li><strong>Time</strong> and <strong>device name</strong> (host name).</li>
                <li><strong>Change reason</strong> (public IP changed / local adapter changed / test).</li>
                <li><strong>Public IP details</strong> — IPv4, and this machine's global IPv6 address and prefix if e dey available.</li>
                <li><strong>Local network adapter list</strong> — every active adapter with its IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Only real changes dey send mail", body: "Failed lookup or unchanged address no dey send change email. Failures dey log and dey show for the status line instead." },
            { note: "tip", title: "Renewal reminder", body: "After the subscription expire, the app dey send renewal reminder instead of IP-change mail; renewing go restore normal change notifications." },
          ],
        },
        {
          id: "ref-history", title: "History and data files",
          blocks: [
            { html: `<table>
              <thead><tr><th>Path</th><th>Purpose</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>All settings. Passwords dey encrypt with Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP change history (default limit 500 rows).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Run log, detection failures, source errors.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Structured adapter snapshots, one per check.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "The built-in data folder window (Open data folder)." },
            { note: "warn", title: "The password dey tie to this computer", body: "Passwords dey encrypt with DPAPI for the current user. After you move to another PC you must re-enter the app code; the old encrypted value no fit decrypt for another place." },
          ],
        },
        {
          id: "ref-tray", title: "Tray icon and menu",
          blocks: [
            { html: `<p>Closing the window (with “minimize to tray” on) dey hide am to the notification area. Left-click the tray icon to restore the window.</p>
              <p>Right-click dey open the tray menu. Opening the menu deliberately no<strong>dey</strong> raise or restore the main window.</p>
              <ul>
                <li><strong>Show main window</strong> — restore the window.</li>
                <li><strong>Check now</strong> — run one check.</li>
                <li><strong>Pause / Resume</strong> — toggle automatic checking.</li>
                <li><strong>Start with Windows</strong> — checked state dey reflect the current setting.</li>
                <li><strong>Help / User guide</strong> — switch to the built-in Help tab.</li>
                <li><strong>About</strong> — version, data folder, license status, interval, recipients, SMTP server, and the detection source list.</li>
                <li><strong>Subscribe / Buy…</strong> — open the subscription page in the Microsoft Store.</li>
                <li><strong>Background service</strong> — checked mean say the service dey run; click to start/stop.</li>
                <li><strong>Exit</strong> — quit the program completely.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "The tray right-click menu.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "About dialog",
          blocks: [
            { html: `<p>You fit open the About dialog from two places: the "About" text link on the right of the top brand banner, or the tray menu → About; both do the same thing.</p>
              <p>The dialog dey show the version, design and code credits, data folder, log folder, check interval, configured recipients and SMTP server, the ordered list of IP detection sources, and the current <strong>license status</strong> (trial / days left / expiring soon / subscribed / expired). Sources dey try one by one and the first one wey succeed dey use its IPv4.</p>` },
            { img: "about-new.png", cap: "About dialog with license status and the detection source list.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Background monitoring service",
          blocks: [
            { html: `<p>By default the app na normal desktop program: e dey monitor only when you log in and e dey run. If you want am to monitor right at boot, without anybody logged in (for example, a server wey dey reboot unattended), enable "Enable background monitoring service" in Settings.</p>
              <ul>
                <li>When enabled, the app dey install a service wey dey run as SYSTEM and dey start automatically at boot.</li>
                <li>While the service dey run, the service dey do the periodic checks and send mail; the GUI only dey show status and settings, and the badge dey read "Service monitoring".</li>
                <li>When the service stop, the GUI dey take over monitoring automatically.</li>
                <li>Enabling/disabling the service need administrator rights (UAC prompt).</li>
              </ul>` },
            { note: "warn", title: "E dey share one config file", body: "The service and the GUI dey read the same <code>config\\config.json</code>. Fill in and save SMTP, interval and other settings before enabling the service." },
            { note: "info", title: "You fit toggle from the tray too", body: "The 'Background monitoring service' item in the tray right-click menu also dey start/stop the service; its check mark dey show whether e dey run." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 support",
          blocks: [
            { html: `<p>Automatic change monitoring dey cover only the public <strong>IPv4</strong> egress. The software also dey detect the machine's global IPv6 address and dey show am on the main card and for notifications. The “IPv6 test” button dey run one-off check, and “Enable local IPv6” dey guide you through enabling IPv6 with administrator rights (e dey relaunch elevated and report the result).</p>` },
            { note: "info", title: "Router support still dey required", body: "Enabling IPv6 on the PC no enough; your router/ISP must also provide IPv6. Behind carrier-grade NAT, inbound connections remain impossible." },
          ],
        },
        {
          id: "ref-language", title: "Language packs",
          blocks: [
            { html: `<p>The interface dey fully localise through <code>.ini</code> packs for the <code>lang</code> folder (<code>key=value</code>, UTF-8). Click the globe button to switch language; the choice dey save and apply immediately. To add a language, drop a new <code>&lt;locale&gt;.ini</code> file into <code>lang</code>; e dey appear in the list on the next launch.</p>` },
            { note: "tip", title: "Missing keys dey fall back", body: "If a pack dey missing a key, the software dey fall back to the built-in English text (or show the key itself), so a partial translation still dey work." },
          ],
        },
        {
          id: "ref-license", title: "Trial and subscription",
          blocks: [
            { html: `<p>IP Poster dey free to try for <strong>30 days</strong> with all features enabled. After the trial na <strong>US$1.99 per year</strong>, wey dem dey bill through the <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Trial</strong> — 30 days, full functionality.</li>
                <li><strong>Subscription</strong> — US$1.99/year via Microsoft Store. Licensing dey follow your Microsoft account, so reinstalling or moving to another PC with the same account go restore am automatic.</li>
                <li><strong>After expiry</strong> — new IP-change emails stop and a renewal reminder dey sent instead; renewing go restore all notifications.</li>
                <li><strong>Status</strong> — the software dey check subscription state through the Microsoft Store at startup; you fit see am for the About dialog too.</li>
              </ul>` },
            { note: "info", title: "See days left in About", body: "The About dialog dey show trial days left, an expiring-soon notice, or the subscribed state. After expiry, renew via the Store using the Subscribe entry in the tray menu or the About dialog." },
            { note: "warn", title: "Manage billing in the Store", body: "Purchase, renewal, cancellation and refunds dey handle by the Microsoft Store. Subscription and payment rules dey follow the Store's terms." },
          ],
        },
        {
          id: "ref-faq", title: "Troubleshooting / FAQ",
          blocks: [
            { faq: [
              { q: "No email dey come", a: "Check the SMTP server, port, and security mode, and make sure you dey use app-specific password, not your login password. Use “Send test” to see the exact error. Also check the spam folder." },
              { q: "App code dem reject am", a: "Most providers need app-specific password (authorization code) wey dem generate for the provider's web settings. QQ and 163 also need SMTP service to be enabled." },
              { q: "Public IP detection dey fail", a: "All detection sources fit no dey reachable. Check your internet connection and firewall. Sources dey try one by one; the About dialog dey list dem." },
              { q: "Garbled Chinese in the UI", a: "The project dey compile with /utf-8. If you modify and rebuild am yourself, keep that compiler option." },
              { q: "“Open data folder” no dey do anything", a: "The program dey use built-in folder window instead of Explorer. If Explorer itself dey broken, restart am or reboot." },
              { q: "Language list dey look incomplete", a: "The language dropdown now get scroll bar; scroll to see all packs. Use the search box at the top of this page to find topics across languages." },
              { q: "I get notice without real change", a: "Local adapter monitoring dey separate from public IP monitoring. If dem enable am, a change to a LAN/IPv6 address also dey trigger a notification." },
              { q: "Old config no go open after moving PCs", a: "Passwords dey DPAPI-encrypted for the original user. Re-enter the app code on the new machine; the rest of the settings dey portable." },
              { q: "Can it monitor without the app open?", a: "Yes. Enable the background monitoring service in Settings; e dey run as SYSTEM at boot and dey monitor/send mail without anybody logged in. Enabling need administrator rights (UAC)." },
              { q: "Wetin dey show when the service dey run?", a: "The status badge dey read 'Service monitoring' and dey note say monitoring don hand over to the background service; the GUI only dey show status and settings." },
              { q: "Where About dey for the main window?", a: "The top brand banner get an 'About' text link for the right; the tray menu get an About item too." },
              { q: "Can I still use am after trial expire?", a: "After expiry, new IP-change emails stop and a renewal reminder dey sent instead. Renewing in the Microsoft Store go restore all notifications. The About dialog dey show days left and subscription state." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Part 3 · Legal",
      items: [
        {
          id: "disclaimer", title: "Disclaimer",
          blocks: [
            { html: `<h3>Dem provide am “as is”</h3>
              <p>The software dem provide am “as is”, without any express or implied warranty of fitness, reliability, error-freeness, or suitability for a particular purpose.</p>
              <h3>Use am at your own risk</h3>
              <p>You understand and you agree say you dey use the software at your own risk. To the maximum extent wey law allow, the developer no dey liable for any direct or indirect loss, including but no limited to data loss, business interruption, device damage, or missed or false IP-change notifications, wey dey arise from the use of or inability to use the software.</p>
              <h3>No be for production alerting</h3>
              <p>This na convenience tool for dynamic-IP scenarios. No rely on am as the only alerting mechanism for production or safety-critical systems.</p>
              <h3>Subscription</h3>
              <p>A subscription dey grant a licence to use the software. No be commitment about monitoring results or service availability. Billing, renewal, and refunds dey execute by the Microsoft Store under its own terms.</p>` },
          ],
        },
        {
          id: "privacy", title: "Privacy policy",
          blocks: [
            { html: `<p>This application dey run entirely on your own computer and e no dey upload any settings, logs or detection results to any server. E dey go online only for:</p>
              <ol>
                <li><strong>Reading your public IP</strong> — requests dey go to IP lookup services to get your public address; like any web request, the service fit see your IP address. You fit change the sources inside <code>config.json</code>.</li>
                <li><strong>The mailbox wey you configure</strong> — notification emails (public IP, local adapter info) dem dey send only to the recipients wey you specify, through the SMTP server wey you enter.</li>
                <li><strong>Microsoft Store</strong> — standard Store communication for licensing and billing of the subscription.</li>
              </ol>
              <p>All detection results, settings and logs dem dey store inside IPPoster data folder (you fit open am from Settings). Nothing dey upload to any other place. No telemetry, no analytics and no advertising.</p>` },
            { note: "tip", title: "You dey in control", body: "Delete the data folder to remove all local data. Because nothing dey store remotely, uninstalling the program no dey leave any server-side copy behind." },
          ],
        },
      ],
    },
  ],
};
