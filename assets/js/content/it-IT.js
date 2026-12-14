/* IP Poster aiuto — Italiano (Italia) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["it-IT"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Cerca nella guida…",
    searchEmpty: "Nessun argomento corrispondente",
    tocTitle: "Indice",
    langSearchPlaceholder: "Cerca lingua…",
    themeLight: "Passa alla modalità chiara",
    themeDark: "Passa alla modalità scura",
    onThisPage: "In questa pagina",
    prev: "Precedente",
    next: "Successivo",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Parte 1 · Per iniziare",
      items: [
        {
          id: "intro", title: "Cosa fa questo software",
          blocks: [
            { html: `<p class="lead">IP Poster è uno strumento Windows portatile che controlla l'indirizzo IPv4 pubblico di questo computer secondo una pianificazione e ti invia un'e-mail ogni volta che tale indirizzo cambia. Può anche monitorare gli indirizzi di ogni scheda di rete locale (LAN / IPv6).</p>` },
            { html: `<p>È pensato per la banda larga domestica con IP dinamico, l'accesso remoto (Desktop remoto, NAS, SSH) e gli scenari DDNS in cui un nome host fisso punta a un indirizzo che cambia. Non c'è alcun server né account: tutto viene eseguito localmente sulla tua macchina. Puoi usarlo come un normale programma desktop, o attivare l'opzionale "servizio di monitoraggio in background" nelle Impostazioni così che inizi a monitorare e inviare mail all'avvio, anche prima che qualcuno acceda.</p>` },
            { note: "tip", title: "Gira interamente sul tuo PC", body: "Le uniche connessioni in uscita sono verso la casella di posta che configuri e verso il Microsoft Store per la licenza. Nient'altro." },
          ],
        },
        {
          id: "install", title: "Installazione e primo avvio",
          blocks: [
            { html: `<p>IP Poster è un singolo eseguibile più una cartella <code>lang</code> e una cartella <code>config</code> scrivibile. Puoi ottenerlo in due modi:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installalo come qualsiasi altra app dello Store; la licenza viene gestita automaticamente.</li>
                <li><strong>Copia portatile</strong> — estrai la cartella in un punto qualsiasi scrivibile ed esegui <code>IPPoster.exe</code>. Non è richiesta alcuna installazione.</li>
              </ul>` },
            { html: `<p>Al primo avvio il software verifica che esista una singola istanza, carica il tuo pacchetto lingua e inizia il monitoraggio dopo circa cinque secondi. La prima verifica registra solo una linea di base; non viene inviata alcuna e-mail finché l'indirizzo non cambia davvero (a meno che tu non attivi l'opzione e-mail di linea di base).</p>` },
            { note: "warn", title: "Evita le cartelle protette", body: "Se metti la versione portatile sotto <code>C:\\Program Files</code> o in un'altra posizione protetta, un utente normale non può scrivere nella cartella <code>config</code>. Mettila in un punto scrivibile, ad esempio <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "La scheda Monitora al primo avvio, che mostra già l'IP pubblico attuale e le schede locali." },
          ],
        },
        {
          id: "quickstart", title: "Avvio rapido (3 minuti)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Apri Impostazioni</strong> e inserisci server SMTP, account, password dell'app, mittente e destinatari.</li>
              <li><strong>Fai clic su “Invia test”</strong> per confermare che ricevi davvero la posta.</li>
              <li><strong>Imposta l'intervallo di verifica</strong> (minuti) e fai clic su “Salva”.</li>
              <li><strong>Torna alla scheda Monitora</strong> e attendi la prima verifica automatica.</li>
            </ol>` },
            { note: "info", title: "Prima la linea di base", body: "La prima verifica riuscita imposta solo la linea di base. Solo i cambiamenti reali creano una riga della cronologia e attivano un'e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Configura la tua casella di posta",
          blocks: [
            { html: `<p>La maggior parte dei provider richiede solo il preset. Scegli il tuo provider e server, porta e modalità di sicurezza vengono compilati per te.</p>` },
            { img: "settings.png", cap: "La scheda Impostazioni: server SMTP, opzioni di monitoraggio e monitoraggio IP locale." },
            { html: `<table>
              <thead><tr><th>Campo</th><th>Significato</th></tr></thead>
              <tbody>
                <tr><td>Provider di posta</td><td>Un preset che compila server, porta e sicurezza. Scegli “Personalizzato” per inserirli manualmente.</td></tr>
                <tr><td>Server</td><td>L'host SMTP, es. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Porta</td><td>Di solito 465 (SSL/TLS) o 587 (STARTTLS).</td></tr>
                <tr><td>Sicurezza</td><td>SSL/TLS 465, STARTTLS 587 o non cifrato 25.</td></tr>
                <tr><td>Account</td><td>Il tuo indirizzo di casella completo, es. <code>name@qq.com</code>.</td></tr>
                <tr><td>Password / codice dell'app</td><td>La password specifica dell'app (codice di autorizzazione), non la tua password di accesso.</td></tr>
                <tr><td>Mittente</td><td>L'indirizzo From. Lascia vuoto per usare l'indirizzo dell'account.</td></tr>
                <tr><td>Destinatari</td><td>Uno o più indirizzi, separati da punti e virgola.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Codici dell'app, non password", body: "QQ, 163, Gmail, Outlook e la maggior parte dei provider richiedono una password specifica dell'app generata nelle impostazioni web del provider. Vedi “Ottieni una password dell'app” qui sotto." },
          ],
        },
        {
          id: "test-mail", title: "Invia un'e-mail di test",
          blocks: [
            { html: `<p>Fai clic su <strong>Invia test</strong> nella scheda Impostazioni. Il software eseguirà una vera ricerca dell'IP pubblico e una scansione delle schede locali, poi invierà un messaggio nello stesso formato unificato usato per le notifiche di cambiamento. Una finestra di dialogo di successo significa che le tue impostazioni SMTP sono corrette.</p>` },
            { note: "info", title: "Stesso formato della posta reale", body: "L'e-mail di test mostra l'ora corrente, il nome host, il motivo, i dettagli dell'IP pubblico e l'elenco completo delle schede locali, così puoi vedere esattamente com'è una notifica reale." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Parte 2 · Riferimento",
      items: [
        {
          id: "ref-monitor", title: "Scheda Monitora (finestra principale)",
          blocks: [
            { html: `<p>La scheda Monitora è la schermata principale. Mostra l'IP pubblico attuale, le schede di rete locali e la cronologia dei cambiamenti di IP.</p>` },
            { img: "main-monitor.png", cap: "Scheda Monitora." },
            { html: `<h3>Scheda IP pubblico</h3>
              <ul>
                <li><strong>IP pubblico attuale</strong> — l'ultimo indirizzo IPv4 di uscita rilevato, con un badge di stato (Monitoraggio / In pausa / Verifica / Servizio monitoraggio).</li>
                <li><strong>Rete locale</strong> — l'IPv4 LAN principale di questa macchina, es. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — l'indirizzo IPv6 globale se disponibile, altrimenti una nota che è stato trovato solo un indirizzo link-local.</li>
              </ul>
              <h3>Pulsanti</h3>
              <ul>
                <li><strong>Controlla ora</strong> — esegui subito una verifica senza attendere l'intervallo.</li>
                <li><strong>Pausa / Riprendi</strong> — interrompi o riavvia le verifiche automatiche; il timer è sospeso durante la pausa.</li>
                <li><strong>Test IPv6</strong> — esegui una verifica una tantum di connettività/rilevamento IPv6.</li>
              </ul>
              <h3>Riga di stato</h3>
              <p>Mostra l'ora dell'ultima verifica, il conto alla rovescia della successiva e l'intervallo attuale, es. <em>Prossima verifica: 59:54 (ogni 60 min)</em>. Se il servizio in background è in esecuzione, indica che il monitoraggio è stato passato al servizio.</p>
              <h3>Barra del marchio in alto</h3>
              <p>La barra superiore a gradiente ha un link di testo "Info" a destra; cliccalo per aprire la finestra di dialogo Info. La pillola di stato accanto mostra se il monitoraggio è attivo.</p>` },
            { html: `<h3>Connessioni di rete locali</h3>
              <p>Una tabella delle schede attive, connesse a Internet e non virtuali: nome, IPv4 e IPv6. Le schede virtuali (VPN, Hyper-V, VMware, VirtualBox, loopback) vengono escluse automaticamente. Ogni risultato di verifica viene anche scritto nel log delle schede locali.</p>` },
            { html: `<h3>Cronologia dei cambiamenti di IP</h3>
              <p>Una riga per ogni cambiamento reale: ora di verifica, vecchio IP, nuovo IP e stato della posta. Fai clic con il pulsante destro su una riga per copiare l'IP, rinviare quella notifica o cancellare tutti i record.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Scheda Impostazioni",
          blocks: [
            { img: "settings.png", cap: "Scheda Impostazioni." },
            { html: `<h3>Server di posta SMTP</h3>
              <p>Preset integrati: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. La scelta di un preset compila server, porta e sicurezza; scegli “Personalizzato” per inserirli manualmente. Un suggerimento sotto i campi ti ricorda come ottenere il codice dell'app per il provider selezionato.</p>
              <h3>Monitoraggio</h3>
              <table>
                <thead><tr><th>Impostazione</th><th>Significato</th></tr></thead>
                <tbody>
                  <tr><td>Lingua</td><td>Lingua dell'interfaccia. Qualsiasi pacchetto <code>.ini</code> nella cartella <code>lang</code> appare qui.</td></tr>
                  <tr><td>Intervallo di verifica (minuti)</td><td>Ogni quanto controllare l'IP pubblico. Predefinito 60.</td></tr>
                  <tr><td>Timeout di connessione (secondi)</td><td>Timeout della richiesta per origine. Minimo 3, predefinito 10.</td></tr>
                  <tr><td>Nome dispositivo</td><td>Un nome per questa macchina, mostrato nelle e-mail di notifica per distinguere più PC.</td></tr>
                  <tr><td>Avvia con Windows</td><td>Registra il programma per l'avvio automatico con l'utente corrente.</td></tr>
                  <tr><td>Riduci a icona nell'area di notifica alla chiusura</td><td>Chiudere la finestra la nasconde nell'area di notifica invece di uscire.</td></tr>
                  <tr><td>Notifica al cambio di IP</td><td>Mostra un palloncino nell'area di notifica quando l'IP cambia.</td></tr>
                  <tr><td>Invia e-mail di linea di base al primo avvio</td><td>Quando non esiste ancora una cronologia, invia un messaggio di linea di base.</td></tr>
                </tbody>
              </table>
              <h3>Monitoraggio IP locale</h3>
              <table>
                <thead><tr><th>Impostazione</th><th>Significato</th></tr></thead>
                <tbody>
                  <tr><td>Attiva e-mail per cambio IP locale</td><td>Invia un'e-mail anche quando cambia l'indirizzo di una scheda locale. Le informazioni sulle schede vengono sempre mostrate nella schermata principale indipendentemente da questa opzione.</td></tr>
                  <tr><td>Preferisci IPv4 pubblico (non privato)</td><td>Quando si sceglie l'“IPv4 locale”, preferire un indirizzo pubblico (non RFC1918) se esiste.</td></tr>
                </tbody>
              </table>
              <h3>Servizio di monitoraggio in background</h3>
              <p>L'attivazione di “Abilita servizio di monitoraggio in background (esegue all'avvio, nessun accesso necessario)” installa un servizio che viene eseguito come SYSTEM e inizia a monitorare/inviare all'avvio, prima che qualcuno acceda. Vedi la sezione “Servizio di monitoraggio in background”.</p>` },
            { html: `<h3>Pulsanti</h3>
              <ul>
                <li><strong>Salva</strong> — valida e scrive la configurazione in <code>config\\config.json</code>.</li>
                <li><strong>Invia test</strong> — invia un messaggio di test con le impostazioni attuali (salva prima).</li>
                <li><strong>Apri cartella dati</strong> — apre l'esplora cartelle integrato per <code>config</code>.</li>
                <li><strong>Attiva IPv6 locale</strong> — attivazione guidata di IPv6, richiede diritti di amministratore.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "E-mail di notifica",
          blocks: [
            { html: `<p>Tutte le notifiche — cambio di IP pubblico, cambio di rete locale ed e-mail di test — condividono un formato unificato:</p>
              <ol>
                <li><strong>Ora</strong> e <strong>nome host</strong>.</li>
                <li><strong>Motivo del cambiamento</strong> (IP pubblico cambiato / scheda locale cambiata / test).</li>
                <li><strong>Dettagli dell'IP pubblico</strong> — IPv4 e IPv6 se disponibile, con l'origine di rilevamento.</li>
                <li><strong>Elenco delle schede di rete locali</strong> — ogni scheda attiva con il suo IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Solo i cambiamenti reali inviano e-mail", body: "Una ricerca fallita o un indirizzo invariato non invia un'e-mail di cambiamento. I guasti vengono registrati e mostrati nella riga di stato." },
            { note: "tip", title: "Promemoria rinnovo", body: "Dopo la scadenza dell'abbonamento, l'app invia un promemoria di rinnovo invece delle e-mail di cambio IP; rinnovando si ripristinano le notifiche normali di cambiamento." },
          ],
        },
        {
          id: "ref-history", title: "Cronologia e file di dati",
          blocks: [
            { html: `<table>
              <thead><tr><th>Percorso</th><th>Scopo</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Tutte le impostazioni. Le password sono cifrate con Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Cronologia dei cambiamenti di IP (limite predefinito 500 righe).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Log di esecuzione, guasti di rilevamento, errori delle origini.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Snapshot strutturati delle schede, uno per verifica.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "La finestra integrata della cartella dati (Apri cartella dati)." },
            { note: "warn", title: "La password è legata a questo computer", body: "Le password sono cifrate con DPAPI per l'utente corrente. Dopo essere passati a un altro PC devi reinserire il codice dell'app; il vecchio valore cifrato non può essere decifrato altrove." },
          ],
        },
        {
          id: "ref-tray", title: "Icona dell'area di notifica e menu",
          blocks: [
            { html: `<p>Chiudere la finestra (con “riduci a icona nell'area di notifica” attivo) la nasconde nell'area di notifica. Fai clic con il tasto sinistro sull'icona per ripristinare la finestra.</p>
              <p>Il tasto destro apre il menu dell'area di notifica. Aprire il menu deliberatamente <strong>non</strong> alza né ripristina la finestra principale.</p>
              <ul>
                <li><strong>Mostra finestra principale</strong> — ripristina la finestra.</li>
                <li><strong>Controlla ora</strong> — esegui una verifica.</li>
                <li><strong>Pausa / Riprendi</strong> — attiva/disattiva la verifica automatica.</li>
                <li><strong>Avvia con Windows</strong> — lo stato selezionato riflette l'impostazione attuale.</li>
                <li><strong>Guida / Manuale utente</strong> — passa alla scheda Guida integrata.</li>
                <li><strong>Info</strong> — versione, cartella dati, stato licenza, intervallo, destinatari, server SMTP ed elenco delle origini di rilevamento.</li>
                <li><strong>Abbonati / Acquista…</strong> — apri la pagina abbonamento nel Microsoft Store.</li>
                <li><strong>Servizio in background</strong> — selezionato significa che il servizio è in esecuzione; clic per avviare/fermare.</li>
                <li><strong>Esci</strong> — chiudi completamente il programma.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Il menu dell'area di notifica con il tasto destro.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Finestra di dialogo Info",
          blocks: [
            { html: `<p>Puoi aprire la finestra di dialogo Info da due posti: il link di testo "Info" a destra della barra del marchio in alto, o il menu dell'area di notifica → Info; entrambi fanno la stessa cosa.</p>
              <p>La finestra mostra la versione, crediti di design e codice, cartella dati, cartella log, intervallo di verifica, destinatari e server SMTP configurati, l'elenco ordinato delle origini di rilevamento dell'IP, e l'attuale <strong>stato licenza</strong> (prova / giorni rimasti / in scadenza / abbonato / scaduto). Le origini vengono provate in ordine e viene usata la prima IPv4 riuscita.</p>` },
            { img: "about-new.png", cap: "Finestra di dialogo Info con stato licenza e l'elenco delle origini di rilevamento.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Servizio di monitoraggio in background",
          blocks: [
            { html: `<p>Di default l'app è un normale programma desktop: monitora solo mentre hai effettuato l'accesso e l'app è in esecuzione. Se vuoi che monitori fin dall'avvio, senza che nessuno abbia effettuato l'accesso (es. un server che riavvia senza supervisione), abilita “Abilita servizio di monitoraggio in background” in Impostazioni.</p>
              <ul>
                <li>Quando abilitato, l'app installa un servizio che viene eseguito come SYSTEM e si avvia automaticamente all'avvio.</li>
                <li>Mentre il servizio è in esecuzione, il servizio esegue i controlli periodici e invia mail; la GUI mostra solo stato e impostazioni, e il badge dice "Servizio monitoraggio".</li>
                <li>Quando il servizio si ferma, la GUI riprende il monitoraggio automaticamente.</li>
                <li>L'abilitazione/disabilitazione del servizio richiede diritti di amministratore (prompt UAC).</li>
              </ul>` },
            { note: "warn", title: "Condivide un solo file di configurazione", body: "Il servizio e la GUI leggono lo stesso <code>config\\config.json</code>. Compila e salva SMTP, intervallo e altre impostazioni prima di abilitare il servizio." },
            { note: "info", title: "Attivabile anche dal vassoio", body: "La voce 'Servizio di monitoraggio in background' nel menu destro del vassoio avvia/ferma anche il servizio; il suo segno di spunta mostra se è in esecuzione." },
          ],
        },
        {
          id: "ref-ipv6", title: "Supporto IPv6",
          blocks: [
            { html: `<p>Il monitoraggio automatico dei cambiamenti copre solo l'uscita <strong>IPv4</strong> pubblica. Il software rileva anche l'indirizzo IPv6 globale della macchina e lo mostra nella scheda principale e nelle notifiche. Il pulsante “Test IPv6” esegue una verifica una tantum e “Attiva IPv6 locale” ti guida nell'attivazione di IPv6 con diritti di amministratore (si riavvia elevato e riporta il risultato).</p>` },
            { note: "info", title: "È ancora necessario il supporto del router", body: "Attivare IPv6 sul PC non basta; anche router/ISP devono fornire IPv6. Dietro una NAT di livello operatore, le connessioni in entrata restano impossibili." },
          ],
        },
        {
          id: "ref-language", title: "Pacchetti lingua",
          blocks: [
            { html: `<p>L'interfaccia è interamente localizzata tramite pacchetti <code>.ini</code> nella cartella <code>lang</code> (<code>key=value</code>, UTF-8). Fai clic sul pulsante del globo per cambiare lingua; la scelta viene salvata e applicata immediatamente. Per aggiungere una lingua, inserisci un nuovo file <code>&lt;locale&gt;.ini</code> in <code>lang</code>; apparirà nell'elenco al prossimo avvio.</p>` },
            { note: "tip", title: "Le chiavi mancanti hanno un valore di fallback", body: "Se a un pacchetto manca una chiave, il software ripiega sul testo inglese integrato (o mostra la chiave stessa), quindi una traduzione parziale funziona comunque." },
          ],
        },
        {
          id: "ref-license", title: "Prova e abbonamento",
          blocks: [
            { html: `<p>IP Poster è gratuito da provare per <strong>30 giorni</strong> con tutte le funzioni attive. Dopo la prova costa <strong>1,99 dollari USA all'anno</strong>, fatturati tramite il <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Prova</strong> — 30 giorni, funzionalità completa.</li>
                <li><strong>Abbonamento</strong> — 1,99 US$/anno tramite il Microsoft Store. La licenza segue il tuo account Microsoft, quindi reinstallare o passare a un altro PC con lo stesso account la ripristina automaticamente.</li>
                <li><strong>Dopo scadenza</strong> — le nuove e-mail di cambio IP si fermano e viene inviato un promemoria di rinnovo al loro posto; rinnovando si ripristinano tutte le notifiche.</li>
                <li><strong>Stato</strong> — il software controlla lo stato dell'abbonamento tramite il Microsoft Store all'avvio.</li>
              </ul>` },
            { note: "info", title: "Vedi giorni rimanenti in Info", body: "La finestra Info mostra i giorni di prova rimanenti, un avviso di scadenza imminente o lo stato abbonato. Dopo la scadenza, rinnova via Store usando la voce Abbonati nel menu del vassoio o la finestra Info." },
            { note: "warn", title: "Gestisci la fatturazione nello Store", body: "Acquisto, rinnovo, annullamento e rimborsi sono gestiti dal Microsoft Store. Le regole di abbonamento e pagamento seguono i termini dello Store." },
          ],
        },
        {
          id: "ref-faq", title: "Risoluzione dei problemi / FAQ",
          blocks: [
            { faq: [
              { q: "Non arriva alcuna e-mail", a: "Controlla server SMTP, porta e modalità di sicurezza e assicurati di usare una password specifica dell'app, non la tua password di accesso. Usa “Invia test” per vedere l'errore esatto. Controlla anche la cartella spam." },
              { q: "Codice dell'app rifiutato", a: "La maggior parte dei provider richiede una password specifica dell'app (codice di autorizzazione) generata nelle impostazioni web del provider. QQ e 163 richiedono anche che il servizio SMTP sia attivo." },
              { q: "Il rilevamento dell'IP pubblico fallisce", a: "Tutte le origini di rilevamento potrebbero essere irraggiungibili. Controlla la tua connessione Internet e il firewall. Le origini vengono provate in ordine; la finestra Info le elenca." },
              { q: "Cinese illeggibile nell'interfaccia", a: "Il progetto è compilato con /utf-8. Se lo modifichi e ricompili tu stesso, mantieni quella opzione del compilatore." },
              { q: "“Apri cartella dati” non fa nulla", a: "Il programma usa una finestra cartella integrata invece di Esplora file. Se Esplora file stesso è rotto, riavvialo o riavvia il sistema." },
              { q: "L'elenco delle lingue sembra incompleto", a: "Il menu a discesa delle lingue ora ha una barra di scorrimento; scorri per vedere tutti i pacchetti. Usa la casella di ricerca in cima a questa pagina per trovare argomenti tra le lingue." },
              { q: "Ho ricevuto un avviso senza un cambiamento reale", a: "Il monitoraggio delle schede locali è separato dal monitoraggio dell'IP pubblico. Se è attivo, un cambiamento di un indirizzo LAN/IPv6 attiva anche una notifica." },
              { q: "La vecchia configurazione non si apre dopo aver cambiato PC", a: "Le password sono cifrate con DPAPI per l'utente originale. Reinserisci il codice dell'app sulla nuova macchina; il resto delle impostazioni è portatile." },
              { q: "Può monitorare senza che l'app sia aperta?", a: "Sì. Abilita il servizio di monitoraggio in background in Impostazioni; viene eseguito come SYSTEM all'avvio e monitora/invia mail senza che nessuno abbia effettuato l'accesso. L'abilitazione richiede diritti di amministratore (UAC)." },
              { q: "Cosa viene mostrato quando il servizio è in esecuzione?", a: "Il badge di stato indica “Servizio monitoraggio” e segnala che il monitoraggio è stato delegato al servizio in background; la GUI mostra solo stato e impostazioni." },
              { q: "Dov'è Info nella finestra principale?", a: "La barra del marchio in alto ha un link di testo “Info” a destra; il menu del vassoio ha anche una voce Info." },
              { q: "Posso ancora usarlo dopo la scadenza della prova?", a: "Dopo la scadenza, le nuove e-mail di cambio IP si fermano e viene inviato un promemoria di rinnovo al loro posto. Rinnovando in Microsoft Store si ripristinano tutte le notifiche. La finestra Info mostra giorni rimanenti e stato abbonamento." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Parte 3 · Legale",
      items: [
        {
          id: "disclaimer", title: "Disclaimer",
          blocks: [
            { html: `<h3>Fornito “così com'è”</h3>
              <p>Il software è fornito “così com'è”, senza alcuna garanzia espressa o implicita di idoneità, affidabilità, assenza di errori o adeguatezza a uno scopo particolare.</p>
              <h3>Uso a proprio rischio</h3>
              <p>Comprendi e accetti che usi il software a tuo rischio. Nella misura massima consentita dalla legge, lo sviluppatore non è responsabile per alcuna perdita diretta o indiretta, inclusa, a titolo esemplificativo ma non esaustivo, la perdita di dati, l'interruzione dell'attività, il danneggiamento del dispositivo o notifiche di cambio IP mancate o false, derivanti dall'uso o dall'impossibilità di usare il software.</p>
              <h3>Non per l'allarme di produzione</h3>
              <p>Questo è uno strumento di comodità per scenari a IP dinamico. Non affidarti a esso come unico meccanismo di allarme per sistemi di produzione o critici per la sicurezza.</p>
              <h3>Abbonamento</h3>
              <p>Un abbonamento concede una licenza per usare il software. Non è un impegno sui risultati del monitoraggio o sulla disponibilità del servizio. Fatturazione, rinnovo e rimborsi sono eseguiti dal Microsoft Store secondo i propri termini.</p>` },
          ],
        },
        {
          id: "privacy", title: "Informativa sulla privacy",
          blocks: [
            { html: `<p>Questa applicazione gira interamente sul tuo computer e non carica impostazioni, log o risultati di rilevamento su alcun server. Si collega a internet solo per:</p>
              <ol>
                <li><strong>Leggere l'IP pubblico</strong> — vengono inviate richieste ai servizi di ricerca IP per ottenere il tuo indirizzo pubblico; come per qualsiasi richiesta web, il servizio può vedere il tuo indirizzo IP. Le fonti si possono modificare in <code>config.json</code>.</li>
                <li><strong>La casella di posta che configuri</strong> — le e-mail di notifica (IP pubblico, informazioni sulle schede locali) vengono inviate solo ai destinatari che specifichi, tramite il server SMTP che inserisci.</li>
                <li><strong>Microsoft Store</strong> — comunicazione standard dello Store per licenza e fatturazione dell'abbonamento.</li>
              </ol>
              <p>Tutti i risultati di rilevamento, le impostazioni e i log sono salvati nella cartella dati di IPPoster (apribile da Impostazioni). Nulla viene caricato altrove. Non c'è telemetria, né analisi, né pubblicità.</p>` },
            { note: "tip", title: "Sei tu al controllo", body: "Elimina la cartella dati per rimuovere tutti i dati locali. Poiché nulla viene archiviato in remoto, disinstallare il programma non lascia alcuna copia lato server." },
          ],
        },
      ],
    },
  ],
};