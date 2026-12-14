/* IP Poster 帮助内容 — Indonesia (Indonesia)
   Struktur: teks UI + bagian dokumen. Bahasa lain hanya perlu menyediakan struktur string yang sama
   Cuplikan HTML yang diizinkan: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   Blok khusus: {img:"nama-file", cap:"keterangan", cls:"tight|narrow"} gambar; {note:"info|warn|tip|danger", title:"", body:"" } catatan
   Bagian: {id, title, blocks:[...]} Grup: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["id-ID"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Cari di bantuan…",
    searchEmpty: "Tidak ada topik yang cocok",
    tocTitle: "Daftar Isi",
    langSearchPlaceholder: "Cari bahasa…",
    themeLight: "Beralih ke mode terang",
    themeDark: "Beralih ke mode gelap",
    onThisPage: "Di halaman ini",
    prev: "Sebelumnya",
    next: "Berikutnya",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Bagian 1 · Memulai",
      items: [
        {
          id: "intro", title: "Fungsi perangkat lunak ini",
          blocks: [
            { html: `<p class="lead">IP Poster adalah alat Windows portabel yang memeriksa alamat IPv4 publik komputer ini sesuai jadwal dan mengirim email kepada Anda setiap kali alamat tersebut berubah. Alat ini juga dapat memantau alamat setiap adaptor jaringan lokal (LAN / IPv6).</p>` },
            { html: `<p>Alat ini dirancang untuk broadband rumahan dengan IP dinamis, akses jarak jauh (Remote Desktop, NAS, SSH), dan skenario DDNS di mana hostname tetap menunjuk ke alamat yang berubah. Tidak ada server dan tidak ada akun: semuanya berjalan lokal di mesin Anda. Anda dapat menggunakannya sebagai aplikasi desktop biasa, atau mengaktifkan opsi "layanan pemantauan latar belakang" di Pengaturan sehingga aplikasi mulai memantau dan mengirim email saat boot, bahkan sebelum ada yang masuk.</p>` },
            { note: "tip", title: "Berjalan sepenuhnya di PC Anda", body: "Satu-satunya koneksi keluar adalah ke kotak surat yang Anda konfigurasi dan ke Microsoft Store untuk lisensi. Tidak ada yang lain." },
          ],
        },
        {
          id: "install", title: "Instalasi dan menjalankan pertama kali",
          blocks: [
            { html: `<p>IP Poster adalah satu file yang dapat dieksekusi ditambah folder <code>lang</code> dan folder <code>config</code> yang dapat ditulis. Anda dapat mendapatkannya dengan dua cara:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — instal seperti aplikasi Store lainnya; lisensi ditangani secara otomatis.</li>
                <li><strong>Salinan portabel</strong> — ekstrak folder ke tempat yang dapat ditulis dan jalankan <code>IPPoster.exe</code>. Tidak perlu instalasi.</li>
              </ul>` },
            { html: `<p>Pada peluncuran pertama, perangkat lunak memeriksa instance tunggal, memuat paket bahasa Anda, dan mulai memantau setelah sekitar lima detik. Pemeriksaan pertama hanya mencatat baseline; tidak ada email yang dikirim sampai alamat benar-benar berubah (kecuali Anda mengaktifkan opsi email baseline).</p>` },
            { note: "warn", title: "Hindari folder yang dilindungi", body: "Jika Anda menempatkan versi portabel di bawah <code>C:\\Program Files</code> atau lokasi terlindung lainnya, pengguna biasa tidak dapat menulis ke folder <code>config</code>. Taruh di tempat yang dapat ditulis, misalnya <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Tab Monitor pada peluncuran pertama, sudah menampilkan IP publik saat ini dan adaptor lokal." },
          ],
        },
        {
          id: "quickstart", title: "Mulai cepat (3 menit)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Buka Pengaturan</strong> dan isi server SMTP, akun, kata sandi aplikasi, pengirim, dan penerima.</li>
              <li><strong>Klik “Kirim uji”</strong> untuk memastikan Anda benar-benar menerima email.</li>
              <li><strong>Atur interval pemeriksaan</strong> (menit) dan klik “Simpan”.</li>
              <li><strong>Kembali ke tab Monitor</strong> dan tunggu pemeriksaan otomatis pertama.</li>
            </ol>` },
            { note: "info", title: "Baseline dulu", body: "Pemeriksaan sukses pertama hanya menetapkan baseline. Hanya perubahan nyata yang membuat baris riwayat dan memicu email." },
          ],
        },
        {
          id: "configure-mail", title: "Konfigurasi kotak surat Anda",
          blocks: [
            { html: `<p>Sebagian besar penyedia hanya memerlukan preset. Pilih penyedia Anda, lalu server, port, dan mode keamanan diisi untuk Anda.</p>` },
            { img: "settings.png", cap: "Tab Pengaturan: server SMTP, opsi pemantauan, dan pemantauan IP lokal." },
            { html: `<table>
              <thead><tr><th>Kolom</th><th>Arti</th></tr></thead>
              <tbody>
                <tr><td>Penyedia email</td><td>Preset yang mengisi server, port, dan keamanan. Pilih “Kustom” untuk memasukkannya secara manual.</td></tr>
                <tr><td>Server</td><td>Host SMTP, mis. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>Biasanya 465 (SSL/TLS) atau 587 (STARTTLS).</td></tr>
                <tr><td>Keamanan</td><td>SSL/TLS 465, STARTTLS 587, atau tanpa enkripsi 25.</td></tr>
                <tr><td>Akun</td><td>Alamat kotak surat lengkap Anda, mis. <code>name@qq.com</code>.</td></tr>
                <tr><td>Kata sandi / kode aplikasi</td><td>Kata sandi khusus aplikasi (kode otorisasi), bukan kata sandi masuk Anda.</td></tr>
                <tr><td>Pengirim</td><td>Alamat From. Biarkan kosong untuk menggunakan alamat akun.</td></tr>
                <tr><td>Penerima</td><td>Satu atau lebih alamat, dipisahkan dengan titik koma.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Kode aplikasi, bukan kata sandi", body: "QQ, 163, Gmail, Outlook, dan sebagian besar penyedia mengharuskan kata sandi khusus aplikasi yang dibuat di pengaturan web penyedia. Lihat “Dapatkan kata sandi aplikasi” di bawah." },
          ],
        },
        {
          id: "test-mail", title: "Kirim email uji",
          blocks: [
            { html: `<p>Klik <strong>Kirim uji</strong> pada tab Pengaturan. Perangkat lunak akan melakukan pencarian IP publik nyata dan pemindaian adaptor lokal, lalu mengirim pesan dalam format terpadu yang sama yang digunakan untuk notifikasi perubahan. Dialog sukses berarti pengaturan SMTP Anda benar.</p>` },
            { note: "info", title: "Format sama dengan email asli", body: "Email uji menampilkan waktu saat ini, nama host, alasan, detail IP publik, dan daftar adaptor lokal lengkap, sehingga Anda dapat melihat pratinjau persis seperti apa notifikasi aslinya." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Bagian 2 · Referensi",
      items: [
        {
          id: "ref-monitor", title: "Tab Monitor (jendela utama)",
          blocks: [
            { html: `<p>Tab Monitor adalah layar utama. Tab ini menampilkan IP publik saat ini, adaptor jaringan lokal, dan riwayat perubahan IP.</p>` },
            { img: "main-monitor.png", cap: "Tab Monitor." },
            { html: `<h3>Kartu IP publik</h3>
              <ul>
                <li><strong>IP publik saat ini</strong> — alamat IPv4 egress yang terdeteksi terakhir, dengan lencana status (Memantau / Dijeda / Memeriksa / Pemantauan layanan).</li>
                <li><strong>Jaringan lokal</strong> — IPv4 LAN utama mesin ini, mis. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — alamat IPv6 global jika tersedia, jika tidak ada catatan bahwa hanya alamat link-local yang ditemukan.</li>
              </ul>
              <h3>Tombol</h3>
              <ul>
                <li><strong>Periksa sekarang</strong> — jalankan satu pemeriksaan segera tanpa menunggu interval.</li>
                <li><strong>Jeda / Lanjutkan</strong> — hentikan atau mulai ulang pemeriksaan otomatis; pengatur waktu ditangguhkan saat dijeda.</li>
                <li><strong>Uji IPv6</strong> — jalankan satu kali pemeriksaan konektivitas/deteksi IPv6.</li>
              </ul>
              <h3>Baris status</h3>
              <p>Menampilkan waktu pemeriksaan terakhir, hitung mundur pemeriksaan berikutnya, dan interval saat ini, mis. <em>Pemeriksaan berikutnya: 59:54 (setiap 60 menit)</em>. Jika layanan latar belakang berjalan, ditunjukkan bahwa pemantauan telah diserahkan ke layanan tersebut.</p>
              <h3>Bilah merek atas</h3>
              <p>Banner gradien atas memiliki tautan teks "Tentang" di sebelah kanan; klik untuk membuka dialog Tentang. Pil status di sebelahnya menunjukkan apakah pemantauan aktif.</p>` },
            { html: `<h3>Koneksi jaringan lokal</h3>
              <p>Tabel adaptor yang aktif, mampu internet, non-virtual: nama, IPv4, dan IPv6. Adaptor virtual (VPN, Hyper-V, VMware, VirtualBox, loopback) dikecualikan secara otomatis. Setiap hasil pemeriksaan juga ditulis ke log adaptor lokal.</p>` },
            { html: `<h3>Riwayat perubahan IP</h3>
              <p>Satu baris per perubahan nyata: waktu pemeriksaan, IP lama, IP baru, dan status email. Klik kanan pada baris untuk menyalin IP, mengirim ulang notifikasi tersebut, atau menghapus semua catatan.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Tab Pengaturan",
          blocks: [
            { img: "settings.png", cap: "Tab Pengaturan." },
            { html: `<h3>Server email SMTP</h3>
              <p>Preset bawaan: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Memilih preset akan mengisi server, port, dan keamanan; pilih "Kustom" untuk memasukkannya secara manual. Petunjuk di bawah kolom mengingatkan Anda cara mendapatkan kode aplikasi untuk penyedia yang dipilih.</p>
              <h3>Pemantauan</h3>
              <table>
                <thead><tr><th>Pengaturan</th><th>Arti</th></tr></thead>
                <tbody>
                  <tr><td>Bahasa</td><td>Bahasa antarmuka. Paket <code>.ini</code> apa pun di folder <code>lang</code> akan muncul di sini.</td></tr>
                  <tr><td>Interval pemeriksaan (menit)</td><td>Seberapa sering memeriksa IP publik. Default 60.</td></tr>
                  <tr><td>Waktu tunggu koneksi (detik)</td><td>Waktu tunggu permintaan per sumber. Minimum 3, default 10.</td></tr>
                  <tr><td>Nama perangkat</td><td>Nama untuk mesin ini, ditampilkan di email notifikasi sehingga Anda dapat membedakan beberapa PC.</td></tr>
                  <tr><td>Mulai dengan Windows</td><td>Daftarkan program untuk mulai otomatis bagi pengguna saat ini.</td></tr>
                  <tr><td>Perkecil ke baki saat ditutup</td><td>Menutup jendela menyembunyikannya ke area notifikasi alih-alih keluar.</td></tr>
                  <tr><td>Beri tahu saat IP berubah</td><td>Tampilkan balon baki saat IP berubah.</td></tr>
                  <tr><td>Kirim email baseline pada peluncuran pertama</td><td>Saat belum ada riwayat, kirim satu pesan baseline.</td></tr>
                </tbody>
              </table>
              <h3>Pemantauan IP lokal</h3>
              <table>
                <thead><tr><th>Pengaturan</th><th>Arti</th></tr></thead>
                <tbody>
                  <tr><td>Aktifkan email perubahan IP lokal</td><td>Juga kirim email saat alamat adaptor lokal berubah. Info adaptor selalu ditampilkan di layar utama terlepas dari opsi ini.</td></tr>
                  <tr><td>Utamakan IPv4 publik (non-privat)</td><td>Saat memilih "IPv4 lokal", utamakan alamat publik (non-RFC1918) jika ada.</td></tr>
                </tbody>
              </table>
              <h3>Layanan pemantauan latar belakang</h3>
              <p>Mencentang "Aktifkan layanan pemantauan latar belakang (berjalan saat startup, tanpa perlu masuk)" akan menginstal layanan yang berjalan sebagai SYSTEM dan mulai memantau/mengirim saat boot, sebelum ada yang masuk. Lihat bagian "Layanan pemantauan latar belakang".</p>` },
            { html: `<h3>Tombol</h3>
              <ul>
                <li><strong>Simpan</strong> — validasi dan tulis konfigurasi ke <code>config\\config.json</code>.</li>
                <li><strong>Kirim uji</strong> — kirim pesan uji dengan pengaturan saat ini (menyimpan dulu).</li>
                <li><strong>Buka folder data</strong> — buka penjelajah folder bawaan untuk <code>config</code>.</li>
                <li><strong>Aktifkan IPv6 lokal</strong> — mengaktifkan IPv6 dengan panduan, memerlukan hak administrator.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Email notifikasi",
          blocks: [
            { html: `<p>Semua notifikasi — perubahan IP publik, perubahan jaringan lokal, dan email uji — berbagi satu format terpadu:</p>
              <ol>
                <li><strong>Waktu</strong> dan <strong>nama perangkat</strong> (nama host).</li>
                <li><strong>Alasan perubahan</strong> (IP publik berubah / adaptor lokal berubah / uji).</li>
                <li><strong>Detail IP publik</strong> — IPv4, plus alamat dan awalan IPv6 global mesin ini jika tersedia.</li>
                <li><strong>Daftar adaptor jaringan lokal</strong> — setiap adaptor aktif dengan IPv4/IPv6-nya.</li>
              </ol>` },
            { note: "info", title: "Hanya perubahan nyata yang mengirim email", body: "Pencarian yang gagal atau alamat yang tidak berubah tidak mengirim email perubahan. Kegagalan dicatat dan ditampilkan di baris status." },
            { note: "tip", title: "Pengingat perpanjangan", body: "Setelah langganan kedaluwarsa, aplikasi mengirim pengingat perpanjangan alih-alih email perubahan IP; memperpanjang akan memulihkan notifikasi perubahan normal." },
          ],
        },
        {
          id: "ref-history", title: "Riwayat dan file data",
          blocks: [
            { html: `<table>
              <thead><tr><th>Jalur</th><th>Fungsi</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Semua pengaturan. Kata sandi dienkripsi dengan Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Riwayat perubahan IP (batas default 500 baris).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Log berjalan, kegagalan deteksi, kesalahan sumber.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Snapshot adaptor terstruktur, satu per pemeriksaan.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Jendela folder data bawaan (Buka folder data)." },
            { note: "warn", title: "Kata sandi terkait dengan komputer ini", body: "Kata sandi dienkripsi dengan DPAPI untuk pengguna saat ini. Setelah pindah ke PC lain, Anda harus memasukkan ulang kode aplikasi; nilai terenkripsi lama tidak dapat didekripsi di tempat lain." },
          ],
        },
        {
          id: "ref-tray", title: "Ikon baki dan menu",
          blocks: [
            { html: `<p>Menutup jendela (dengan "perkecil ke baki" aktif) menyembunyikannya ke area notifikasi. Klik kiri ikon baki untuk memulihkan jendela.</p>
              <p>Klik kanan membuka menu baki. Membuka menu dengan sengaja <strong>tidak</strong> menaikkan atau memulihkan jendela utama.</p>
              <ul>
                <li><strong>Tampilkan jendela utama</strong> — pulihkan jendela.</li>
                <li><strong>Periksa sekarang</strong> — jalankan satu pemeriksaan.</li>
                <li><strong>Jeda / Lanjutkan</strong> — alihkan pemeriksaan otomatis.</li>
                <li><strong>Mulai dengan Windows</strong> — status dicentang mencerminkan pengaturan saat ini.</li>
                <li><strong>Bantuan / Panduan pengguna</strong> — beralih ke tab Bantuan bawaan.</li>
                <li><strong>Tentang</strong> — versi, folder data, status lisensi, interval, penerima, server SMTP, dan daftar sumber deteksi.</li>
                <li><strong>Berlangganan / Beli…</strong> — buka halaman langganan di Microsoft Store.</li>
                <li><strong>Layanan latar belakang</strong> — dicentang berarti layanan berjalan; klik untuk memulai/menghentikan.</li>
                <li><strong>Keluar</strong> — keluar dari program sepenuhnya.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menu klik kanan baki.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Dialog Tentang",
          blocks: [
            { html: `<p>Anda dapat membuka dialog Tentang dari dua tempat: tautan teks "Tentang" di sebelah kanan bilah merek atas, atau menu baki → Tentang; keduanya melakukan hal yang sama.</p>
              <p>Dialog menampilkan versi, kredit desain dan kode, folder data, folder log, interval pemeriksaan, penerima dan server SMTP yang dikonfigurasi, daftar terurut sumber deteksi IP, dan <strong>status lisensi</strong> saat ini (uji coba / sisa hari / segera kedaluwarsa / berlangganan / kedaluwarsa). Sumber dicoba secara berurutan dan IPv4 sukses pertama yang digunakan.</p>` },
            { img: "about-new.png", cap: "Dialog Tentang dengan status lisensi dan daftar sumber deteksi.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Layanan pemantauan latar belakang",
          blocks: [
            { html: `<p>Secara default aplikasi adalah program desktop biasa: aplikasi hanya memantau saat Anda masuk dan aplikasi berjalan. Jika Anda ingin memantau tepat saat boot, tanpa ada yang masuk (misalnya, server yang reboot tanpa pengawasan), aktifkan "Aktifkan layanan pemantauan latar belakang" di Pengaturan.</p>
              <ul>
                <li>Saat diaktifkan, aplikasi menginstal layanan yang berjalan sebagai SYSTEM dan mulai otomatis saat boot.</li>
                <li>Sementara layanan berjalan, layanan melakukan pemeriksaan berkala dan mengirim email; GUI hanya menampilkan status dan pengaturan, dan lencana berbunyi "Pemantauan layanan".</li>
                <li>Saat layanan berhenti, GUI mengambil alih pemantauan secara otomatis.</li>
                <li>Mengaktifkan/menonaktifkan layanan memerlukan hak administrator (prompt UAC).</li>
              </ul>` },
            { note: "warn", title: "Berbagi satu file konfigurasi", body: "Layanan dan GUI membaca <code>config\\config.json</code> yang sama. Isi dan simpan SMTP, interval, dan pengaturan lain sebelum mengaktifkan layanan." },
            { note: "info", title: "Juga dapat dialihkan dari baki", body: "Item 'Layanan pemantauan latar belakang' di menu klik kanan baki juga memulai/menghentikan layanan; tanda centangnya menunjukkan apakah layanan berjalan." },
          ],
        },
        {
          id: "ref-ipv6", title: "Dukungan IPv6",
          blocks: [
            { html: `<p>Pemantauan perubahan otomatis hanya mencakup egress <strong>IPv4</strong> publik. Perangkat lunak juga mendeteksi alamat IPv6 global mesin dan menampilkannya di kartu utama dan dalam notifikasi. Tombol "Uji IPv6" menjalankan satu kali pemeriksaan, dan "Aktifkan IPv6 lokal" memandu Anda mengaktifkan IPv6 dengan hak administrator (ia meluncurkan ulang dengan hak ditingkatkan dan melaporkan hasilnya).</p>` },
            { note: "info", title: "Dukungan router tetap diperlukan", body: "Mengaktifkan IPv6 di PC saja tidak cukup; router/ISP Anda juga harus menyediakan IPv6. Di belakang NAT tingkat penyedia, koneksi masuk tetap tidak mungkin dilakukan." },
          ],
        },
        {
          id: "ref-language", title: "Paket bahasa",
          blocks: [
            { html: `<p>Antarmuka dilokalkan sepenuhnya melalui paket <code>.ini</code> di folder <code>lang</code> (<code>key=value</code>, UTF-8). Klik tombol globe untuk mengganti bahasa; pilihan disimpan dan langsung diterapkan. Untuk menambah bahasa, letakkan file <code>&lt;locale&gt;.ini</code> baru ke dalam <code>lang</code>; file itu muncul di daftar pada peluncuran berikutnya.</p>` },
            { note: "tip", title: "Kunci yang hilang akan fallback", body: "Jika paket kehilangan kunci, perangkat lunak kembali ke teks bahasa Inggris bawaan (atau menampilkan kunci itu sendiri), jadi terjemahan parsial tetap berfungsi." },
          ],
        },
        {
          id: "ref-license", title: "Uji coba dan langganan",
          blocks: [
            { html: `<p>IP Poster gratis untuk dicoba selama <strong>30 hari</strong> dengan semua fitur aktif. Setelah uji coba, biayanya <strong>US$1.99 per tahun</strong>, ditagih melalui <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Uji coba</strong> — 30 hari, fungsionalitas penuh.</li>
                <li><strong>Langganan</strong> — US$1.99/tahun melalui Microsoft Store. Lisensi mengikuti akun Microsoft Anda, jadi menginstal ulang atau pindah ke PC lain dengan akun yang sama akan memulihkannya secara otomatis.</li>
                <li><strong>Setelah kedaluwarsa</strong> — email perubahan IP baru berhenti dan pengingat perpanjangan dikirim sebagai gantinya; memperpanjang akan memulihkan semua notifikasi.</li>
                <li><strong>Status</strong> — perangkat lunak memeriksa status langganan melalui Microsoft Store saat memulai; Anda juga dapat melihatnya di dialog Tentang.</li>
              </ul>` },
            { note: "info", title: "Lihat sisa hari di Tentang", body: "Dialog Tentang menampilkan sisa hari uji coba, pemberitahuan segera kedaluwarsa, atau status berlangganan. Setelah kedaluwarsa, perpanjang melalui Store menggunakan entri Berlangganan di menu baki atau dialog Tentang." },
            { note: "warn", title: "Kelola penagihan di Store", body: "Pembelian, perpanjangan, pembatalan, dan pengembalian dana ditangani oleh Microsoft Store. Aturan langganan dan pembayaran mengikuti ketentuan Store." },
          ],
        },
        {
          id: "ref-faq", title: "Pemecahan masalah / FAQ",
          blocks: [
            { faq: [
              { q: "Email tidak kunjung tiba", a: "Periksa server SMTP, port, dan mode keamanan, serta pastikan Anda menggunakan kata sandi khusus aplikasi, bukan kata sandi masuk Anda. Gunakan \"Kirim uji\" untuk melihat kesalahan yang tepat. Periksa juga folder spam." },
              { q: "Kode aplikasi ditolak", a: "Sebagian besar penyedia mengharuskan kata sandi khusus aplikasi (kode otorisasi) yang dibuat di pengaturan web penyedia. QQ dan 163 juga mengharuskan layanan SMTP diaktifkan." },
              { q: "Deteksi IP publik gagal", a: "Semua sumber deteksi mungkin tidak dapat diakses. Periksa koneksi internet dan firewall Anda. Sumber dicoba secara berurutan; dialog Tentang mencantumkannya." },
              { q: "Tulisan China rusak di UI", a: "Proyek dikompilasi dengan /utf-8. Jika Anda mengubah dan membangun ulang sendiri, pertahankan opsi kompiler itu." },
              { q: "“Buka folder data” tidak berfungsi", a: "Program menggunakan jendela folder bawaan alih-alih Explorer. Jika Explorer sendiri rusak, mulai ulang atau reboot." },
              { q: "Daftar bahasa terlihat tidak lengkap", a: "Menu tarik-turun bahasa kini memiliki bilah gulir; gulir untuk melihat semua paket. Gunakan kotak pencarian di bagian atas halaman ini untuk menemukan topik lintas bahasa." },
              { q: "Mendapat notifikasi tanpa perubahan nyata", a: "Pemantauan adaptor lokal terpisah dari pemantauan IP publik. Jika diaktifkan, perubahan alamat LAN/IPv6 juga memicu notifikasi." },
              { q: "Konfigurasi lama tidak terbuka setelah pindah PC", a: "Kata sandi dienkripsi DPAPI untuk pengguna asli. Masukkan ulang kode aplikasi di mesin baru; pengaturan lainnya portabel." },
              { q: "Bisakah memantau tanpa aplikasi terbuka?", a: "Ya. Aktifkan layanan pemantauan latar belakang di Pengaturan; layanan berjalan sebagai SYSTEM saat boot dan memantau/mengirim email tanpa ada yang masuk. Mengaktifkannya memerlukan hak administrator (UAC)." },
              { q: "Apa yang tampil saat layanan berjalan?", a: "Lencana status berbunyi 'Pemantauan layanan' dan menandakan bahwa pemantauan diserahkan ke layanan latar belakang; GUI hanya menampilkan status dan pengaturan." },
              { q: "Di mana Tentang di jendela utama?", a: "Bilah merek atas memiliki tautan teks 'Tentang' di sebelah kanan; menu baki juga memiliki item Tentang." },
              { q: "Bisakah saya tetap menggunakannya setelah uji coba berakhir?", a: "Setelah kedaluwarsa, email perubahan IP baru berhenti dan pengingat perpanjangan dikirim sebagai gantinya. Memperpanjang di Microsoft Store memulihkan semua notifikasi. Dialog Tentang menampilkan sisa hari dan status langganan." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Bagian 3 · Hukum",
      items: [
        {
          id: "disclaimer", title: "Pernyataan penyangkalan",
          blocks: [
            { html: `<h3>Disediakan "sebagaimana adanya"</h3>
              <p>Perangkat lunak disediakan "sebagaimana adanya", tanpa jaminan tersurat maupun tersirat apa pun tentang kesesuaian, keandalan, bebas kesalahan, atau kesesuaian untuk tujuan tertentu.</p>
              <h3>Gunakan dengan risiko Anda sendiri</h3>
              <p>Anda memahami dan menyetujui bahwa Anda menggunakan perangkat lunak dengan risiko Anda sendiri. Sejauh batas maksimal yang diizinkan hukum, pengembang tidak bertanggung jawab atas kerugian langsung atau tidak langsung apa pun, termasuk namun tidak terbatas pada kehilangan data, gangguan bisnis, kerusakan perangkat, atau notifikasi perubahan IP yang terlewat atau salah, yang timbul dari penggunaan atau ketidakmampuan menggunakan perangkat lunak.</p>
              <h3>Bukan untuk peringatan produksi</h3>
              <p>Ini adalah alat kemudahan untuk skenario IP dinamis. Jangan mengandalkannya sebagai satu-satunya mekanisme peringatan untuk sistem produksi atau yang penting bagi keselamatan.</p>
              <h3>Langganan</h3>
              <p>Langganan memberikan lisensi untuk menggunakan perangkat lunak. Ini bukan komitmen tentang hasil pemantauan atau ketersediaan layanan. Penagihan, perpanjangan, dan pengembalian dana dieksekusi oleh Microsoft Store berdasarkan ketentuannya sendiri.</p>` },
          ],
        },
        {
          id: "privacy", title: "Kebijakan privasi",
          blocks: [
            { html: `<p>Aplikasi ini berjalan sepenuhnya di komputer Anda sendiri dan tidak mengunggah pengaturan, log, atau hasil deteksi ke server mana pun. Aplikasi hanya terhubung ke internet untuk:</p>
              <ol>
                <li><strong>Membaca IP publik</strong> — permintaan dikirim ke layanan pencarian IP untuk memperoleh alamat publik Anda; seperti permintaan web pada umumnya, layanan dapat melihat alamat IP Anda. Sumber dapat diubah di <code>config.json</code>.</li>
                <li><strong>Kotak surat yang Anda konfigurasi</strong> — email notifikasi (IP publik, info adaptor lokal) hanya dikirim ke penerima yang Anda tentukan, melalui server SMTP yang Anda masukkan.</li>
                <li><strong>Microsoft Store</strong> — komunikasi Store standar untuk lisensi dan penagihan langganan.</li>
              </ol>
              <p>Semua hasil deteksi, pengaturan, dan log disimpan di folder data IPPoster (dapat dibuka dari halaman Pengaturan). Tidak ada yang diunggah ke tempat lain. Tidak ada telemetri, analitik, atau iklan.</p>` },
            { note: "tip", title: "Anda yang mengontrol", body: "Hapus folder data untuk menghapus semua data lokal. Karena tidak ada yang disimpan dari jarak jauh, menghapus instalasi program tidak meninggalkan salinan di sisi server." },
          ],
        },
      ],
    },
  ],
};
