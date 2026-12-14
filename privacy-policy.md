# IP 信使（IP Poster）隐私政策

**生效日期 / Effective date:** 2026-12-14
**适用于 / Applies to:** IP Poster 1.0（Microsoft Store 版、后台服务版与便携版）

[中文](#中文) · [English](#english)

---

## 中文

### 1. 概要

IP 信使（IP Poster）是一款完全运行在你自己的电脑上的桌面工具，用于检测公网 IP 与本机网卡地址的变化，并通过你配置的邮箱发送通知。

- **开发者不收集、不接收、不存储你的任何数据。**
- 没有账户体系，没有遥测、统计分析、广告或崩溃上报。
- 没有开发者服务器；卸载后也不会在服务器端留下任何副本。

### 2. 本机保存的数据

软件把运行所需的数据保存在本机的 IPPoster 数据目录（默认 `%ProgramData%\IPPoster`，可在设置页打开）：

| 文件 / 位置 | 内容 |
| --- | --- |
| `config.json` | SMTP 服务器、账号、收件人、检测源、监控间隔、设备名称、语言等设置 |
| `history.json` | IP 变化记录（时间、原 IP、新 IP、邮件状态） |
| `logs\ip-YYYYMMDD.log` | 运行日志 |
| `ipv6-backup.txt` / `ipv6-last-result.txt` | IPv6 修复前的注册表备份与最近一次结果 |
| 注册表 `HKLM\SYSTEM\CurrentControlSet\Services\IPPosterMonitor\Parameters` | 后台服务读取的订阅授权状态缓存 |

其中 SMTP 密码使用 Windows DPAPI 加密保存，且加密与当前计算机绑定。上述数据**不会**上传给开发者或任何数据分析服务。

### 3. 网络通信

软件不会把你的设置、日志或检测记录上传到任何服务器。它只在以下情况下联网：

1. **获取公网 IP / IPv6 地址**：向你可在 `config.json` 中增删的 IP 查询服务发出 HTTPS 请求，以读取本机的公网地址。
   - 默认 IPv4 源：`api.ipify.org`、`ipv4.icanhazip.com`、`ifconfig.me`、`ipinfo.io`、`4.ipw.cn`、`myip.ipip.net`
   - 默认 IPv6 源：`api6.ipify.org`、`ipv6.icanhazip.com`

   这些请求只用于取得地址，软件不会向它们发送邮箱、设备名称、设置或日志。与任何网页请求一样，服务方能够看到发起请求的 IP 地址和标准技术信息（如 User-Agent）。这些服务各有自己的隐私政策。

2. **通知邮件**：通知邮件（公网 IP、本机网卡信息、设备名称、时间）仅通过你填写的 SMTP 服务器发送给你指定的收件人。开发者不会收到这些邮件，也无法访问你的邮箱；你的邮件服务商的隐私政策适用。

3. **微软商店**：试用期、订阅、购买与续费由微软商店处理，扣费与退款按其条款执行，适用 Microsoft 的隐私声明。软件只在本机通过商店 API 读取授权状态，不接触你的支付信息。

除此之外，软件不连接其它任何服务器。

### 4. 开发者不收集的信息

开发者不收集姓名、邮箱、电话、地址、账号、支付信息、位置、联系人、文件内容或使用统计，也不使用设备标识符进行跟踪。软件不投放广告，也不出售或共享数据——因为开发者根本没有这些数据。

### 5. 后台监测服务（可选）

设置页可启用后台 Windows 服务。它以 SYSTEM 身份在开机后运行（无需用户登录），使用与主程序相同的本地配置、历史记录和日志，不增加任何数据收集。该服务只在你手动启用或卸载时由系统服务管理器管理。

### 6. 数据安全

所有数据保存在本机。SMTP 密码以 Windows DPAPI 加密，防日志被直接读取；软件没有远程存储，因此不存在服务器端泄露的途径。请注意：能访问你计算机的人仍可能读取 `%ProgramData%\IPPoster` 下的内容。

### 7. 数据保留与删除

数据保留在你的电脑上，直到你主动删除：

1. 在设置页点击打开数据目录，或直接打开 `%ProgramData%\IPPoster`；
2. 删除该文件夹即可清除全部本地数据（含配置、历史与日志）；
3. 卸载应用不会自动删除该文件夹，如需彻底清除请在卸载后手动删除。

由于没有任何远程存储，删除后不存在服务器端副本。

### 8. 儿童

本软件不面向儿童，也不会收集任何人的信息。开发者没有任何用户数据可供留存。

### 9. 第三方服务

IP 查询服务、你的邮件服务商和微软商店各自独立处理数据，请参阅它们各自的隐私政策。开发者无法控制这些第三方。

### 10. 政策变更

本政策会随软件版本更新。最新版本随帮助文档一起发布在本文件中；如有重大变更，会在应用内或更新说明中提示。

### 11. 联系方式

开发者：蔡陈水（Chenshui Cai）
邮箱：7988069@qq.com

---

## English

### 1. Overview

IP Poster (IP 信使) is a desktop utility that runs entirely on your own computer. It detects changes to your public IP address and local network adapter addresses, and sends notifications through the mailbox you configure.

- **The developer does not collect, receive, or store any of your data.**
- There are no user accounts, and no telemetry, analytics, advertising, or crash reporting.
- There is no developer server, so nothing remains on the server side after you uninstall.

### 2. Data stored on your device

The app stores what it needs in the local IPPoster data directory (by default `%ProgramData%\IPPoster`; openable from the Settings page):

| File / location | Contents |
| --- | --- |
| `config.json` | SMTP server, account, recipients, detection sources, monitoring interval, device name, language, and related settings |
| `history.json` | IP change records (time, old IP, new IP, mail status) |
| `logs\ip-YYYYMMDD.log` | Runtime logs |
| `ipv6-backup.txt` / `ipv6-last-result.txt` | Registry backup made before an IPv6 repair, and the latest result |
| Registry `HKLM\SYSTEM\CurrentControlSet\Services\IPPosterMonitor\Parameters` | Cached subscription-license state read by the background service |

The SMTP password is encrypted with Windows DPAPI and is bound to the current machine. None of this data is uploaded to the developer or to any analytics service.

### 3. Network communications

The app does not upload your settings, logs, or detection records to any server. It goes online only in the following cases:

1. **Reading your public IP / IPv6 address**: HTTPS requests to the IP lookup services listed in `config.json` (you can add or remove them).
   - Default IPv4 sources: `api.ipify.org`, `ipv4.icanhazip.com`, `ifconfig.me`, `ipinfo.io`, `4.ipw.cn`, `myip.ipip.net`
   - Default IPv6 sources: `api6.ipify.org`, `ipv6.icanhazip.com`

   These requests are only used to obtain the address. The app does not send them your mailbox, device name, settings, or logs. As with any web request, the service can see the requesting IP address and standard technical information (such as a User-Agent). Each service has its own privacy policy.

2. **Notification email**: notification emails (public IP, local adapter information, device name, time) are sent only through the SMTP server you enter, to the recipients you specify. The developer never receives these emails and has no access to your mailbox. Your email provider's privacy policy applies.

3. **Microsoft Store**: trials, subscriptions, purchases, and renewals are handled by the Microsoft Store under its own terms, and Microsoft's privacy statement applies to billing and refunds. The app only reads the license state locally through the Store API and never sees your payment information.

Beyond these, the app contacts no other server.

### 4. What the developer does not collect

The developer collects no name, email address, phone number, postal address, account, payment information, location, contacts, file contents, or usage statistics, and uses no device identifiers for tracking. The app shows no advertising, and no data is sold or shared — the developer simply does not have any.

### 5. Background monitoring service (optional)

The Settings page can enable a background Windows service. It runs as SYSTEM after boot (no user login required) and uses the same local configuration, history, and logs as the main app. It adds no data collection. The service is managed by Windows Service Control only when you enable or uninstall it.

### 6. Data security

All data stays on your device. The SMTP password is encrypted with Windows DPAPI so it is not readable directly from the log or config files. Because nothing is stored remotely, there is no server-side breach path. Note that anyone with access to your computer may still be able to read the contents of `%ProgramData%\IPPoster`.

### 7. Retention and deletion

Data stays on your computer until you remove it:

1. Open the data directory from the Settings page, or open `%ProgramData%\IPPoster` directly;
2. Delete that folder to erase all local data (configuration, history, and logs);
3. Uninstalling the app does not delete this folder automatically. To remove everything, delete it after uninstalling.

Because nothing is stored remotely, no server-side copy exists after deletion.

### 8. Children

This app is not directed at children and collects no one's information. The developer holds no user data at all.

### 9. Third-party services

IP lookup services, your email provider, and the Microsoft Store each process data independently. Please refer to their own privacy policies. The developer does not control these third parties.

### 10. Changes to this policy

This policy may be updated with new releases. The latest version is published in this file alongside the help documentation; material changes will be noted in the app or in the release notes.

### 11. Contact

Developer: Chenshui Cai (蔡陈水)
Email: 7988069@qq.com
