/* IP Poster 帮助内容 — Tiếng Việt (Việt Nam)
   Cấu trúc: văn bản UI + các phần tài liệu. Ngôn ngữ khác chỉ cần cung cấp cấu trúc chuỗi giống nhau
   Đoạn HTML được phép: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   Khối đặc biệt: {img:"tên_tệp", cap:"chú thích", cls:"tight|narrow"} hình; {note:"info|warn|tip|danger", title:"", body:"" } ghi chú
   Mục: {id, title, blocks:[...]} Nhóm: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["vi-VN"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Tìm kiếm trợ giúp…",
    searchEmpty: "Không có chủ đề khớp",
    tocTitle: "Mục lục",
    langSearchPlaceholder: "Tìm ngôn ngữ…",
    themeLight: "Chuyển sang chế độ sáng",
    themeDark: "Chuyển sang chế độ tối",
    onThisPage: "Trên trang này",
    prev: "Trước",
    next: "Sau",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Phần 1 · Bắt đầu",
      items: [
        {
          id: "intro", title: "Phần mềm này làm gì",
          blocks: [
            { html: `<p class="lead">IP Poster là một công cụ Windows di động, kiểm tra địa chỉ IPv4 công khai của máy tính này theo lịch trình và gửi email cho bạn mỗi khi địa chỉ đó thay đổi. Nó cũng có thể giám sát địa chỉ của mọi bộ điều hợp mạng cục bộ (LAN / IPv6).</p>` },
            { html: `<p>Nó được thiết kế cho băng thông rộng gia đình có IP động, truy cập từ xa (Remote Desktop, NAS, SSH) và các kịch bản DDNS nơi một tên máy chủ cố định trỏ tới một địa chỉ thay đổi. Không có máy chủ và không tài khoản: mọi thứ chạy cục bộ trên máy của bạn. Bạn có thể dùng nó như một ứng dụng máy tính bàn bình thường, hoặc bật "dịch vụ giám sát nền" tùy chọn trong Cài đặt để nó bắt đầu giám sát và gửi thư khi khởi động, ngay cả trước khi bất kỳ ai đăng nhập.</p>` },
            { note: "tip", title: "Chạy hoàn toàn trên máy tính của bạn", body: "Các kết nối ra duy nhất là tới hộp thư bạn cấu hình và tới Microsoft Store để cấp phép. Không có gì khác." },
          ],
        },
        {
          id: "install", title: "Cài đặt và chạy lần đầu",
          blocks: [
            { html: `<p>IP Poster là một tệp thực thi duy nhất cộng với một thư mục <code>lang</code> và một thư mục <code>config</code> có thể ghi. Bạn có thể lấy nó theo hai cách:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — cài đặt như bất kỳ ứng dụng Store nào khác; việc cấp phép được xử lý tự động.</li>
                <li><strong>Bản di động</strong> — giải nén thư mục vào nơi có thể ghi và chạy <code>IPPoster.exe</code>. Không cần cài đặt.</li>
              </ul>` },
            { html: `<p>Khi khởi chạy lần đầu, phần mềm kiểm tra một thực thể duy nhất, tải gói ngôn ngữ của bạn và bắt đầu giám sát sau khoảng năm giây. Lần kiểm tra đầu chỉ ghi lại một đường cơ sở; không gửi email cho đến khi địa chỉ thực sự thay đổi (trừ khi bạn bật tùy chọn email đường cơ sở).</p>` },
            { note: "warn", title: "Tránh các thư mục được bảo vệ", body: "Nếu bạn đặt bản di động dưới <code>C:\\Program Files</code> hoặc vị trí được bảo vệ khác, người dùng thường không thể ghi vào thư mục <code>config</code>. Hãy đặt ở nơi có thể ghi, ví dụ <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Thẻ Giám sát ở lần chạy đầu, đã hiển thị IP công khai hiện tại và các bộ điều hợp cục bộ." },
          ],
        },
        {
          id: "quickstart", title: "Bắt đầu nhanh (3 phút)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Mở Cài đặt</strong> và điền máy chủ SMTP, tài khoản, mật khẩu ứng dụng, người gửi và người nhận.</li>
              <li><strong>Bấm “Gửi thử”</strong> để xác nhận bạn thực sự nhận được thư.</li>
              <li><strong>Đặt khoảng thời gian kiểm tra</strong> (phút) và bấm “Lưu”.</li>
              <li><strong>Quay lại thẻ Giám sát</strong> và chờ lần kiểm tra tự động đầu tiên.</li>
            </ol>` },
            { note: "info", title: "Đường cơ sở trước tiên", body: "Lần kiểm tra thành công đầu chỉ đặt đường cơ sở. Chỉ những thay đổi thực sự mới tạo một dòng lịch sử và kích hoạt email." },
          ],
        },
        {
          id: "configure-mail", title: "Cấu hình hộp thư của bạn",
          blocks: [
            { html: `<p>Hầu hết nhà cung cấp chỉ cần cấu hình mặc định. Chọn nhà cung cấp của bạn, máy chủ, cổng và chế độ bảo mật sẽ được điền tự động.</p>` },
            { img: "settings.png", cap: "Thẻ Cài đặt: máy chủ SMTP, tùy chọn giám sát và giám sát IP cục bộ." },
            { html: `<table>
              <thead><tr><th>Trường</th><th>Ý nghĩa</th></tr></thead>
              <tbody>
                <tr><td>Nhà cung cấp thư</td><td>Cấu hình mặc định điền máy chủ, cổng và bảo mật. Chọn “Tùy chỉnh” để nhập thủ công.</td></tr>
                <tr><td>Máy chủ</td><td>Máy chủ SMTP, ví dụ <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Cổng</td><td>Thường là 465 (SSL/TLS) hoặc 587 (STARTTLS).</td></tr>
                <tr><td>Bảo mật</td><td>SSL/TLS 465, STARTTLS 587 hoặc không mã hóa 25.</td></tr>
                <tr><td>Tài khoản</td><td>Địa chỉ hộp thư đầy đủ của bạn, ví dụ <code>name@qq.com</code>.</td></tr>
                <tr><td>Mật khẩu / mã ứng dụng</td><td>Mật khẩu dành riêng cho ứng dụng (mã ủy quyền), không phải mật khẩu đăng nhập của bạn.</td></tr>
                <tr><td>Người gửi</td><td>Địa chỉ From. Để trống để dùng địa chỉ tài khoản.</td></tr>
                <tr><td>Người nhận</td><td>Một hoặc nhiều địa chỉ, phân tách bằng dấu chấm phẩy.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Mã ứng dụng, không phải mật khẩu", body: "QQ, 163, Gmail, Outlook và hầu hết nhà cung cấp yêu cầu mật khẩu dành riêng cho ứng dụng được tạo trong cài đặt web của nhà cung cấp. Xem “Lấy mã ứng dụng” bên dưới." },
          ],
        },
        {
          id: "test-mail", title: "Gửi email thử",
          blocks: [
            { html: `<p>Bấm <strong>Gửi thử</strong> trên thẻ Cài đặt. Phần mềm sẽ thực hiện tra cứu IP công khai thực và quét bộ điều hợp cục bộ, sau đó gửi một tin nhắn theo cùng định dạng hợp nhất dùng cho các thông báo thay đổi. Một hộp thoại thành công có nghĩa là cài đặt SMTP của bạn đúng.</p>` },
            { note: "info", title: "Cùng định dạng như thư thật", body: "Thư thử hiển thị thời gian hiện tại, tên máy, lý do, chi tiết IP công khai và danh sách bộ điều hợp cục bộ đầy đủ, để bạn xem trước chính xác thông báo thật trông như thế nào." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Phần 2 · Tài liệu tham khảo",
      items: [
        {
          id: "ref-monitor", title: "Thẻ Giám sát (cửa sổ chính)",
          blocks: [
            { html: `<p>Thẻ Giám sát là màn hình chính. Nó hiển thị IP công khai hiện tại, các bộ điều hợp mạng cục bộ và lịch sử thay đổi IP.</p>` },
            { img: "main-monitor.png", cap: "Thẻ Giám sát." },
            { html: `<h3>Thẻ IP công khai</h3>
              <ul>
                <li><strong>IP công khai hiện tại</strong> — địa chỉ IPv4 ra ngoài phát hiện gần nhất, kèm huy hiệu trạng thái (Đang giám sát / Tạm dừng / Đang kiểm tra / Giám sát dịch vụ).</li>
                <li><strong>Mạng cục bộ</strong> — IPv4 LAN chính của máy này, ví dụ <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — địa chỉ IPv6 toàn cầu nếu có, nếu không là ghi chú rằng chỉ tìm thấy địa chỉ link-local.</li>
              </ul>
              <h3>Các nút</h3>
              <ul>
                <li><strong>Kiểm tra ngay</strong> — chạy một lần kiểm tra ngay lập tức mà không đợi khoảng thời gian.</li>
                <li><strong>Tạm dừng / Tiếp tục</strong> — dừng hoặc khởi động lại kiểm tra tự động; bộ đếm thời gian bị tạm ngưng khi dừng.</li>
                <li><strong>Kiểm tra IPv6</strong> — chạy một lần kiểm tra kết nối/phát hiện IPv6.</li>
              </ul>
              <h3>Dòng trạng thái</h3>
              <p>Hiển thị thời gian kiểm tra gần nhất, đếm ngược đến lần kiểm tra tiếp theo và khoảng thời gian hiện tại, ví dụ <em>Kiểm tra tiếp theo: 59:54 (mỗi 60 phút)</em>. Nếu dịch vụ nền đang chạy, nó ghi chú rằng việc giám sát đã được chuyển giao cho dịch vụ.</p>
              <h3>Thanh thương hiệu phía trên</h3>
              <p>Dải gradient phía trên có một liên kết văn bản "Giới thiệu" ở bên phải; bấm vào nó để mở hộp thoại Giới thiệu. Viên trạng thái bên cạnh nó hiển thị xem việc giám sát có đang hoạt động hay không.</p>` },
            { html: `<h3>Các kết nối mạng cục bộ</h3>
              <p>Một bảng các bộ điều hợp đang hoạt động, có khả năng kết nối internet, không ảo: tên, IPv4 và IPv6. Các bộ điều hợp ảo (VPN, Hyper-V, VMware, VirtualBox, loopback) được loại trừ tự động. Mỗi kết quả kiểm tra cũng được ghi vào nhật ký bộ điều hợp cục bộ.</p>` },
            { html: `<h3>Lịch sử thay đổi IP</h3>
              <p>Một dòng cho mỗi thay đổi thực: thời gian kiểm tra, IP cũ, IP mới và trạng thái thư. Bấm chuột phải vào một dòng để sao chép IP, gửi lại thông báo đó hoặc xóa mọi bản ghi.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Thẻ Cài đặt",
          blocks: [
            { img: "settings.png", cap: "Thẻ Cài đặt." },
            { html: `<h3>Máy chủ thư SMTP</h3>
              <p>Các cấu hình mặc định tích hợp: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Chọn một cấu hình mặc định sẽ điền máy chủ, cổng và bảo mật; chọn "Tùy chỉnh" để nhập thủ công. Một gợi ý dưới các trường nhắc bạn cách lấy mã ứng dụng cho nhà cung cấp đã chọn.</p>
              <h3>Giám sát</h3>
              <table>
                <thead><tr><th>Cài đặt</th><th>Ý nghĩa</th></tr></thead>
                <tbody>
                  <tr><td>Ngôn ngữ</td><td>Ngôn ngữ giao diện. Bất kỳ gói <code>.ini</code> nào trong thư mục <code>lang</code> sẽ xuất hiện ở đây.</td></tr>
                  <tr><td>Khoảng thời gian kiểm tra (phút)</td><td>Mức thường xuyên kiểm tra IP công khai. Mặc định 60.</td></tr>
                  <tr><td>Thời gian chờ kết nối (giây)</td><td>Thời gian chờ yêu cầu cho mỗi nguồn. Tối thiểu 3, mặc định 10.</td></tr>
                  <tr><td>Tên thiết bị</td><td>Một tên cho máy này, hiển thị trong các email thông báo để bạn phân biệt được nhiều máy tính.</td></tr>
                  <tr><td>Khởi động cùng Windows</td><td>Đăng ký chương trình tự khởi động cho người dùng hiện tại.</td></tr>
                  <tr><td>Thu nhỏ vào khay khi đóng</td><td>Đóng cửa sổ sẽ ẩn nó vào vùng thông báo thay vì thoát.</td></tr>
                  <tr><td>Thông báo khi IP thay đổi</td><td>Hiển thị bong bóng khay khi IP thay đổi.</td></tr>
                  <tr><td>Gửi thư đường cơ sở khi chạy lần đầu</td><td>Khi chưa có lịch sử, gửi một thông điệp đường cơ sở.</td></tr>
                </tbody>
              </table>
              <h3>Giám sát IP cục bộ</h3>
              <table>
                <thead><tr><th>Cài đặt</th><th>Ý nghĩa</th></tr></thead>
                <tbody>
                  <tr><td>Bật email khi IP cục bộ thay đổi</td><td>Cũng gửi email khi địa chỉ bộ điều hợp cục bộ thay đổi. Thông tin bộ điều hợp luôn được hiển thị trên màn hình chính bất kể tùy chọn này.</td></tr>
                  <tr><td>Ưu tiên IPv4 công khai (không riêng tư)</td><td>Khi chọn "IPv4 cục bộ", ưu tiên địa chỉ công khai (không thuộc RFC1918) nếu có.</td></tr>
                </tbody>
              </table>
              <h3>Dịch vụ giám sát nền</h3>
              <p>Chọn "Bật dịch vụ giám sát nền (chạy khi khởi động, không cần đăng nhập)" sẽ cài đặt một dịch vụ chạy với tư cách SYSTEM và bắt đầu giám sát/gửi thư khi khởi động, trước khi bất kỳ ai đăng nhập. Xem phần "Dịch vụ giám sát nền".</p>` },
            { html: `<h3>Các nút</h3>
              <ul>
                <li><strong>Lưu</strong> — xác thực và ghi cấu hình vào <code>config\\config.json</code>.</li>
                <li><strong>Gửi thử</strong> — gửi thông điệp thử với cài đặt hiện tại (lưu trước).</li>
                <li><strong>Mở thư mục dữ liệu</strong> — mở trình duyệt thư mục tích hợp cho <code>config</code>.</li>
                <li><strong>Bật IPv6 cục bộ</strong> — bật IPv6 có hướng dẫn, yêu cầu quyền quản trị viên.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Email thông báo",
          blocks: [
            { html: `<p>Mọi thông báo — thay đổi IP công khai, thay đổi mạng cục bộ và thư thử — dùng chung một định dạng hợp nhất:</p>
              <ol>
                <li><strong>Thời gian</strong> và <strong>tên thiết bị</strong> (tên máy).</li>
                <li><strong>Lý do thay đổi</strong> (IP công khai thay đổi / bộ điều hợp cục bộ thay đổi / thử).</li>
                <li><strong>Chi tiết IP công khai</strong> — IPv4, cộng với địa chỉ IPv6 toàn cầu và tiền tố của máy này nếu có.</li>
                <li><strong>Danh sách bộ điều hợp mạng cục bộ</strong> — mọi bộ điều hợp đang hoạt động với IPv4/IPv6 của nó.</li>
              </ol>` },
            { note: "info", title: "Chỉ thay đổi thực mới gửi thư", body: "Một lần tra cứu thất bại hoặc địa chỉ không thay đổi không gửi email thay đổi. Các lỗi được ghi nhật ký và hiển thị trong dòng trạng thái." },
            { note: "tip", title: "Nhắc gia hạn", body: "Sau khi đăng ký hết hạn, ứng dụng gửi một lời nhắc gia hạn thay vì thư IP thay đổi; gia hạn sẽ khôi phục các thông báo thay đổi bình thường." },
          ],
        },
        {
          id: "ref-history", title: "Lịch sử và các tệp dữ liệu",
          blocks: [
            { html: `<table>
              <thead><tr><th>Đường dẫn</th><th>Mục đích</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Mọi cài đặt. Mật khẩu được mã hóa bằng Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Lịch sử thay đổi IP (giới hạn mặc định 500 dòng).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Nhật ký chạy, lỗi phát hiện, lỗi nguồn.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Ảnh chụp bộ điều hợp có cấu trúc, một cái mỗi lần kiểm tra.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Cửa sổ thư mục dữ liệu tích hợp (Mở thư mục dữ liệu)." },
            { note: "warn", title: "Mật khẩu gắn với máy tính này", body: "Mật khẩu được mã hóa bằng DPAPI cho người dùng hiện tại. Sau khi chuyển sang máy tính khác, bạn phải nhập lại mã ứng dụng; giá trị mã hóa cũ không thể giải mã ở nơi khác." },
          ],
        },
        {
          id: "ref-tray", title: "Biểu tượng khay và menu",
          blocks: [
            { html: `<p>Đóng cửa sổ (khi bật "thu nhỏ vào khay") sẽ ẩn nó vào vùng thông báo. Bấm chuột trái vào biểu tượng khay để khôi phục cửa sổ.</p>
              <p>Bấm chuột phải mở menu khay. Việc mở menu cố ý <strong>không</strong> nâng hoặc khôi phục cửa sổ chính.</p>
              <ul>
                <li><strong>Hiển thị cửa sổ chính</strong> — khôi phục cửa sổ.</li>
                <li><strong>Kiểm tra ngay</strong> — chạy một lần kiểm tra.</li>
                <li><strong>Tạm dừng / Tiếp tục</strong> — bật/tắt kiểm tra tự động.</li>
                <li><strong>Khởi động cùng Windows</strong> — trạng thái được đánh dấu phản ánh cài đặt hiện tại.</li>
                <li><strong>Trợ giúp / Hướng dẫn người dùng</strong> — chuyển sang thẻ Trợ giúp tích hợp.</li>
                <li><strong>Giới thiệu</strong> — phiên bản, thư mục dữ liệu, trạng thái giấy phép, khoảng thời gian, người nhận, máy chủ SMTP và danh sách nguồn phát hiện.</li>
                <li><strong>Đăng ký / Mua…</strong> — mở trang đăng ký trong Microsoft Store.</li>
                <li><strong>Dịch vụ nền</strong> — được đánh dấu nghĩa là dịch vụ đang chạy; bấm để bắt đầu/dừng.</li>
                <li><strong>Thoát</strong> — thoát chương trình hoàn toàn.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Menu bấm chuột phải của khay.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Hộp thoại Giới thiệu",
          blocks: [
            { html: `<p>Bạn có thể mở hộp thoại Giới thiệu từ hai nơi: liên kết văn bản "Giới thiệu" ở bên phải của thanh thương hiệu phía trên, hoặc menu khay → Giới thiệu; cả hai đều làm như nhau.</p>
              <p>Hộp thoại hiển thị phiên bản, ghi nhận thiết kế và mã, thư mục dữ liệu, thư mục nhật ký, khoảng thời gian kiểm tra, người nhận và máy chủ SMTP đã cấu hình, danh sách được sắp xếp các nguồn phát hiện IP và <strong>trạng thái giấy phép</strong> hiện tại (dùng thử / số ngày còn lại / sắp hết hạn / đã đăng ký / đã hết hạn). Các nguồn được thử theo thứ tự và IPv4 thành công đầu tiên sẽ được dùng.</p>` },
            { img: "about-new.png", cap: "Hộp thoại Giới thiệu với trạng thái giấy phép và danh sách nguồn phát hiện.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Dịch vụ giám sát nền",
          blocks: [
            { html: `<p>Theo mặc định, ứng dụng là một chương trình máy tính bàn bình thường: nó chỉ giám sát khi bạn đã đăng nhập và nó đang chạy. Nếu bạn muốn nó giám sát ngay khi khởi động, mà không có ai đăng nhập (ví dụ một máy chủ khởi động lại không người trông), hãy bật "Bật dịch vụ giám sát nền" trong Cài đặt.</p>
              <ul>
                <li>Khi được bật, ứng dụng cài đặt một dịch vụ chạy với tư cách SYSTEM và tự động khởi động khi khởi động máy.</li>
                <li>Trong khi dịch vụ chạy, dịch vụ thực hiện các lần kiểm tra định kỳ và gửi thư; giao diện đồ họa chỉ hiển thị trạng thái và cài đặt, và huy hiệu ghi "Giám sát dịch vụ".</li>
                <li>Khi dịch vụ dừng, giao diện đồ họa tự động tiếp nhận việc giám sát.</li>
                <li>Bật/tắt dịch vụ yêu cầu quyền quản trị viên (lời nhắc UAC).</li>
              </ul>` },
            { note: "warn", title: "Dùng chung một tệp cấu hình", body: "Dịch vụ và giao diện đồ họa đọc cùng một <code>config\\config.json</code>. Hãy điền và lưu SMTP, khoảng thời gian và các cài đặt khác trước khi bật dịch vụ." },
            { note: "info", title: "Bật/tắt từ khay luôn được", body: "Mục 'Dịch vụ giám sát nền' trong menu bấm chuột phải của khay cũng bắt đầu/dừng dịch vụ; dấu chọn của nó hiển thị xem nó có đang chạy hay không." },
          ],
        },
        {
          id: "ref-ipv6", title: "Hỗ trợ IPv6",
          blocks: [
            { html: `<p>Giám sát thay đổi tự động chỉ bao phủ lưu lượng ra <strong>IPv4</strong> công khai. Phần mềm cũng phát hiện địa chỉ IPv6 toàn cầu của máy và hiển thị nó trên thẻ chính và trong thông báo. Nút “Kiểm tra IPv6” chạy một lần kiểm tra, và “Bật IPv6 cục bộ” hướng dẫn bạn bật IPv6 với quyền quản trị viên (nó khởi động lại với đặc quyền nâng cao và báo cáo kết quả).</p>` },
            { note: "info", title: "Vẫn cần hỗ trợ từ bộ định tuyến", body: "Bật IPv6 trên máy tính là chưa đủ; bộ định tuyến/ISP của bạn cũng phải cung cấp IPv6. Đằng sau NAT cấp nhà cung cấp, các kết nối vào vẫn không thể thực hiện được." },
          ],
        },
        {
          id: "ref-language", title: "Các gói ngôn ngữ",
          blocks: [
            { html: `<p>Giao diện được bản địa hóa hoàn toàn qua các gói <code>.ini</code> trong thư mục <code>lang</code> (<code>key=value</code>, UTF-8). Bấm nút quả địa cầu để chuyển ngôn ngữ; lựa chọn được lưu và áp dụng ngay lập tức. Để thêm một ngôn ngữ, thả một tệp <code>&lt;locale&gt;.ini</code> mới vào <code>lang</code>; nó xuất hiện trong danh sách ở lần khởi chạy tiếp theo.</p>` },
            { note: "tip", title: "Các khóa thiếu sẽ dự phòng", body: "Nếu một gói thiếu một khóa, phần mềm dự phòng về văn bản tiếng Anh tích hợp (hoặc hiển thị chính khóa đó), vì vậy bản dịch một phần vẫn hoạt động." },
          ],
        },
        {
          id: "ref-license", title: "Dùng thử và đăng ký",
          blocks: [
            { html: `<p>IP Poster được dùng thử miễn phí <strong>30 ngày</strong> với mọi tính năng được bật. Sau thời gian dùng thử là <strong>1.99 đô la Mỹ mỗi năm</strong>, thanh toán qua <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Dùng thử</strong> — 30 ngày, đầy đủ chức năng.</li>
                <li><strong>Đăng ký</strong> — 1.99 đô la Mỹ/năm qua Microsoft Store. Cấp phép theo tài khoản Microsoft của bạn, vì vậy cài đặt lại hoặc chuyển sang máy tính khác với cùng tài khoản sẽ tự động khôi phục.</li>
                <li><strong>Sau khi hết hạn</strong> — các email IP thay đổi mới dừng lại và một lời nhắc gia hạn được gửi thay thế; gia hạn sẽ khôi phục mọi thông báo.</li>
                <li><strong>Trạng thái</strong> — phần mềm kiểm tra trạng thái đăng ký qua Microsoft Store khi khởi động; bạn cũng có thể xem nó trong hộp thoại Giới thiệu.</li>
              </ul>` },
            { note: "info", title: "Xem số ngày còn lại trong Giới thiệu", body: "Hộp thoại Giới thiệu hiển thị số ngày dùng thử còn lại, thông báo sắp hết hạn hoặc trạng thái đã đăng ký. Sau khi hết hạn, hãy gia hạn qua Store bằng mục Đăng ký trong menu khay hoặc hộp thoại Giới thiệu." },
            { note: "warn", title: "Quản lý thanh toán trong Store", body: "Việc mua, gia hạn, hủy và hoàn tiền do Microsoft Store xử lý. Quy tắc đăng ký và thanh toán tuân theo điều khoản của Store." },
          ],
        },
        {
          id: "ref-faq", title: "Khắc phục sự cố / Câu hỏi thường gặp",
          blocks: [
            { faq: [
              { q: "Không có email đến", a: "Kiểm tra máy chủ SMTP, cổng và chế độ bảo mật, đồng thời đảm bảo bạn đang dùng mật khẩu dành riêng cho ứng dụng chứ không phải mật khẩu đăng nhập. Dùng “Gửi thử” để xem lỗi chính xác. Cũng kiểm tra thư mục spam." },
              { q: "Mã ứng dụng bị từ chối", a: "Hầu hết nhà cung cấp yêu cầu mật khẩu dành riêng cho ứng dụng (mã ủy quyền) được tạo trong cài đặt web của nhà cung cấp. QQ và 163 cũng yêu cầu dịch vụ SMTP được bật." },
              { q: "Phát hiện IP công khai thất bại", a: "Mọi nguồn phát hiện có thể không truy cập được. Kiểm tra kết nối internet và tường lửa của bạn. Các nguồn được thử theo thứ tự; hộp thoại Giới thiệu liệt kê chúng." },
              { q: "Chữ Trung bị lỗi hiển thị", a: "Dự án được biên dịch với /utf-8. Nếu bạn tự sửa đổi và biên dịch lại, hãy giữ tùy chọn trình biên dịch đó." },
              { q: "“Mở thư mục dữ liệu” không làm gì cả", a: "Chương trình dùng cửa sổ thư mục tích hợp thay vì Explorer. Nếu chính Explorer bị hỏng, hãy khởi động lại nó hoặc khởi động lại máy." },
              { q: "Danh sách ngôn ngữ trông không đầy đủ", a: "Danh sách thả xuống ngôn ngữ hiện có thanh cuộn; cuộn để xem mọi gói. Dùng hộp tìm kiếm ở đầu trang này để tìm chủ đề qua các ngôn ngữ." },
              { q: "Nhận được thông báo mà không có thay đổi thực", a: "Giám sát bộ điều hợp cục bộ tách biệt với giám sát IP công khai. Nếu được bật, sự thay đổi địa chỉ LAN/IPv6 cũng kích hoạt thông báo." },
              { q: "Cấu hình cũ không mở được sau khi đổi máy", a: "Mật khẩu được mã hóa DPAPI cho người dùng gốc. Nhập lại mã ứng dụng trên máy mới; phần còn lại của cài đặt là di động." },
              { q: "Nó có thể giám sát mà không cần mở ứng dụng không?", a: "Có. Bật dịch vụ giám sát nền trong Cài đặt; nó chạy với tư cách SYSTEM khi khởi động và giám sát/gửi thư mà không cần ai đăng nhập. Việc bật yêu cầu quyền quản trị viên (UAC)." },
              { q: "Điều gì hiển thị khi dịch vụ đang chạy?", a: "Huy hiệu trạng thái ghi 'Giám sát dịch vụ' và ghi chú rằng việc giám sát được chuyển cho dịch vụ nền; giao diện đồ họa chỉ hiển thị trạng thái và cài đặt." },
              { q: "Giới thiệu ở đâu trong cửa sổ chính?", a: "Thanh thương hiệu phía trên có một liên kết văn bản 'Giới thiệu' ở bên phải; menu khay cũng có một mục Giới thiệu." },
              { q: "Tôi có thể vẫn dùng nó sau khi hết hạn dùng thử không?", a: "Sau khi hết hạn, các email IP thay đổi mới dừng lại và một lời nhắc gia hạn được gửi thay thế. Gia hạn trong Microsoft Store sẽ khôi phục mọi thông báo. Hộp thoại Giới thiệu hiển thị số ngày còn lại và trạng thái đăng ký." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Phần 3 · Pháp lý",
      items: [
        {
          id: "disclaimer", title: "Tuyên bố miễn trừ trách nhiệm",
          blocks: [
            { html: `<h3>Cung cấp “nguyên trạng”</h3>
              <p>Phần mềm được cung cấp “nguyên trạng”, không có bất kỳ bảo hành rõ ràng hay ngụ ý nào về sự phù hợp, độ tin cậy, không lỗi hoặc phù hợp cho một mục đích cụ thể.</p>
              <h3>Sử dụng tự chịu rủi ro</h3>
              <p>Bạn hiểu và đồng ý rằng bạn sử dụng phần mềm tự chịu rủi ro. Trong phạm vi tối đa mà pháp luật cho phép, nhà phát triển không chịu trách nhiệm đối với bất kỳ tổn thất trực tiếp hay gián tiếp nào, bao gồm nhưng không giới hạn ở mất dữ liệu, gián đoạn kinh doanh, hư hỏng thiết bị hoặc thông báo thay đổi IP bị lỡ hoặc sai, phát sinh từ việc sử dụng hoặc không sử dụng được phần mềm.</p>
              <h3>Không dành cho cảnh báo sản xuất</h3>
              <p>Đây là một công cụ tiện lợi cho các kịch bản IP động. Đừng dựa vào nó như cơ chế cảnh báo duy nhất cho các hệ thống sản xuất hoặc quan trọng về an toàn.</p>
              <h3>Đăng ký</h3>
              <p>Một đăng ký cấp giấy phép sử dụng phần mềm. Nó không phải là cam kết về kết quả giám sát hoặc tính khả dụng của dịch vụ. Việc thanh toán, gia hạn và hoàn tiền do Microsoft Store thực hiện theo các điều khoản riêng của nó.</p>` },
          ],
        },
        {
          id: "privacy", title: "Chính sách quyền riêng tư",
          blocks: [
            { html: `<p>Ứng dụng này chạy hoàn toàn trên máy tính của bạn và không tải cài đặt, nhật ký hay kết quả phát hiện lên bất kỳ máy chủ nào. Ứng dụng chỉ kết nối internet để:</p>
              <ol>
                <li><strong>Đọc IP công khai</strong> — các yêu cầu được gửi đến dịch vụ tra cứu IP để lấy địa chỉ công khai của bạn; như mọi yêu cầu web, dịch vụ có thể thấy địa chỉ IP của bạn. Có thể thay đổi nguồn trong <code>config.json</code>.</li>
                <li><strong>Hộp thư bạn cấu hình</strong> — các email thông báo (IP công khai, thông tin bộ điều hợp cục bộ) chỉ được gửi đến những người nhận bạn chỉ định, qua máy chủ SMTP bạn nhập.</li>
                <li><strong>Microsoft Store</strong> — giao tiếp Store chuẩn cho việc cấp phép và thanh toán của đăng ký.</li>
              </ol>
              <p>Mọi kết quả phát hiện, cài đặt và nhật ký được lưu trong thư mục dữ liệu IPPoster (mở được từ trang Cài đặt). Không có gì được tải lên nơi khác. Không có telemetry, phân tích hay quảng cáo.</p>` },
            { note: "tip", title: "Bạn đang kiểm soát", body: "Xóa thư mục dữ liệu để loại bỏ mọi dữ liệu cục bộ. Vì không có gì được lưu trữ từ xa, gỡ cài đặt chương trình không để lại bản sao phía máy chủ." },
          ],
        },
      ],
    },
  ],
};
