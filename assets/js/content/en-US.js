/* IP Poster 帮助内容 — English (US) — 基准语言
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["en-US"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Search the help…",
    searchEmpty: "No matching topics",
    tocTitle: "Contents",
    langSearchPlaceholder: "Search language…",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    onThisPage: "On this page",
    prev: "Previous",
    next: "Next",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Part 1 · Getting Started",
      items: [
        {
          id: "intro", title: "What this software does",
          blocks: [
            { html: `<p class="lead">IP Poster is a portable Windows tool that checks this computer's public IPv4 address on a schedule and sends you an email whenever that address changes. It can also monitor the addresses of every local network adapter (LAN / IPv6).</p>` },
            { html: `<p>It is designed for home broadband with a dynamic IP, remote access (Remote Desktop, NAS, SSH), and DDNS scenarios where a fixed hostname points at a changing address. There is no server and no account: everything runs locally on your machine. You can use it as a normal desktop app, or enable the optional "background monitoring service" in Settings so it starts monitoring and sending mail at boot, even before anyone logs in.</p>` },
            { note: "tip", title: "Runs entirely on your PC", body: "The only outbound connections are to the mailbox you configure and to the Microsoft Store for licensing. Nothing else." },
          ],
        },
        {
          id: "install", title: "Install and first run",
          blocks: [
            { html: `<p>IP Poster is a single executable plus a <code>lang</code> folder and a writable <code>config</code> folder. You can obtain it in two ways:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — install it like any other Store app; licensing is handled automatically.</li>
                <li><strong>Portable copy</strong> — extract the folder anywhere writable and run <code>IPPoster.exe</code>. No installation is required.</li>
              </ul>` },
            { html: `<p>On first launch the software checks for a single instance, loads your language pack, and starts monitoring after about five seconds. The first check only records a baseline; no email is sent until the address actually changes (unless you enable the baseline email option).</p>` },
            { note: "warn", title: "Avoid protected folders", body: "If you place the portable build under <code>C:\\Program Files</code> or another protected location, a normal user cannot write the <code>config</code> folder. Put it somewhere writable, for example <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "The Monitor tab on first run, already showing the current public IP and local adapters." },
          ],
        },
        {
          id: "quickstart", title: "Quick start (3 minutes)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Open Settings</strong> and fill in the SMTP server, account, app password, sender, and recipients.</li>
              <li><strong>Click “Send test”</strong> to confirm you actually receive mail.</li>
              <li><strong>Set the check interval</strong> (minutes) and click “Save”.</li>
              <li><strong>Return to the Monitor tab</strong> and wait for the first automatic check.</li>
            </ol>` },
            { note: "info", title: "Baseline first", body: "The first successful check only sets the baseline. Only real changes create a history row and trigger an email." },
          ],
        },
        {
          id: "configure-mail", title: "Configure your mailbox",
          blocks: [
            { html: `<p>Most providers only need the preset. Pick your provider, and the server, port, and security mode are filled in for you.</p>` },
            { img: "settings.png", cap: "The Settings tab: SMTP server, monitoring options, and local IP monitoring." },
            { html: `<table>
              <thead><tr><th>Field</th><th>Meaning</th></tr></thead>
              <tbody>
                <tr><td>Mail provider</td><td>A preset that fills server, port, and security. Choose “Custom” to enter them manually.</td></tr>
                <tr><td>Server</td><td>The SMTP host, e.g. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Usually 465 (SSL/TLS) or 587 (STARTTLS).</td></tr>
                <tr><td>Security</td><td>SSL/TLS 465, STARTTLS 587, or unencrypted 25.</td></tr>
                <tr><td>Account</td><td>Your full mailbox address, e.g. <code>name@qq.com</code>.</td></tr>
                <tr><td>Password / app code</td><td>The app-specific password (authorization code), not your login password.</td></tr>
                <tr><td>Sender</td><td>The From address. Leave blank to use the account address.</td></tr>
                <tr><td>Recipients</td><td>One or more addresses, separated by semicolons.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App codes, not passwords", body: "QQ, 163, Gmail, Outlook and most providers require an app-specific password generated in the provider's web settings. See “Get an app password” below." },
          ],
        },
        {
          id: "test-mail", title: "Send a test email",
          blocks: [
            { html: `<p>Click <strong>Send test</strong> on the Settings tab. The software will perform a real public-IP lookup and a local adapter scan, then send a message in the same unified format used for change notifications. A success dialog means your SMTP settings are correct.</p>` },
            { note: "info", title: "Same format as real mail", body: "The test mail shows the current time, host name, reason, public IP details, and the full local adapter list, so you can preview exactly what a real notification looks like." },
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
            { html: `<p>The Monitor tab is the main screen. It shows the current public IP, the local network adapters, and the IP change history.</p>` },
            { img: "main-monitor.png", cap: "Monitor tab." },
            { html: `<h3>Public IP card</h3>
              <ul>
                <li><strong>Current public IP</strong> — the last detected egress IPv4 address, with a status badge (Monitoring / Paused / Checking / Service monitoring).</li>
                <li><strong>Local network</strong> — the primary LAN IPv4 of this machine, e.g. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — the global IPv6 address if one is available, otherwise a note that only a link-local address was found.</li>
              </ul>
              <h3>Buttons</h3>
              <ul>
                <li><strong>Check now</strong> — run one check immediately without waiting for the interval.</li>
                <li><strong>Pause / Resume</strong> — stop or restart automatic checks; the timer is suspended while paused.</li>
                <li><strong>IPv6 test</strong> — run a one-off IPv6 connectivity/detection check.</li>
              </ul>
              <h3>Status line</h3>
              <p>Shows the last check time, the next check countdown, and the current interval, e.g. <em>Next check: 59:54 (every 60 min)</em>. If the background service is running, it notes that monitoring has been handed over to the service.</p>
              <h3>Top brand bar</h3>
              <p>The top gradient banner has an "About" text link on the right; click it to open the About dialog. The status pill beside it shows whether monitoring is active.</p>` },
            { html: `<h3>Local network connections</h3>
              <p>A table of active, internet-capable, non-virtual adapters: name, IPv4, and IPv6. Virtual adapters (VPN, Hyper-V, VMware, VirtualBox, loopback) are excluded automatically. Every check result is also written to the local adapter log.</p>` },
            { html: `<h3>IP change history</h3>
              <p>One row per real change: check time, old IP, new IP, and mail status. Right-click a row to copy the IP, resend that notification, or clear all records.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Settings tab",
          blocks: [
            { img: "settings.png", cap: "Settings tab." },
            { html: `<h3>SMTP mail server</h3>
              <p>Built-in presets: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Picking a preset fills server, port, and security; choose "Custom" to enter them manually. A hint under the fields reminds you how to obtain the app code for the selected provider.</p>
              <h3>Monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Language</td><td>Interface language. Any <code>.ini</code> pack in the <code>lang</code> folder appears here.</td></tr>
                  <tr><td>Check interval (minutes)</td><td>How often to check the public IP. Default 60.</td></tr>
                  <tr><td>Connection timeout (seconds)</td><td>Per-source request timeout. Minimum 3, default 10.</td></tr>
                  <tr><td>Device name</td><td>A name for this machine, shown in notification emails so you can tell multiple PCs apart.</td></tr>
                  <tr><td>Start with Windows</td><td>Register the program to auto-start for the current user.</td></tr>
                  <tr><td>Minimize to tray on close</td><td>Closing the window hides it to the notification area instead of exiting.</td></tr>
                  <tr><td>Notify on IP change</td><td>Show a tray balloon when the IP changes.</td></tr>
                  <tr><td>Send baseline mail on first run</td><td>When there is no history yet, send one baseline message.</td></tr>
                </tbody>
              </table>
              <h3>Local IP monitoring</h3>
              <table>
                <thead><tr><th>Setting</th><th>Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Enable local IP change email</td><td>Also email when a local adapter address changes. Adapter info is always shown on the main screen regardless of this option.</td></tr>
                  <tr><td>Prefer public IPv4 (non-private)</td><td>When choosing the "local IPv4", prefer a public (non-RFC1918) address if one exists.</td></tr>
                </tbody>
              </table>
              <h3>Background monitoring service</h3>
              <p>Checking "Enable background monitoring service (runs at startup, no login needed)" installs a service that runs as SYSTEM and starts monitoring/sending at boot, before anyone logs in. See the "Background monitoring service" section.</p>` },
            { html: `<h3>Buttons</h3>
              <ul>
                <li><strong>Save</strong> — validate and write the configuration to <code>config\\config.json</code>.</li>
                <li><strong>Send test</strong> — send a test message with the current settings (saves first).</li>
                <li><strong>Open data folder</strong> — open the built-in folder browser for <code>config</code>.</li>
                <li><strong>Enable local IPv6</strong> — guided IPv6 enabling, requires administrator rights.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Notification email",
          blocks: [
            { html: `<p>All notifications — public IP change, local network change, and test mail — share one unified format:</p>
              <ol>
                <li><strong>Time</strong> and <strong>device name</strong> (host name).</li>
                <li><strong>Change reason</strong> (public IP changed / local adapter changed / test).</li>
                <li><strong>Public IP details</strong> — IPv4, plus this machine's global IPv6 address and prefix if available.</li>
                <li><strong>Local network adapter list</strong> — every active adapter with its IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Only real changes send mail", body: "A failed lookup or an unchanged address does not send a change email. Failures are logged and shown in the status line instead." },
            { note: "tip", title: "Renewal reminder", body: "After the subscription expires, the app sends a renewal reminder instead of IP-change mail; renewing restores normal change notifications." },
          ],
        },
        {
          id: "ref-history", title: "History and data files",
          blocks: [
            { html: `<table>
              <thead><tr><th>Path</th><th>Purpose</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>All settings. Passwords are encrypted with Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP change history (default limit 500 rows).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Run log, detection failures, source errors.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Structured adapter snapshots, one per check.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "The built-in data folder window (Open data folder)." },
            { note: "warn", title: "The password is tied to this computer", body: "Passwords are encrypted with DPAPI for the current user. After moving to another PC you must re-enter the app code; the old encrypted value cannot be decrypted elsewhere." },
          ],
        },
        {
          id: "ref-tray", title: "Tray icon and menu",
          blocks: [
            { html: `<p>Closing the window (with "minimize to tray" on) hides it to the notification area. Left-click the tray icon to restore the window.</p>
              <p>Right-click opens the tray menu. Opening the menu deliberately does <strong>not</strong> raise or restore the main window.</p>
              <ul>
                <li><strong>Show main window</strong> — restore the window.</li>
                <li><strong>Check now</strong> — run one check.</li>
                <li><strong>Pause / Resume</strong> — toggle automatic checking.</li>
                <li><strong>Start with Windows</strong> — checked state reflects the current setting.</li>
                <li><strong>Help / User guide</strong> — switch to the built-in Help tab.</li>
                <li><strong>About</strong> — version, data folder, license status, interval, recipients, SMTP server, and the detection source list.</li>
                <li><strong>Subscribe / Buy…</strong> — open the subscription page in the Microsoft Store.</li>
                <li><strong>Background service</strong> — checked means the service is running; click to start/stop.</li>
                <li><strong>Exit</strong> — quit the program completely.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "The tray right-click menu.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "About dialog",
          blocks: [
            { html: `<p>You can open the About dialog from two places: the "About" text link on the right of the top brand banner, or the tray menu → About; both do the same.</p>
              <p>The dialog shows the version, design and code credits, data folder, log folder, check interval, configured recipients and SMTP server, the ordered list of IP detection sources, and the current <strong>license status</strong> (trial / days left / expiring soon / subscribed / expired). Sources are tried in order and the first successful IPv4 is used.</p>` },
            { img: "about-new.png", cap: "About dialog with license status and the detection source list.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Background monitoring service",
          blocks: [
            { html: `<p>By default the app is a normal desktop program: it monitors only while you are logged in and it is running. If you want it to monitor right at boot, without anyone logged in (for example, a server that reboots unattended), enable "Enable background monitoring service" in Settings.</p>
              <ul>
                <li>When enabled, the app installs a service that runs as SYSTEM and starts automatically at boot.</li>
                <li>While the service runs, the service performs the periodic checks and sends mail; the GUI only shows status and settings, and the badge reads "Service monitoring".</li>
                <li>When the service stops, the GUI takes over monitoring automatically.</li>
                <li>Enabling/disabling the service requires administrator rights (UAC prompt).</li>
              </ul>` },
            { note: "warn", title: "Shares one config file", body: "The service and the GUI read the same <code>config\\config.json</code>. Fill in and save SMTP, interval and other settings before enabling the service." },
            { note: "info", title: "Toggle from the tray too", body: "The 'Background monitoring service' item in the tray right-click menu also starts/stops the service; its check mark shows whether it is running." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 support",
          blocks: [
            { html: `<p>Automatic change monitoring covers the public <strong>IPv4</strong> egress only. The software also detects the machine's global IPv6 address and shows it on the main card and in notifications. The “IPv6 test” button runs a one-off check, and “Enable local IPv6” walks you through enabling IPv6 with administrator rights (it relaunches elevated and reports the result).</p>` },
            { note: "info", title: "Router support still required", body: "Enabling IPv6 on the PC is not enough; your router/ISP must also provide IPv6. Behind carrier-grade NAT, inbound connections remain impossible." },
          ],
        },
        {
          id: "ref-language", title: "Language packs",
          blocks: [
            { html: `<p>The interface is fully localised through <code>.ini</code> packs in the <code>lang</code> folder (<code>key=value</code>, UTF-8). Click the globe button to switch language; the choice is saved and applied immediately. To add a language, drop a new <code>&lt;locale&gt;.ini</code> file into <code>lang</code>; it appears in the list on the next launch.</p>` },
            { note: "tip", title: "Missing keys fall back", body: "If a pack is missing a key, the software falls back to the built-in English text (or shows the key itself), so a partial translation still works." },
          ],
        },
        {
          id: "ref-license", title: "Trial and subscription",
          blocks: [
            { html: `<p>IP Poster itself is <strong>free</strong> on the Microsoft Store. Change notifications are provided by the subscription add-on: <strong>US$1.99 per year</strong>, including a <strong>1-month free trial</strong>. The trial and billing are managed entirely by the Microsoft Store.</p>
              <ul>
                <li><strong>Subscription</strong> — US$1.99/year via Microsoft Store. Licensing follows your Microsoft account, so reinstalling or moving to another PC with the same account restores it automatically.</li>
                <li><strong>Free trial</strong> — 1 month, full functionality, started when you get the subscription in the Store.</li>
                <li><strong>After expiry</strong> — new IP-change emails stop and a renewal reminder is sent instead; renewing restores all notifications.</li>
                <li><strong>Status</strong> — the software only reads the Microsoft Store license state and keeps no timer of its own; remaining days show on the main banner and in the About dialog.</li>
              </ul>` },
            { note: "info", title: "See days left in About", body: "The About dialog shows trial days left, an expiring-soon notice, or the subscribed state. After expiry, renew via the Store using the Subscribe entry in the tray menu or the About dialog." },
            { note: "warn", title: "Manage billing in the Store", body: "Purchase, renewal, cancellation and refunds are handled by the Microsoft Store. Subscription and payment rules follow the Store's terms." },
          ],
        },
        {
          id: "ref-faq", title: "Troubleshooting / FAQ",
          blocks: [
            { faq: [
              { q: "No email arrives", a: "Check the SMTP server, port, and security mode, and make sure you are using an app-specific password, not your login password. Use “Send test” to see the exact error. Also check the spam folder." },
              { q: "App code rejected", a: "Most providers require an app-specific password (authorization code) generated in the provider's web settings. QQ and 163 also require SMTP service to be enabled." },
              { q: "Public IP detection fails", a: "All detection sources may be unreachable. Check your internet connection and firewall. Sources are tried in order; the About dialog lists them." },
              { q: "Garbled Chinese in the UI", a: "The project is compiled with /utf-8. If you modify and rebuild it yourself, keep that compiler option." },
              { q: "“Open data folder” does nothing", a: "The program uses a built-in folder window instead of Explorer. If Explorer itself is broken, restart it or reboot." },
              { q: "Language list looks incomplete", a: "The language dropdown now has a scroll bar; scroll to see all packs. Use the search box at the top of this page to find topics across languages." },
              { q: "Got a notice without a real change", a: "Local adapter monitoring is separate from public IP monitoring. If it is enabled, a change to a LAN/IPv6 address also triggers a notification." },
              { q: "Old config won't open after moving PCs", a: "Passwords are DPAPI-encrypted for the original user. Re-enter the app code on the new machine; the rest of the settings are portable." },
              { q: "Can it monitor without the app open?", a: "Yes. Enable the background monitoring service in Settings; it runs as SYSTEM at boot and monitors/sends mail without anyone logged in. Enabling requires administrator rights (UAC)." },
              { q: "What shows when the service is running?", a: "The status badge reads 'Service monitoring' and notes that monitoring is handed to the background service; the GUI only shows status and settings." },
              { q: "Where is About on the main window?", a: "The top brand banner has an 'About' text link on the right; the tray menu also has an About item." },
              { q: "Can I still use it after the trial expires?", a: "After expiry, new IP-change emails stop and a renewal reminder is sent instead. Renewing in the Microsoft Store restores all notifications. The About dialog shows days left and subscription state." },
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
            { html: `<h3>Provided “as is”</h3>
              <p>The software is provided “as is”, without any express or implied warranty of fitness, reliability, error-freeness, or suitability for a particular purpose.</p>
              <h3>Use at your own risk</h3>
              <p>You understand and agree that you use the software at your own risk. To the maximum extent permitted by law, the developer is not liable for any direct or indirect loss, including but not limited to data loss, business interruption, device damage, or missed or false IP-change notifications, arising from the use of or inability to use the software.</p>
              <h3>Not for production alerting</h3>
              <p>This is a convenience tool for dynamic-IP scenarios. Do not rely on it as the sole alerting mechanism for production or safety-critical systems.</p>
              <h3>Subscription</h3>
              <p>A subscription grants a licence to use the software. It is not a commitment about monitoring results or service availability. Billing, renewal, and refunds are executed by the Microsoft Store under its own terms.</p>` },
          ],
        },
        {
          id: "privacy", title: "Privacy policy",
          blocks: [
            { html: `<p>This application runs entirely on your own computer and uploads no settings, logs, or detection records to any server. It goes online only for:</p>
              <ol>
                <li><strong>Reading your public IP</strong> — requests to IP lookup services to obtain your public address; as with any web request, the service can see your IP address. Sources can be changed in <code>config.json</code>.</li>
                <li><strong>The mailbox you configure</strong> — notification emails (public IP, local adapter info) are sent only to the recipients you specify, through the SMTP server you enter.</li>
                <li><strong>Microsoft Store</strong> — standard Store communication for licensing and billing of the subscription.</li>
              </ol>
              <p>All detection results, settings, and logs are stored in the IPPoster data directory (openable from Settings). Nothing is uploaded anywhere else. There is no telemetry, no analytics, and no advertising.</p>` },
            { note: "tip", title: "You are in control", body: "Delete the data directory to remove all local data. Because nothing is stored remotely, uninstalling the program leaves no server-side copy behind." },
          ],
        },
      ],
    },
  ],
};
