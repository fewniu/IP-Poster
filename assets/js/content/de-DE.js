/* IP Poster Hilfe — Deutsch (Deutschland) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["de-DE"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Hilfe durchsuchen…",
    searchEmpty: "Keine passenden Themen",
    tocTitle: "Inhalt",
    langSearchPlaceholder: "Sprache suchen…",
    themeLight: "Zum hellen Modus wechseln",
    themeDark: "Zum dunklen Modus wechseln",
    onThisPage: "Auf dieser Seite",
    prev: "Zurück",
    next: "Weiter",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Teil 1 · Erste Schritte",
      items: [
        {
          id: "intro", title: "Was diese Software macht",
          blocks: [
            { html: `<p class="lead">IP Poster ist ein portables Windows-Tool, das in festen Abständen die öffentliche IPv4-Adresse dieses Computers prüft und Ihnen eine E-Mail sendet, sobald sich diese Adresse ändert. Es kann außerdem die Adressen jedes lokalen Netzwerkadapters überwachen (LAN / IPv6).</p>` },
            { html: `<p>Es eignet sich für Heimbreitband mit dynamischer IP, Fernzugriff (Remotedesktop, NAS, SSH) und DDNS-Szenarien, bei denen ein fester Hostname auf eine wechselnde Adresse zeigt. Es gibt keinen Server und kein Konto: alles läuft lokal auf Ihrem Rechner. Sie können es als normales Desktop-Programm nutzen oder die optionale „Hintergrund-Überwachungsdienst“-Funktion in den Einstellungen aktivieren, damit es beim Booten – noch bevor jemand sich anmeldet – mit der Überwachung und dem Mailversand beginnt.</p>` },
            { note: "tip", title: "Läuft vollständig auf Ihrem PC", body: "Die einzigen ausgehenden Verbindungen gehen an das von Ihnen konfigurierte Postfach und an den Microsoft Store für die Lizenzierung. Sonst nichts." },
          ],
        },
        {
          id: "install", title: "Installation und erster Start",
          blocks: [
            { html: `<p>IP Poster besteht aus einer ausführbaren Datei plus einem <code>lang</code>-Ordner und einem beschreibbaren <code>config</code>-Ordner. Sie können es auf zwei Wegen erhalten:</p>
              <ul>
                <li><strong>Microsoft Store</strong> – installieren Sie es wie jede andere Store-App; die Lizenzierung erfolgt automatisch.</li>
                <li><strong>Portable Kopie</strong> – entpacken Sie den Ordner an einen beschreibbaren Ort und führen Sie <code>IPPoster.exe</code> aus. Keine Installation erforderlich.</li>
              </ul>` },
            { html: `<p>Beim ersten Start prüft die Software die Einzelinstanz, lädt Ihr Sprachpaket und beginnt nach etwa fünf Sekunden mit der Überwachung. Die erste Prüfung zeichnet nur eine Basislinie auf; keine E-Mail wird gesendet, bis sich die Adresse tatsächlich ändert (es sei denn, Sie aktivieren die Basislinien-E-Mail-Option).</p>` },
            { note: "warn", title: "Geschützte Ordner vermeiden", body: "Wenn Sie den portablen Build unter <code>C:\\Program Files</code> oder an einem anderen geschützten Ort ablegen, kann ein normaler Benutzer den <code>config</code>-Ordner nicht beschreiben. Legen Sie ihn an einem beschreibbaren Ort ab, z. B. <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Der Tab „Überwachen“ beim ersten Start, der bereits die aktuelle öffentliche IP und die lokalen Adapter anzeigt." },
          ],
        },
        {
          id: "quickstart", title: "Schnellstart (3 Minuten)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Einstellungen öffnen</strong> und SMTP-Server, Konto, App-Passwort, Absender und Empfänger eintragen.</li>
              <li><strong>„Test senden“ klicken</strong>, um zu bestätigen, dass Sie tatsächlich E-Mail erhalten.</li>
              <li><strong>Prüfintervall festlegen</strong> (Minuten) und auf „Speichern“ klicken.</li>
              <li><strong>Zum Tab „Überwachen“ zurückkehren</strong> und auf die erste automatische Prüfung warten.</li>
            </ol>` },
            { note: "info", title: "Zuerst die Basislinie", body: "Die erste erfolgreiche Prüfung setzt nur die Basislinie. Nur echte Änderungen erzeugen eine Verlaufszeile und lösen eine E-Mail aus." },
          ],
        },
        {
          id: "configure-mail", title: "Ihr Postfach konfigurieren",
          blocks: [
            { html: `<p>Die meisten Anbieter benötigen nur das Preset. Wählen Sie Ihren Anbieter, und Server, Port und Sicherheitsmodus werden für Sie ausgefüllt.</p>` },
            { img: "settings.png", cap: "Der Tab „Einstellungen“: SMTP-Server, Überwachungsoptionen und lokale IP-Überwachung." },
            { html: `<table>
              <thead><tr><th>Feld</th><th>Bedeutung</th></tr></thead>
              <tbody>
                <tr><td>Mail-Anbieter</td><td>Ein Preset, das Server, Port und Sicherheit ausfüllt. Wählen Sie „Benutzerdefiniert“, um sie manuell einzugeben.</td></tr>
                <tr><td>Server</td><td>Der SMTP-Host, z. B. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Meist 465 (SSL/TLS) oder 587 (STARTTLS).</td></tr>
                <tr><td>Sicherheit</td><td>SSL/TLS 465, STARTTLS 587 oder unverschlüsselt 25.</td></tr>
                <tr><td>Konto</td><td>Ihre vollständige Postfachadresse, z. B. <code>name@qq.com</code>.</td></tr>
                <tr><td>Passwort / App-Code</td><td>Das app-spezifische Passwort (Autorisierungscode), nicht Ihr Login-Passwort.</td></tr>
                <tr><td>Absender</td><td>Die From-Adresse. Lassen Sie leer, um die Kontoadresse zu verwenden.</td></tr>
                <tr><td>Empfänger</td><td>Eine oder mehrere Adressen, durch Semikolons getrennt.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "App-Codes, keine Passwörter", body: "QQ, 163, Gmail, Outlook und die meisten Anbieter verlangen ein app-spezifisches Passwort, das in den Web-Einstellungen des Anbieters generiert wird. Siehe „App-Passwort erhalten“ unten." },
          ],
        },
        {
          id: "test-mail", title: "Eine Test-E-Mail senden",
          blocks: [
            { html: `<p>Klicken Sie im Tab „Einstellungen“ auf <strong>Test senden</strong>. Die Software führt eine echte öffentliche-IP-Abfrage und einen lokalen Adapter-Scan durch und sendet dann eine Nachricht im selben einheitlichen Format, das für Änderungsbenachrichtigungen verwendet wird. Ein Erfolgsdialog bedeutet, dass Ihre SMTP-Einstellungen korrekt sind.</p>` },
            { note: "info", title: "Gleiches Format wie echte Mail", body: "Die Test-Mail zeigt die aktuelle Zeit, den Hostnamen, den Grund, öffentliche IP-Details und die vollständige lokale Adapterliste, sodass Sie genau sehen können, wie eine echte Benachrichtigung aussieht." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Teil 2 · Referenz",
      items: [
        {
          id: "ref-monitor", title: "Tab „Überwachen“ (Hauptfenster)",
          blocks: [
            { html: `<p>Der Tab „Überwachen“ ist der Hauptbildschirm. Er zeigt die aktuelle öffentliche IP, die lokalen Netzwerkadapter und den IP-Änderungsverlauf.</p>` },
            { img: "main-monitor.png", cap: "Tab „Überwachen“." },
            { html: `<h3>Karte „Öffentliche IP“</h3>
              <ul>
                <li><strong>Aktuelle öffentliche IP</strong> – die zuletzt erkannte Egress-IPv4-Adresse, mit einem Status-Badge (Überwachung / Pausiert / Prüfung / Dienstüberwachung).</li>
                <li><strong>Lokales Netzwerk</strong> – die primäre LAN-IPv4 dieses Rechners, z. B. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> – die globale IPv6-Adresse, falls verfügbar, andernfalls ein Hinweis, dass nur eine Link-Local-Adresse gefunden wurde.</li>
              </ul>
              <h3>Schaltflächen</h3>
              <ul>
                <li><strong>Jetzt prüfen</strong> – sofort eine Prüfung ausführen, ohne auf das Intervall zu warten.</li>
                <li><strong>Pausieren / Fortsetzen</strong> – automatische Prüfungen stoppen oder neu starten; der Timer wird während der Pause angehalten.</li>
                <li><strong>IPv6-Test</strong> – eine einmalige IPv6-Konnektivitäts-/Erkennungsprüfung durchführen.</li>
              </ul>
              <h3>Statuszeile</h3>
              <p>Zeigt die letzte Prüfzeit, den Countdown zur nächsten Prüfung und das aktuelle Intervall, z. B. <em>Nächste Prüfung: 59:54 (alle 60 Min.)</em>. Wenn der Hintergrunddienst läuft, wird vermerkt, dass die Überwachung an den Dienst übergeben wurde.</p>
              <h3>Obere Markenleiste</h3>
              <p>Der obere Farbverlaufsbanner hat rechts einen „Über“-Textlink; klicken Sie ihn, um den Über-Dialog zu öffnen. Die Status-Pille daneben zeigt an, ob die Überwachung aktiv ist.</p>` },
            { html: `<h3>Lokale Netzwerkverbindungen</h3>
              <p>Eine Tabelle aktiver, internetfähiger, nicht-virtueller Adapter: Name, IPv4 und IPv6. Virtuelle Adapter (VPN, Hyper-V, VMware, VirtualBox, Loopback) werden automatisch ausgeschlossen. Jedes Prüfergebnis wird auch in das lokale Adapter-Log geschrieben.</p>` },
            { html: `<h3>IP-Änderungsverlauf</h3>
              <p>Eine Zeile pro echter Änderung: Prüfzeit, alte IP, neue IP und Mailstatus. Rechtsklick auf eine Zeile, um die IP zu kopieren, diese Benachrichtigung erneut zu senden oder alle Einträge zu löschen.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Tab „Einstellungen“",
          blocks: [
            { img: "settings.png", cap: "Tab „Einstellungen“." },
            { html: `<h3>SMTP-Mailserver</h3>
              <p>Integrierte Presets: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Die Wahl eines Presets füllt Server, Port und Sicherheit; wählen Sie „Benutzerdefiniert“, um sie manuell einzugeben. Ein Hinweis unter den Feldern erinnert daran, wie Sie den App-Code für den gewählten Anbieter erhalten.</p>
              <h3>Überwachung</h3>
              <table>
                <thead><tr><th>Einstellung</th><th>Bedeutung</th></tr></thead>
                <tbody>
                  <tr><td>Sprache</td><td>Oberflächensprache. Jedes <code>.ini</code>-Paket im <code>lang</code>-Ordner erscheint hier.</td></tr>
                  <tr><td>Prüfintervall (Minuten)</td><td>Wie oft die öffentliche IP geprüft wird. Standard 60.</td></tr>
                  <tr><td>Verbindungs-Timeout (Sekunden)</td><td>Pro-Quelle-Anfrage-Timeout. Minimum 3, Standard 10.</td></tr>
                  <tr><td>Gerätename</td><td>Ein Name für diesen Rechner, der in Benachrichtigungs-E-Mails angezeigt wird, damit Sie mehrere PCs unterscheiden können.</td></tr>
                  <tr><td>Mit Windows starten</td><td>Registrieren Sie das Programm für den automatischen Start für den aktuellen Benutzer.</td></tr>
                  <tr><td>Beim Schließen in den Infobereich minimieren</td><td>Das Schließen des Fensters blendet es in den Benachrichtigungsbereich ein, statt das Programm zu beenden.</td></tr>
                  <tr><td>Bei IP-Änderung benachrichtigen</td><td>Eine Infobereichs-Blasenbenachrichtigung anzeigen, wenn sich die IP ändert.</td></tr>
                  <tr><td>Basislinien-Mail beim ersten Start senden</td><td>Wenn noch kein Verlauf existiert, eine Basislinien-Nachricht senden.</td></tr>
                </tbody>
              </table>
              <h3>Lokale IP-Überwachung</h3>
              <table>
                <thead><tr><th>Einstellung</th><th>Bedeutung</th></tr></thead>
                <tbody>
                  <tr><td>E-Mail bei lokaler IP-Änderung aktivieren</td><td>Auch E-Mail senden, wenn sich eine lokale Adapteradresse ändert. Adapterinformationen werden unabhängig von dieser Option immer auf dem Hauptbildschirm angezeigt.</td></tr>
                  <tr><td>Öffentliche IPv4 bevorzugen (nicht-privat)</td><td>Bei der Wahl der „lokalen IPv4“ eine öffentliche (nicht-RFC1918) Adresse bevorzugen, falls eine existiert.</td></tr>
                </tbody>
              </table>
              <h3>Hintergrund-Überwachungsdienst</h3>
              <p>Das Aktivieren von „Hintergrund-Überwachungsdienst aktivieren (läuft beim Start, keine Anmeldung erforderlich)“ installiert einen Dienst, der als SYSTEM läuft und beim Booten mit der Überwachung/Versendung beginnt, bevor sich jemand anmeldet. Siehe den Abschnitt „Hintergrund-Überwachungsdienst“.</p>` },
            { html: `<h3>Schaltflächen</h3>
              <ul>
                <li><strong>Speichern</strong> – Konfiguration prüfen und in <code>config\\config.json</code> schreiben.</li>
                <li><strong>Test senden</strong> – eine Testnachricht mit den aktuellen Einstellungen senden (speichert zuerst).</li>
                <li><strong>Datenordner öffnen</strong> – den integrierten Ordnerbrowser für <code>config</code> öffnen.</li>
                <li><strong>Lokales IPv6 aktivieren</strong> – geführte IPv6-Aktivierung, erfordert Administratorrechte.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Benachrichtigungs-E-Mail",
          blocks: [
            { html: `<p>Alle Benachrichtigungen – öffentliche IP-Änderung, lokales Netzwerk-Änderung und Test-Mail – nutzen ein einheitliches Format:</p>
              <ol>
                <li><strong>Zeit</strong> und <strong>Gerätename</strong> (Hostname).</li>
                <li><strong>Änderungsgrund</strong> (öffentliche IP geändert / lokaler Adapter geändert / Test).</li>
                <li><strong>Details zur öffentlichen IP</strong> – IPv4, plus die globale IPv6-Adresse und das Präfix dieses Rechners, falls verfügbar.</li>
                <li><strong>Lokale Netzwerkadapter-Liste</strong> – jeder aktive Adapter mit seiner IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Nur echte Änderungen senden Mail", body: "Eine fehlgeschlagene Abfrage oder eine unveränderte Adresse löst keine Änderungs-Mail aus. Fehler werden protokolliert und in der Statuszeile angezeigt." },
            { note: "tip", title: "Verlängerungs-Erinnerung", body: "Nach Ablauf des Abonnements sendet die App eine Verlängerungs-Erinnerung statt IP-Änderungs-Mails; eine Verlängerung stellt normale Änderungsbenachrichtigungen wieder her." },
          ],
        },
        {
          id: "ref-history", title: "Verlauf und Datendateien",
          blocks: [
            { html: `<table>
              <thead><tr><th>Pfad</th><th>Zweck</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Alle Einstellungen. Passwörter sind mit Windows DPAPI verschlüsselt.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-Änderungsverlauf (Standardlimit 500 Zeilen).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Ausführungslog, Erkennungsfehler, Quellenfehler.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturierte Adapter-Snapshots, einer pro Prüfung.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Das integrierte Datenordner-Fenster (Datenordner öffnen)." },
            { note: "warn", title: "Das Passwort ist an diesen Computer gebunden", body: "Passwörter werden mit DPAPI für den aktuellen Benutzer verschlüsselt. Nach einem Wechsel auf einen anderen PC müssen Sie den App-Code erneut eingeben; der alte verschlüsselte Wert kann anderswo nicht entschlüsselt werden." },
          ],
        },
        {
          id: "ref-tray", title: "Infobereich-Symbol und Menü",
          blocks: [
            { html: `<p>Das Schließen des Fensters (mit „in den Infobereich minimieren“ aktiv) blendet es in den Benachrichtigungsbereich ein. Linksklick auf das Infobereich-Symbol stellt das Fenster wieder her.</p>
              <p>Rechtsklick öffnet das Infobereich-Menü. Das Öffnen des Menüs hebt das Hauptfenster bewusst <strong>nicht</strong> hervor und stellt es nicht wieder her.</p>
              <ul>
                <li><strong>Hauptfenster anzeigen</strong> – Fenster wiederherstellen.</li>
                <li><strong>Jetzt prüfen</strong> – eine Prüfung ausführen.</li>
                <li><strong>Pausieren / Fortsetzen</strong> – automatische Prüfung umschalten.</li>
                <li><strong>Mit Windows starten</strong> – der Haken spiegelt die aktuelle Einstellung wider.</li>
                <li><strong>Hilfe / Benutzerhandbuch</strong> – zum integrierten Hilfe-Tab wechseln.</li>
                <li><strong>Über</strong> – Version, Datenordner, Lizenzstatus, Intervall, Empfänger, SMTP-Server und die Erkennungsquellenliste.</li>
                <li><strong>Abonnieren / Kaufen…</strong> – die Abonnementseite im Microsoft Store öffnen.</li>
                <li><strong>Hintergrunddienst</strong> – Haken bedeutet, der Dienst läuft; Klick zum Starten/Stoppen.</li>
                <li><strong>Beenden</strong> – Programm vollständig beenden.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Das Infobereich-Rechtsklick-Menü.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialog „Über“",
          blocks: [
            { html: `<p>Sie können den Über-Dialog von zwei Stellen öffnen: den „Über“-Textlink rechts im oberen Markenbanner oder das Infobereich-Menü → Über; beide tun dasselbe.</p>
              <p>Der Dialog zeigt Version, Design- und Code-Credits, Datenordner, Logordner, Prüfintervall, konfigurierte Empfänger und SMTP-Server, die geordnete Liste der IP-Erkennungsquellen und den aktuellen <strong>Lizenzstatus</strong> (Testversion / verbleibende Tage / bald ablaufend / abonniert / abgelaufen). Quellen werden der Reihe nach versucht und die erste erfolgreiche IPv4 wird verwendet.</p>` },
            { img: "about-new.png", cap: "Über-Dialog mit Lizenzstatus und der Erkennungsquellenliste.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Hintergrund-Überwachungsdienst",
          blocks: [
            { html: `<p>Standardmäßig ist die App ein normales Desktop-Programm: sie überwacht nur, während Sie angemeldet sind und sie läuft. Wenn Sie möchten, dass sie direkt beim Booten überwacht, ohne dass sich jemand anmeldet (z. B. ein Server, der unbeaufsichtigt neu startet), aktivieren Sie „Hintergrund-Überwachungsdienst aktivieren“ in den Einstellungen.</p>
              <ul>
                <li>Bei Aktivierung installiert die App einen Dienst, der als SYSTEM läuft und automatisch beim Booten startet.</li>
                <li>Während der Dienst läuft, führt der Dienst die periodischen Prüfungen durch und sendet Mails; die GUI zeigt nur Status und Einstellungen, und das Badge lautet „Dienstüberwachung“.</li>
                <li>Wenn der Dienst stoppt, übernimmt die GUI die Überwachung automatisch.</li>
                <li>Das Aktivieren/Deaktivieren des Diensts erfordert Administratorrechte (UAC-Aufforderung).</li>
              </ul>` },
            { note: "warn", title: "Teilt eine Konfigurationsdatei", body: "Der Dienst und die GUI lesen dieselbe <code>config\\config.json</code>. Füllen Sie SMTP, Intervall und andere Einstellungen aus und speichern Sie sie, bevor Sie den Dienst aktivieren." },
            { note: "info", title: "Auch vom Infobereich umschaltbar", body: "Der Eintrag „Hintergrund-Überwachungsdienst“ im Infobereich-Rechtsklick-Menü startet/stoppt den Dienst ebenfalls; sein Haken zeigt an, ob er läuft." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-Unterstützung",
          blocks: [
            { html: `<p>Die automatische Änderungsüberwachung betrifft nur den öffentlichen <strong>IPv4</strong>-Egress. Die Software erkennt auch die globale IPv6-Adresse des Rechners und zeigt sie auf der Hauptkarte und in Benachrichtigungen an. Der „IPv6-Test“-Button führt eine einmalige Prüfung durch, und „Lokales IPv6 aktivieren“ führt Sie mit Administratorrechten durch die Aktivierung (er startet erhöht neu und meldet das Ergebnis).</p>` },
            { note: "info", title: "Router-Unterstützung weiterhin erforderlich", body: "IPv6 nur am PC zu aktivieren reicht nicht; Ihr Router/ISP muss auch IPv6 bereitstellen. Hinter Carrier-Grade NAT bleiben eingehende Verbindungen unmöglich." },
          ],
        },
        {
          id: "ref-language", title: "Sprachpakete",
          blocks: [
            { html: `<p>Die Oberfläche ist vollständig über <code>.ini</code>-Pakete im <code>lang</code>-Ordner lokalisiert (<code>key=value</code>, UTF-8). Klicken Sie auf den Globus-Button, um die Sprache zu wechseln; die Wahl wird gespeichert und sofort angewendet. Um eine Sprache hinzuzufügen, legen Sie eine neue <code>&lt;locale&gt;.ini</code>-Datei in <code>lang</code> ab; sie erscheint beim nächsten Start in der Liste.</p>` },
            { note: "tip", title: "Fehlende Schlüssel fallen zurück", body: "Wenn einem Paket ein Schlüssel fehlt, fällt die Software auf den integrierten englischen Text zurück (oder zeigt den Schlüssel selbst), sodass eine partielle Übersetzung trotzdem funktioniert." },
          ],
        },
        {
          id: "ref-license", title: "Testversion und Abonnement",
          blocks: [
            { html: `<p>IP Poster kann <strong>30 Tage</strong> kostenlos mit allen Funktionen getestet werden. Nach der Testphase kostet es <strong>1,99 US-Dollar pro Jahr</strong>, abgerechnet über den <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Testversion</strong> – 30 Tage, volle Funktionalität.</li>
                <li><strong>Abonnement</strong> – 1,99 US-Dollar/Jahr über Microsoft Store. Die Lizenz folgt Ihrem Microsoft-Konto, sodass eine Neuinstallation oder der Wechsel auf einen anderen PC mit demselben Konto sie automatisch wiederherstellt.</li>
                <li><strong>Nach Ablauf</strong> – neue IP-Änderungs-E-Mails stoppen und eine Verlängerungs-Erinnerung wird stattdessen gesendet; eine Verlängerung stellt alle Benachrichtigungen wieder her.</li>
                <li><strong>Status</strong> – die Software prüft den Abonnementstatus beim Start über den Microsoft Store; Sie können ihn auch im Über-Dialog sehen.</li>
              </ul>` },
            { note: "info", title: "Verbleibende Tage im Über-Dialog sehen", body: "Der Über-Dialog zeigt verbleibende Testtage, einen bald-ablaufend-Hinweis oder den abonnierten Status. Nach Ablauf über den Store über den Abonnieren-Eintrag im Infobereich-Menü oder den Über-Dialog verlängern." },
            { note: "warn", title: "Abrechnung im Store verwalten", body: "Kauf, Verlängerung, Kündigung und Erstattungen werden vom Microsoft Store abgewickelt. Abonnement- und Zahlungsregeln folgen den Store-Bedingungen." },
          ],
        },
        {
          id: "ref-faq", title: "Fehlerbehebung / FAQ",
          blocks: [
            { faq: [
              { q: "Keine E-Mail kommt an", a: "Prüfen Sie SMTP-Server, Port und Sicherheitsmodus und stellen Sie sicher, dass Sie ein app-spezifisches Passwort statt Ihres Login-Passworts verwenden. Nutzen Sie „Test senden“, um den genauen Fehler zu sehen. Prüfen Sie auch den Spam-Ordner." },
              { q: "App-Code wird abgelehnt", a: "Die meisten Anbieter verlangen ein app-spezifisches Passwort (Autorisierungscode), das in den Web-Einstellungen des Anbieters generiert wird. QQ und 163 erfordern auch, dass der SMTP-Dienst aktiviert ist." },
              { q: "Öffentliche IP-Erkennung schlägt fehl", a: "Alle Erkennungsquellen können unerreichbar sein. Prüfen Sie Ihre Internetverbindung und Firewall. Quellen werden der Reihe nach versucht; der Über-Dialog listet sie auf." },
              { q: "Unleserliche chinesische Zeichen in der UI", a: "Das Projekt wird mit /utf-8 kompiliert. Wenn Sie es selbst ändern und neu bauen, behalten Sie diese Compiler-Option bei." },
              { q: "„Datenordner öffnen“ bewirkt nichts", a: "Das Programm nutzt ein integriertes Ordnerfenster statt des Explorers. Wenn der Explorer selbst defekt ist, starten Sie ihn neu oder booten Sie neu." },
              { q: "Sprachliste wirkt unvollständig", a: "Das Sprach-Dropdown hat jetzt eine Scrollbar; scrollen Sie, um alle Pakete zu sehen. Nutzen Sie das Suchfeld oben auf dieser Seite, um Themen sprachübergreifend zu finden." },
              { q: "Benachrichtigung ohne echte Änderung erhalten", a: "Lokale Adapter-Überwachung ist von der öffentlichen IP-Überwachung getrennt. Wenn sie aktiviert ist, löst auch eine Änderung der LAN/IPv6-Adresse eine Benachrichtigung aus." },
              { q: "Alte Konfiguration lässt sich nach PC-Wechsel nicht öffnen", a: "Passwörter sind mit DPAPI für den ursprünglichen Benutzer verschlüsselt. Geben Sie den App-Code auf dem neuen Rechner neu ein; der Rest der Einstellungen ist portabel." },
              { q: "Kann es überwachen, ohne dass die App offen ist?", a: "Ja. Aktivieren Sie den Hintergrund-Überwachungsdienst in den Einstellungen; er läuft als SYSTEM beim Booten und überwacht/sendet Mails, ohne dass sich jemand anmeldet. Die Aktivierung erfordert Administratorrechte (UAC)." },
              { q: "Was wird angezeigt, wenn der Dienst läuft?", a: "Das Status-Badge lautet „Dienstüberwachung“ und vermerkt, dass die Überwachung an den Hintergrunddienst übergeben wurde; die GUI zeigt nur Status und Einstellungen." },
              { q: "Wo ist „Über“ im Hauptfenster?", a: "Der obere Markenbanner hat einen „Über“-Textlink rechts; das Infobereich-Menü hat ebenfalls einen Über-Eintrag." },
              { q: "Kann ich es nach Ablauf der Testversion noch nutzen?", a: "Nach Ablauf stoppen neue IP-Änderungs-E-Mails und eine Verlängerungs-Erinnerung wird stattdessen gesendet. Eine Verlängerung im Microsoft Store stellt alle Benachrichtigungen wieder her. Der Über-Dialog zeigt verbleibende Tage und Abonnementstatus." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Teil 3 · Rechtliches",
      items: [
        {
          id: "disclaimer", title: "Haftungsausschluss",
          blocks: [
            { html: `<h3>Bereitstellung „wie besehen“</h3>
              <p>Die Software wird „wie besehen“ bereitgestellt, ohne ausdrückliche oder stillschweigende Gewährleistung für Eignung, Zuverlässigkeit, Fehlerfreiheit oder Eignung für einen bestimmten Zweck.</p>
              <h3>Nutzung auf eigenes Risiko</h3>
              <p>Sie verstehen und stimmen zu, die Software auf eigenes Risiko zu nutzen. Soweit gesetzlich zulässig, haftet der Entwickler nicht für direkte oder indirekte Schäden, einschließlich, aber nicht beschränkt auf Datenverlust, Betriebsunterbrechung, Geräteschäden oder verpasste bzw. falsche IP-Änderungsbenachrichtigungen, die aus der Nutzung oder Nichtnutzbarkeit der Software entstehen.</p>
              <h3>Nicht für Produktionsalarme</h3>
              <p>Dies ist ein Komfortwerkzeug für dynamische IP-Szenarien. Verlassen Sie sich nicht als einziges Alarmmittel auf Produktions- oder sicherheitskritische Systeme.</p>
              <h3>Abonnement</h3>
              <p>Ein Abonnement gewährt eine Lizenz zur Nutzung der Software. Es ist keine Zusage zu Überwachungsergebnissen oder Dienstverfügbarkeit. Abrechnung, Verlängerung und Erstattungen erfolgen durch den Microsoft Store zu dessen Bedingungen.</p>` },
          ],
        },
        {
          id: "privacy", title: "Datenschutzerklärung",
          blocks: [
            { html: `<p>Diese Anwendung läuft vollständig auf Ihrem eigenen Computer und lädt keine Einstellungen, Protokolle oder Erkennungsergebnisse auf einen Server hoch. Sie geht nur in folgenden Fällen online:</p>
              <ol>
                <li><strong>Abrufen Ihrer öffentlichen IP</strong> – Anfragen an IP-Abfragedienste, um Ihre öffentliche Adresse zu ermitteln; wie bei jeder Webanfrage kann der Dienst Ihre IP-Adresse sehen. Die Quellen lassen sich in <code>config.json</code> ändern.</li>
                <li><strong>Das von Ihnen konfigurierte Postfach</strong> – Benachrichtigungs-E-Mails (öffentliche IP, lokale Adapterinformationen) werden ausschließlich über den von Ihnen eingegebenen SMTP-Server an die von Ihnen angegebenen Empfänger gesendet.</li>
                <li><strong>Microsoft Store</strong> – übliche Store-Kommunikation für Lizenzierung und Abrechnung des Abonnements.</li>
              </ol>
              <p>Alle Erkennungsergebnisse, Einstellungen und Protokolle werden im IPPoster-Datenordner (über die Einstellungen zu öffnen) gespeichert. Nichts wird anderswohin hochgeladen. Es gibt keine Telemetrie, keine Analyse und keine Werbung.</p>` },
            { note: "tip", title: "Sie haben die Kontrolle", body: "Löschen Sie den Datenordner, um alle lokalen Daten zu entfernen. Da nichts remote gespeichert wird, bleibt nach der Deinstallation keine serverseitige Kopie zurück." },
          ],
        },
      ],
    },
  ],
};