/* IP Poster 帮助内容 — Jawa (Indonesia)
   Struktur: teks UI + bageyan dokumèn. Basa liya mung perlu nyedhiyakaké struktur string sing padha
   Cuplikan HTML sing diidinaké: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   Blok mirunggan: {img:"jeneng-file", cap:"katrangan", cls:"tight|narrow"} gambar; {note:"info|warn|tip|danger", title:"", body:"" } cathetan
   Bageyan: {id, title, blocks:[...]} Grup: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["jv-ID"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Golèk pitulungan…",
    searchEmpty: "Ora ana topik sing cocog",
    tocTitle: "Daftar Isi",
    langSearchPlaceholder: "Golèk basa…",
    themeLight: "Ganti menyang mode padhang",
    themeDark: "Ganti menyang mode peteng",
    onThisPage: "Ing kaca iki",
    prev: "Sadurungé",
    next: "Sabanjuré",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Bagéan 1 · Miwiti",
      items: [
        {
          id: "intro", title: "Fungsi piranti lunak iki",
          blocks: [
            { html: `<p class="lead">IP Poster iku piranti Windows portabel sing mriksa alamat IPv4 publik komputer iki miturut jadwal lan ngirim email marang panjenengan saben alamat kasebut ganti. Piranti iki uga bisa ngawasi alamat saben adaptor jaringan lokal (LAN / IPv6).</p>` },
            { html: `<p>Piranti iki dirancang kanggo broadband omahan kanthi IP dinamis, akses jarak adoh (Remote Desktop, NAS, SSH), lan skenario DDNS ing ngendi hostname tetep nunjuk menyang alamat sing ganti. Ora ana server lan ora ana akun: kabèh mlaku lokal ing mesin panjenengan. Panjenengan bisa nganggo minangka aplikasi desktop biyasa, utawa ngaktifaké opsional "layanan pangawasan latar mburi" ing Setelan supaya miwiti ngawasi lan ngirim email nalika boot, sanajan durung ana sing mlebu.</p>` },
            { note: "tip", title: "Mlaku sakabèhané ing PC panjenengan", body: "Siji-sijiné sambungan metu yaiku menyang kothak layang sing panjenengan konfigurasi lan menyang Microsoft Store kanggo lisènsi. Ora ana liyané." },
          ],
        },
        {
          id: "install", title: "Pasang lan mbukak pisanan",
          blocks: [
            { html: `<p>IP Poster iku siji berkas eksekusi ditambah folder <code>lang</code> lan folder <code>config</code> sing bisa ditulis. Panjenengan bisa ndarbèni kanthi rong cara:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — pasang kaya aplikasi Store liyané; lisènsi ditangani kanthi otomatis.</li>
                <li><strong>Salinan portabel</strong> — ekstrak folder menyang panggonan sing bisa ditulis lan jalanaké <code>IPPoster.exe</code>. Ora perlu instalasi.</li>
              </ul>` },
            { html: `<p>Ing pambuka pisanan, piranti lunak mriksa instance tunggal, mbukak paket basa panjenengan, lan miwiti ngawasi sawisé kira-kira limang detik. Pemeriksaan pisanan mung nyathet baseline; ora ana email sing dikirim nganti alamat kasebut tenanan ganti (kajaba panjenengan ngaktifaké pilihan email baseline).</p>` },
            { note: "warn", title: "Aja ing folder sing dilindhungi", body: "Yèn panjenengan nyelehké versi portabel ing ngisor <code>C:\\Program Files</code> utawa panggonan sing dilindhungi liyané, pangguna umum ora bisa nulis folder <code>config</code>. Sèlèhaké ing panggonan sing bisa ditulis, contoné <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Tab Monitor nalika pambuka pisanan, wis nuduhaké IP publik saiki lan adaptor lokal." },
          ],
        },
        {
          id: "quickstart", title: "Miwiti cepet (3 menit)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Bukak Setelan</strong> lan isi server SMTP, akun, tembung sandi aplikasi, pangirim, lan panampa.</li>
              <li><strong>Klik "Kirim uji"</strong> kanggo mesthèkaké panjenengan tenanan nampa email.</li>
              <li><strong>Atur interval pemeriksaan</strong> (menit) lan klik "Simpen".</li>
              <li><strong>Bali menyang tab Monitor</strong> lan enteni pemeriksaan otomatis pisanan.</li>
            </ol>` },
            { note: "info", title: "Baseline dhisik", body: "Pemeriksaan sukses pisanan mung netepaké baseline. Mung owah-owahan nyata sing nggawé baris riwayat lan micu email." },
          ],
        },
        {
          id: "configure-mail", title: "Konfigurasi kothak layang panjenengan",
          blocks: [
            { html: `<p>Akèh-akèhé penyedia mung butuh preset. Pilih penyedia panjenengan, banjur server, port, lan mode keamanan diisi kanggo panjenengan.</p>` },
            { img: "settings.png", cap: "Tab Setelan: server SMTP, pilihan pangawasan, lan pangawasan IP lokal." },
            { html: `<table>
              <thead><tr><th>Kolom</th><th>Teges</th></tr></thead>
              <tbody>
                <tr><td>Penyedia email</td><td>Preset sing ngisi server, port, lan keamanan. Pilih "Kustom" kanggo ngetik dhéwé.</td></tr>
                <tr><td>Server</td><td>Host SMTP, contoné <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Biasané 465 (SSL/TLS) utawa 587 (STARTTLS).</td></tr>
                <tr><td>Keamanan</td><td>SSL/TLS 465, STARTTLS 587, utawa tanpa ènkripsi 25.</td></tr>
                <tr><td>Akun</td><td>Alamat kothak layang jangkep panjenengan, contoné <code>name@qq.com</code>.</td></tr>
                <tr><td>Tembung sandi / kode aplikasi</td><td>Tembung sandi khusus aplikasi (kode otorisasi), dudu tembung sandi mlebu panjenengan.</td></tr>
                <tr><td>Pangirim</td><td>Alamat From. Kosongaké kanggo nggunakaké alamat akun.</td></tr>
                <tr><td>Panampa</td><td>Siji utawa luwih alamat, dipisah nganggo titik koma.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Kode aplikasi, dudu tembung sandi", body: "QQ, 163, Gmail, Outlook, lan akèh-akèhé penyedia mbutuhaké tembung sandi khusus aplikasi sing digawé ing setelan web penyedia. Waca \"Darbèni tembung sandi aplikasi\" ing ngisor iki." },
          ],
        },
        {
          id: "test-mail", title: "Kirim email uji",
          blocks: [
            { html: `<p>Klik <strong>Kirim uji</strong> ing tab Setelan. Piranti lunak bakal nindakaké panelusuran IP publik nyata lan pamindaian adaptor lokal, banjur ngirim pesen kanthi format manunggal sing padha kaya kanggo notifikasi owah-owahan. Dialog sukses tegesé setelan SMTP panjenengan bener.</p>` },
            { note: "info", title: "Format padha karo email asli", body: "Email uji nuduhaké wektu saiki, jeneng host, alasan, rincian IP publik, lan dhaptar adaptor lokal jangkep, supaya panjenengan bisa ndeleng pratayang persis kaya notifikasi asliné." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Bagéan 2 · Referènsi",
      items: [
        {
          id: "ref-monitor", title: "Tab Monitor (jendela utama)",
          blocks: [
            { html: `<p>Tab Monitor iku layar utama. Tab iki nuduhaké IP publik saiki, adaptor jaringan lokal, lan riwayat owah-owahan IP.</p>` },
            { img: "main-monitor.png", cap: "Tab Monitor." },
            { html: `<h3>Kartu IP publik</h3>
              <ul>
                <li><strong>IP publik saiki</strong> — alamat IPv4 egress sing dideteksi pungkasan, karo lencana status (Ngawasi / Dipenggak / Mriksa / Layanan ngawasi).</li>
                <li><strong>Jaringan lokal</strong> — IPv4 LAN utama mesin iki, contoné <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — alamat IPv6 global yèn ana, yèn ora cathetan yèn mung alamat link-local sing tinemu.</li>
              </ul>
              <h3>Tombol</h3>
              <ul>
                <li><strong>Priksa saiki</strong> — jalanaké siji pemeriksaan langsung tanpa ngentèni interval.</li>
                <li><strong>Penggak / Terusaké</strong> — mandegaké utawa miwiti manèh pemeriksaan otomatis; pengatur wektu ditangguhingaké nalika dipenggak.</li>
                <li><strong>Uji IPv6</strong> — jalanaké siji-sijiné pemeriksaan konektivitas/deteksi IPv6.</li>
              </ul>
              <h3>Baris status</h3>
              <p>Nuduhaké wektu pemeriksaan pungkasan, itungan mundur pemeriksaan sabanjuré, lan interval saiki, contoné <em>Pemeriksaan sabanjuré: 59:54 (saben 60 menit)</em>. Yèn layanan latar mburi mlaku, ana cathetan yèn pangawasan wis dipasrahaké marang layanan kasebut.</p>
              <h3>Bar merek ndhuwur</h3>
              <p>Banner gradien ing sisih ndhuwur duwé pranala teks "Babagan" ing sisih tengen; klik kanggo mbukak dialog Babagan. Pil status ing sandhingé nuduhaké yèn pangawasan aktif utawa ora.</p>` },
            { html: `<h3>Sambungan jaringan lokal</h3>
              <p>Tabel adaptor sing aktif, bisa internet, non-virtual: jeneng, IPv4, lan IPv6. Adaptor virtual (VPN, Hyper-V, VMware, VirtualBox, loopback) ditawisi otomatis. Saben asil pemeriksaan uga ditulis ing log adaptor lokal.</p>` },
            { html: `<h3>Riwayat owah-owahan IP</h3>
              <p>Siji baris saben owah-owahan nyata: wektu pemeriksaan, IP lawas, IP anyar, lan status email. Klik tengen baris kanggo nyalin IP, kirim manèh notifikasi kasebut, utawa ngresiki kabèh cathetan.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Tab Setelan",
          blocks: [
            { img: "settings.png", cap: "Tab Setelan." },
            { html: `<h3>Server email SMTP</h3>
              <p>Preset sing wis kasedhiya: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Milih preset ngisi server, port, lan keamanan; pilih "Kustom" kanggo ngetik dhéwé. Petunjuk ing ngisor kolom ngélingké panjenengan cara ndarbèni kode aplikasi kanggo penyedia sing dipilih.</p>
              <h3>Pangawasan</h3>
              <table>
                <thead><tr><th>Setelan</th><th>Teges</th></tr></thead>
                <tbody>
                  <tr><td>Basa</td><td>Basa antarmuka. Paket <code>.ini</code> apa waé ing folder <code>lang</code> bakal muncul ing kéné.</td></tr>
                  <tr><td>Interval pemeriksaan (menit)</td><td>Sepira kerep mriksa IP publik. Gawan 60.</td></tr>
                  <tr><td>Wektu ngentèni sambungan (detik)</td><td>Wektu ngentèni panjalukan saben sumber. Minimal 3, gawan 10.</td></tr>
                  <tr><td>Jeneng piranti</td><td>Jeneng kanggo mesin iki, ditampilaké ing email notifikasi supaya panjenengan bisa mbédakaké sawetara PC.</td></tr>
                  <tr><td>Miwiti karo Windows</td><td>Daftar program supaya miwiti otomatis kanggo pangguna saiki.</td></tr>
                  <tr><td>Kécilaké menyang baki nalika ditutup</td><td>Nutup jendela ndhelikaké menyang area notifikasi tinimbang metu.</td></tr>
                  <tr><td>Ngandhani nalika IP ganti</td><td>Tampilaké balon baki nalika IP ganti.</td></tr>
                  <tr><td>Kirim email baseline nalika pambuka pisanan</td><td>Nalika durung ana riwayat, kirim siji pesen baseline.</td></tr>
                </tbody>
              </table>
              <h3>Pangawasan IP lokal</h3>
              <table>
                <thead><tr><th>Setelan</th><th>Teges</th></tr></thead>
                <tbody>
                  <tr><td>Aktifaké email owah-owahan IP lokal</td><td>Uga ngirim email nalika alamat adaptor lokal ganti. Info adaptor tansah ditampilaké ing layar utama ora gumantung pilihan iki.</td></tr>
                  <tr><td>Utamakaké IPv4 publik (non-privat)</td><td>Nalika milih "IPv4 lokal", utamakaké alamat publik (non-RFC1918) yèn ana.</td></tr>
                </tbody>
              </table>
              <h3>Layanan pangawasan latar mburi</h3>
              <p>Ngasah "Aktifaké layanan pangawasan latar mburi (mlaku nalika boot, ora perlu mlebu)" masang layanan sing mlaku minangka SYSTEM lan miwiti ngawasi/ngirim nalika boot, sadurungé ana sing mlebu. Waca bageyan "Layanan pangawasan latar mburi".</p>` },
            { html: `<h3>Tombol</h3>
              <ul>
                <li><strong>Simpen</strong> — validasi lan tulis konfigurasi menyang <code>config\\config.json</code>.</li>
                <li><strong>Kirim uji</strong> — kirim pesen uji karo setelan saiki (simpen dhisik).</li>
                <li><strong>Bukak folder data</strong> — bukak panjelajah folder gawan kanggo <code>config</code>.</li>
                <li><strong>Aktifaké IPv6 lokal</strong> — ngaktifaké IPv6 kanthi panuntun, mbutuhaké hak administrator.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Email notifikasi",
          blocks: [
            { html: `<p>Kabèh notifikasi — owah-owahan IP publik, owah-owahan jaringan lokal, lan email uji — nganggo siji format manunggal:</p>
              <ol>
                <li><strong>Wektu</strong> lan <strong>jeneng piranti</strong> (jeneng host).</li>
                <li><strong>Alasan owah-owahan</strong> (IP publik ganti / adaptor lokal ganti / uji).</li>
                <li><strong>Rincian IP publik</strong> — IPv4, ditambah alamat IPv6 global mesin iki lan préfiks yèn ana.</li>
                <li><strong>Dhaptar adaptor jaringan lokal</strong> — saben adaptor aktif karo IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Mung owah-owahan nyata sing ngirim email", body: "Panelusuran sing gagal utawa alamat sing ora ganti ora ngirim email owah-owahan. Kegagalan dicathet lan ditampilaké ing baris status." },
            { note: "tip", title: "Pangiling perpanjangan", body: "Sawisé langganan kadaluwarsa, aplikasi ngirim pangiling perpanjangan tinimbang email owah-owahan IP; ngperpanjang bakal mulihaké notifikasi owah-owahan biyasa." },
          ],
        },
        {
          id: "ref-history", title: "Riwayat lan berkas data",
          blocks: [
            { html: `<table>
              <thead><tr><th>Jalur</th><th>Fungsi</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Kabèh setelan. Tembung sandi diènkripsi karo Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Riwayat owah-owahan IP (wates gawan 500 baris).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Log mlaku, kegagalan deteksi, kesalahan sumber.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Snapshot adaptor terstruktur, siji saben pemeriksaan.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Jendela folder data gawan (Bukak folder data)." },
            { note: "warn", title: "Tembung sandi ana gandhèngané karo komputer iki", body: "Tembung sandi diènkripsi karo DPAPI kanggo pangguna saiki. Sawisé pindhah menyang PC liya, panjenengan kudu ngetik manèh kode aplikasi; nilai ènkripsi lawas ora bisa didekripsi ing panggonan liya." },
          ],
        },
        {
          id: "ref-tray", title: "Ikon baki lan menu",
          blocks: [
            { html: `<p>Nutup jendela (karo "kécilaké menyang baki" aktif) ndhelikaké menyang area notifikasi. Klik kiwa ikon baki kanggo mulihaké jendela.</p>
              <p>Klik tengen mbukak menu baki. Mbukak menu kanthi sengaja <strong>ora</strong> ngunggahaké utawa mulihaké jendela utama.</p>
              <ul>
                <li><strong>Tampilaké jendela utama</strong> — pulihaké jendela.</li>
                <li><strong>Priksa saiki</strong> — jalanaké siji pemeriksaan.</li>
                <li><strong>Penggak / Terusaké</strong> — alihaké pemeriksaan otomatis.</li>
                <li><strong>Miwiti karo Windows</strong> — status dicentang nggambaraké setelan saiki.</li>
                <li><strong>Pitulungan / Panuntun pangguna</strong> — alih menyang tab Pitulungan gawan.</li>
                <li><strong>Babagan</strong> — versi, folder data, status lisènsi, interval, panampa, server SMTP, lan dhaptar sumber deteksi.</li>
                <li><strong>Langganan / Tuku…</strong> — mbukak kaca langganan ing Microsoft Store.</li>
                <li><strong>Layanan latar mburi</strong> — dicentang tegesé layanan lagi mlaku; klik kanggo miwiti/mandegaké.</li>
                <li><strong>Metu</strong> — metu saka program sakabèhané.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menu klik tengen baki.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialog Babagan",
          blocks: [
            { html: `<p>Panjenengan bisa mbukak dialog Babagan saka rong panggonan: pranala teks "Babagan" ing sisih tengen bar merek ndhuwur, utawa menu baki → Babagan; loro-loroné padha waé.</p>
              <p>Dialog iki nuduhaké versi, kridit desain lan kode, folder data, folder log, interval pemeriksaan, panampa lan server SMTP sing dikonfigurasi, dhaptar urut sumber deteksi IP, lan <strong>status lisènsi</strong> saiki (uji coba / dina sing isih / arep kadaluwarsa / wis langganan / kadaluwarsa). Sumber dicoba kanthi urut lan IPv4 sukses pisanan sing digunakaké.</p>` },
            { img: "about-new.png", cap: "Dialog Babagan karo status lisènsi lan dhaptar sumber deteksi.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Layanan pangawasan latar mburi",
          blocks: [
            { html: `<p>Kanggo gawan, aplikasi iki program desktop biyasa: mung ngawasi nalika panjenengan mlebu lan lagi mlaku. Yèn panjenengan pengin ngawasi langsung nalika boot, tanpa ana sing mlebu (contone, server sing reboot tanpa dijaga), aktifaké "Aktifaké layanan pangawasan latar mburi" ing Setelan.</p>
              <ul>
                <li>Nalika diaktifaké, aplikasi masang layanan sing mlaku minangka SYSTEM lan miwiti otomatis nalika boot.</li>
                <li>Nalika layanan mlaku, layanan sing nindakaké pemeriksaan periodik lan ngirim email; GUI mung nuduhaké status lan setelan, lan lencana maca "Layanan ngawasi".</li>
                <li>Nalika layanan mandheg, GUI njupuk alih pangawasan kanthi otomatis.</li>
                <li>Ngaktifaké/nonaktifaké layanan mbutuhaké hak administrator (pituduh UAC).</li>
              </ul>` },
            { note: "warn", title: "Nganggo siji berkas config", body: "Layanan lan GUI maca <code>config\\config.json</code> sing padha. Isi lan simpen SMTP, interval, lan setelan liyané sadurungé ngaktifaké layanan." },
            { note: "info", title: "Uga bisa diowahi saka baki", body: "Item 'Layanan pangawasan latar mburi' ing menu klik tengen baki uga miwiti/mandegaké layanan; centangé nuduhaké yèn lagi mlaku." },
          ],
        },
        {
          id: "ref-ipv6", title: "Dhukungan IPv6",
          blocks: [
            { html: `<p>Pangawasan owah-owahan otomatis mung nyakup egress <strong>IPv4</strong> publik. Piranti lunak uga ndeteksi alamat IPv6 global mesin lan nuduhaké ing kartu utama lan ing notifikasi. Tombol "Uji IPv6" jalanaké siji pemeriksaan, lan "Aktifaké IPv6 lokal" nuntun panjenengan ngaktifaké IPv6 karo hak administrator (piranti iki mbukak manèh kanthi hak ditingkataké lan nglapuraké asilé).</p>` },
            { note: "info", title: "Dhukungan router isih perlu", body: "Ngaktifaké IPv6 ing PC waé ora cukup; router/ISP panjenengan uga kudu nyedhiyakaké IPv6. Ing mburi NAT tingkat penyedia, sambungan mlebu tetep ora bisa ditindakaké." },
          ],
        },
        {
          id: "ref-language", title: "Paket basa",
          blocks: [
            { html: `<p>Antarmuka dilokalisasi sakabèhané liwat paket <code>.ini</code> ing folder <code>lang</code> (<code>key=value</code>, UTF-8). Klik tombol globe kanggo ngganti basa; pilihan disimpen lan langsung ditrapaké. Kanggo nambah basa, sèlèhaké berkas <code>&lt;locale&gt;.ini</code> anyar ing <code>lang</code>; bakal muncul ing dhaptar nalika pambuka sabanjuré.</p>` },
            { note: "tip", title: "Kunci sing ilang bakal fallback", body: "Yèn paket ilang kunci, piranti lunak bali menyang teks Inggris gawan (utawa nuduhaké kunci kasebut), dadi terjemahan parsial isih bisa dianggo." },
          ],
        },
        {
          id: "ref-license", title: "Uji coba lan langganan",
          blocks: [
            { html: `<p>IP Poster gratis dicoba <strong>30 dina</strong> karo kabèh fitur aktif. Sawisé uji coba, regané <strong>1.99 dolar AS saben taun</strong>, ditagih liwat <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Uji coba</strong> — 30 dina, fungsionalitas jangkep.</li>
                <li><strong>Langganan</strong> — 1.99 dolar AS/taun liwat Microsoft Store. Lisènsi nutut akun Microsoft panjenengan, dadi nginstal manèh utawa pindhah menyang PC liya karo akun sing padha bakal mulihaké otomatis.</li>
                <li><strong>Sawisé kadaluwarsa</strong> — email owah-owahan IP anyar mandheg lan pangiling perpanjangan dikirim tinimbang; ngperpanjang bakal mulihaké kabèh notifikasi.</li>
                <li><strong>Status</strong> — piranti lunak mriksa status langganan liwat Microsoft Store nalika miwiti; panjenengan uga bisa ndeleng ing dialog Babagan.</li>
              </ul>` },
            { note: "info", title: "Deleng dina sing isih ing Babagan", body: "Dialog Babagan nuduhaké dina uji coba sing isih, cathetan arep kadaluwarsa, utawa status wis langganan. Sawisé kadaluwarsa, perpanjang liwat Store nganggo entri Langganan ing menu baki utawa dialog Babagan." },
            { note: "warn", title: "Atur penagihan ing Store", body: "Tuku, perpanjangan, pembatalan, lan pengembalian dana ditangani Microsoft Store. Aturan langganan lan pembayaran nutut katentuan Store." },
          ],
        },
        {
          id: "ref-faq", title: "Pemecahan masalah / FAQ",
          blocks: [
            { faq: [
              { q: "Email ora tekan", a: "Priksa server SMTP, port, lan mode keamanan, sarta mesthèkaké panjenengan nganggo tembung sandi khusus aplikasi, dudu tembung sandi mlebu. Gunakaké \"Kirim uji\" kanggo ndeleng kesalahan sing pas. Priksa uga folder spam." },
              { q: "Kode aplikasi ditolak", a: "Akèh-akèhé penyedia mbutuhaké tembung sandi khusus aplikasi (kode otorisasi) sing digawé ing setelan web penyedia. QQ lan 163 uga mbutuhaké layanan SMTP diaktifaké." },
              { q: "Deteksi IP publik gagal", a: "Kabèh sumber deteksi bisa waé ora bisa diakses. Priksa sambungan internet lan firewall panjenengan. Sumber dicoba kanthi urut; dialog Babagan nyebutaké." },
              { q: "Tulisan China rusak ing UI", a: "Proyèk dikompilasi karo /utf-8. Yèn panjenengan ngowahi lan mbangun manèh dhéwé, pertahanaké pilihan kompiler kasebut." },
              { q: "“Bukak folder data” ora gunana", a: "Program nganggo jendela folder gawan tinimbang Explorer. Yèn Explorer dhéwé rusak, miwiti manèh utawa reboot." },
              { q: "Dhaptar basa katon ora jangkep", a: "Menu tarik-mudhun basa saiki duwé bar gulir; gulir kanggo ndeleng kabèh paket. Gunakaké kothak golèk ing ndhuwur kaca iki kanggo nemokaké topik lintas basa." },
              { q: "Nampa notifikasi tanpa owah-owahan nyata", a: "Pangawasan adaptor lokal kapisah saka pangawasan IP publik. Yèn diaktifaké, owah-owahan alamat LAN/IPv6 uga micu notifikasi." },
              { q: "Konfigurasi lawas ora mbukak sawisé pindhah PC", a: "Tembung sandi diènkripsi DPAPI kanggo pangguna asli. Ketik manèh kode aplikasi ing mesin anyar; setelan liyané portabel." },
              { q: "Apa bisa ngawasi tanpa aplikasi dibukak?", a: "Ya. Aktifaké layanan pangawasan latar mburi ing Setelan; layanan mlaku minangka SYSTEM nalika boot lan ngawasi/ngirim email tanpa ana sing mlebu. Ngaktifaké mbutuhaké hak administrator (UAC)." },
              { q: "Apa sing katon nalika layanan lagi mlaku?", a: "Lencana status maca 'Layanan ngawasi' lan nyathet yèn pangawasan dipasrahaké marang layanan latar mburi; GUI mung nuduhaké status lan setelan." },
              { q: "Ing endi Babagan ing jendela utama?", a: "Bar merek ndhuwur duwé pranala teks 'Babagan' ing sisih tengen; menu baki uga duwé item Babagan." },
              { q: "Apa isih bisa dianggo sawisé uji coba kadaluwarsa?", a: "Sawisé kadaluwarsa, email owah-owahan IP anyar mandheg lan pangiling perpanjangan dikirim tinimbang. Ngperpanjang ing Microsoft Store bakal mulihaké kabèh notifikasi. Dialog Babagan nuduhaké dina sing isih lan status langganan." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Bagéan 3 · Hukum",
      items: [
        {
          id: "disclaimer", title: "Panyangkalan",
          blocks: [
            { html: `<h3>Disedhiyakaké "kaya anané"</h3>
              <p>Piranti lunak disedhiyakaké "kaya anané", tanpa jaminan tersurat utawa tersirat bab kesesuaian, keandalan, bébas kesalahan, utawa kesesuaian kanggo tujuan tartamtu.</p>
              <h3>Gunakaké kanthi résiko dhéwé</h3>
              <p>Panjenengan ngerti lan sarujuk yèn panjenengan nganggo piranti lunak kanthi résiko dhéwé. Sabisane miturut hukum, pangembang ora tanggung jawab marang kerugian langsung utawa ora langsung apa waé, kalebu nanging ora winates ing ilang data, gangguan bisnis, karusakan piranti, utawa notifikasi owah-owahan IP sing kelewatan utawa salah, sing timbul saka panggunaan utawa ora bisané nganggo piranti lunak.</p>
              <h3>Dudu kanggo peringatan produksi</h3>
              <p>Iki piranti gampang kanggo skenario IP dinamis. Aja ngandelaké minangka siji-sijiné mekanisme peringatan kanggo sistem produksi utawa sing penting kanggo safety.</p>
              <h3>Langganan</h3>
              <p>Langganan mènèhi lisènsi kanggo nganggo piranti lunak. Iki dudu komitmen bab asil pangawasan utawa kasedhiyan layanan. Penagihan, perpanjangan, lan pengembalian dana dieksekusi Microsoft Store miturut katentuan dhéwé.</p>` },
          ],
        },
        {
          id: "privacy", title: "Kabijakan privasi",
          blocks: [
            { html: `<p>Aplikasi iki mlaku sakabèhané ing komputer panjenengan dhéwé lan ora ngunggah setelan, log, utawa asil deteksi menyang server apa waé. Aplikasi mung nyambung menyang internet kanggo:</p>
              <ol>
                <li><strong>Maca IP publik</strong> — panjaluk dikirim menyang layanan panggolèkan IP kanggo njupuk alamat publik panjenengan; kaya panjaluk web liyané, layanan bisa ndeleng alamat IP panjenengan. Sumber bisa diowahi ing <code>config.json</code>.</li>
                <li><strong>Kothak layang sing panjenengan konfigurasi</strong> — email notifikasi (IP publik, info adaptor lokal) mung dikirim menyang panampa sing panjenengan tentokaké, liwat server SMTP sing panjenengan ketik.</li>
                <li><strong>Microsoft Store</strong> — komunikasi Store standar kanggo lisènsi lan penagihan langganan.</li>
              </ol>
              <p>Kabèh asil deteksi, setelan, lan log disimpen ing folder data IPPoster (bisa dibukak saka kaca Setelan). Ora ana sing diunggah menyang panggonan liya. Ora ana telemetri, analitik, utawa iklan.</p>` },
            { note: "tip", title: "Panjenengan sing ngontrol", body: "Busak folder data kanggo mbusak kabèh data lokal. Amarga ora ana sing disimpen saka adoh, mbongkar instalasi program ora ninggalaké salinan ing sisih server." },
          ],
        },
      ],
    },
  ],
};
