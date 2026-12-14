/* IP Poster Yardım İçeriği — Türkçe (Türkiye)
   Yapı: UI metinleri + dokümantasyon bölümleri. Diğer diller aynı yapıda dizeler sağlar.
   HTML parçaları: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   Özel bloklar: {img:"dosya", cap:"açıklama", cls:"tight|narrow"} görsel; {note:"info|warn|tip|danger", title:"", body:"" } ipucu
   Bölüm: {id, title, blocks:[...]} Grup: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["tr-TR"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Yardımda ara…",
    searchEmpty: "Eşleşen konu yok",
    tocTitle: "İçindekiler",
    langSearchPlaceholder: "Dil ara…",
    themeLight: "Açık moda geç",
    themeDark: "Koyu moda geç",
    onThisPage: "Bu sayfada",
    prev: "Önceki",
    next: "Sonraki",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Bölüm 1 · Başlarken",
      items: [
        {
          id: "intro", title: "Bu yazılım ne yapar",
          blocks: [
            { html: `<p class="lead">IP Poster, bu bilgisayarın genel IPv4 adresini belirli aralıklarla kontrol eden ve adres her değiştiğinde size e-posta gönderen taşınabilir bir Windows aracıdır. Ayrıca her yerel ağ bağdaştırıcısının (LAN / IPv6) adreslerini de izleyebilir.</p>` },
            { html: `<p>Dinamik IP'li ev geniş bantı, uzaktan erişim (Uzak Masaüstü, NAS, SSH) ve sabit bir ana bilgisayar adının değişen bir adrese işaret ettiği DDNS senaryoları için tasarlanmıştır. Sunucu veya hesap yoktur: her şey makinenizde yerel olarak çalışır. Yazılımı normal bir masaüstü uygulaması olarak kullanabilir veya Ayarlar'daki isteğe bağlı “arka plan izleme hizmetini” etkinleştirebilirsiniz; böylece sistem açılışında, henüz kimse oturum açmamışken izlemeye ve mail göndermeye başlar.</p>` },
            { note: "tip", title: "Tamamen bilgisayarınızda çalışır", body: "Tek giden bağlantılar, yapılandırdığınız posta kutusuna ve lisanslama için Microsoft Store'a yapılanlardır. Başka hiçbir şey." },
          ],
        },
        {
          id: "install", title: "Kurulum ve ilk çalıştırma",
          blocks: [
            { html: `<p>IP Poster tek bir çalıştırılabilir dosya ile birlikte bir <code>lang</code> klasörü ve yazılabilir bir <code>config</code> klasöründen oluşur. Onu iki şekilde edinebilirsiniz:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — diğer Store uygulamaları gibi kurun; lisanslama otomatik olarak yapılır.</li>
                <li><strong>Taşınabilir kopya</strong> — klasörü yazılabilir herhangi bir yere çıkarın ve <code>IPPoster.exe</code> dosyasını çalıştırın. Kurulum gerekmez.</li>
              </ul>` },
            { html: `<p>İlk açılışta yazılım tek örnek olup olmadığını kontrol eder, dil paketinizi yükler ve yaklaşık beş saniye sonra izlemeye başlar. İlk kontrol yalnızca bir temel çizgi kaydeder; adres gerçekten değişene kadar e-posta gönderilmez (temel çizgi e-postası seçeneğini etkinleştirmediğiniz sürece).</p>` },
            { note: "warn", title: "Korunan klasörlerden kaçının", body: "Taşınabilir sürümü <code>C:\\Program Files</code> altına veya başka bir korumalı konuma koyarsanız, normal bir kullanıcı <code>config</code> klasörüne yazamaz. Örneğin <code>D:\\Tools\\IPPoster</code> gibi yazılabilir bir yere koyun." },
            { img: "main-monitor.png", cap: "İlk çalıştırmada İzleme sekmesi; geçerli genel IP'yi ve yerel bağdaştırıcıları zaten gösteriyor." },
          ],
        },
        {
          id: "quickstart", title: "Hızlı başlangıç (3 dakika)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Ayarlar'ı açın</strong> ve SMTP sunucusu, hesap, uygulama parolası, gönderen ve alıcıları doldurun.</li>
              <li><strong>“Test gönder”e tıklayın</strong> ve gerçekten mail aldığınızı doğrulayın.</li>
              <li><strong>Kontrol aralığını</strong> (dakika) belirleyin ve “Kaydet”e tıklayın.</li>
              <li><strong>İzleme sekmesine dönün</strong> ve ilk otomatik kontrolü bekleyin.</li>
            </ol>` },
            { note: "info", title: "Önce temel çizgi", body: "İlk başarılı kontrol yalnızca temel çizgiyi belirler. Yalnızca gerçek değişiklikler bir geçmiş satırı oluşturur ve e-posta tetikler." },
          ],
        },
        {
          id: "configure-mail", title: "Posta kutunuzu yapılandırın",
          blocks: [
            { html: `<p>Çoğu sağlayıcı için yalnızca hazır ayar yeterlidir. Sağlayıcınızı seçin; sunucu, bağlantı noktası ve güvenlik modu sizin için doldurulur.</p>` },
            { img: "settings.png", cap: "Ayarlar sekmesi: SMTP sunucusu, izleme seçenekleri ve yerel IP izleme." },
            { html: `<table>
              <thead><tr><th>Alan</th><th>Anlam</th></tr></thead>
              <tbody>
                <tr><td>Mail sağlayıcısı</td><td>Sunucu, bağlantı noktası ve güvenliği dolduran bir hazır ayar. Elle girmek için “Özel”i seçin.</td></tr>
                <tr><td>Sunucu</td><td>SMTP ana bilgisayarı, örn. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Bağlantı noktası</td><td>Genellikle 465 (SSL/TLS) veya 587 (STARTTLS).</td></tr>
                <tr><td>Güvenlik</td><td>SSL/TLS 465, STARTTLS 587 veya şifrelenmemiş 25.</td></tr>
                <tr><td>Hesap</td><td>Tam posta kutusu adresiniz, örn. <code>name@qq.com</code>.</td></tr>
                <tr><td>Parola / uygulama kodu</td><td>Uygulamaya özel parola (yetkilendirme kodu), oturum açma parolanız değil.</td></tr>
                <tr><td>Gönderen</td><td>Kimden adresi. Hesap adresini kullanmak için boş bırakın.</td></tr>
                <tr><td>Alıcılar</td><td>Noktalı virgülle ayrılmış bir veya daha fazla adres.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Parola değil uygulama kodları", body: "QQ, 163, Gmail, Outlook ve çoğu sağlayıcı, sağlayıcının web ayarlarında oluşturulan uygulamaya özel bir parola gerektirir. Aşağıdaki “Uygulama parolası alma” bölümüne bakın." },
          ],
        },
        {
          id: "test-mail", title: "Test e-postası gönderin",
          blocks: [
            { html: `<p>Ayarlar sekmesinde <strong>Test gönder</strong>e tıklayın. Yazılım gerçek bir genel IP sorgulaması ve yerel bağdaştırıcı taraması yapar, ardından değişiklik bildirimleri için kullanılan aynı birleşik biçimde bir ileti gönderir. Bir başarı iletişim kutusu, SMTP ayarlarınızın doğru olduğu anlamına gelir.</p>` },
            { note: "info", title: "Gerçek mail ile aynı biçim", body: "Test maili geçerli saati, ana bilgisayar adını, nedeni, genel IP ayrıntılarını ve tam yerel bağdaştırıcı listesini gösterir; böylece gerçek bir bildirimin tam olarak nasıl göründüğünü önizleyebilirsiniz." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Bölüm 2 · Referans",
      items: [
        {
          id: "ref-monitor", title: "İzleme sekmesi (ana pencere)",
          blocks: [
            { html: `<p>İzleme sekmesi ana ekrandır. Geçerli genel IP'yi, yerel ağ bağdaştırıcılarını ve IP değişikliği geçmişini gösterir.</p>` },
            { img: "main-monitor.png", cap: "İzleme sekmesi." },
            { html: `<h3>Genel IP kartı</h3>
              <ul>
                <li><strong>Geçerli genel IP</strong> — son algılanan çıkış IPv4 adresi, bir durum rozetiyle (İzleniyor / Duraklatıldı / Kontrol ediliyor / Hizmet izliyor).</li>
                <li><strong>Yerel ağ</strong> — bu makinenin birincil LAN IPv4 adresi, örn. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — mevcutsa genel IPv6 adresi, aksi halde yalnızca bir bağlantı-yerel adres bulunduğuna dair not.</li>
              </ul>
              <h3>Düğmeler</h3>
              <ul>
                <li><strong>Şimdi kontrol et</strong> — aralığı beklemeden hemen bir kontrol çalıştırır.</li>
                <li><strong>Duraklat / Sürdür</strong> — otomatik kontrolleri durdurur veya yeniden başlatır; duraklatılırken zamanlayıcı askıya alınır.</li>
                <li><strong>IPv6 testi</strong> — tek seferlik IPv6 bağlantı/algılama kontrolü çalıştırır.</li>
              </ul>
              <h3>Durum satırı</h3>
              <p>Son kontrol zamanını, sonraki kontrol geri sayımını ve geçerli aralığı gösterir, örn. <em>Sonraki kontrol: 59:54 (her 60 dk)</em>. Arka plan hizmeti çalışıyorsa, satır izlemenin hizmete devredildiğini belirtir.</p>
              <h3>Üst marka çubuğu</h3>
              <p>Üstteki gradyan şeritte sağ tarafta “Hakkında” metin bağlantısı vardır; Hakkında iletişim kutusunu açmak için tıklayın. Yanındaki durum göstergesi izlemenin etkin olup olmadığını gösterir.</p>` },
            { html: `<h3>Yerel ağ bağlantıları</h3>
              <p>Etkin, internet yetenekli, sanal olmayan bağdaştırıcıların tablosu: ad, IPv4 ve IPv6. Sanal bağdaştırıcılar (VPN, Hyper-V, VMware, VirtualBox, loopback) otomatik olarak hariç tutulur. Her kontrol sonucu ayrıca yerel bağdaştırıcı günlüğüne yazılır.</p>` },
            { html: `<h3>IP değişikliği geçmişi</h3>
              <p>Gerçek her değişiklik için bir satır: kontrol zamanı, eski IP, yeni IP ve mail durumu. Bir satıra sağ tıklayarak IP'yi kopyalayın, bildirimi yeniden gönderin veya tüm kayıtları temizleyin.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Ayarlar sekmesi",
          blocks: [
            { img: "settings.png", cap: "Ayarlar sekmesi." },
            { html: `<h3>SMTP mail sunucusu</h3>
              <p>Yerleşik hazır ayarlar: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Bir hazır ayar seçildiğinde sunucu, bağlantı noktası ve güvenlik doldurulur; elle girmek için “Özel”i seçin. Alanların altındaki bir ipucu, seçili sağlayıcı için uygulama kodunu nasıl alacağınızı hatırlatır.</p>
              <h3>İzleme</h3>
              <table>
                <thead><tr><th>Ayar</th><th>Anlam</th></tr></thead>
                <tbody>
                  <tr><td>Dil</td><td>Arayüz dili. <code>lang</code> klasöründeki her <code>.ini</code> paketi burada görünür.</td></tr>
                  <tr><td>Kontrol aralığı (dakika)</td><td>Genel IP'nin ne sıklıkta kontrol edileceği. Varsayılan 60.</td></tr>
                  <tr><td>Bağlantı zaman aşımı (saniye)</td><td>Kaynak başına istek zaman aşımı. Minimum 3, varsayılan 10.</td></tr>
                  <tr><td>Cihaz adı</td><td>Bu makine için bir ad; birden fazla bilgisayarı ayırt etmek için bildirim e-postalarında gösterilir.</td></tr>
                  <tr><td>Windows ile başlat</td><td>Programı geçerli kullanıcı için otomatik başlatmaya kaydeder.</td></tr>
                  <tr><td>Kapatınca tepsiye küçült</td><td>Pencereyi kapatmak çıkış yapmak yerine onu bildirim alanına gizler.</td></tr>
                  <tr><td>IP değişiminde bildir</td><td>IP değiştiğinde bir tepsi balonu gösterir.</td></tr>
                  <tr><td>İlk çalıştırmada temel mail gönder</td><td>Henüz geçmiş yokken bir temel ileti gönderir.</td></tr>
                </tbody>
              </table>
              <h3>Yerel IP izleme</h3>
              <table>
                <thead><tr><th>Ayar</th><th>Anlam</th></tr></thead>
                <tbody>
                  <tr><td>Yerel IP değişim e-postasını etkinleştir</td><td>Yerel bir bağdaştırıcı adresi değiştiğinde de e-posta gönderir. Bağdaştırıcı bilgisi bu seçenekten bağımsız olarak ana ekranda her zaman gösterilir.</td></tr>
                  <tr><td>Genel IPv4'ü tercih et (özel olmayan)</td><td>“Yerel IPv4” seçilirken, varsa genel (RFC1918 olmayan) bir adresi tercih eder.</td></tr>
                </tbody>
              </table>
              <h3>Arka plan izleme hizmeti</h3>
              <p>“Arka plan izleme hizmetini etkinleştir (başlangıçta çalışır, oturum açma gerekmez)” seçeneğini işaretlemek, SYSTEM olarak çalışan ve sistem açılışında, henüz kimse oturum açmamışken izlemeyi ve mail göndermeyi başlatan bir hizmet kurar. “Arka plan izleme hizmeti” bölümüne bakın.</p>` },
            { html: `<h3>Düğmeler</h3>
              <ul>
                <li><strong>Kaydet</strong> — yapılandırmayı doğrular ve <code>config\\config.json</code> dosyasına yazar.</li>
                <li><strong>Test gönder</strong> — geçerli ayarlarla bir test iletisi gönderir (önce kaydeder).</li>
                <li><strong>Veri klasörünü aç</strong> — <code>config</code> için yerleşik klasör gezginini açar.</li>
                <li><strong>Yerel IPv6'yı etkinleştir</strong> — rehberli IPv6 etkinleştirme, yönetici hakları gerektirir.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Bildirim e-postası",
          blocks: [
            { html: `<p>Tüm bildirimler — genel IP değişimi, yerel ağ değişimi ve test maili — tek bir birleşik biçimi paylaşır:</p>
              <ol>
                <li><strong>Zaman</strong> ve <strong>cihaz adı</strong> (ana bilgisayar adı).</li>
                <li><strong>Değişiklik nedeni</strong> (genel IP değişti / yerel bağdaştırıcı değişti / test).</li>
                <li><strong>Genel IP ayrıntıları</strong> — IPv4 ve bu makinenin genel IPv6 adresi ile öneki, mevcutsa.</li>
                <li><strong>Yerel ağ bağdaştırıcı listesi</strong> — IPv4/IPv6'sıyla birlikte etkin her bağdaştırıcı.</li>
              </ol>` },
            { note: "info", title: "Yalnızca gerçek değişiklikler mail gönderir", body: "Başarısız bir sorgulama veya değişmeyen bir adres değişiklik e-postası göndermez. Hatalar bunun yerine günlüğe kaydedilir ve durum satırında gösterilir." },
            { note: "tip", title: "Yenileme hatırlatması", body: "Abonelik süresi dolduktan sonra uygulama, IP değişikliği mailleri yerine yenileme hatırlatması gönderir; yenileme, normal değişiklik bildirimlerini geri getirir." },
          ],
        },
        {
          id: "ref-history", title: "Geçmiş ve veri dosyaları",
          blocks: [
            { html: `<table>
              <thead><tr><th>Yol</th><th>Amaç</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Tüm ayarlar. Parolalar Windows DPAPI ile şifrelenir.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP değişikliği geçmişi (varsayılan sınır 500 satır).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Çalışma günlüğü, algılama hataları, kaynak hataları.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Kontrol başına bir tane olmak üzere yapılandırılmış bağdaştırıcı anlık görüntüleri.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Yerleşik veri klasörü penceresi (Veri klasörünü aç)." },
            { note: "warn", title: "Parola bu bilgisayara bağlıdır", body: "Parolalar geçerli kullanıcı için DPAPI ile şifrelenir. Başka bir bilgisayara geçtikten sonra uygulama kodunu yeniden girmeniz gerekir; eski şifrelenmiş değer başka yerde çözülemez." },
          ],
        },
        {
          id: "ref-tray", title: "Tepsi simgesi ve menü",
          blocks: [
            { html: `<p>Pencereyi kapatmak (“kapatınca tepsiye küçült” açıkken) onu bildirim alanına gizler. Pencereyi geri getirmek için tepsi simgesine sol tıklayın.</p>
              <p>Sağ tıklama tepsi menüsünü açar. Menüyü açmak, ana pencereyi bilinçli olarak <strong>ön plana çıkarmaz</strong> veya geri yüklemez.</p>
              <ul>
                <li><strong>Ana pencereyi göster</strong> — pencereyi geri yükler.</li>
                <li><strong>Şimdi kontrol et</strong> — bir kontrol çalıştırır.</li>
                <li><strong>Duraklat / Sürdür</strong> — otomatik kontrolü değiştirir.</li>
                <li><strong>Windows ile başlat</strong> — işaretli durum geçerli ayarı yansıtır.</li>
                <li><strong>Yardım / Kullanım kılavuzu</strong> — yerleşik Yardım sekmesine geçer.</li>
                <li><strong>Hakkında</strong> — sürüm, veri klasörü, lisans durumu, aralık, alıcılar, SMTP sunucusu ve algılama kaynağı listesi.</li>
                <li><strong>Abone ol / Satın al…</strong> — Microsoft Store'da abonelik sayfasını açar.</li>
                <li><strong>Arka plan hizmeti</strong> — işaretli olması hizmetin çalıştığı anlamına gelir; başlatmak/durdurmak için tıklayın.</li>
                <li><strong>Çıkış</strong> — programı tamamen kapatır.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Tepsi sağ tıklama menüsü.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Hakkında iletişim kutusu",
          blocks: [
            { html: `<p>Hakkında iletişim kutusunu iki yerden açabilirsiniz: üstteki marka şeridinin sağındaki “Hakkında” metin bağlantısı veya tepsi menüsü → Hakkında; ikisi de aynı işi yapar.</p>
              <p>İletişim kutusu sürümü, tasarım ve kod katkılarını, veri klasörünü, günlük klasörünü, kontrol aralığını, yapılandırılan alıcıları ve SMTP sunucusunu, IP algılama kaynaklarının sıralı listesini ve geçerli <strong>lisans durumunu</strong> (deneme / kalan gün / yakında sona eriyor / abonelik etkin / süresi doldu) gösterir. Kaynaklar sırayla denenir ve ilk başarılı IPv4 kullanılır.</p>` },
            { img: "about-new.png", cap: "Lisans durumu ve algılama kaynağı listesiyle Hakkında iletişim kutusu.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Arka plan izleme hizmeti",
          blocks: [
            { html: `<p>Varsayılan olarak uygulama normal bir masaüstü programıdır: yalnızca oturum açtığınızda ve program çalışırken izler. Sistem açılışında, hiç kimse oturum açmadan izlemesini istiyorsanız (örneğin, gözetimsiz yeniden başlatılan bir sunucu), Ayarlar'da “Arka plan izleme hizmetini etkinleştir” seçeneğini açın.</p>
              <ul>
                <li>Etkinleştirildiğinde uygulama, SYSTEM olarak çalışan ve sistem açılışında otomatik başlayan bir hizmet kurar.</li>
                <li>Hizmet çalışırken düzenli kontrolleri ve mail göndermeyi o yapar; arayüz yalnızca durumu ve ayarları gösterir, rozet ise “Hizmet izliyor” yazar.</li>
                <li>Hizmet durduğunda arayüz izlemeyi otomatik olarak devralır.</li>
                <li>Hizmeti etkinleştirmek/devre dışı bırakmak yönetici hakları (UAC istemi) gerektirir.</li>
              </ul>` },
            { note: "warn", title: "Tek yapılandırma dosyasını paylaşır", body: "Hizmet ve arayüz aynı <code>config\\config.json</code> dosyasını okur. Hizmeti etkinleştirmeden önce SMTP, aralık ve diğer ayarları doldurup kaydedin." },
            { note: "info", title: "Tepsiden de değiştirilebilir", body: "Tepsi sağ tıklama menüsündeki “Arka plan izleme hizmeti” öğesi de hizmeti başlatır/durdurur; işaretli olması çalıştığını gösterir." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 desteği",
          blocks: [
            { html: `<p>Otomatik değişiklik izleme yalnızca genel <strong>IPv4</strong> çıkışını kapsar. Yazılım ayrıca makinenin genel IPv6 adresini algılar ve onu ana kartta ve bildirimlerde gösterir. “IPv6 testi” düğmesi tek seferlik bir kontrol çalıştırır ve “Yerel IPv6'yı etkinleştir” yönetici haklarıyla IPv6 etkinleştirmede size rehberlik eder (yükseltilmiş olarak yeniden başlatır ve sonucu bildirir).</p>` },
            { note: "info", title: "Yönlendirici desteği hâlâ gerekli", body: "Yalnızca bilgisayarda IPv6'yı etkinleştirmek yeterli değildir; yönlendiricinizin/ISS'nizin de IPv6 sağlaması gerekir. Carrier-grade NAT arkasında gelen bağlantılar imkânsız kalır." },
          ],
        },
        {
          id: "ref-language", title: "Dil paketleri",
          blocks: [
            { html: `<p>Arayüz tamamen <code>lang</code> klasöründeki (<code>key=value</code>, UTF-8) <code>.ini</code> paketleri aracılığıyla yerelleştirilir. Dil değiştirmek için küre düğmesine tıklayın; seçim kaydedilir ve hemen uygulanır. Dil eklemek için <code>lang</code> klasörüne yeni bir <code>&lt;locale&gt;.ini</code> dosyası bırakın; bir sonraki açılışta listede görünür.</p>` },
            { note: "tip", title: "Eksik anahtarlar geri düşer", body: "Bir pakette bir anahtar eksikse, yazılım yerleşik İngilizce metne geri döner (veya anahtarın kendisini gösterir); böylece kısmi bir çeviri de çalışır." },
          ],
        },
        {
          id: "ref-license", title: "Deneme ve abonelik",
          blocks: [
            { html: `<p>IP Poster tüm özellikler etkin biçimde <strong>30 gün</strong> ücretsiz denenebilir. Deneme süresinden sonra <strong>yılda 1.99 ABD Doları</strong> tutarındadır ve <strong>Microsoft Store</strong> üzerinden faturalandırılır.</p>
              <ul>
                <li><strong>Deneme</strong> — 30 gün, tam işlevsellik.</li>
                <li><strong>Abonelik</strong> — Microsoft Store üzerinden yılda 1.99 ABD Doları. Lisanslama Microsoft hesabınızı takip eder; bu nedenle yeniden kurulum veya aynı hesapla başka bir bilgisayara geçiş onu otomatik olarak geri yükler.</li>
                <li><strong>Süre dolduktan sonra</strong> — yeni IP değişikliği mailleri durur ve yerine yenileme hatırlatması gönderilir; yenileme tüm bildirimleri geri getirir.</li>
                <li><strong>Durum</strong> — yazılım, başlangıçta Microsoft Store üzerinden abonelik durumunu kontrol eder; bunu Hakkında iletişim kutusunda da görebilirsiniz.</li>
              </ul>` },
            { note: "info", title: "Kalan günleri Hakkında'da görün", body: "Hakkında iletişim kutusu deneme süresinin kalan günlerini, yakında sona ereceğine dair bildirimi veya abonelik durumunu gösterir. Süre dolduktan sonra tepsi menüsündeki veya Hakkında iletişim kutusundaki abonelik öğesini kullanarak Store üzerinden yenileyin." },
            { note: "warn", title: "Faturalandırmayı Store'da yönetin", body: "Satın alma, yenileme, iptal ve iadeler Microsoft Store tarafından yönetilir. Abonelik ve ödeme kuralları Store koşullarını izler." },
          ],
        },
        {
          id: "ref-faq", title: "Sorun giderme / SSS",
          blocks: [
            { faq: [
              { q: "E-posta gelmiyor", a: "SMTP sunucusunu, bağlantı noktasını ve güvenlik modunu kontrol edin; oturum açma parolanızı değil, uygulamaya özel bir parola kullandığınızdan emin olun. Tam hatayı görmek için “Test gönder”i kullanın. Ayrıca spam klasörünü kontrol edin." },
              { q: "Uygulama kodu reddedildi", a: "Çoğu sağlayıcı, sağlayıcının web ayarlarında oluşturulan uygulamaya özel bir parola (yetkilendirme kodu) gerektirir. QQ ve 163 ayrıca SMTP hizmetinin etkin olmasını gerektirir." },
              { q: "Genel IP algılama başarısız oluyor", a: "Tüm algılama kaynaklarına erişilemiyor olabilir. İnternet bağlantınızı ve güvenlik duvarınızı kontrol edin. Kaynaklar sırayla denenir; Hakkında iletişim kutusu onları listeler." },
              { q: "Arayüzde bozuk Çince karakterler", a: "Proje /utf-8 ile derlenmiştir. Kendiniz değiştirip yeniden derlerseniz o derleyici seçeneğini koruyun." },
              { q: "“Veri klasörünü aç” hiçbir şey yapmıyor", a: "Program Explorer yerine yerleşik bir klasör penceresi kullanır. Explorer'ın kendisi bozuksa yeniden başlatın veya yeniden başlatın." },
              { q: "Dil listesi eksik görünüyor", a: "Dil açılır menüsünde artık bir kaydırma çubuğu var; tüm paketleri görmek için kaydırın. Konuları diller arasında bulmak için bu sayfanın üstündeki arama kutusunu kullanın." },
              { q: "Gerçek bir değişiklik olmadan bildirim geldi", a: "Yerel bağdaştırıcı izleme, genel IP izlemeden ayrıdır. Etkinse, LAN/IPv6 adresindeki bir değişiklik de bildirim tetikler." },
              { q: "Bilgisayar değiştirdikten sonra eski yapılandırma açılmıyor", a: "Parolalar orijinal kullanıcı için DPAPI ile şifrelenir. Yeni makinede uygulama kodunu yeniden girin; ayarların geri kalanı taşınabilirdir." },
              { q: "Uygulama açık olmadan izleme yapılabilir mi?", a: "Evet. Ayarlar'da arka plan izleme hizmetini etkinleştirin; sistem açılışında SYSTEM olarak çalışır ve kimse oturum açmadan izleme/mail gönderimi yapar. Etkinleştirme yönetici hakları (UAC) gerektirir." },
              { q: "Hizmet çalışırken ne görünür?", a: "Durum rozeti “Hizmet izliyor” yazar ve izlemenin arka plan hizmetine devredildiğini belirtir; arayüz yalnızca durumu ve ayarları gösterir." },
              { q: "Ana pencerede Hakkında nerede?", a: "Üst marka şeridinin sağında “Hakkında” metin bağlantısı vardır; tepsi menüsünde de Hakkında öğesi bulunur." },
              { q: "Deneme süresi dolduktan sonra da kullanabilir miyim?", a: "Süre dolduktan sonra yeni IP değişikliği mailleri durur ve yerine yenileme hatırlatması gönderilir. Microsoft Store'da yenileme yapmak tüm bildirimleri geri getirir. Hakkında iletişim kutusu kalan günleri ve abonelik durumunu gösterir." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Bölüm 3 · Yasal",
      items: [
        {
          id: "disclaimer", title: "Sorumluluk reddi",
          blocks: [
            { html: `<h3>“Olduğu gibi” sağlanır</h3>
              <p>Yazılım, belirli bir amaca uygunluk, güvenilirlik, hatasızlık veya uygunluk konusunda açık veya zımni hiçbir garanti olmaksızın “olduğu gibi” sağlanır.</p>
              <h3>Kendi riskinizle kullanın</h3>
              <p>Yazılımı kendi riskinizle kullandığınızı anlıyor ve kabul ediyorsunuz. Yasaların izin verdiği azami ölçüde, geliştirici, yazılımın kullanımından veya kullanılamamasından kaynaklanan veri kaybı, iş kesintisi, cihaz hasarı veya kaçırılan ya da yanlış IP değişikliği bildirimleri dahil ancak bunlarla sınırlı olmamak üzere hiçbir doğrudan veya dolaylı kayıptan sorumlu değildir.</p>
              <h3>Üretim uyarıları için değildir</h3>
              <p>Bu, dinamik IP senaryoları için bir kolaylık aracıdır. Üretim veya güvenlik açısından kritik sistemler için tek uyarı mekanizması olarak ona güvenmeyin.</p>
              <h3>Abonelik</h3>
              <p>Bir abonelik, yazılımı kullanma lisansı verir. İzleme sonuçları veya hizmet kullanılabilirliği konusunda bir taahhüt değildir. Faturalandırma, yenileme ve iadeler Microsoft Store tarafından kendi koşulları altında yürütülür.</p>` },
          ],
        },
        {
          id: "privacy", title: "Gizlilik politikası",
          blocks: [
            { html: `<p>Bu uygulama tamamen kendi bilgisayarınızda çalışır ve hiçbir sunucuya ayar, günlük veya algılama sonucu yüklemez. İnternete yalnızca şunlar için bağlanır:</p>
              <ol>
                <li><strong>Genel IP'nizi okuma</strong> — genel adresinizi almak için IP sorgu hizmetlerine istekler gönderilir; her web isteğinde olduğu gibi hizmet IP adresinizi görebilir. Kaynaklar <code>config.json</code> içinde değiştirilebilir.</li>
                <li><strong>Yapılandırdığınız posta kutusu</strong> — bildirim e-postaları (genel IP, yerel bağdaştırıcı bilgisi) yalnızca girdiğiniz SMTP sunucusu üzerinden belirttiğiniz alıcılara gönderilir.</li>
                <li><strong>Microsoft Store</strong> — aboneliğin lisanslanması ve faturalandırılması için standart Store iletişimi.</li>
              </ol>
              <p>Tüm algılama sonuçları, ayarlar ve günlükler IPPoster veri klasöründe (Ayarlar sayfasından açılabilir) saklanır. Başka hiçbir yere yüklenmez. Telemetri, analitik veya reklam yoktur.</p>` },
            { note: "tip", title: "Kontrol sizde", body: "Tüm yerel verileri kaldırmak için veri klasörünü silin. Hiçbir şey uzaktan saklanmadığı için, programın kaldırılması sunucu tarafında hiçbir kopya bırakmaz." },
          ],
        },
      ],
    },
  ],
};
