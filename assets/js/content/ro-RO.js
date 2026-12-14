/* IP Poster 帮助内容 — Română (România) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["ro-RO"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Caută în ajutor…",
    searchEmpty: "Niciun subiect corespunzător",
    tocTitle: "Cuprins",
    langSearchPlaceholder: "Caută limba…",
    themeLight: "Comută la modul deschis",
    themeDark: "Comută la modul întunecat",
    onThisPage: "Pe această pagină",
    prev: "Anterior",
    next: "Următorul",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Partea 1 · Noțiuni de bază",
      items: [
        {
          id: "intro", title: "Ce face acest software",
          blocks: [
            { html: `<p class="lead">IP Poster este un instrument Windows portabil care verifică adresa IPv4 publică a acestui computer după un program stabilit și vă trimite un e-mail de fiecare dată când acea adresă se schimbă. Poate monitoriza și adresele fiecărei plăci de rețea locale (LAN / IPv6).</p>` },
            { html: `<p>Este proiectat pentru internetul de acasă cu IP dinamic, acces la distanță (Desktop la distanță, NAS, SSH) și scenarii DDNS în care un nume de gazdă fix indică spre o adresă care se schimbă. Îl puteți folosi ca aplicație obișnuită pe desktop sau puteți activa în Setări opțiunea „serviciu de monitorizare în fundal”, astfel încât să înceapă monitorizarea și trimiterea de e-mailuri la pornirea sistemului, înainte ca cineva să se autentifice.</p>` },
            { note: "tip", title: "Rulează în întregime pe PC-ul dumneavoastră", body: "Singurele conexiuni de ieșire sunt către căsuța de e-mail pe care o configurați și către Microsoft Store pentru licențiere. Nimic altceva." },
          ],
        },
        {
          id: "install", title: "Instalare și prima rulare",
          blocks: [
            { html: `<p>IP Poster este un singur executabil plus un folder <code>lang</code> și un folder <code>config</code> care poate fi scris. Îl puteți obține în două moduri:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — instalați-l ca pe orice altă aplicație din Store; licențierea este gestionată automat.</li>
                <li><strong>Copie portabilă</strong> — extrageți folderul oriunde se poate scrie și rulați <code>IPPoster.exe</code>. Nu este necesară nicio instalare.</li>
              </ul>` },
            { html: `<p>La prima lansare, software-ul verifică o singură instanță, încarcă pachetul dumneavoastră de limbă și începe monitorizarea după aproximativ cinci secunde. Prima verificare înregistrează doar o linie de bază; nu se trimite niciun e-mail până când adresa nu se schimbă efectiv (cu excepția cazului în care activați opțiunea de e-mail pentru linia de bază).</p>` },
            { note: "warn", title: "Evitați folderele protejate", body: "Dacă plasați versiunea portabilă sub <code>C:\\Program Files</code> sau într-o altă locație protejată, un utilizator obișnuit nu poate scrie în folderul <code>config</code>. Puneți-o într-un loc unde se poate scrie, de exemplu <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Fila Monitor la prima rulare, afișând deja IP-ul public actual și plăcile locale." },
          ],
        },
        {
          id: "quickstart", title: "Început rapid (3 minute)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Deschideți Setări</strong> și completați serverul SMTP, contul, parola aplicației, expeditorul și destinatarii.</li>
              <li><strong>Faceți clic pe „Trimite test”</strong> pentru a confirma că primiți efectiv corespondență.</li>
              <li><strong>Setați intervalul de verificare</strong> (minute) și faceți clic pe „Salvează”.</li>
              <li><strong>Întoarceți-vă la fila Monitor</strong> și așteptați prima verificare automată.</li>
            </ol>` },
            { note: "info", title: "Mai întâi linia de bază", body: "Prima verificare reușită setează doar linia de bază. Doar schimbările reale creează un rând în istoric și declanșează un e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Configurați căsuța dumneavoastră poștală",
          blocks: [
            { html: `<p>Majoritatea furnizorilor au nevoie doar de presetare. Alegeți furnizorul și serverul, portul și modul de securitate sunt completate pentru dumneavoastră.</p>` },
            { img: "settings.png", cap: "Fila Setări: server SMTP, opțiuni de monitorizare și monitorizare IP local." },
            { html: `<table>
              <thead><tr><th>Câmp</th><th>Înțeles</th></tr></thead>
              <tbody>
                <tr><td>Furnizor de e-mail</td><td>O presetare care completează serverul, portul și securitatea. Alegeți „Personalizat” pentru a le introduce manual.</td></tr>
                <tr><td>Server</td><td>Gazda SMTP, de ex. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>De obicei 465 (SSL/TLS) sau 587 (STARTTLS).</td></tr>
                <tr><td>Securitate</td><td>SSL/TLS 465, STARTTLS 587 sau necriptat 25.</td></tr>
                <tr><td>Cont</td><td>Adresa completă a căsuței dumneavoastră, de ex. <code>name@qq.com</code>.</td></tr>
                <tr><td>Parolă / cod de aplicație</td><td>Parola specifică aplicației (cod de autorizare), nu parola dumneavoastră de conectare.</td></tr>
                <tr><td>Expeditor</td><td>Adresa From. Lăsați gol pentru a folosi adresa contului.</td></tr>
                <tr><td>Destinatari</td><td>Una sau mai multe adrese, separate prin punct și virgulă.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Coduri de aplicație, nu parole", body: "QQ, 163, Gmail, Outlook și majoritatea furnizorilor cer o parolă specifică aplicației generată în setările web ale furnizorului. Vezi „Obțineți o parolă de aplicație” mai jos." },
          ],
        },
        {
          id: "test-mail", title: "Trimiteți un e-mail de test",
          blocks: [
            { html: `<p>Faceți clic pe <strong>Trimite test</strong> în fila Setări. Software-ul va efectua o căutare reală a IP-ului public și o scanare a plăcilor locale, apoi va trimite un mesaj în același format unificat folosit pentru notificările de schimbare. O fereastră de succes înseamnă că setările SMTP sunt corecte.</p>` },
            { note: "info", title: "Același format ca e-mailul real", body: "E-mailul de test arată ora actuală, numele gazdei, motivul, detaliile IP-ului public și lista completă a plăcilor locale, astfel încât să puteți previzualiza exact cum arată o notificare reală." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Partea 2 · Referință",
      items: [
        {
          id: "ref-monitor", title: "Fila Monitor (fereastra principală)",
          blocks: [
            { html: `<p>Fila Monitor este ecranul principal. Afișează IP-ul public actual, plăcile de rețea locale și istoricul schimbărilor de IP.</p>` },
            { img: "main-monitor.png", cap: "Fila Monitor." },
            { html: `<h3>Cartonaș IP public</h3>
              <ul>
                <li><strong>IP public actual</strong> — ultima adresă IPv4 de ieșire detectată, cu o insignă de stare (Monitorizare / În pauză / Verificare / Monitorizare de către serviciu).</li>
                <li><strong>Rețea locală</strong> — IPv4-ul LAN principal al acestei mașini, de ex. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — adresa IPv6 globală dacă este disponibilă, altfel o notă că a fost găsită doar o adresă link-local.</li>
              </ul>
              <h3>Butoane</h3>
              <ul>
                <li><strong>Verifică acum</strong> — rulează o verificare imediat fără a aștepta intervalul.</li>
                <li><strong>Pauză / Reluare</strong> — oprește sau repornește verificările automate; cronometrul este suspendat în timpul pauzei.</li>
                <li><strong>Test IPv6</strong> — rulează o verificare unică de conectivitate/detectare IPv6.</li>
              </ul>
              <h3>Linie de stare</h3>
              <p>Afișează ora ultimei verificări, numărătoarea inversă pentru următoarea și intervalul actual, de ex. <em>Următoarea verificare: 59:54 (la fiecare 60 min)</em>. Dacă serviciul din fundal rulează, linia menționează că monitorizarea a fost predată serviciului.</p>
              <h3>Bara superioară a mărcii</h3>
              <p>În banda superioară cu gradient, în dreapta, se află un link text „Despre”; faceți clic pe el pentru a deschide fereastra Despre. Indicatorul de stare de alături arată dacă monitorizarea este activă.</p>` },
            { html: `<h3>Conexiuni de rețea locale</h3>
              <p>Un tabel cu plăcile active, compatibile cu internetul și nevirtuale: nume, IPv4 și IPv6. Plăcile virtuale (VPN, Hyper-V, VMware, VirtualBox, loopback) sunt excluse automat. Fiecare rezultat de verificare este scris și în jurnalul plăcilor locale.</p>` },
            { html: `<h3>Istoricul schimbărilor de IP</h3>
              <p>Un rând pentru fiecare schimbare reală: ora verificării, IP-ul vechi, IP-ul nou și starea e-mailului. Faceți clic dreapta pe un rând pentru a copia IP-ul, a retrimite acea notificare sau a șterge toate înregistrările.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Fila Setări",
          blocks: [
            { img: "settings.png", cap: "Fila Setări." },
            { html: `<h3>Server de e-mail SMTP</h3>
              <p>Presetări încorporate: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Alegerea unei presetări completează serverul, portul și securitatea; pentru introducere manuală alegeți „Personalizat”. Un indiciu sub câmpuri vă amintește cum să obțineți codul de aplicație pentru furnizorul selectat.</p>
              <h3>Monitorizare</h3>
              <table>
                <thead><tr><th>Setare</th><th>Înțeles</th></tr></thead>
                <tbody>
                  <tr><td>Limbă</td><td>Limba interfeței. Orice pachet <code>.ini</code> din folderul <code>lang</code> apare aici.</td></tr>
                  <tr><td>Interval de verificare (minute)</td><td>Cât de des să verifice IP-ul public. Implicit 60.</td></tr>
                  <tr><td>Timeout conexiune (secunde)</td><td>Timeout cerere pe sursă. Minim 3, implicit 10.</td></tr>
                  <tr><td>Nume dispozitiv</td><td>Un nume pentru această mașină, afișat în e-mailurile de notificare, ca să deosebiți mai multe PC-uri.</td></tr>
                  <tr><td>Pornire cu Windows</td><td>Înregistrează programul pentru pornire automată cu utilizatorul curent.</td></tr>
                  <tr><td>Minimizare în zona de notificare la închidere</td><td>Închiderea ferestrei o ascunde în zona de notificare în loc să iasă.</td></tr>
                  <tr><td>Notificare la schimbarea IP-ului</td><td>Afișează un balon în zona de notificare când IP-ul se schimbă.</td></tr>
                  <tr><td>Trimite e-mail de linie de bază la prima rulare</td><td>Când încă nu există istoric, trimite un mesaj de linie de bază.</td></tr>
                </tbody>
              </table>
              <h3>Monitorizare IP local</h3>
              <table>
                <thead><tr><th>Setare</th><th>Înțeles</th></tr></thead>
                <tbody>
                  <tr><td>Activează e-mail pentru schimbarea IP-ului local</td><td>Trimite e-mail și când se schimbă adresa unei plăci locale. Informațiile despre plăci sunt întotdeauna afișate pe ecranul principal, indiferent de această opțiune.</td></tr>
                  <tr><td>Preferă IPv4 public (neprivat)</td><td>La alegerea „IPv4 local”, preferă o adresă publică (non-RFC1918) dacă există.</td></tr>
                </tbody>
              </table>
              <h3>Serviciu de monitorizare în fundal</h3>
              <p>Bifând „Activează serviciul de monitorizare în fundal (rulează la pornire, fără autentificare)” se instalează un serviciu care rulează ca SYSTEM și începe monitorizarea și trimiterea de e-mailuri la pornirea sistemului, înainte ca cineva să se autentifice. Consultați secțiunea „Serviciu de monitorizare în fundal”.</p>` },
            { html: `<h3>Butoane</h3>
              <ul>
                <li><strong>Salvează</strong> — validează și scrie configurația în <code>config\\config.json</code>.</li>
                <li><strong>Trimite test</strong> — trimite un mesaj de test cu setările curente (salvează mai întâi).</li>
                <li><strong>Deschide folderul de date</strong> — deschide browserul de foldere integrat pentru <code>config</code>.</li>
                <li><strong>Activează IPv6 local</strong> — activare ghidată a IPv6, necesită drepturi de administrator.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "E-mail de notificare",
          blocks: [
            { html: `<p>Toate notificările — schimbarea IP-ului public, schimbarea rețelei locale și e-mailul de test — folosesc un format unificat:</p>
              <ol>
                <li><strong>Ora</strong> și <strong>numele dispozitivului</strong> (numele gazdei).</li>
                <li><strong>Motivul schimbării</strong> (IP public schimbat / placă locală schimbată / test).</li>
                <li><strong>Detalii IP public</strong> — IPv4 și adresa IPv6 globală cu prefixul acestei mașini, dacă sunt disponibile.</li>
                <li><strong>Lista plăcilor de rețea locale</strong> — fiecare placă activă cu IPv4/IPv6-ul ei.</li>
              </ol>` },
            { note: "info", title: "Doar schimbările reale trimit e-mail", body: "O căutare eșuată sau o adresă neschimbată nu trimite un e-mail de schimbare. Eșecurile sunt înregistrate și afișate în linia de stare." },
            { note: "tip", title: "Reamintire de reînnoire", body: "După expirarea abonamentului, aplicația trimite o reamintire de reînnoire în loc de e-mailuri cu schimbarea IP-ului; reînnoirea restabilește notificările normale de schimbare." },
          ],
        },
        {
          id: "ref-history", title: "Istoric și fișiere de date",
          blocks: [
            { html: `<table>
              <thead><tr><th>Cale</th><th>Scop</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Toate setările. Parolele sunt criptate cu Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Istoricul schimbărilor de IP (limită implicită 500 de rânduri).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Jurnal de rulare, eșecuri de detecție, erori de sursă.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Instantanee structurate ale plăcilor, unul per verificare.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Fereastra integrată a folderului de date (Deschide folderul de date)." },
            { note: "warn", title: "Parola este legată de acest computer", body: "Parolele sunt criptate cu DPAPI pentru utilizatorul curent. După mutarea pe alt PC trebuie să reintroduceți codul de aplicație; vechea valoare criptată nu poate fi decriptată în altă parte." },
          ],
        },
        {
          id: "ref-tray", title: "Iconița din zona de notificare și meniul",
          blocks: [
            { html: `<p>Închiderea ferestrei (cu „minimizare în zona de notificare” activă) o ascunde în zona de notificare. Faceți clic stânga pe iconiță pentru a restaura fereastra.</p>
              <p>Clicul dreapta deschide meniul din zona de notificare. Deschiderea meniului în mod deliberat <strong>nu</strong> aduce în față și nu restaurează fereastra principală.</p>
              <ul>
                <li><strong>Afișează fereastra principală</strong> — restaurează fereastra.</li>
                <li><strong>Verifică acum</strong> — rulează o verificare.</li>
                <li><strong>Pauză / Reluare</strong> — comută verificarea automată.</li>
                <li><strong>Pornire cu Windows</strong> — starea bifată reflectă setarea curentă.</li>
                <li><strong>Ajutor / Ghidul utilizatorului</strong> — trece la fila Ajutor încorporată.</li>
                <li><strong>Despre</strong> — versiune, folder de date, stare licență, interval, destinatari, server SMTP și lista surselor de detecție.</li>
                <li><strong>Abonare / Cumpără…</strong> — deschide pagina de abonament în Microsoft Store.</li>
                <li><strong>Serviciu în fundal</strong> — bifat înseamnă că serviciul rulează; faceți clic pentru pornire/oprire.</li>
                <li><strong>Ieșire</strong> — închide complet programul.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Meniul din zona de notificare la clic dreapta.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Fereastra Despre",
          blocks: [
            { html: `<p>Fereastra Despre se poate deschide din două locuri: linkul text „Despre” din dreapta benzii superioare a mărcii sau meniul din zona de notificare → Despre; ambele fac același lucru.</p>
              <p>Fereastra afișează versiunea, creditele de design și cod, folderul de date, folderul de jurnale, intervalul de verificare, destinatarii și serverul SMTP configurate, lista ordonată a surselor de detectare a IP-ului și <strong>starea licenței</strong> curente (perioadă de test / zile rămase / expiră în curând / abonament activ / expirat). Sursele sunt încercate în ordine și se folosește primul IPv4 reușit.</p>` },
            { img: "about-new.png", cap: "Fereastra Despre cu starea licenței și lista surselor de detecție.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Serviciu de monitorizare în fundal",
          blocks: [
            { html: `<p>În mod implicit, aplicația este un program obișnuit pe desktop: monitorizează doar când sunteți autentificat și când rulează. Dacă doriți să monitorizeze chiar de la pornirea sistemului, fără niciun utilizator autentificat (de exemplu, un server repornit nesupravegheat), activați „Activează serviciul de monitorizare în fundal” în Setări.</p>
              <ul>
                <li>Când este activat, aplicația instalează un serviciu care rulează ca SYSTEM și pornește automat la pornirea sistemului.</li>
                <li>Cât timp rulează serviciul, acesta efectuează verificările periodice și trimite e-mailurile; interfața arată doar starea și setările, iar insigna afișează „Monitorizare de către serviciu”.</li>
                <li>Când serviciul se oprește, interfața preia automat monitorizarea.</li>
                <li>Activarea/dezactivarea serviciului necesită drepturi de administrator (solicitare UAC).</li>
              </ul>` },
            { note: "warn", title: "Împărtășește un singur fișier de configurare", body: "Serviciul și interfața citesc același <code>config\\config.json</code>. Completați și salvați SMTP, intervalul și celelalte setări înainte de a activa serviciul." },
            { note: "info", title: "Comutare și din zona de notificare", body: "Punctul „Serviciu de monitorizare în fundal” din meniul de clic dreapta al zonei de notificare pornește/oprește de asemenea serviciul; bifa lui arată dacă acesta rulează." },
          ],
        },
        {
          id: "ref-ipv6", title: "Suport IPv6",
          blocks: [
            { html: `<p>Monitorizarea automată a schimbărilor acoperă doar ieșirea <strong>IPv4</strong> publică. Software-ul detectează și adresa IPv6 globală a mașinii și o afișează pe cartonașul principal și în notificări. Butonul „Test IPv6” rulează o verificare unică, iar „Activează IPv6 local” vă ghidează în activarea IPv6 cu drepturi de administrator (se repornește elevat și raportează rezultatul).</p>` },
            { note: "info", title: "Suportul routerului este în continuare necesar", body: "Activarea IPv6 pe PC nu este suficientă; routerul/ISP-ul trebuie să ofere și el IPv6. În spatele unui NAT de nivel operator, conexiunile de intrare rămân imposibile." },
          ],
        },
        {
          id: "ref-language", title: "Pachete de limbă",
          blocks: [
            { html: `<p>Interfața este complet localizată prin pachete <code>.ini</code> din folderul <code>lang</code> (<code>key=value</code>, UTF-8). Faceți clic pe butonul glob pentru a schimba limba; alegerea este salvată și aplicată imediat. Pentru a adăuga o limbă, puneți un nou fișier <code>&lt;locale&gt;.ini</code> în <code>lang</code>; apare în listă la următoarea lansare.</p>` },
            { note: "tip", title: "Cheile lipsă au un plan de rezervă", body: "Dacă unui pachet îi lipsește o cheie, software-ul revine la textul englez integrat (sau afișează cheia în sine), astfel încât o traducere parțială funcționează și ea." },
          ],
        },
        {
          id: "ref-license", title: "Perioadă de test și abonament",
          blocks: [
            { html: `<p>IP Poster este gratuit de încercat timp de <strong>30 de zile</strong> cu toate funcțiile activate. După perioada de test costă <strong>1.99 USD pe an</strong>, facturat prin <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Test</strong> — 30 de zile, funcționalitate completă.</li>
                <li><strong>Abonament</strong> — 1.99 USD/an prin Microsoft Store. Licența urmează contul dumneavoastră Microsoft, astfel încât reinstalarea sau mutarea pe alt PC cu același cont o restaurează automat.</li>
                <li><strong>După expirare</strong> — noile e-mailuri de schimbare a IP-ului se opresc și este trimisă în schimb o reamintire de reînnoire; reînnoirea restabilește toate notificările.</li>
                <li><strong>Stare</strong> — software-ul verifică starea abonamentului prin Microsoft Store la pornire; o puteți vedea și în fereastra Despre.</li>
              </ul>` },
            { note: "info", title: "Zilele rămase în fereastra Despre", body: "Fereastra Despre arată zilele rămase din perioada de test, un anunț de expirare iminentă sau starea de abonat. După expirare, reînnoiți prin Store folosind punctul de abonare din meniul zonei de notificare sau din fereastra Despre." },
            { note: "warn", title: "Gestionați facturarea în Store", body: "Achiziția, reînnoirea, anularea și rambursările sunt gestionate de Microsoft Store. Regulile de abonament și plată urmează termenii Store-ului." },
          ],
        },
        {
          id: "ref-faq", title: "Depanare / Întrebări frecvente",
          blocks: [
            { faq: [
              { q: "Nu sosește niciun e-mail", a: "Verificați serverul SMTP, portul și modul de securitate și asigurați-vă că folosiți o parolă specifică aplicației, nu parola de conectare. Folosiți „Trimite test” pentru a vedea eroarea exactă. Verificați și folderul de spam." },
              { q: "Cod de aplicație respins", a: "Majoritatea furnizorilor cer o parolă specifică aplicației (cod de autorizare) generată în setările web ale furnizorului. QQ și 163 cer și ca serviciul SMTP să fie activat." },
              { q: "Detectarea IP-ului public eșuează", a: "Este posibil ca toate sursele de detecție să fie inaccesibile. Verificați conexiunea la internet și firewall-ul. Sursele sunt încercate în ordine; fereastra Despre le listează." },
              { q: "Chineza ilizibilă în interfață", a: "Proiectul este compilat cu /utf-8. Dacă îl modificați și îl recompilați, păstrați acea opțiune de compilator." },
              { q: "„Deschide folderul de date” nu face nimic", a: "Programul folosește o fereastră de folder integrată în loc de Explorer. Dacă Explorer însuși este defect, reporniți-l sau reporniți sistemul." },
              { q: "Lista de limbi pare incompletă", a: "Lista derulantă de limbi are acum o bară de derulare; derulați pentru a vedea toate pachetele. Folosiți caseta de căutare din partea de sus a acestei pagini pentru a găsi subiecte în mai multe limbi." },
              { q: "Am primit o notificare fără o schimbare reală", a: "Monitorizarea plăcilor locale este separată de monitorizarea IP-ului public. Dacă este activă, o schimbare a unei adrese LAN/IPv6 declanșează și o notificare." },
              { q: "Configurația veche nu se deschide după mutarea pe alt PC", a: "Parolele sunt criptate cu DPAPI pentru utilizatorul original. Reintroduceți codul de aplicație pe noua mașină; restul setărilor este portabil." },
              { q: "Se poate monitoriza fără aplicația deschisă?", a: "Da. Activați serviciul de monitorizare în fundal în Setări; acesta rulează ca SYSTEM la pornirea sistemului și monitorizează și trimite e-mailuri fără niciun utilizator autentificat. Activarea necesită drepturi de administrator (UAC)." },
              { q: "Ce se vede când serviciul rulează?", a: "Insigna de stare afișează „Monitorizare de către serviciu” și menționează că monitorizarea a fost predată serviciului din fundal; interfața arată doar starea și setările." },
              { q: "Unde este Despre în fereastra principală?", a: "Banda superioară a mărcii are un link text „Despre” în dreapta; același punct există și în meniul din zona de notificare." },
              { q: "Pot folosi aplicația și după expirarea perioadei de test?", a: "După expirare, noile e-mailuri de schimbare a IP-ului se opresc și este trimisă în schimb o reamintire de reînnoire. Reînnoirea în Microsoft Store restabilește toate notificările. Fereastra Despre arată zilele rămase și starea abonamentului." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Partea 3 · Legal",
      items: [
        {
          id: "disclaimer", title: "Declinarea răspunderii",
          blocks: [
            { html: `<h3>Furnizat „ca atare”</h3>
              <p>Software-ul este furnizat „ca atare”, fără nicio garanție expresă sau implicită de adecvare, fiabilitate, absență a erorilor sau potrivire pentru un scop anume.</p>
              <h3>Folosiți pe propriul risc</h3>
              <p>Înțelegeți și sunteți de acord că folosiți software-ul pe propriul risc. În măsura maximă permisă de lege, dezvoltatorul nu este responsabil pentru nicio pierdere directă sau indirectă, inclusiv, dar fără a se limita la, pierderea datelor, întreruperea activității, deteriorarea dispozitivului sau notificările de schimbare de IP ratate sau false, care decurg din utilizarea sau imposibilitatea de utilizare a software-ului.</p>
              <h3>Nu pentru alarmare în producție</h3>
              <p>Acesta este un instrument de confort pentru scenarii cu IP dinamic. Nu vă bazați pe el ca unic mecanism de alarmare pentru sisteme de producție sau critice de securitate.</p>
              <h3>Abonament</h3>
              <p>Un abonament acordă o licență de utilizare a software-ului. Nu este o promisiune cu privire la rezultatele monitorizării sau la disponibilitatea serviciului. Facturarea, reînnoirea și rambursările sunt executate de Microsoft Store în conformitate cu propriii termeni.</p>` },
          ],
        },
        {
          id: "privacy", title: "Politica de confidențialitate",
          blocks: [
            { html: `<p>Această aplicație rulează în întregime pe computerul dumneavoastră și nu încarcă setări, jurnale sau rezultate ale detecției pe niciun server. Se conectează la internet doar pentru:</p>
              <ol>
                <li><strong>Citirea IP-ului public</strong> — se trimit cereri către servicii de căutare IP pentru a obține adresa publică; ca la orice cerere web, serviciul poate vedea adresa dumneavoastră IP. Sursele pot fi schimbate în <code>config.json</code>.</li>
                <li><strong>Căsuța poștală pe care o configurați</strong> — e-mailurile de notificare (IP public, informații despre plăcile locale) sunt trimise doar destinatarilor pe care îi specificați, prin serverul SMTP pe care îl introduceți.</li>
                <li><strong>Microsoft Store</strong> — comunicare standard cu Store-ul pentru licențiere și facturarea abonamentului.</li>
              </ol>
              <p>Toate rezultatele detecției, setările și jurnalele sunt salvate în folderul de date IPPoster (deschis din Setări). Nimic nu este încărcat în altă parte. Nu există telemetrie, analize sau publicitate.</p>` },
            { note: "tip", title: "Dumneavoastră aveți controlul", body: "Ștergeți folderul de date pentru a elimina toate datele locale. Deoarece nimic nu este stocat la distanță, dezinstalarea programului nu lasă nicio copie pe server." },
          ],
        },
      ],
    },
  ],
};
