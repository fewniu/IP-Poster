/* IP 信使 帮助内容 — 中文（简体，中国） */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["zh-CN"] = {
  ui: {
    brand: "IP 信使",
    searchPlaceholder: "搜索帮助内容…",
    searchEmpty: "没有匹配的主题",
    tocTitle: "目录",
    langSearchPlaceholder: "搜索语言…",
    themeLight: "切换到浅色模式",
    themeDark: "切换到深色模式",
    onThisPage: "本页目录",
    prev: "上一节",
    next: "下一节",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "第一部分 · 使用指南",
      items: [
        {
          id: "intro", title: "软件是做什么的",
          blocks: [
            { html: `<p class="lead">IP 信使是一款绿色便携的 Windows 小工具：按设定的时间间隔检测本机出口的公网 IPv4 地址，一旦发生变化就自动发送邮件通知。它还可以监控每一块本机网卡上的地址（局域网 / IPv6）。</p>` },
            { html: `<p>它适用于家庭宽带动态 IP、需要远程访问（远程桌面、NAS、SSH）以及 DDNS 等场景——这些场景通常用一个固定域名指向不断变化的地址。软件没有服务器、无需注册账号，所有逻辑都在你的电脑本地运行。你可以选择以普通桌面程序使用，也可以在设置里开启可选的「后台监测服务」，让它在开机后、无需登录桌面即开始监测发信。</p>` },
            { note: "tip", title: "完全在你的电脑上运行", body: "软件向外只连接两个地方：你配置的通知邮箱，以及用于授权的微软商店。除此之外不连接任何服务器。" },
          ],
        },
        {
          id: "install", title: "安装与首次运行",
          blocks: [
            { html: `<p>IP 信使由「一个可执行文件 + <code>lang</code> 语言包目录 + 可写的 <code>config</code> 数据目录」组成。获取方式有两种：</p>
              <ul>
                <li><strong>微软商店</strong>——像普通商店应用一样安装，授权由商店自动处理。</li>
                <li><strong>绿色便携版</strong>——把整个文件夹解压到任意可写目录，双击 <code>IPPoster.exe</code> 运行，无需安装。</li>
              </ul>` },
            { html: `<p>首次启动时，软件会检查单实例、加载当前语言包，并在约 5 秒后开始第一次检测。第一次检测只记录基线，不会发信；之后只有地址真正变化时才发信并写入记录（除非你开启了「首次运行发送基准邮件」）。</p>` },
            { note: "warn", title: "不要放在受保护目录", body: "如果把绿色版放到 <code>C:\\Program Files</code> 等受保护目录，普通权限无法写入 <code>config</code>。请放在可写位置，例如 <code>D:\\Tools\\IPPoster</code>。" },
            { img: "main-monitor.png", cap: "首次运行后的「监控」页，已显示当前公网 IP 和本机网卡。" },
          ],
        },
        {
          id: "quickstart", title: "快速上手（3 分钟）",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>打开「设置」页</strong>，填写 SMTP 服务器、邮箱账号、授权码、发件人与收件人。</li>
              <li><strong>点击「测试发送」</strong>，确认确实能收到邮件。</li>
              <li><strong>设置检测间隔</strong>（分钟），点击「保存配置」。</li>
              <li><strong>回到「监控」页</strong>，等待第一次自动检测。</li>
            </ol>` },
            { note: "info", title: "先建立基线", body: "第一次成功检测只建立基线。只有地址真正变化时，才会新增记录并发送邮件。" },
          ],
        },
        {
          id: "configure-mail", title: "配置通知邮箱",
          blocks: [
            { html: `<p>大多数邮箱只需选择预设即可。选好「邮箱服务商」，服务器地址、端口、加密方式会自动填好。</p>` },
            { img: "settings.png", cap: "「设置」页：SMTP 邮件服务器、监控设置、本机 IP 监控。" },
            { html: `<table>
              <thead><tr><th>字段</th><th>说明</th></tr></thead>
              <tbody>
                <tr><td>邮箱服务商</td><td>预设会填好服务器、端口和加密方式；选「自定义」可手动填写。</td></tr>
                <tr><td>服务器地址</td><td>SMTP 主机，例如 <code>smtp.qq.com</code>。</td></tr>
                <tr><td>端口</td><td>通常 465（SSL/TLS）或 587（STARTTLS）。</td></tr>
                <tr><td>加密方式</td><td>SSL/TLS 465、STARTTLS 587，或不加密 25。</td></tr>
                <tr><td>邮箱账号</td><td>完整邮箱地址，例如 <code>name@qq.com</code>。</td></tr>
                <tr><td>密码/授权码</td><td>邮箱的「授权码」（应用专用密码），不是登录密码。</td></tr>
                <tr><td>发件人地址</td><td>发件邮箱；留空时自动使用账号地址。</td></tr>
                <tr><td>收件人地址</td><td>一个或多个收件邮箱，用分号分隔。</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "用授权码，不要用登录密码", body: "QQ、163、Gmail、Outlook 等大多数邮箱都需要在网页端「设置」里生成「授权码」作为密码。详见下方「获取授权码」。" },
          ],
        },
        {
          id: "test-mail", title: "发送测试邮件",
          blocks: [
            { html: `<p>在「设置」页点击 <strong>测试发送</strong>。软件会实时查询一次公网 IP、扫描一次本机网卡，然后按与「变化通知」相同的统一格式发一封邮件。弹出成功提示即表示 SMTP 设置正确。</p>` },
            { note: "info", title: "与真实邮件格式一致", body: "测试邮件包含当前时间、主机名、变化原因、公网 IP 信息以及完整的本机网卡清单，你可以预览真实通知的样子。" },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "第二部分 · 参考手册",
      items: [
        {
          id: "ref-monitor", title: "「监控」页（主界面）",
          blocks: [
            { html: `<p>「监控」页是主界面，显示当前公网 IP、本机网络连接以及 IP 变化记录。</p>` },
            { img: "main-monitor.png", cap: "「监控」页。" },
            { html: `<h3>公网 IP 卡片</h3>
              <ul>
                <li><strong>当前公网 IP</strong>——最近一次检测到的出口 IPv4 地址，右上角有状态标签（监控中 / 已暂停 / 检测中 / 服务监测中）。</li>
                <li><strong>局域网</strong>——本机主用的局域网 IPv4，例如 <code>192.168.1.130</code>。</li>
                <li><strong>IPv6</strong>——若可用则显示全局 IPv6 地址，否则提示仅有链路本地地址。</li>
              </ul>
              <h3>按钮</h3>
              <ul>
                <li><strong>立即检测</strong>——不等间隔，马上检测一次。</li>
                <li><strong>暂停 / 恢复监控</strong>——停止或恢复自动检测，暂停期间计时暂停。</li>
                <li><strong>IPv6 检测</strong>——单独执行一次 IPv6 连通性/地址检测。</li>
              </ul>
              <h3>状态行</h3>
              <p>显示最后检测时间、下次检测倒计时和当前间隔，例如 <em>下次检测：59:54（间隔 60 分钟）</em>。若后台监测服务正在运行，会提示监测已交给服务处理。</p>
              <h3>顶部品牌栏</h3>
              <p>顶部渐变横幅右侧有「关于」文字链接，单击即可打开「关于」对话框；旁边的状态胶囊显示当前是否在监控。</p>` },
            { html: `<h3>本机网络连接</h3>
              <p>列出活动、可访问外网、非虚拟的网卡：名称、IPv4、IPv6。虚拟网卡（VPN、Hyper-V、VMware、VirtualBox、回环等）会自动排除。每次检测结果也会写入本机网卡日志。</p>` },
            { html: `<h3>IP 变化记录</h3>
              <p>每次真实变化新增一行：检测时间、原 IP、新 IP、邮件状态。在行上右键可复制该 IP、重发该条通知，或清空全部记录。</p>` },
          ],
        },
        {
          id: "ref-settings", title: "「设置」页",
          blocks: [
            { img: "settings.png", cap: "「设置」页。" },
            { html: `<h3>SMTP 邮件服务器</h3>
              <p>内置常见服务商预设：QQ、QQ 企业邮、阿里云企业邮、Gmail、Outlook/Microsoft 365、Yahoo、iCloud、Yandex、Fastmail、Zoho、AOL；选择预设会自动填好服务器、端口和加密方式，选「自定义」可手动填写。字段下方会提示当前服务商如何获取授权码。</p>
              <h3>监控设置</h3>
              <table>
                <thead><tr><th>设置项</th><th>说明</th></tr></thead>
                <tbody>
                  <tr><td>界面语言</td><td>界面显示语言。<code>lang</code> 目录下任意 <code>.ini</code> 语言包都会出现在这里。</td></tr>
                  <tr><td>检测间隔（分钟）</td><td>多久检测一次公网 IP，默认 60。</td></tr>
                  <tr><td>连接超时（秒）</td><td>每个检测源的请求超时，最小 3，默认 10。</td></tr>
                  <tr><td>设备名称</td><td>标识本机的名称，会显示在通知邮件里，便于区分多台电脑。</td></tr>
                  <tr><td>开机自启</td><td>为当前用户注册开机自动启动。</td></tr>
                  <tr><td>关闭时最小化到托盘</td><td>关闭窗口时隐藏到通知区域，而不是退出。</td></tr>
                  <tr><td>IP 变化时弹出通知</td><td>IP 变化时弹出托盘气泡提示。</td></tr>
                  <tr><td>首次运行（无历史记录）时发送基准邮件</td><td>还没有历史记录时，发送一封基准邮件。</td></tr>
                </tbody>
              </table>
              <h3>本机 IP 监控</h3>
              <table>
                <thead><tr><th>设置项</th><th>说明</th></tr></thead>
                <tbody>
                  <tr><td>启用本机 IP 变化邮件通知</td><td>本机网卡地址变化时也发邮件。无论是否开启，网卡信息始终显示在主界面。</td></tr>
                  <tr><td>优先公网 IPv4（非内网地址）</td><td>选择「本机 IPv4」时，若存在公网（非 RFC1918）地址则优先使用。</td></tr>
                </tbody>
              </table>
              <h3>后台监测服务</h3>
              <p>勾选「启用后台监测服务（开机即运行，无需登录）」后，软件会安装一个以系统身份（SYSTEM）运行的服务，在开机后、登录桌面之前即开始监测并发信。详见「后台监测服务」一节。</p>` },
            { html: `<h3>按钮</h3>
              <ul>
                <li><strong>保存配置</strong>——校验并写入 <code>config\\config.json</code>。</li>
                <li><strong>测试发送</strong>——用当前设置发送一封测试邮件（会先保存）。</li>
                <li><strong>打开数据目录</strong>——用内建目录窗口浏览 <code>config</code>。</li>
                <li><strong>启用本机 IPv6</strong>——引导式开启 IPv6，需要管理员权限。</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "通知邮件",
          blocks: [
            { html: `<p>所有通知——公网 IP 变化、本机网络变化、测试邮件——都采用同一种统一格式：</p>
              <ol>
                <li><strong>时间</strong>与<strong>设备名称</strong>（主机名）。</li>
                <li><strong>变化原因</strong>（公网 IP 变化 / 本机网卡变化 / 测试）。</li>
                <li><strong>公网 IP 信息</strong>——IPv4，以及本机的全局 IPv6 地址与前缀（若可用）。</li>
                <li><strong>本机网卡清单</strong>——每块活动网卡及其 IPv4/IPv6。</li>
              </ol>` },
            { note: "info", title: "只有真实变化才发信", body: "检测失败或地址未变化不会发送变化邮件，失败会记入日志并显示在状态行。" },
            { note: "tip", title: "续订提醒", body: "订阅到期后，软件改为发送续订提醒邮件；续订成功后恢复正常的 IP 变化通知。" },
          ],
        },
        {
          id: "ref-history", title: "历史记录与数据文件",
          blocks: [
            { html: `<table>
              <thead><tr><th>路径</th><th>用途</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>全部设置。密码用 Windows DPAPI 加密保存。</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP 变化历史（默认上限 500 条）。</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>运行日志、检测失败、检测源错误。</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>结构化网卡快照，每次检测一条。</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "内建数据目录窗口（打开数据目录）。" },
            { note: "warn", title: "密码与本机绑定", body: "密码用当前用户的 DPAPI 加密。换到另一台电脑后必须重新填写授权码，旧的加密值在别处无法解密。" },
          ],
        },
        {
          id: "ref-tray", title: "系统托盘与菜单",
          blocks: [
            { html: `<p>开启「关闭时最小化到托盘」后，关闭窗口会隐藏到通知区域。左键单击托盘图标可恢复窗口。</p>
              <p>右键弹出托盘菜单。打开菜单时刻意<strong>不会</strong>把主窗口提到前台或还原。</p>
              <ul>
                <li><strong>显示主界面</strong>——恢复窗口。</li>
                <li><strong>立即检测</strong>——执行一次检测。</li>
                <li><strong>暂停 / 恢复监控</strong>——切换自动检测。</li>
                <li><strong>开机自启</strong>——勾选状态反映当前设置。</li>
                <li><strong>使用说明</strong>——切换到内建的「帮助」页。</li>
                <li><strong>关于</strong>——版本、数据目录、授权状态、检测间隔、收件人、SMTP 服务器、检测源列表。</li>
                <li><strong>订阅 / 购买……</strong>——打开微软商店的订阅页面。</li>
                <li><strong>后台监测服务</strong>——勾选表示服务正在运行，点击可启动 / 停止。</li>
                <li><strong>退出</strong>——完全退出程序。</li>
              </ul>` },
            { img: "tray-menu.png", cap: "托盘右键菜单。", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "「关于」对话框",
          blocks: [
            { html: `<p>「关于」对话框可以从两处打开：顶部品牌横幅右侧的「关于」文字链接，或托盘菜单 →「关于」，两者效果相同。</p>
              <p>对话框显示版本、设计/代码署名、数据目录、日志目录、检测间隔、已配置收件人与 SMTP 服务器、按顺序排列的 IP 检测源，以及当前的<strong>授权状态</strong>（试用中 / 剩余天数 / 即将到期 / 已订阅 / 已到期）。检测源按顺序尝试，第一个成功解析出 IPv4 的源即被采用。</p>` },
            { img: "about-new.png", cap: "「关于」对话框，含授权状态和检测源列表。", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "后台监测服务",
          blocks: [
            { html: `<p>默认情况下，软件是普通桌面程序：需要你登录桌面并运行它才会监测。如果你希望<strong>开机即监测、无需登录桌面</strong>（例如服务器重启后还没有人登录），可以在「设置」页勾选「启用后台监测服务」。</p>
              <ul>
                <li>勾选后，软件会安装一个以系统身份（<code>SYSTEM</code>）运行的后台服务，在开机时自动启动。</li>
                <li>服务运行期间由「服务」负责周期检测和发信；主界面只负责显示和控制，状态标签会显示「服务监测中」。</li>
                <li>服务停止后，主界面会自动接管监测。</li>
                <li>开启 / 关闭服务需要管理员权限，会弹出 UAC 提示。</li>
              </ul>` },
            { note: "warn", title: "共用同一份配置", body: "后台服务与主界面读取同一份 <code>config\\config.json</code>。请先在设置页填写并保存好 SMTP、间隔等配置，再开启服务。" },
            { note: "info", title: "托盘菜单也可切换", body: "托盘右键菜单里的「后台监测服务」项也可启动 / 停止服务，勾选状态表示当前是否在运行。" },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 支持",
          blocks: [
            { html: `<p>自动变化监控只针对公网 <strong>IPv4</strong> 出口。软件也会检测本机的全局 IPv6 地址，并显示在主卡片和通知中。「IPv6 检测」按钮执行一次性检测；「启用本机 IPv6」会在管理员权限下引导开启（自动提权重启并报告结果）。</p>` },
            { note: "info", title: "仍需路由器支持", body: "仅在电脑上开启 IPv6 还不够，路由器和运营商也必须提供 IPv6。处于运营商 CGNAT 之后时，依然无法被外部直连。" },
          ],
        },
        {
          id: "ref-language", title: "语言包",
          blocks: [
            { html: `<p>界面通过 <code>lang</code> 目录下的 <code>.ini</code> 语言包（<code>key=value</code>，UTF-8）完整本地化。点击地球按钮切换语言，选择会保存并立即生效。要新增语言，把新的 <code>&lt;locale&gt;.ini</code> 放进 <code>lang</code>，下次启动即出现在列表中。</p>` },
            { note: "tip", title: "缺失键自动回退", body: "语言包缺少某个键时，回退到内置英文文本（再缺则显示键名本身），因此不完整的翻译也能正常使用。" },
          ],
        },
        {
          id: "ref-license", title: "试用与订阅",
          blocks: [
            { html: `<p>IP 信使本身在微软商店<strong>免费下载</strong>；IP 变化通知功能由<strong>订阅加载项</strong>提供：<strong>每年 1.99 美元</strong>，含 <strong>1 个月免费试用</strong>，试用与扣费均由微软商店管理。</p>
              <ul>
                <li><strong>订阅</strong>——每年 1.99 美元，经微软商店。授权跟随你的微软账号，重装或换到另一台电脑（同一账号）会自动恢复。</li>
                <li><strong>免费试用</strong>——1 个月，功能完整，在商店获取订阅时自动开始。</li>
                <li><strong>到期后</strong>——不再发送新的 IP 变化邮件，改为发送续订提醒；续订后恢复全部通知。</li>
                <li><strong>状态</strong>——软件只读取微软商店的授权状态，不自行计时；剩余天数显示在主界面横幅和「关于」对话框中。</li>
              </ul>` },
            { note: "info", title: "在「关于」里看剩余天数", body: "「关于」对话框会显示试用剩余天数、即将到期提醒或已订阅状态。到期后可通过托盘菜单或「关于」里的订阅入口前往微软商店续订。" },
            { note: "warn", title: "在商店管理扣费", body: "购买、续费、取消与退款均由微软商店处理，订阅与付款规则以微软商店条款为准。" },
          ],
        },
        {
          id: "ref-faq", title: "故障排除 / 常见问题",
          blocks: [
            { faq: [
              { q: "收不到邮件", a: "检查 SMTP 服务器、端口和加密方式，确认用的是授权码而不是登录密码。用「测试发送」查看具体错误，也检查一下垃圾邮件。" },
              { q: "授权码被拒绝", a: "大多数邮箱都要在网页端设置里生成「授权码」（应用专用密码）。QQ、163 还需要先开启 SMTP 服务。" },
              { q: "公网 IP 检测失败", a: "可能是所有检测源都不可达。检查网络连接和防火墙。检测源按顺序尝试，列表见「关于」对话框。" },
              { q: "界面中文乱码", a: "工程已启用 /utf-8 编译选项。若你自行修改并重编，请保留该选项。" },
              { q: "点“打开数据目录”没反应", a: "软件用内建目录窗口代替资源管理器。若资源管理器本身异常，可重启它或重启系统。" },
              { q: "语言列表看起来不全", a: "语言下拉框现在带滚动条，滚动即可看到全部语言包。也可用本页顶部搜索框跨语言查找主题。" },
              { q: "没有真实变化却收到通知", a: "本机网卡监控与公网 IP 监控是独立的。若已开启，局域网/IPv6 地址变化也会触发通知。" },
              { q: "换电脑后旧配置打不开", a: "密码用原用户的 DPAPI 加密。在新机器上重新填写授权码即可，其余设置可直接迁移。" },
              { q: "不开着软件也能监测吗", a: "可以。在设置页开启「后台监测服务」，它会以系统身份在开机时自动运行，无需登录桌面即可监测发信。开启需要管理员权限，会弹出 UAC。" },
              { q: "服务运行时主界面显示什么", a: "状态标签会显示「服务监测中」，并提示监测任务已交给后台服务，主界面只负责显示与设置。" },
              { q: "主界面的「关于」在哪里", a: "顶部品牌横幅右侧有「关于」文字链接，点击即可打开；托盘菜单里也有「关于」项。" },
              { q: "试用到期后还能用吗", a: "到期后不再发送新的 IP 变化邮件，改为发送续订提醒。前往微软商店续订后即恢复全部通知。「关于」对话框可查看剩余天数与订阅状态。" },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "第三部分 · 法律条款",
      items: [
        {
          id: "disclaimer", title: "免责声明",
          blocks: [
            { html: `<h3>按「现状」提供</h3>
              <p>本软件按「现状」提供，不附带任何明示或暗示的担保，包括但不限于适销性、可靠性、无错误或适用于特定用途的担保。</p>
              <h3>风险自负</h3>
              <p>你理解并同意自行承担使用本软件的风险。在法律允许的最大范围内，开发者不对因使用或无法使用本软件而产生的任何直接或间接损失负责，包括但不限于数据丢失、业务中断、设备损坏，或漏报/误报的 IP 变化通知。</p>
              <h3>非生产级告警</h3>
              <p>本软件是面向动态 IP 场景的便利工具，请勿将其作为生产或安全关键系统唯一的告警手段。</p>
              <h3>订阅</h3>
              <p>订阅仅授予软件使用授权，不构成对监控结果或服务可用性的承诺。扣费、续费与退款由微软商店按其自身条款执行。</p>` },
          ],
        },
        {
          id: "privacy", title: "隐私政策",
          blocks: [
            { html: `<p>本软件完全在你自己的电脑上运行，不会把设置、日志或检测结果上传到任何服务器。它只在以下情况下联网：</p>
              <ol>
                <li><strong>读取公网 IP</strong>——向 IP 查询服务发出请求以获取你的公网地址；与任何网页请求一样，服务方能看到你的 IP 地址。查询源可在 <code>config.json</code> 中修改。</li>
                <li><strong>你配置的通知邮箱</strong>——通知邮件（公网 IP、本机网卡信息）仅通过你填写的 SMTP 服务器发送给你指定的收件人。</li>
                <li><strong>微软商店</strong>——用于订阅授权与扣费的标准商店通信。</li>
              </ol>
              <p>所有检测结果、设置和日志都保存在 IPPoster 数据目录（可在设置页打开），不会上传到其它任何地方。软件没有遥测、没有统计分析、没有广告。</p>` },
            { note: "tip", title: "数据由你掌控", body: "删除数据目录即可清除全部本地数据。由于没有任何远程存储，卸载程序后也不会在服务器端留下副本。" },
          ],
        },
      ],
    },
  ],
};
