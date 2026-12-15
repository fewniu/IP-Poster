/* IP Poster 帮助内容 — 한국어 (대한민국)
   구조: UI 텍스트 + 문서 섹션. 다른 언어는 동일한 구조의 문자열만 제공하면 됨
   허용된 HTML 스니펫: <p> <ul> <ol> <li> <strong> <code> <kbd> <a>
   특수 블록: {img:"파일명", cap:"캡션", cls:"tight|narrow"} 이미지; {note:"info|warn|tip|danger", title:"", body:"" } 메모
   섹션: {id, title, blocks:[...]} 그룹: {id, icon, title, items:[...]} */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["ko-KR"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "도움말 검색…",
    searchEmpty: "일치하는 항목 없음",
    tocTitle: "목차",
    langSearchPlaceholder: "언어 검색…",
    themeLight: "라이트 모드로 전환",
    themeDark: "다크 모드로 전환",
    onThisPage: "이 페이지에서",
    prev: "이전",
    next: "다음",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "1부 · 시작하기",
      items: [
        {
          id: "intro", title: "이 소프트웨어가 하는 일",
          blocks: [
            { html: `<p class="lead">IP Poster는 일정에 따라 이 컴퓨터의 공인 IPv4 주소를 확인하고 그 주소가 변경될 때마다 이메일을 보내는 휴대용 Windows 도구입니다. 모든 로컬 네트워크 어댑터(LAN / IPv6)의 주소도 모니터링할 수 있습니다.</p>` },
            { html: `<p>동적 IP를 사용하는 가정용 광대역, 원격 액세스(원격 데스크톱, NAS, SSH), 그리고 고정 호스트 이름이 변경되는 주소를 가리키는 DDNS 시나리오를 위해 설계되었습니다. 서버도, 계정도 없으며 모든 것이 사용자 컴퓨터에서 로컬로 실행됩니다. 일반 데스크톱 앱으로 사용할 수도 있고, 설정에서 선택적인 “백그라운드 모니터링 서비스”를 활성화하면 아무도 로그인하기 전에 부팅 시부터 모니터링과 메일 전송을 시작합니다.</p>` },
            { note: "tip", title: "PC에서 완전히 실행", body: "유일한 외부 연결은 사용자가 구성한 사서함과 라이선스용 Microsoft Store뿐입니다. 그 외에는 없습니다." },
          ],
        },
        {
          id: "install", title: "설치 및 첫 실행",
          blocks: [
            { html: `<p>IP Poster는 단일 실행 파일에 <code>lang</code> 폴더와 쓰기 가능한 <code>config</code> 폴더로 구성됩니다. 두 가지 방법으로 얻을 수 있습니다:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — 다른 Store 앱처럼 설치하면 되며 라이선싱은 자동으로 처리됩니다.</li>
                <li><strong>휴대용 사본</strong> — 폴더를 쓰기 가능한 곳에 압축 해제하고 <code>IPPoster.exe</code>를 실행합니다. 설치가 필요 없습니다.</li>
              </ul>` },
            { html: `<p>첫 실행 시 소프트웨어는 단일 인스턴스를 확인하고 언어 팩을 로드한 다음 약 5초 후에 모니터링을 시작합니다. 첫 확인은 기준선만 기록하며 주소가 실제로 변경될 때까지 이메일을 보내지 않습니다(기준선 이메일 옵션을 활성화하지 않은 경우).</p>` },
            { note: "warn", title: "보호된 폴더 피하기", body: "휴대용 빌드를 <code>C:\\Program Files</code> 또는 다른 보호된 위치에 두면 일반 사용자가 <code>config</code> 폴더에 쓸 수 없습니다. 예를 들어 <code>D:\\Tools\\IPPoster</code> 같은 쓰기 가능한 곳에 두세요." },
            { img: "main-monitor.png", cap: "첫 실행 시 모니터 탭으로 이미 현재 공인 IP와 로컬 어댑터를 표시하고 있습니다." },
          ],
        },
        {
          id: "quickstart", title: "빠른 시작(3분)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>설정 열기</strong>에서 SMTP 서버, 계정, 앱 비밀번호, 보낸 사람, 받는 사람을 입력합니다.</li>
              <li><strong>“테스트 보내기” 클릭</strong>하여 실제로 메일을 받는지 확인합니다.</li>
              <li><strong>확인 간격</strong>(분)을 설정하고 “저장”을 클릭합니다.</li>
              <li><strong>모니터 탭으로 돌아가서</strong> 첫 자동 확인을 기다립니다.</li>
            </ol>` },
            { note: "info", title: "먼저 기준선", body: "첫 성공 확인은 기준선만 설정합니다. 실제 변경만 기록 행을 만들고 이메일을 트리거합니다." },
          ],
        },
        {
          id: "configure-mail", title: "사서함 구성",
          blocks: [
            { html: `<p>대부분의 제공자는 사전 설정만 있으면 됩니다. 제공자를 선택하면 서버, 포트, 보안 모드가 자동으로 입력됩니다.</p>` },
            { img: "settings.png", cap: "설정 탭: SMTP 서버, 모니터링 옵션 및 로컬 IP 모니터링." },
            { html: `<table>
              <thead><tr><th>필드</th><th>의미</th></tr></thead>
              <tbody>
                <tr><td>메일 제공자</td><td>서버, 포트, 보안을 채워주는 사전 설정입니다. 수동으로 입력하려면 “사용자 지정”을 선택하세요.</td></tr>
                <tr><td>서버</td><td>SMTP 호스트입니다(예: <code>smtp.qq.com</code>).</td></tr>
                <tr><td>포트</td><td>보통 465(SSL/TLS) 또는 587(STARTTLS)입니다.</td></tr>
                <tr><td>보안</td><td>SSL/TLS 465, STARTTLS 587 또는 암호화되지 않은 25입니다.</td></tr>
                <tr><td>계정</td><td>전체 사서함 주소입니다(예: <code>name@qq.com</code>).</td></tr>
                <tr><td>비밀번호 / 앱 코드</td><td>앱 전용 비밀번호(인증 코드)이며 로그인 비밀번호가 아닙니다.</td></tr>
                <tr><td>보낸 사람</td><td>From 주소입니다. 비워두면 계정 주소를 사용합니다.</td></tr>
                <tr><td>받는 사람</td><td>하나 이상의 주소를 세미콜론으로 구분합니다.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "비밀번호가 아닌 앱 코드", body: "QQ, 163, Gmail, Outlook 및 대부분의 제공자는 제공자 웹 설정에서 생성한 앱 전용 비밀번호를 요구합니다. 아래 “앱 비밀번호 받기”를 참조하세요." },
          ],
        },
        {
          id: "test-mail", title: "테스트 이메일 보내기",
          blocks: [
            { html: `<p>설정 탭에서 <strong>테스트 보내기</strong>를 클릭합니다. 소프트웨어가 실제 공인 IP 조회와 로컬 어댑터 스캔을 수행한 다음 변경 알림에 사용되는 것과 동일한 통합 형식으로 메시지를 보냅니다. 성공 대화 상자가 표시되면 SMTP 설정이 올바르다는 의미입니다.</p>` },
            { note: "info", title: "실제 메일과 동일한 형식", body: "테스트 메일은 현재 시간, 호스트 이름, 사유, 공인 IP 세부 정보 및 전체 로컬 어댑터 목록을 표시하므로 실제 알림이 어떤 모습인지 정확히 미리 볼 수 있습니다." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "2부 · 참조",
      items: [
        {
          id: "ref-monitor", title: "모니터 탭(기본 창)",
          blocks: [
            { html: `<p>모니터 탭은 기본 화면입니다. 현재 공인 IP, 로컬 네트워크 어댑터 및 IP 변경 기록을 표시합니다.</p>` },
            { img: "main-monitor.png", cap: "모니터 탭." },
            { html: `<h3>공인 IP 카드</h3>
              <ul>
                <li><strong>현재 공인 IP</strong> — 마지막으로 감지된 egress IPv4 주소이며 상태 배지(모니터링 중 / 일시 중지 / 확인 중 / 서비스 모니터링)가 표시됩니다.</li>
                <li><strong>로컬 네트워크</strong> — 이 컴퓨터의 기본 LAN IPv4입니다(예: <code>192.168.1.130</code>).</li>
                <li><strong>IPv6</strong> — 사용 가능한 전역 IPv6 주소이며, 없으면 link-local 주소만 발견되었다는 안내가 표시됩니다.</li>
              </ul>
              <h3>버튼</h3>
              <ul>
                <li><strong>지금 확인</strong> — 간격을 기다리지 않고 즉시 한 번 확인합니다.</li>
                <li><strong>일시 중지 / 다시 시작</strong> — 자동 확인을 중지하거나 다시 시작합니다. 일시 중지 중에는 타이머가 중단됩니다.</li>
                <li><strong>IPv6 테스트</strong> — 일회성 IPv6 연결/감지 확인을 실행합니다.</li>
              </ul>
              <h3>상태 줄</h3>
              <p>마지막 확인 시간, 다음 확인까지의 카운트다운 및 현재 간격을 표시합니다(예: <em>다음 확인: 59:54 (60분마다)</em>). 백그라운드 서비스가 실행 중이면 모니터링이 서비스로 넘어갔음을 안내합니다.</p>
              <h3>상단 브랜드 바</h3>
              <p>상단 그라데이션 배너 오른쪽에 “정보” 텍스트 링크가 있으며, 클릭하면 정보 대화 상자가 열립니다. 그 옆의 상태 표시는 모니터링이 활성 상태인지 보여줍니다.</p>` },
            { html: `<h3>로컬 네트워크 연결</h3>
              <p>활성 상태이고 인터넷이 가능하며 가상이 아닌 어댑터의 표입니다: 이름, IPv4 및 IPv6. 가상 어댑터(VPN, Hyper-V, VMware, VirtualBox, loopback)는 자동으로 제외됩니다. 모든 확인 결과도 로컬 어댑터 로그에 기록됩니다.</p>` },
            { html: `<h3>IP 변경 기록</h3>
              <p>실제 변경마다 한 행: 확인 시간, 이전 IP, 새 IP 및 메일 상태. 행을 마우스 오른쪽 버튼으로 클릭하면 IP를 복사하고 해당 알림을 다시 보내거나 모든 기록을 지울 수 있습니다.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "설정 탭",
          blocks: [
            { img: "settings.png", cap: "설정 탭." },
            { html: `<h3>SMTP 메일 서버</h3>
              <p>내장 사전 설정: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. 사전 설정을 선택하면 서버, 포트, 보안이 채워지며, 수동으로 입력하려면 “사용자 지정”을 선택하세요. 필드 아래의 안내는 선택한 제공자의 앱 코드를 얻는 방법을 알려줍니다.</p>
              <h3>모니터링</h3>
              <table>
                <thead><tr><th>설정</th><th>의미</th></tr></thead>
                <tbody>
                  <tr><td>언어</td><td>인터페이스 언어입니다. <code>lang</code> 폴더의 모든 <code>.ini</code> 팩이 여기에 표시됩니다.</td></tr>
                  <tr><td>확인 간격(분)</td><td>공인 IP를 확인하는 빈도입니다. 기본 60.</td></tr>
                  <tr><td>연결 시간 초과(초)</td><td>소스별 요청 시간 초과입니다. 최소 3, 기본 10.</td></tr>
                  <tr><td>기기 이름</td><td>이 컴퓨터의 이름으로, 알림 이메일에 표시되어 여러 PC를 구분할 수 있게 해줍니다.</td></tr>
                  <tr><td>Windows 시작 시 실행</td><td>현재 사용자에 대해 자동 시작하도록 프로그램을 등록합니다.</td></tr>
                  <tr><td>닫을 때 트레이로 최소화</td><td>창을 닫으면 종료 대신 알림 영역에 숨깁니다.</td></tr>
                  <tr><td>IP 변경 시 알림</td><td>IP가 변경되면 트레이 풍선을 표시합니다.</td></tr>
                  <tr><td>첫 실행 시 기준선 메일 보내기</td><td>아직 기록이 없으면 기준선 메시지를 하나 보냅니다.</td></tr>
                </tbody>
              </table>
              <h3>로컬 IP 모니터링</h3>
              <table>
                <thead><tr><th>설정</th><th>의미</th></tr></thead>
                <tbody>
                  <tr><td>로컬 IP 변경 이메일 활성화</td><td>로컬 어댑터 주소가 변경될 때도 이메일을 보냅니다. 어댑터 정보는 이 옵션과 관계없이 항상 기본 화면에 표시됩니다.</td></tr>
                  <tr><td>공인 IPv4 선호(비사설)</td><td>“로컬 IPv4”를 선택할 때 공용(비-RFC1918) 주소가 있으면 이를 선호합니다.</td></tr>
                </tbody>
              </table>
              <h3>백그라운드 모니터링 서비스</h3>
              <p>“백그라운드 모니터링 서비스 활성화(시작 시 실행, 로그인 불필요)”를 체크하면 SYSTEM으로 실행되는 서비스를 설치하고, 아무도 로그인하기 전에 부팅 시부터 모니터링/전송을 시작합니다. “백그라운드 모니터링 서비스” 섹션을 참조하세요.</p>` },
            { html: `<h3>버튼</h3>
              <ul>
                <li><strong>저장</strong> — 구성을 검증하고 <code>config\\config.json</code>에 씁니다.</li>
                <li><strong>테스트 보내기</strong> — 현재 설정으로 테스트 메시지를 보냅니다(먼저 저장).</li>
                <li><strong>데이터 폴더 열기</strong> — <code>config</code>용 기본 제공 폴더 브라우저를 엽니다.</li>
                <li><strong>로컬 IPv6 사용</strong> — 안내에 따라 IPv6를 사용하며 관리자 권한이 필요합니다.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "알림 이메일",
          blocks: [
            { html: `<p>모든 알림(공인 IP 변경, 로컬 네트워크 변경, 테스트 메일)은 하나의 통합 형식을 공유합니다:</p>
              <ol>
                <li><strong>시간</strong> 및 <strong>기기 이름</strong>(호스트 이름).</li>
                <li><strong>변경 사유</strong>(공인 IP 변경 / 로컬 어댑터 변경 / 테스트).</li>
                <li><strong>공인 IP 세부 정보</strong> — IPv4, 그리고 가능하면 이 컴퓨터의 전역 IPv6 주소와 접두사를 포함합니다.</li>
                <li><strong>로컬 네트워크 어댑터 목록</strong> — 각 활성 어댑터와 그 IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "실제 변경만 메일 전송", body: "실패한 조회나 변경되지 않은 주소는 변경 이메일을 보내지 않습니다. 실패는 로그에 기록되고 상태 줄에 표시됩니다." },
            { note: "tip", title: "갱신 안내", body: "구독 만료 후에는 IP 변경 메일 대신 갱신 안내를 보냅니다. 갱신하면 일반 변경 알림이 복원됩니다." },
          ],
        },
        {
          id: "ref-history", title: "기록 및 데이터 파일",
          blocks: [
            { html: `<table>
              <thead><tr><th>경로</th><th>용도</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>모든 설정. 비밀번호는 Windows DPAPI로 암호화됩니다.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP 변경 기록(기본 한도 500행).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>실행 로그, 감지 실패, 소스 오류.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>구조화된 어댑터 스냅샷, 확인당 하나.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "기본 제공 데이터 폴더 창(데이터 폴더 열기)." },
            { note: "warn", title: "비밀번호는 이 컴퓨터에 연결됨", body: "비밀번호는 현재 사용자에 대해 DPAPI로 암호화됩니다. 다른 PC로 이동한 후에는 앱 코드를 다시 입력해야 합니다. 이전 암호화 값은 다른 곳에서 복호화할 수 없습니다." },
          ],
        },
        {
          id: "ref-tray", title: "트레이 아이콘 및 메뉴",
          blocks: [
            { html: `<p>(“트레이로 최소화”가 켜진 상태에서) 창을 닫으면 알림 영역에 숨겨집니다. 트레이 아이콘을 왼쪽 클릭하면 창이 복원됩니다.</p>
              <p>오른쪽 클릭하면 트레이 메뉴가 열립니다. 메뉴를 여는 것은 의도적으로 기본 창을 올리거나 복원하지 <strong>않습니다</strong>.</p>
              <ul>
                <li><strong>기본 창 표시</strong> — 창을 복원합니다.</li>
                <li><strong>지금 확인</strong> — 한 번 확인합니다.</li>
                <li><strong>일시 중지 / 다시 시작</strong> — 자동 확인을 전환합니다.</li>
                <li><strong>Windows 시작 시 실행</strong> — 체크 상태가 현재 설정을 반영합니다.</li>
                <li><strong>도움말 / 사용자 안내</strong> — 기본 제공 도움말 탭으로 전환합니다.</li>
                <li><strong>정보</strong> — 버전, 데이터 폴더, 라이선스 상태, 간격, 받는 사람, SMTP 서버 및 감지 소스 목록.</li>
                <li><strong>구독 / 구매…</strong> — Microsoft Store의 구독 페이지를 엽니다.</li>
                <li><strong>백그라운드 서비스</strong> — 체크 표시는 서비스가 실행 중임을 의미하며, 클릭하여 시작/중지합니다.</li>
                <li><strong>종료</strong> — 프로그램을 완전히 종료합니다.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "트레이 오른쪽 클릭 메뉴.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "정보 대화 상자",
          blocks: [
            { html: `<p>정보 대화 상자는 두 곳에서 열 수 있습니다: 상단 브랜드 배너 오른쪽의 “정보” 텍스트 링크 또는 트레이 메뉴 → 정보. 둘 다 동일한 기능입니다.</p>
              <p>대화 상자에는 버전, 디자인 및 코드 크레딧, 데이터 폴더, 로그 폴더, 확인 간격, 구성된 받는 사람 및 SMTP 서버, IP 감지 소스의 순서 목록, 그리고 현재 <strong>라이선스 상태</strong>(체험 / 남은 일수 / 곧 만료 / 구독됨 / 만료됨)가 표시됩니다. 소스는 순서대로 시도되며 첫 번째 성공한 IPv4가 사용됩니다.</p>` },
            { img: "about-new.png", cap: "라이선스 상태와 감지 소스 목록이 있는 정보 대화 상자.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "백그라운드 모니터링 서비스",
          blocks: [
            { html: `<p>기본적으로 앱은 일반 데스크톱 프로그램입니다. 로그인되어 있고 실행 중일 때만 모니터링합니다. 부팅 직후 아무도 로그인하지 않은 상태에서도 모니터링하려면(예: 무인 재부팅하는 서버) 설정에서 “백그라운드 모니터링 서비스 활성화”를 켜세요.</p>
              <ul>
                <li>활성화하면 앱이 SYSTEM으로 실행되고 부팅 시 자동으로 시작되는 서비스를 설치합니다.</li>
                <li>서비스가 실행되는 동안 서비스가 주기적 확인과 메일 전송을 수행하며, GUI는 상태와 설정만 표시하고 배지는 “서비스 모니터링”으로 표시됩니다.</li>
                <li>서비스가 중지되면 GUI가 자동으로 모니터링을 이어받습니다.</li>
                <li>서비스 활성화/비활성화에는 관리자 권한(UAC 프롬프트)이 필요합니다.</li>
              </ul>` },
            { note: "warn", title: "하나의 구성 파일 공유", body: "서비스와 GUI는 동일한 <code>config\\config.json</code>을 읽습니다. 서비스를 활성화하기 전에 SMTP, 간격 및 기타 설정을 입력하고 저장하세요." },
            { note: "info", title: "트레이에서도 전환", body: "트레이 오른쪽 클릭 메뉴의 ‘백그라운드 모니터링 서비스’ 항목도 서비스를 시작/중지합니다. 체크 표시로 실행 여부를 알 수 있습니다." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6 지원",
          blocks: [
            { html: `<p>자동 변경 모니터링은 공인 <strong>IPv4</strong> egress만 다룹니다. 소프트웨어는 컴퓨터의 전역 IPv6 주소도 감지하여 기본 카드와 알림에 표시합니다. “IPv6 테스트” 버튼은 일회성 확인을 실행하고, “로컬 IPv6 사용”은 관리자 권한으로 IPv6 활성화를 안내합니다(권한 상승 상태로 다시 시작하여 결과를 보고합니다).</p>` },
            { note: "info", title: "라우터 지원 여전히 필요", body: "PC에서 IPv6를 활성화하는 것만으로는 부족합니다. 라우터/ISP도 IPv6를 제공해야 합니다. carrier-grade NAT 뒤에서는 인바운드 연결이 여전히 불가능합니다." },
          ],
        },
        {
          id: "ref-language", title: "언어 팩",
          blocks: [
            { html: `<p>인터페이스는 <code>lang</code> 폴더의 <code>.ini</code> 팩(<code>key=value</code>, UTF-8)을 통해 완전히 지역화됩니다. 지구본 버튼을 클릭하여 언어를 전환합니다. 선택은 저장되고 즉시 적용됩니다. 언어를 추가하려면 새 <code>&lt;locale&gt;.ini</code> 파일을 <code>lang</code>에 넣으면 다음 실행 시 목록에 나타납니다.</p>` },
            { note: "tip", title: "누락된 키는 대체됨", body: "팩에 키가 없으면 소프트웨어는 기본 제공 영어 텍스트로 대체되거나(또는 키 자체를 표시) 부분 번역도 작동합니다." },
          ],
        },
        {
          id: "ref-license", title: "체험 및 구독",
          blocks: [
            { html: `<p>IP Poster 자체는 Microsoft Store에서 <strong>무료</strong>입니다. IP 변경 알림은 <strong>구독 추가 기능</strong>이 제공합니다. <strong>연간 US$1.99</strong>이며 <strong>1개월 무료 체험</strong>이 포함됩니다.</p>
              <ul>
                <li><strong>구독</strong> — Microsoft Store를 통해 연간 US$1.99. 라이선스는 Microsoft 계정에 연결됩니다.</li>
                <li><strong>무료 체험</strong> — 1개월, 전체 기능.</li>
                <li><strong>만료 후</strong> — 새로운 IP 변경 이메일이 중단되고 갱신 알림이 대신 발송됩니다.</li>
                <li><strong>상태</strong> — 소프트웨어는 Microsoft Store의 라이선스만 읽습니다. 남은 일수는 메인 배너와 정보 대화 상자에 표시됩니다.</li>
              </ul>` },
            { note: "info", title: "정보에서 남은 일수 확인", body: "정보 대화 상자에 체험 남은 일수, 곧 만료 안내 또는 구독 상태가 표시됩니다. 만료 후에는 트레이 메뉴의 구독 항목이나 정보 대화 상자를 통해 Store에서 갱신하세요." },
            { note: "warn", title: "Store에서 청구 관리", body: "구매, 갱신, 취소 및 환불은 Microsoft Store에서 처리됩니다. 구독 및 결제 규칙은 Store 약관을 따릅니다." },
          ],
        },
        {
          id: "ref-faq", title: "문제 해결 / FAQ",
          blocks: [
            { faq: [
              { q: "이메일이 오지 않음", a: "SMTP 서버, 포트, 보안 모드를 확인하고 로그인 비밀번호가 아닌 앱 전용 비밀번호를 사용하는지 확인하세요. “테스트 보내기”로 정확한 오류를 확인하고 스팸 폴더도 확인하세요." },
              { q: "앱 코드가 거부됨", a: "대부분의 제공자는 웹 설정에서 생성한 앱 전용 비밀번호(인증 코드)를 요구합니다. QQ와 163은 또한 SMTP 서비스를 활성화해야 합니다." },
              { q: "공인 IP 감지 실패", a: "모든 감지 소스에 연결할 수 없을 수 있습니다. 인터넷 연결과 방화벽을 확인하세요. 소스는 순서대로 시도되며 정보 대화 상자에 목록이 표시됩니다." },
              { q: "UI에서 중국어가 깨져 보임", a: "프로젝트는 /utf-8로 컴파일됩니다. 직접 수정하고 다시 빌드하는 경우 해당 컴파일러 옵션을 유지하세요." },
              { q: "“데이터 폴더 열기”가 작동하지 않음", a: "프로그램은 Explorer 대신 기본 제공 폴더 창을 사용합니다. Explorer 자체가 손상된 경우 다시 시작하거나 재부팅하세요." },
              { q: "언어 목록이 불완전해 보임", a: "언어 드롭다운에는 이제 스크롤 막대가 있습니다. 스크롤하여 모든 팩을 보세요. 이 페이지 상단의 검색 상자를 사용하여 여러 언어에서 항목을 찾을 수 있습니다." },
              { q: "실제 변경 없이 알림을 받음", a: "로컬 어댑터 모니터링은 공인 IP 모니터링과 별개입니다. 활성화된 경우 LAN/IPv6 주소 변경도 알림을 트리거합니다." },
              { q: "PC 이동 후 이전 구성이 열리지 않음", a: "비밀번호는 원래 사용자에 대해 DPAPI로 암호화됩니다. 새 컴퓨터에서 앱 코드를 다시 입력하세요. 나머지 설정은 휴대 가능합니다." },
              { q: "앱을 열지 않고도 모니터링할 수 있나요?", a: "네. 설정에서 백그라운드 모니터링 서비스를 활성화하세요. 부팅 시 SYSTEM으로 실행되어 아무도 로그인하지 않아도 모니터링/메일 전송을 수행합니다. 활성화에는 관리자 권한(UAC)이 필요합니다." },
              { q: "서비스가 실행 중일 때 무엇이 표시되나요?", a: "상태 배지가 ‘서비스 모니터링’으로 표시되고 모니터링이 백그라운드 서비스에 넘어갔음을 알려주며, GUI는 상태와 설정만 표시합니다." },
              { q: "기본 창의 정보는 어디에 있나요?", a: "상단 브랜드 배너 오른쪽에 ‘정보’ 텍스트 링크가 있고, 트레이 메뉴에도 정보 항목이 있습니다." },
              { q: "체험 기간이 만료된 후에도 사용할 수 있나요?", a: "만료 후에는 새 IP 변경 이메일이 중단되고 대신 갱신 안내가 전송됩니다. Microsoft Store에서 갱신하면 모든 알림이 복원됩니다. 정보 대화 상자에 남은 일수와 구독 상태가 표시됩니다." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "3부 · 법적 사항",
      items: [
        {
          id: "disclaimer", title: "면책 조항",
          blocks: [
            { html: `<h3>“있는 그대로” 제공</h3>
              <p>소프트웨어는 적합성, 신뢰성, 무오류성 또는 특정 목적에 대한 적합성에 대한 어떠한 명시적 또는 묵시적 보증 없이 “있는 그대로” 제공됩니다.</p>
              <h3>사용자 책임 하에 사용</h3>
              <p>귀하는 소프트웨어를 사용자 책임 하에 사용한다는 것을 이해하고 동의합니다. 법이 허용하는 최대 범위 내에서 개발자는 소프트웨어 사용 또는 사용 불가로 인해 발생하는 데이터 손실, 업무 중단, 장치 손상, 누락 또는 잘못된 IP 변경 알림을 포함하되 이에 국한되지 않는 직간접적 손실에 대해 책임을 지지 않습니다.</p>
              <h3>프로덕션 경보용 아님</h3>
              <p>이것은 동적 IP 시나리오를 위한 편의 도구입니다. 프로덕션 또는 안전 중요한 시스템의 유일한 경보 메커니즘으로 의존하지 마세요.</p>
              <h3>구독</h3>
              <p>구독은 소프트웨어를 사용할 수 있는 라이선스를 부여합니다. 이는 모니터링 결과나 서비스 가용성에 대한 약속이 아닙니다. 청구, 갱신 및 환불은 Microsoft Store가 자체 약관에 따라 수행합니다.</p>` },
          ],
        },
        {
          id: "privacy", title: "개인정보 처리방침",
          blocks: [
            { html: `<p>이 응용 프로그램은 전적으로 사용자의 컴퓨터에서 실행되며, 설정·로그·감지 결과를 어떤 서버에도 업로드하지 않습니다. 인터넷에 연결하는 경우는 다음과 같습니다:</p>
              <ol>
                <li><strong>공인 IP 읽기</strong> — 공인 주소를 얻기 위해 IP 조회 서비스에 요청을 보냅니다. 일반적인 웹 요청과 마찬가지로 서비스는 사용자의 IP 주소를 볼 수 있습니다. 조회 소스는 <code>config.json</code>에서 변경할 수 있습니다.</li>
                <li><strong>구성한 사서함</strong> — 알림 이메일(공인 IP, 로컬 어댑터 정보)은 입력한 SMTP 서버를 통해 지정한 받는 사람에게만 전송됩니다.</li>
                <li><strong>Microsoft Store</strong> — 구독 라이선싱 및 청구를 위한 표준 Store 통신.</li>
              </ol>
              <p>모든 감지 결과, 설정 및 로그는 IPPoster 데이터 폴더(설정 페이지에서 열 수 있음)에 저장됩니다. 다른 곳으로 업로드되는 것은 없습니다. 텔레메트리, 분석, 광고는 없습니다.</p>` },
            { note: "tip", title: "직접 제어", body: "데이터 폴더를 삭제하면 모든 로컬 데이터가 제거됩니다. 원격으로 저장되는 것이 없으므로 프로그램을 제거해도 서버 측 사본이 남지 않습니다." },
          ],
        },
      ],
    },
  ],
};
