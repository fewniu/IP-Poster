/* IP 信使 說明文件 — 繁體中文（台灣） */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["zh-TW"] = {
  ui: {
    brand: "IP 信使",
    searchPlaceholder: "搜尋說明內容…",
    searchEmpty: "沒有相符的主題",
    tocTitle: "目錄",
    langSearchPlaceholder: "搜尋語言…",
    themeLight: "切換到淺色模式",
    themeDark: "切換到深色模式",
    onThisPage: "本頁目錄",
    prev: "上一節",
    next: "下一節",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "第一部分 · 使用指南",
      items: [
        {
          id: "intro", title: "這個軟體是做什麼的",
          blocks: [
            { html: `<p class="lead">IP 信使是一款綠色攜帶式的 Windows 小工具：依設定的時間間隔偵測本機出口的公網 IPv4 位址，一旦發生變化就自動發送郵件通知。它也可以監控每一張本機網路卡上的位址（區域網路 / IPv6）。</p>` },
            { html: `<p>它適用於家庭寬頻動態 IP、需要遠端存取（遠端桌面、NAS、SSH）以及 DDNS 等情境——這些情境通常用一個固定網域名稱指向不斷變化的位址。軟體沒有伺服器、無需註冊帳號，所有邏輯都在你的電腦本機執行。你可以選擇以一般桌面程式使用，也可以在設定裡開啟可選的「後台監測服務」，讓它在開機後、無需登入桌面即開始監測發信。</p>` },
            { note: "tip", title: "完全在你的電腦上執行", body: "軟體對外只連接兩個地方：你設定的通知郵箱，以及用於授權的 Microsoft Store。除此之外不連接任何伺服器。" },
          ],
        },
        {
          id: "install", title: "安裝與首次執行",
          blocks: [
            { html: `<p>IP 信使由「一個可執行程式 + <code>lang</code> 語言套件目錄 + 可寫入的 <code>config</code> 資料目錄」組成。取得方式有兩種：</p>
              <ul>
                <li><strong>Microsoft Store</strong>——像一般商店應用程式一樣安裝，授權由商店自動處理。</li>
                <li><strong>綠色攜帶版</strong>——把整個資料夾解壓縮到任何可寫入目錄，雙擊 <code>IPPoster.exe</code> 執行，無需安裝。</li>
              </ul>` },
            { html: `<p>首次啟動時，軟體會檢查單一執行個體、載入目前語言套件，並在約 5 秒後開始第一次偵測。第一次偵測只記錄基準值，不會發信；之後只有位址真正變化時才發信並寫入記錄（除非你開啟了「首次執行時寄送基準郵件」）。</p>` },
            { note: "warn", title: "不要放在受保護目錄", body: "如果把綠色版放到 <code>C:\\Program Files</code> 等受保護目錄，一般權限無法寫入 <code>config</code>。請放在可寫入的位置，例如 <code>D:\\Tools\\IPPoster</code>。" },
            { img: "main-monitor.png", cap: "首次執行後的「監控」頁，已顯示目前公網 IP 和本機網路卡。" },
          ],
        },
        {
          id: "quickstart", title: "快速上手（3 分鐘）",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>開啟「設定」頁</strong>，填寫 SMTP 伺服器、郵箱帳號、授權碼、寄件人與收件人。</li>
              <li><strong>點擊「測試傳送」</strong>，確認確實能收到郵件。</li>
              <li><strong>設定偵測間隔</strong>（分鐘），點擊「儲存設定」。</li>
              <li><strong>回到「監控」頁</strong>，等待第一次自動偵測。</li>
            </ol>` },
            { note: "info", title: "先建立基準值", body: "第一次成功偵測只建立基準值。只有位址真正變化時，才會新增記錄並發送郵件。" },
          ],
        },
        {
          id: "configure-mail", title: "設定通知郵箱",
          blocks: [
            { html: `<p>大多數郵箱只需選擇預設即可。選好「郵箱服務商」，伺服器位址、連接埠、加密方式會自動填好。</p>` },
            { img: "settings.png", cap: "「設定」頁：SMTP 郵件伺服器、監控設定、本機 IP 監控。" },
            { html: `<table>
              <thead><tr><th>欄位</th><th>說明</th></tr></thead>
              <tbody>
                <tr><td>郵箱服務商</td><td>預設會填好伺服器、連接埠和加密方式；選「自訂」可手動填寫。</td></tr>
                <tr><td>伺服器位址</td><td>SMTP 主機，例如 <code>smtp.qq.com</code>。</td></tr>
                <tr><td>連接埠</td><td>通常 465（SSL/TLS）或 587（STARTTLS）。</td></tr>
                <tr><td>加密方式</td><td>SSL/TLS 465、STARTTLS 587，或不加密 25。</td></tr>
                <tr><td>郵箱帳號</td><td>完整郵箱位址，例如 <code>name@qq.com</code>。</td></tr>
                <tr><td>密碼/授權碼</td><td>郵箱的「授權碼」（應用程式專用密碼），不是登入密碼。</td></tr>
                <tr><td>寄件人位址</td><td>寄件郵箱；留空時自動使用帳號位址。</td></tr>
                <tr><td>收件人位址</td><td>一個或多個收件郵箱，用分號分隔。</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "用授權碼，不要用登入密碼", body: "QQ、163、Gmail、Outlook 等大多數郵箱都需要在網頁端「設定」裡產生「授權碼」作為密碼。詳見下方「取得授權碼」。" },
          ],
        },
        {
          id: "test-mail", title: "傳送測試郵件",
          blocks: [
            { html: `<p>在「設定」頁點擊 <strong>測試傳送</strong>。軟體會即時查詢一次公網 IP、掃描一次本機網路卡，然後按與「變化通知」相同的統一格式寄一封郵件。彈出成功提示即表示 SMTP 設定正確。</p>` },
            { note: "info", title: "與真實郵件格式一致", body: "測試郵件包含目前時間、主機名稱、變化原因、公網 IP 資訊以及完整的本機網路卡清單，你可以預覽真實通知的樣貌。" },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "第二部分 · 參考手冊",
      items: [
        {
          id: "ref-monitor", title: "「監控」頁（主介面）",
          blocks: [
            { html: `<p>「監控」頁是主介面，顯示目前公網 IP、本機網路連線以及 IP 變化記錄。</p>` },
            { img: "main-monitor.png", cap: "「監控」頁。" },
            { html: `<h3>公網 IP 卡片</h3>
              <ul>
                <li><strong>目前公網 IP</strong>——最近一次偵測到的出口 IPv4 位址，右上角有狀態標籤（監控中 / 已暫停 / 偵測中 / 服務監測中）。</li>
                <li><strong>區域網路</strong>——本機主用的區域網路 IPv4，例如 <code>192.168.1.130</code>。</li>
                <li><strong>IPv6</strong>——若可用則顯示全域 IPv6 位址，否則提示僅有連結本地位址。</li>
              </ul>
              <h3>按鈕</h3>
              <ul>
                <li><strong>立即偵測</strong>——不等間隔，馬上偵測一次。</li>
                <li><strong>暫停 / 恢復監控</strong>——停止或恢復自動偵測，暫停期間計時暫停。</li>
                <li><strong>IPv6 偵測</strong>——單獨執行一次 IPv6 連通性/位址偵測。</li>
              </ul>
              <h3>狀態列</h3>
              <p>顯示最後偵測時間、下次偵測倒數計時和目前間隔，例如 <em>下次偵測：59:54（間隔 60 分鐘）</em>。若後台監測服務正在執行，會提示監測已交給服務處理。</p>
              <h3>頂部品牌列</h3>
              <p>頂部漸層橫幅右側有「關於」文字連結，按一下即可開啟「關於」對話方塊；旁邊的狀態膠囊顯示目前是否在監控。</p>` },
            { html: `<h3>本機網路連線</h3>
              <p>列出活動、可連上外網、非虛擬的網路卡：名稱、IPv4、IPv6。虛擬網路卡（VPN、Hyper-V、VMware、VirtualBox、迴圈等）會自動排除。每次偵測結果也會寫入本機網路卡日誌。</p>` },
            { html: `<h3>IP 變化記錄</h3>
              <p>每次真實變化新增一行：偵測時間、原 IP、新 IP、郵件狀態。在列上按右鍵可複製該 IP、重送該條通知，或清空全部記錄。</p>` },
          ],
        },
        {
          id: "ref-settings", title: "「設定」頁",
          blocks: [
            { img: "settings.png", cap: "「設定」頁。" },
            { html: `<h3>SMTP 郵件伺服器</h3>
              <p>內建常見服務商預設：QQ、QQ 企業郵、阿里雲企業郵、Gmail、Outlook/Microsoft 365、Yahoo、iCloud、Yandex、Fastmail、Zoho、AOL；選擇預設會自動填好伺服器、連接埠和加密方式，選「自訂」可手動填寫。欄位下方會提示目前服務商如何取得授權碼。</p>
              <h3>監控設定</h3>
              <table>
                <thead><tr><th>設定項目</th><th>說明</th></tr></thead>
                <tbody>
                  <tr><td>介面語言</td><td>介面顯示語言。<code>lang</code> 目錄下任何 <code>.ini</code> 語言套件都會出現在這裡。</td></tr>
                  <tr><td>偵測間隔（分鐘）</td><td>多久偵測一次公網 IP，預設 60。</td></tr>
                  <tr><td>連線逾時（秒）</td><td>每個偵測來源的請求逾時，最小 3，預設 10。</td></tr>
                  <tr><td>裝置名稱</td><td>標識本機的名稱，會顯示在通知郵件裡，便於區分多台電腦。</td></tr>
                  <tr><td>開機自動啟動</td><td>為目前使用者註冊開機自動啟動。</td></tr>
                  <tr><td>關閉時最小化到系統匣</td><td>關閉視窗時隱藏到通知區域，而不是結束。</td></tr>
                  <tr><td>IP 變化時彈出通知</td><td>IP 變化時彈出系統匣氣泡提示。</td></tr>
                  <tr><td>首次執行（無歷史記錄）時寄送基準郵件</td><td>還沒有歷史記錄時，寄送一封基準郵件。</td></tr>
                </tbody>
              </table>
              <h3>本機 IP 監控</h3>
              <table>
                <thead><tr><th>設定項目</th><th>說明</th></tr></thead>
                <tbody>
                  <tr><td>啟用本機 IP 變化郵件通知</td><td>本機網路卡位址變化時也寄郵件。無論是否開啟，網路卡資訊一律顯示在主介面。</td></tr>
                  <tr><td>優先公網 IPv4（非內部位址）</td><td>選擇「本機 IPv4」時，若存在公網（非 RFC1918）位址則優先使用。</td></tr>
                </tbody>
              </table>
              <h3>後台監測服務</h3>
              <p>勾選「啟用後台監測服務（開機即執行，無需登入）」後，軟體會安裝一個以系統身分（SYSTEM）執行的服務，在開機後、登入桌面之前即開始監測並發信。詳見「後台監測服務」一節。</p>` },
            { html: `<h3>按鈕</h3>
              <ul>
                <li><strong>儲存設定</strong>——驗證並寫入 <code>config\\config.json</code>。</li>
                <li><strong>測試傳送</strong>——用目前設定寄一封測試郵件（會先儲存）。</li>
                <li><strong>開啟資料目錄</strong>——用內建目錄視窗瀏覽 <code>config</code>。</li>
                <li><strong>啟用本機 IPv6</strong>——引導式開啟 IPv6，需要系統管理員權限。</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "通知郵件",
          blocks: [
            { html: `<p>所有通知——公網 IP 變化、本機網路變化、測試郵件——都採用同一種統一格式：</p>
              <ol>
                <li><strong>時間</strong>與<strong>裝置名稱</strong>（主機名稱）。</li>
                <li><strong>變化原因</strong>（公網 IP 變化 / 本機網路卡變化 / 測試）。</li>
                <li><strong>公網 IP 資訊</strong>——IPv4，以及本機的全域 IPv6 位址與前置碼（若可用）。</li>
                <li><strong>本機網路卡清單</strong>——每張活動網路卡及其 IPv4/IPv6。</li>
              </ol>` },
            { note: "info", title: "只有真實變化才發信", body: "偵測失敗或位址未變化不會發送變化郵件，失敗會記入日誌並顯示在狀態列。" },
            { note: "tip", title: "續訂提醒", body: "訂閱到期後，軟體改為發送續訂提醒郵件；續訂成功後恢復正常的 IP 變化通知。" },
          ],
        },
        {
          id: "ref-history", title: "歷史記錄與資料檔",
          blocks: [
            { html: `<table>
              <thead><tr><th>路徑</th><th>用途</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>全部設定。密碼用 Windows DPAPI 加密保存。</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP 變化歷史（預設上限 500 筆）。</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>執行日誌、偵測失敗、偵測來源錯誤。</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>結構化網路卡快照，每次偵測一筆。</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "內建資料目錄視窗（開啟資料目錄）。" },
            { note: "warn", title: "密碼與本機綁定", body: "密碼用目前使用者的 DPAPI 加密。換到另一台電腦後必須重新填寫授權碼，舊的加密值在別處無法解密。" },
          ],
        },
        {
          id: "ref-tray", title: "系統匣與選單",
          blocks: [
            { html: `<p>開啟「關閉時最小化到系統匣」後，關閉視窗會隱藏到通知區域。按一下滑鼠左鍵系統匣圖示可恢復視窗。</p>
              <p>按右鍵彈出系統匣選單。開啟選單時刻意<strong>不會</strong>把主視窗帶到前景或還原。</p>
              <ul>
                <li><strong>顯示主介面</strong>——恢復視窗。</li>
                <li><strong>立即偵測</strong>——執行一次偵測。</li>
                <li><strong>暫停 / 恢復監控</strong>——切換自動偵測。</li>
                <li><strong>開機自動啟動</strong>——勾選狀態反映目前設定。</li>
                <li><strong>使用說明</strong>——切換到內建的「說明」頁。</li>
                <li><strong>關於</strong>——版本、資料目錄、授權狀態、偵測間隔、收件人、SMTP 伺服器、偵測來源清單。</li>
                <li><strong>訂閱 / 購買……</strong>——開啟 Microsoft Store 的訂閱頁面。</li>
                <li><strong>後台監測服務</strong>——勾選表示服務正在執行，點擊可啟動 / 停止。</li>
                <li><strong>結束</strong>——完全結束程式。</li>
              </ul>` },
            { img: "tray-menu.png", cap: "系統匣右鍵選單。", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "「關於」對話方塊",
          blocks: [
            { html: `<p>「關於」對話方塊可以從兩處開啟：頂部品牌橫幅右側的「關於」文字連結，或系統匣選單 →「關於」，兩者效果相同。</p>
              <p>對話方塊顯示版本、設計/程式碼署名、資料目錄、日誌目錄、偵測間隔、已設定收件人與 SMTP 伺服器、依順序排列的 IP 偵測來源，以及目前的<strong>授權狀態</strong>（試用中 / 剩餘天數 / 即將到期 / 已訂閱 / 已到期）。偵測來源依序嘗試，第一個成功解析出 IPv4 的來源即被採用。</p>` },
            { img: "about-new.png", cap: "「關於」對話方塊，含授權狀態和偵測來源清單。", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "後台監測服務",
          blocks: [
            { html: `<p>預設情況下，軟體是一般桌面程式：需要你登入桌面並執行它才會監測。如果你希望<strong>開機即監測、無需登入桌面</strong>（例如伺服器重新啟動後還沒有人登入），可以在「設定」頁勾選「啟用後台監測服務」。</p>
              <ul>
                <li>勾選後，軟體會安裝一個以系統身分（<code>SYSTEM</code>）執行的後台服務，在開機時自動啟動。</li>
                <li>服務執行期間由「服務」負責週期偵測和發信；主介面只負責顯示和控制，狀態標籤會顯示「服務監測中」。</li>
                <li>服務停止後，主介面會自動接管監測。</li>
                <li>開啟 / 關閉服務需要系統管理員權限，會彈出 UAC 提示。</li>
              </ul>` },
            { note: "warn", title: "共用同一份設定", body: "後台服務與主介面讀取同一份 <code>config\\config.json</code>。請先在設定頁填寫並保存好 SMTP、間隔等設定，再開啟服務。" },
            { note: "info", title: "系統匣選單也可切換", body: "系統匣右鍵選單裡的「後台監測服務」項也可啟動 / 停止服務，勾選狀態表示目前是否在執行。" },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 支援",
          blocks: [
            { html: `<p>自動變化監控只針對公網 <strong>IPv4</strong> 出口。軟體也會偵測本機的全域 IPv6 位址，並顯示在主卡片和通知中。「IPv6 偵測」按鈕執行一次性偵測；「啟用本機 IPv6」會在系統管理員權限下引導開啟（自動提高權限重新啟動並回報結果）。</p>` },
            { note: "info", title: "仍需路由器支援", body: "僅在電腦上開啟 IPv6 還不夠，路由器和電信業者也必須提供 IPv6。處於電信業者 CGNAT 之後時，依然無法被外部直接連線。" },
          ],
        },
        {
          id: "ref-language", title: "語言套件",
          blocks: [
            { html: `<p>介面透過 <code>lang</code> 目錄下的 <code>.ini</code> 語言套件（<code>key=value</code>，UTF-8）完整在地化。按一下地球按鈕切換語言，選擇會儲存並立即生效。要新增語言，把新的 <code>&lt;locale&gt;.ini</code> 放進 <code>lang</code>，下次啟動即出現在清單中。</p>` },
            { note: "tip", title: "缺失鍵值自動回退", body: "語言套件缺少某個鍵值時，回退到內建英文文字（再缺則顯示鍵值名稱本身），因此不完整的翻譯也能正常使用。" },
          ],
        },
        {
          id: "ref-license", title: "試用與訂閱",
          blocks: [
            { html: `<p>IP 信使本身在 Microsoft Store <strong>免費下載</strong>；IP 變化通知功能由<strong>訂閱載項</strong>提供：<strong>每年 1.99 美元</strong>，含 <strong>1 個月免費試用</strong>，試用與扣費均由 Microsoft Store 管理。</p>
              <ul>
                <li><strong>訂閱</strong>——每年 1.99 美元，經 Microsoft Store。授權跟隨你的 Microsoft 帳號，重裝或換到另一台電腦（同一帳號）會自動恢復。</li>
                <li><strong>免費試用</strong>——1 個月，功能完整，在商店取得訂閱時自動開始。</li>
                <li><strong>到期後</strong>——不再發送新的 IP 變化郵件，改為發送續訂提醒；續訂後恢復全部通知。</li>
                <li><strong>狀態</strong>——軟體只讀取 Microsoft Store 的授權狀態，不自行計時；剩餘天數顯示在主介面橫幅和「關於」對話方塊中。</li>
              </ul>` },
            { note: "info", title: "在「關於」裡看剩餘天數", body: "「關於」對話方塊會顯示試用剩餘天數、即將到期提醒或已訂閱狀態。到期後可透過系統匣選單或「關於」裡的訂閱入口前往 Microsoft Store 續訂。" },
            { note: "warn", title: "在商店管理扣款", body: "購買、續訂、取消與退款均由 Microsoft Store 處理，訂閱與付款規則以 Microsoft Store 條款為準。" },
          ],
        },
        {
          id: "ref-faq", title: "疑難排解 / 常見問題",
          blocks: [
            { faq: [
              { q: "收不到郵件", a: "檢查 SMTP 伺服器、連接埠和加密方式，確認用的是授權碼而不是登入密碼。用「測試傳送」查看具體錯誤，也檢查一下垃圾郵件。" },
              { q: "授權碼被拒絕", a: "大多數郵箱都要在網頁端設定裡產生「授權碼」（應用程式專用密碼）。QQ、163 還需要先開啟 SMTP 服務。" },
              { q: "公網 IP 偵測失敗", a: "可能是所有偵測來源都無法連線。檢查網路連線和防火牆。偵測來源依序嘗試，清單見「關於」對話方塊。" },
              { q: "介面中文亂碼", a: "專案已啟用 /utf-8 編譯選項。若你自行修改並重新編譯，請保留該選項。" },
              { q: "點「開啟資料目錄」沒反應", a: "軟體用內建目錄視窗代替檔案總管。若檔案總管本身異常，可重新啟動它或重新啟動系統。" },
              { q: "語言清單看起來不全", a: "語言下拉式清單現在帶有捲軸，捲動即可看到全部語言套件。也可用本頁頂部搜尋框跨語言尋找主題。" },
              { q: "沒有真實變化卻收到通知", a: "本機網路卡監控與公網 IP 監控是獨立的。若已開啟，區域網路/IPv6 位址變化也會觸發通知。" },
              { q: "換電腦後舊設定打不開", a: "密碼用原使用者的 DPAPI 加密。在新機器上重新填寫授權碼即可，其餘設定可直接遷移。" },
              { q: "不開著軟體也能監測嗎", a: "可以。在設定頁開啟「後台監測服務」，它會以系統身分在開機時自動執行，無需登入桌面即可監測發信。開啟需要系統管理員權限，會彈出 UAC。" },
              { q: "服務執行時主介面顯示什麼", a: "狀態標籤會顯示「服務監測中」，並提示監測任務已交給後台服務，主介面只負責顯示與設定。" },
              { q: "主介面的「關於」在哪裡", a: "頂部品牌橫幅右側有「關於」文字連結，點擊即可開啟；系統匣選單裡也有「關於」項。" },
              { q: "試用到期後還能用嗎", a: "到期後不再發送新的 IP 變化郵件，改為發送續訂提醒。前往 Microsoft Store 續訂後即恢復全部通知。「關於」對話方塊可查看剩餘天數與訂閱狀態。" },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "第三部分 · 法律條款",
      items: [
        {
          id: "disclaimer", title: "免責聲明",
          blocks: [
            { html: `<h3>依「現況」提供</h3>
              <p>本軟體依「現況」提供，不附帶任何明示或默示的擔保，包括但不限於適銷性、可靠性、無錯誤或適用於特定用途的擔保。</p>
              <h3>風險自負</h3>
              <p>你理解並同意自行承擔使用本軟體的風險。在法律允許的最大範圍內，開發者不對因使用或無法使用本軟體而產生的任何直接或間接損失負責，包括但不限於資料遺失、業務中斷、裝置損壞，或漏報/誤報的 IP 變化通知。</p>
              <h3>非生產級告警</h3>
              <p>本軟體是面向動態 IP 情境的便利工具，請勿將其作為生產或資安關鍵系統唯一的告警手段。</p>
              <h3>訂閱</h3>
              <p>訂閱僅授予軟體使用授權，不構成對監控結果或服務可用性的承諾。扣款、續訂與退款由 Microsoft Store 依其自身條款執行。</p>` },
          ],
        },
        {
          id: "privacy", title: "隱私權政策",
          blocks: [
            { html: `<p>本軟體完全在你自己的電腦上執行，不會把設定、日誌或偵測結果上傳到任何伺服器。它只在以下情況下連線：</p>
              <ol>
                <li><strong>讀取公網 IP</strong>——向 IP 查詢服務發出請求以取得你的公網位址；與任何網頁請求一樣，服務方可看到你的 IP 位址。查詢來源可在 <code>config.json</code> 中修改。</li>
                <li><strong>你設定的通知郵箱</strong>——通知郵件（公網 IP、本機網路卡資訊）僅透過你填寫的 SMTP 伺服器寄送給你指定的收件人。</li>
                <li><strong>Microsoft Store</strong>——用於訂閱授權與扣款的標準商店通訊。</li>
              </ol>
              <p>所有偵測結果、設定和日誌都保存在 IPPoster 資料目錄（可在設定頁開啟），不會上傳到其它任何地方。軟體沒有遙測、沒有統計分析、沒有廣告。</p>` },
            { note: "tip", title: "資料由你掌控", body: "刪除資料目錄即可清除全部本機資料。由於沒有任何遠端儲存，解除安裝程式後也不會在伺服器端留下副本。" },
          ],
        },
      ],
    },
  ],
};
