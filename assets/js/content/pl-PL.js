/* IP Poster 帮助内容 — Polski (Polska)
   结构：UI 文案 + 文档章节。其他语言只需提供同结构的字符串。
   HTML 片段可用：<p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   特殊块：{img:"文件名", cap:"图注", cls:"tight|narrow"} 图；{note:"info|warn|tip|danger", title:"", body:"" } 提示
   章节：{id, title, blocks:[...]} 分组：{id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["pl-PL"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Szukaj w pomocy…",
    searchEmpty: "Brak pasujących tematów",
    tocTitle: "Spis treści",
    langSearchPlaceholder: "Szukaj języka…",
    themeLight: "Przełącz na tryb jasny",
    themeDark: "Przełącz na tryb ciemny",
    onThisPage: "Na tej stronie",
    prev: "Poprzednia",
    next: "Następna",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Część 1 · Pierwsze kroki",
      items: [
        {
          id: "intro", title: "Co robi ten program",
          blocks: [
            { html: `<p class="lead">IP Poster to przenośne narzędzie dla Windows, które zgodnie z harmonogramem sprawdza publiczny adres IPv4 tego komputera i wysyła Ci e-mail, gdy tylko adres się zmieni. Może również monitorować adresy każdego lokalnego adaptera sieciowego (LAN / IPv6).</p>` },
            { html: `<p>Jest przeznaczony do domowego łącza szerokopasmowego z dynamicznym adresem IP, dostępu zdalnego (Remote Desktop, NAS, SSH) oraz scenariuszy DDNS, w których stała nazwa hosta wskazuje na zmieniający się adres. Możesz używać go jako zwykłej aplikacji na pulpicie albo włączyć w Ustawieniach opcjonalną „usługę monitorowania w tle”, aby rozpoczynała monitorowanie i wysyłanie poczty przy uruchomieniu systemu, jeszcze przed zalogowaniem się użytkownika.</p>` },
            { note: "tip", title: "Działa w całości na Twoim komputerze", body: "Jedyne połączenia wychodzące to te do skonfigurowanej skrzynki pocztowej i do Microsoft Store w celu licencjonowania. Nic więcej." },
          ],
        },
        {
          id: "install", title: "Instalacja i pierwsze uruchomienie",
          blocks: [
            { html: `<p>IP Poster to pojedynczy plik wykonywalny plus folder <code>lang</code> i zapisywalny folder <code>config</code>. Można go uzyskać na dwa sposoby:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — zainstaluj jak każdą inną aplikację ze sklepu; licencjonowanie jest obsługiwane automatycznie.</li>
                <li><strong>Kopia przenośna</strong> — rozpakuj folder w dowolnym zapisywalnym miejscu i uruchom <code>IPPoster.exe</code>. Instalacja nie jest wymagana.</li>
              </ul>` },
            { html: `<p>Przy pierwszym uruchomieniu program sprawdza pojedynczą instancję, ładuje Twój pakiet językowy i po około pięciu sekundach rozpoczyna monitorowanie. Pierwsze sprawdzenie tylko rejestruje wartość bazową; e-mail nie jest wysyłany, dopóki adres faktycznie się nie zmieni (chyba że włączysz opcję e-maila bazowego).</p>` },
            { note: "warn", title: "Unikaj folderów chronionych", body: "Jeśli umieścisz wersję przenośną w <code>C:\\Program Files</code> lub innym chronionym miejscu, zwykły użytkownik nie będzie mógł zapisywać w folderze <code>config</code>. Umieść ją w zapisywalnym miejscu, na przykład <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Karta Monitor przy pierwszym uruchomieniu, pokazująca już bieżący publiczny adres IP i lokalne adaptery." },
          ],
        },
        {
          id: "quickstart", title: "Szybki start (3 minuty)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Otwórz Ustawienia</strong> i wypełnij serwer SMTP, konto, hasło aplikacji, nadawcę i odbiorców.</li>
              <li><strong>Kliknij „Wyślij test”</strong>, aby potwierdzić, że faktycznie otrzymujesz pocztę.</li>
              <li><strong>Ustaw interwał sprawdzania</strong> (w minutach) i kliknij „Zapisz”.</li>
              <li><strong>Wróć na kartę Monitor</strong> i poczekaj na pierwsze automatyczne sprawdzenie.</li>
            </ol>` },
            { note: "info", title: "Najpierw wartość bazowa", body: "Pierwsze udane sprawdzenie tylko ustawia wartość bazową. Tylko prawdziwe zmiany tworzą wiersz w historii i wywołują e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Konfiguracja skrzynki pocztowej",
          blocks: [
            { html: `<p>Większość dostawców wymaga tylko ustawienia wstępnego. Wybierz swojego dostawcę, a serwer, port i tryb zabezpieczeń zostaną wypełnione za Ciebie.</p>` },
            { img: "settings.png", cap: "Karta Ustawienia: serwer SMTP, opcje monitorowania i monitorowanie lokalnego adresu IP." },
            { html: `<table>
              <thead><tr><th>Pole</th><th>Znaczenie</th></tr></thead>
              <tbody>
                <tr><td>Dostawca poczty</td><td>Ustawienie wstępne, które wypełnia serwer, port i zabezpieczenia. Wybierz „Własny”, aby wprowadzić je ręcznie.</td></tr>
                <tr><td>Serwer</td><td>Host SMTP, np. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Zwykle 465 (SSL/TLS) lub 587 (STARTTLS).</td></tr>
                <tr><td>Zabezpieczenia</td><td>SSL/TLS 465, STARTTLS 587 lub bez szyfrowania 25.</td></tr>
                <tr><td>Konto</td><td>Pełny adres skrzynki pocztowej, np. <code>name@qq.com</code>.</td></tr>
                <tr><td>Hasło / kod aplikacji</td><td>Specjalne hasło aplikacji (kod autoryzacyjny), a nie Twoje hasło logowania.</td></tr>
                <tr><td>Nadawca</td><td>Adres nadawcy. Pozostaw puste, aby użyć adresu konta.</td></tr>
                <tr><td>Odbiorcy</td><td>Jeden lub więcej adresów, oddzielonych średnikami.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Kody aplikacji, nie hasła", body: "QQ, 163, Gmail, Outlook i większość dostawców wymaga hasła aplikacji wygenerowanego w ustawieniach internetowych dostawcy. Zobacz „Uzyskaj hasło aplikacji” poniżej." },
          ],
        },
        {
          id: "test-mail", title: "Wysyłanie testowego e-maila",
          blocks: [
            { html: `<p>Kliknij <strong>Wyślij test</strong> na karcie Ustawienia. Program wykona rzeczywiste wyszukiwanie publicznego adresu IP i skanowanie lokalnych adapterów, a następnie wyśle wiadomość w tym samym ujednoliconym formacie, który jest używany w powiadomieniach o zmianach. Okno dialogowe o sukcesie oznacza, że Twoje ustawienia SMTP są poprawne.</p>` },
            { note: "info", title: "Ten sam format co prawdziwa poczta", body: "Testowy e-mail pokazuje bieżący czas, nazwę hosta, powód, szczegóły publicznego adresu IP i pełną listę lokalnych adapterów, abyś mógł zobaczyć, jak dokładnie wygląda prawdziwe powiadomienie." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Część 2 · Dokumentacja",
      items: [
        {
          id: "ref-monitor", title: "Karta Monitor (okno główne)",
          blocks: [
            { html: `<p>Karta Monitor to ekran główny. Pokazuje bieżący publiczny adres IP, lokalne adaptery sieciowe i historię zmian adresu IP.</p>` },
            { img: "main-monitor.png", cap: "Karta Monitor." },
            { html: `<h3>Karta publicznego adresu IP</h3>
              <ul>
                <li><strong>Bieżący publiczny adres IP</strong> — ostatnio wykryty adres IPv4 wychodzący, ze znacznikiem stanu (Monitorowanie / Wstrzymano / Sprawdzanie / Monitorowanie przez usługę).</li>
                <li><strong>Sieć lokalna</strong> — główny adres IPv4 sieci LAN tego komputera, np. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — globalny adres IPv6, jeśli jest dostępny; w przeciwnym razie informacja, że znaleziono tylko adres link-local.</li>
              </ul>
              <h3>Przyciski</h3>
              <ul>
                <li><strong>Sprawdź teraz</strong> — wykonaj jedno sprawdzenie natychmiast, bez czekania na interwał.</li>
                <li><strong>Wstrzymaj / Wznów</strong> — zatrzymaj lub wznów automatyczne sprawdzanie; licznik jest wstrzymywany.</li>
                <li><strong>Test IPv6</strong> — wykonaj jednorazowe sprawdzenie łączności/wykrywania IPv6.</li>
              </ul>
              <h3>Wiersz stanu</h3>
              <p>Pokazuje czas ostatniego sprawdzenia, odliczanie do następnego i bieżący interwał, np. <em>Następne sprawdzenie: 59:54 (co 60 min)</em>. Jeśli usługa w tle działa, wiersz informuje, że monitorowanie zostało jej przekazane.</p>
              <h3>Górny pasek marki</h3>
              <p>Na górnym pasku z gradientem po prawej stronie znajduje się odnośnik tekstowy „O programie”; kliknij go, aby otworzyć okno dialogowe. Znajdujący się obok wskaźnik stanu pokazuje, czy monitorowanie jest aktywne.</p>` },
            { html: `<h3>Lokalne połączenia sieciowe</h3>
              <p>Tabela aktywnych adapterów z dostępem do internetu i niewirtualnych: nazwa, IPv4 i IPv6. Adaptery wirtualne (VPN, Hyper-V, VMware, VirtualBox, loopback) są wykluczane automatycznie. Każdy wynik sprawdzenia jest również zapisywany w dzienniku lokalnych adapterów.</p>` },
            { html: `<h3>Historia zmian adresu IP</h3>
              <p>Jeden wiersz na prawdziwą zmianę: czas sprawdzenia, stary adres IP, nowy adres IP i status poczty. Kliknij wiersz prawym przyciskiem, aby skopiować adres IP, wysłać ponownie to powiadomienie lub wyczyścić wszystkie rekordy.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Karta Ustawienia",
          blocks: [
            { img: "settings.png", cap: "Karta Ustawienia." },
            { html: `<h3>Serwer poczty SMTP</h3>
              <p>Wbudowane ustawienia wstępne: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Wybór ustawienia wstępnego wypełnia serwer, port i zabezpieczenia; aby wprowadzić je ręcznie, wybierz „Własny”. Podpowiedź pod polami przypomina, jak uzyskać kod aplikacji dla wybranego dostawcy.</p>
              <h3>Monitorowanie</h3>
              <table>
                <thead><tr><th>Ustawienie</th><th>Znaczenie</th></tr></thead>
                <tbody>
                  <tr><td>Język</td><td>Język interfejsu. Każdy pakiet <code>.ini</code> w folderze <code>lang</code> pojawia się tutaj.</td></tr>
                  <tr><td>Interwał sprawdzania (minuty)</td><td>Jak często sprawdzać publiczny adres IP. Domyślnie 60.</td></tr>
                  <tr><td>Limit czasu połączenia (sekundy)</td><td>Limit czasu żądania dla źródła. Minimum 3, domyślnie 10.</td></tr>
                  <tr><td>Nazwa urządzenia</td><td>Nazwa dla tego komputera, wyświetlana w wiadomościach z powiadomieniem, aby odróżnić kilka komputerów.</td></tr>
                  <tr><td>Uruchamiaj z systemem Windows</td><td>Zarejestruj program do automatycznego uruchamiania dla bieżącego użytkownika.</td></tr>
                  <tr><td>Minimalizuj do zasobnika przy zamykaniu</td><td>Zamknięcie okna ukrywa je w obszarze powiadomień zamiast zamykać program.</td></tr>
                  <tr><td>Powiadamiaj o zmianie adresu IP</td><td>Pokaż dymek w zasobniku, gdy adres IP się zmieni.</td></tr>
                  <tr><td>Wyślij e-mail bazowy przy pierwszym uruchomieniu</td><td>Gdy nie ma jeszcze historii, wyślij jedną wiadomość bazową.</td></tr>
                </tbody>
              </table>
              <h3>Monitorowanie lokalnego adresu IP</h3>
              <table>
                <thead><tr><th>Ustawienie</th><th>Znaczenie</th></tr></thead>
                <tbody>
                  <tr><td>Włącz e-mail o zmianie lokalnego adresu IP</td><td>Wysyłaj e-mail również, gdy zmieni się adres lokalnego adaptera. Informacje o adapterach są zawsze pokazywane na ekranie głównym niezależnie od tej opcji.</td></tr>
                  <tr><td>Preferuj publiczny adres IPv4 (nieprywatny)</td><td>Przy wyborze „lokalnego adresu IPv4” preferuj adres publiczny (nie RFC1918), jeśli istnieje.</td></tr>
                </tbody>
              </table>
              <h3>Usługa monitorowania w tle</h3>
              <p>Zaznaczenie „Włącz usługę monitorowania w tle (działa przy starcie systemu, bez logowania)” instaluje usługę działającą jako SYSTEM, która rozpoczyna monitorowanie i wysyłanie poczty przy uruchomieniu systemu, przed zalogowaniem się użytkownika. Zobacz sekcję „Usługa monitorowania w tle”.</p>` },
            { html: `<h3>Przyciski</h3>
              <ul>
                <li><strong>Zapisz</strong> — zweryfikuj i zapisz konfigurację do <code>config\\config.json</code>.</li>
                <li><strong>Wyślij test</strong> — wyślij testową wiadomość z bieżącymi ustawieniami (najpierw zapisuje).</li>
                <li><strong>Otwórz folder danych</strong> — otwórz wbudowaną przeglądarkę folderów dla <code>config</code>.</li>
                <li><strong>Włącz lokalny IPv6</strong> — wspomagane włączanie IPv6, wymaga uprawnień administratora.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "E-mail z powiadomieniem",
          blocks: [
            { html: `<p>Wszystkie powiadomienia — zmiana publicznego adresu IP, zmiana sieci lokalnej i testowy e-mail — korzystają z jednego ujednoliconego formatu:</p>
              <ol>
                <li><strong>Czas</strong> i <strong>nazwa urządzenia</strong> (nazwa hosta).</li>
                <li><strong>Powód zmiany</strong> (zmieniono publiczny adres IP / zmieniono lokalny adapter / test).</li>
                <li><strong>Szczegóły publicznego adresu IP</strong> — IPv4 oraz globalny adres IPv6 i prefiks tego komputera, jeśli są dostępne.</li>
                <li><strong>Lista lokalnych adapterów sieciowych</strong> — każdy aktywny adapter z jego adresem IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Tylko prawdziwe zmiany wysyłają pocztę", body: "Nieudane wyszukiwanie lub niezmieniony adres nie wysyła e-maila o zmianie. Błędy są rejestrowane i wyświetlane w wierszu stanu." },
            { note: "tip", title: "Przypomnienie o odnowieniu", body: "Po wygaśnięciu subskrypcji aplikacja wysyła przypomnienie o odnowieniu zamiast e-maili o zmianie IP; odnowienie przywraca zwykłe powiadomienia o zmianach." },
          ],
        },
        {
          id: "ref-history", title: "Historia i pliki danych",
          blocks: [
            { html: `<table>
              <thead><tr><th>Ścieżka</th><th>Przeznaczenie</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Wszystkie ustawienia. Hasła są szyfrowane za pomocą Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Historia zmian adresu IP (domyślny limit 500 wierszy).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Dziennik działania, błędy wykrywania, błędy źródeł.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Strukturalne migawki adapterów, jedna na sprawdzenie.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Wbudowane okno folderu danych (Otwórz folder danych)." },
            { note: "warn", title: "Hasło jest powiązane z tym komputerem", body: "Hasła są szyfrowane za pomocą DPAPI dla bieżącego użytkownika. Po przeniesieniu na inny komputer musisz ponownie wpisać kod aplikacji; stare zaszyfrowane wartości nie można odszyfrować gdzie indziej." },
          ],
        },
        {
          id: "ref-tray", title: "Ikona w zasobniku i menu",
          blocks: [
            { html: `<p>Zamknięcie okna (przy włączonym „minimalizuj do zasobnika”) ukrywa je w obszarze powiadomień. Kliknięcie lewym przyciskiem ikony zasobnika przywraca okno.</p>
              <p>Kliknięcie prawym przyciskiem otwiera menu zasobnika. Otwarcie menu celowo <strong>nie</strong> podnosi ani nie przywraca okna głównego.</p>
              <ul>
                <li><strong>Pokaż okno główne</strong> — przywróć okno.</li>
                <li><strong>Sprawdź teraz</strong> — wykonaj jedno sprawdzenie.</li>
                <li><strong>Wstrzymaj / Wznów</strong> — przełącz automatyczne sprawdzanie.</li>
                <li><strong>Uruchamiaj z systemem Windows</strong> — stan zaznaczenia odzwierciedla bieżące ustawienie.</li>
                <li><strong>Pomoc / Przewodnik użytkownika</strong> — przejdź do wbudowanej karty Pomocy.</li>
                <li><strong>O programie</strong> — wersja, folder danych, stan licencji, interwał, odbiorcy, serwer SMTP i lista źródeł wykrywania.</li>
                <li><strong>Subskrypcja / Kup…</strong> — otwórz stronę subskrypcji w Microsoft Store.</li>
                <li><strong>Usługa w tle</strong> — zaznaczenie oznacza, że usługa działa; kliknij, aby uruchomić/zatrzymać.</li>
                <li><strong>Zakończ</strong> — całkowicie zamknij program.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menu prawym przyciskiem w zasobniku.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Okno dialogowe O programie",
          blocks: [
            { html: `<p>Okno dialogowe O programie można otworzyć z dwóch miejsc: odnośnika tekstowego „O programie” po prawej stronie górnego paska marki lub z menu zasobnika → O programie; oba działają tak samo.</p>
              <p>Okno pokazuje wersję, autorów projektu i kodu, folder danych, folder dzienników, interwał sprawdzania, skonfigurowanych odbiorców i serwer SMTP, uporządkowaną listę źródeł wykrywania adresu IP oraz bieżący <strong>stan licencji</strong> (okres próbny / pozostało dni / wkrótce wygasa / subskrypcja aktywna / wygasła). Źródła są próbowane po kolei; używany jest pierwszy pomyślny adres IPv4.</p>` },
            { img: "about-new.png", cap: "Okno dialogowe O programie ze stanem licencji i listą źródeł wykrywania.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Usługa monitorowania w tle",
          blocks: [
            { html: `<p>Domyślnie aplikacja jest zwykłym programem na pulpicie: monitoruje tylko wtedy, gdy jesteś zalogowany i gdy działa. Jeśli chcesz, aby monitorowała od razu przy uruchomieniu systemu, bez zalogowanego użytkownika (na przykład serwer restartowany bez nadzoru), włącz w Ustawieniach „Włącz usługę monitorowania w tle”.</p>
              <ul>
                <li>Po włączeniu aplikacja instaluje usługę działającą jako SYSTEM, która uruchamia się automatycznie przy starcie systemu.</li>
                <li>Gdy usługa działa, ona wykonuje okresowe sprawdzenia i wysyła pocztę; interfejs pokazuje tylko stan i ustawienia, a znacznik głosi „Monitorowanie przez usługę”.</li>
                <li>Gdy usługa się zatrzyma, interfejs automatycznie przejmuje monitorowanie.</li>
                <li>Włączenie/wyłączenie usługi wymaga uprawnień administratora (monit UAC).</li>
              </ul>` },
            { note: "warn", title: "Wspólny plik konfiguracji", body: "Usługa i interfejs czytają ten sam plik <code>config\\config.json</code>. Wypełnij i zapisz SMTP, interwał oraz inne ustawienia przed włączeniem usługi." },
            { note: "info", title: "Przełączanie również z zasobnika", body: "Punkt „Usługa monitorowania w tle” w menu prawym przyciskiem zasobnika również uruchamia/zatrzymuje usługę; jego zaznaczenie pokazuje, czy działa." },
          ],
        },
        {
          id: "ref-ipv6", title: "Obsługa IPv6",
          blocks: [
            { html: `<p>Automatyczne monitorowanie zmian obejmuje wyłącznie wychodzący publiczny <strong>IPv4</strong>. Program wykrywa również globalny adres IPv6 komputera i pokazuje go na karcie głównej oraz w powiadomieniach. Przycisk „Test IPv6” wykonuje jednorazowe sprawdzenie, a „Włącz lokalny IPv6” przeprowadza Cię przez włączanie IPv6 z uprawnieniami administratora (uruchamia ponownie z podniesionymi uprawnieniami i zgłasza wynik).</p>` },
            { note: "info", title: "Obsługa routera nadal jest wymagana", body: "Włączenie IPv6 na komputerze nie wystarczy; Twój router/dostawca również musi zapewnić IPv6. Za carrier-grade NAT połączenia przychodzące pozostają niemożliwe." },
          ],
        },
        {
          id: "ref-language", title: "Pakiety językowe",
          blocks: [
            { html: `<p>Interfejs jest w pełni zlokalizowany za pomocą pakietów <code>.ini</code> w folderze <code>lang</code> (<code>key=value</code>, UTF-8). Kliknij przycisk globusa, aby zmienić język; wybór jest zapisywany i stosowany natychmiast. Aby dodać język, umieść nowy plik <code>&lt;locale&gt;.ini</code> w folderze <code>lang</code>; pojawi się on na liście przy następnym uruchomieniu.</p>` },
            { note: "tip", title: "Brakujące klucze mają wartość zapasową", body: "Jeśli w pakiecie brakuje klucza, program korzysta z wbudowanego tekstu angielskiego (lub pokazuje sam klucz), więc częściowe tłumaczenie nadal działa." },
          ],
        },
        {
          id: "ref-license", title: "Okres próbny i subskrypcja",
          blocks: [
            { html: `<p>IP Poster można wypróbować za darmo przez <strong>30 dni</strong> ze wszystkimi funkcjami. Po okresie próbnym kosztuje <strong>1.99 USD rocznie</strong>, rozliczane przez <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Okres próbny</strong> — 30 dni, pełna funkcjonalność.</li>
                <li><strong>Subskrypcja</strong> — 1.99 USD/rok przez Microsoft Store. Licencja jest powiązana z Twoim kontem Microsoft, więc po ponownej instalacji lub przeniesieniu na inny komputer z tym samym kontem zostanie przywrócona automatycznie.</li>
                <li><strong>Po wygaśnięciu</strong> — nowe e-maile o zmianie IP przestają być wysyłane, zamiast nich pojawia się przypomnienie o odnowieniu; odnowienie przywraca wszystkie powiadomienia.</li>
                <li><strong>Stan</strong> — program sprawdza stan subskrypcji przez Microsoft Store przy starcie; możesz go również zobaczyć w oknie O programie.</li>
              </ul>` },
            { note: "info", title: "Pozostałe dni w oknie O programie", body: "Okno dialogowe O programie pokazuje pozostałe dni okresu próbnego, powiadomienie o wkrótce wygasającej subskrypcji albo stan aktywnej subskrypcji. Po wygaśnięciu odnów subskrypcję przez sklep, korzystając z punktu w menu zasobnika lub w oknie O programie." },
            { note: "warn", title: "Zarządzaj płatnościami w sklepie", body: "Zakup, odnowienie, anulowanie i zwroty są obsługiwane przez Microsoft Store. Zasady subskrypcji i płatności podlegają regulaminowi sklepu." },
          ],
        },
        {
          id: "ref-faq", title: "Rozwiązywanie problemów / FAQ",
          blocks: [
            { faq: [
              { q: "E-mail nie przychodzi", a: "Sprawdź serwer SMTP, port i tryb zabezpieczeń oraz upewnij się, że używasz hasła aplikacji, a nie hasła logowania. Użyj „Wyślij test”, aby zobaczyć dokładny błąd. Sprawdź też folder spam." },
              { q: "Kod aplikacji odrzucony", a: "Większość dostawców wymaga hasła aplikacji (kodu autoryzacyjnego) wygenerowanego w ustawieniach internetowych dostawcy. QQ i 163 wymagają również włączenia usługi SMTP." },
              { q: "Wykrywanie publicznego adresu IP zawodzi", a: "Wszystkie źródła wykrywania mogą być niedostępne. Sprawdź połączenie z internetem i zaporę ogniową. Źródła są próbowane po kolei; lista znajduje się w oknie O programie." },
              { q: "Chińskie znaki są nieczytelne", a: "Projekt jest kompilowany z opcją /utf-8. Jeśli modyfikujesz go i przebudowujesz samodzielnie, zachowaj tę opcję kompilatora." },
              { q: "„Otwórz folder danych” nic nie robi", a: "Program używa wbudowanego okna folderów zamiast Eksploratora. Jeśli sam Eksplorator jest uszkodzony, uruchom go ponownie lub zrestartuj system." },
              { q: "Lista języków wygląda na niekompletną", a: "Lista rozwijana języków ma teraz pasek przewijania; przewiń, aby zobaczyć wszystkie pakiety. Użyj pola wyszukiwania u góry tej strony, aby znaleźć tematy w różnych językach." },
              { q: "Otrzymano powiadomienie bez prawdziwej zmiany", a: "Monitorowanie lokalnych adapterów jest oddzielone od monitorowania publicznego adresu IP. Jeśli jest włączone, zmiana adresu LAN/IPv6 również wywołuje powiadomienie." },
              { q: "Stara konfiguracja nie otwiera się po zmianie komputera", a: "Hasła są szyfrowane przez DPAPI dla pierwotnego użytkownika. Wpisz ponownie kod aplikacji na nowym komputerze; pozostałe ustawienia są przenośne." },
              { q: "Czy można monitorować bez otwartej aplikacji?", a: "Tak. Włącz usługę monitorowania w tle w Ustawieniach; działa ona jako SYSTEM przy starcie systemu i monitoruje oraz wysyła pocztę bez zalogowanego użytkownika. Włączenie wymaga uprawnień administratora (UAC)." },
              { q: "Co widać, gdy usługa działa?", a: "Znacznik stanu głosi „Monitorowanie przez usługę” i informuje, że monitorowanie przekazano usłudze w tle; interfejs pokazuje tylko stan i ustawienia." },
              { q: "Gdzie jest O programie w głównym oknie?", a: "Górny pasek marki ma po prawej odnośnik tekstowy „O programie”; taki sam punkt znajduje się też w menu zasobnika." },
              { q: "Czy można korzystać po wygaśnięciu okresu próbnego?", a: "Po wygaśnięciu nowe e-maile o zmianie IP przestają być wysyłane i zamiast nich pojawia się przypomnienie o odnowieniu. Odnowienie w Microsoft Store przywraca wszystkie powiadomienia. Okno O programie pokazuje pozostałe dni i stan subskrypcji." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Część 3 · Informacje prawne",
      items: [
        {
          id: "disclaimer", title: "Zrzeczenie się odpowiedzialności",
          blocks: [
            { html: `<h3>Dostarczane „tak jak jest”</h3>
              <p>Oprogramowanie jest dostarczane „tak jak jest”, bez żadnych wyraźnych ani dorozumianych gwarancji przydatności, niezawodności, bezbłędności lub przydatności do konkretnego celu.</p>
              <h3>Korzystanie na własne ryzyko</h3>
              <p>Rozumiesz i zgadzasz się, że korzystasz z oprogramowania na własne ryzyko. W maksymalnym zakresie dozwolonym przez prawo deweloper nie ponosi odpowiedzialności za żadne bezpośrednie lub pośrednie straty, w tym między innymi za utratę danych, przerwy w działaniu, uszkodzenie urządzenia lub pominięte albo fałszywe powiadomienia o zmianie adresu IP, wynikające z korzystania z oprogramowania lub niemożności korzystania z niego.</p>
              <h3>Nie do alertów produkcyjnych</h3>
              <p>To narzędzie wygody do scenariuszy z dynamicznym adresem IP. Nie polegaj na nim jako na jedynym mechanizmie alertów dla systemów produkcyjnych lub krytycznych dla bezpieczeństwa.</p>
              <h3>Subskrypcja</h3>
              <p>Subskrypcja przyznaje licencję na korzystanie z oprogramowania. Nie jest to zobowiązanie dotyczące wyników monitorowania ani dostępności usługi. Rozliczenia, odnowienia i zwroty realizowane są przez Microsoft Store na własnych warunkach.</p>` },
          ],
        },
        {
          id: "privacy", title: "Polityka prywatności",
          blocks: [
            { html: `<p>Ta aplikacja działa w całości na Twoim komputerze i nie przesyła ustawień, dzienników ani wyników wykrywania na żaden serwer. Łączy się z internetem tylko wtedy, gdy:</p>
              <ol>
                <li><strong>Odczyt publicznego adresu IP</strong> — wysyłane są żądania do usług wyszukiwania IP w celu uzyskania Twojego publicznego adresu; jak przy każdym żądaniu sieciowym usługa może zobaczyć Twój adres IP. Źródła można zmienić w <code>config.json</code>.</li>
                <li><strong>Skonfigurowana przez Ciebie skrzynka pocztowa</strong> — e-maile z powiadomieniami (publiczny adres IP, informacje o lokalnych adapterach) są wysyłane tylko do wskazanych przez Ciebie odbiorców, przez podany przez Ciebie serwer SMTP.</li>
                <li><strong>Microsoft Store</strong> — standardowa komunikacja ze sklepem w celu licencjonowania i rozliczania subskrypcji.</li>
              </ol>
              <p>Wszystkie wyniki wykrywania, ustawienia i dzienniki są zapisywane w folderze danych IPPoster (otwieranym z poziomu Ustawień). Nic nie jest przesyłane nigdzie indziej. Nie ma telemetrii, analityki ani reklam.</p>` },
            { note: "tip", title: "Masz kontrolę", body: "Usuń folder danych, aby usunąć wszystkie lokalne dane. Ponieważ nic nie jest przechowywane zdalnie, odinstalowanie programu nie pozostawia kopii po stronie serwera." },
          ],
        },
      ],
    },
  ],
};
