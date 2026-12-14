/* IP Poster ajuda — Português (Portugal) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["pt-PT"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Pesquisar na ajuda…",
    searchEmpty: "Sem tópicos correspondentes",
    tocTitle: "Conteúdo",
    langSearchPlaceholder: "Pesquisar idioma…",
    themeLight: "Mudar para o modo claro",
    themeDark: "Mudar para o modo escuro",
    onThisPage: "Nesta página",
    prev: "Anterior",
    next: "Seguinte",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Parte 1 · Introdução",
      items: [
        {
          id: "intro", title: "O que este software faz",
          blocks: [
            { html: `<p class="lead">O IP Poster é uma ferramenta Windows portátil que verifica o endereço IPv4 público deste computador num horário definido e envia-lhe um e-mail sempre que esse endereço muda. Também pode monitorizar os endereços de todas as placas de rede locais (LAN / IPv6).</p>` },
            { html: `<p>Foi concebido para banda larga doméstica com IP dinâmico, acesso remoto (Ambiente de Trabalho Remoto, NAS, SSH) e cenários DDNS onde um nome de anfitrião fixo aponta para um endereço que muda. Não há servidor nem conta: tudo é executado localmente na sua máquina. Pode usá-lo como uma aplicação de secretária normal, ou activar o opcional "serviço de monitorização em segundo plano" nas Definições para que comece a monitorizar e a enviar e-mail no arranque, mesmo antes de alguém iniciar sessão.</p>` },
            { note: "tip", title: "É executado inteiramente no seu PC", body: "As únicas ligações de saída são para a caixa de correio que configurar e para a Microsoft Store para licenciamento. Nada mais." },
          ],
        },
        {
          id: "install", title: "Instalação e primeira execução",
          blocks: [
            { html: `<p>O IP Poster é um único executável mais uma pasta <code>lang</code> e uma pasta <code>config</code> gravável. Pode obtê-lo de duas formas:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — instale-o como qualquer outra aplicação da Store; o licenciamento é tratado automaticamente.</li>
                <li><strong>Cópia portátil</strong> — extraia a pasta para qualquer local gravável e execute <code>IPPoster.exe</code>. Não é necessária instalação.</li>
              </ul>` },
            { html: `<p>No primeiro arranque, o software verifica se existe uma única instância, carrega o seu pacote de idioma e começa a monitorizar após cerca de cinco segundos. A primeira verificação apenas regista uma linha de base; não é enviado nenhum e-mail até o endereço mudar de facto (exceto se activar a opção de e-mail de linha de base).</p>` },
            { note: "warn", title: "Evite pastas protegidas", body: "Se colocar a versão portátil em <code>C:\\Program Files</code> ou noutra localização protegida, um utilizador normal não consegue escrever na pasta <code>config</code>. Coloque-a num local gravável, por exemplo <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "O separador Monitor na primeira execução, mostrando já o IP público atual e as placas locais." },
          ],
        },
        {
          id: "quickstart", title: "Início rápido (3 minutos)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Abra Definições</strong> e preencha o servidor SMTP, a conta, a palavra-passe da aplicação, o remetente e os destinatários.</li>
              <li><strong>Clique em “Enviar teste”</strong> para confirmar que recebe mesmo o correio.</li>
              <li><strong>Defina o intervalo de verificação</strong> (minutos) e clique em “Guardar”.</li>
              <li><strong>Volte ao separador Monitor</strong> e aguarde a primeira verificação automática.</li>
            </ol>` },
            { note: "info", title: "Primeiro a linha de base", body: "A primeira verificação bem-sucedida apenas define a linha de base. Só as mudanças reais criam uma linha de histórico e acionam um e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Configurar a sua caixa de correio",
          blocks: [
            { html: `<p>A maioria dos fornecedores só precisa da predefinição. Escolha o seu fornecedor e o servidor, a porta e o modo de segurança são preenchidos por si.</p>` },
            { img: "settings.png", cap: "O separador Definições: servidor SMTP, opções de monitorização e monitorização de IP local." },
            { html: `<table>
              <thead><tr><th>Campo</th><th>Significado</th></tr></thead>
              <tbody>
                <tr><td>Fornecedor de correio</td><td>Uma predefinição que preenche servidor, porta e segurança. Escolha “Personalizado” para os introduzir manualmente.</td></tr>
                <tr><td>Servidor</td><td>O anfitrião SMTP, por exemplo <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Porta</td><td>Normalmente 465 (SSL/TLS) ou 587 (STARTTLS).</td></tr>
                <tr><td>Segurança</td><td>SSL/TLS 465, STARTTLS 587 ou sem encriptação 25.</td></tr>
                <tr><td>Conta</td><td>O seu endereço de caixa de correio completo, por exemplo <code>name@qq.com</code>.</td></tr>
                <tr><td>Palavra-passe / código de aplicação</td><td>A palavra-passe específica da aplicação (código de autorização), não a sua palavra-passe de início de sessão.</td></tr>
                <tr><td>Remetente</td><td>O endereço From. Deixe em branco para usar o endereço da conta.</td></tr>
                <tr><td>Destinatários</td><td>Um ou mais endereços, separados por ponto e vírgula.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Códigos de aplicação, não palavras-passe", body: "O QQ, o 163, o Gmail, o Outlook e a maioria dos fornecedores exigem uma palavra-passe específica da aplicação gerada nas definições web do fornecedor. Consulte “Obter uma palavra-passe de aplicação” abaixo." },
          ],
        },
        {
          id: "test-mail", title: "Enviar um e-mail de teste",
          blocks: [
            { html: `<p>Clique em <strong>Enviar teste</strong> no separador Definições. O software fará uma pesquisa real do IP público e uma análise das placas locais e, em seguida, enviará uma mensagem no mesmo formato unificado usado para as notificações de mudança. Uma caixa de diálogo de sucesso significa que as suas definições SMTP estão corretas.</p>` },
            { note: "info", title: "Mesmo formato do correio real", body: "O e-mail de teste mostra a hora atual, o nome de anfitrião, o motivo, os detalhes do IP público e a lista completa das placas locais, para que possa pré-visualizar exatamente como é uma notificação real." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Parte 2 · Referência",
      items: [
        {
          id: "ref-monitor", title: "Separador Monitor (janela principal)",
          blocks: [
            { html: `<p>O separador Monitor é o ecrã principal. Mostra o IP público atual, as placas de rede locais e o histórico de mudanças de IP.</p>` },
            { img: "main-monitor.png", cap: "Separador Monitor." },
            { html: `<h3>Cartão de IP público</h3>
              <ul>
                <li><strong>IP público atual</strong> — o último endereço IPv4 de saída detetado, com um crachá de estado (A monitorizar / Em pausa / A verificar / Serviço a monitorizar).</li>
                <li><strong>Rede local</strong> — o IPv4 LAN principal desta máquina, por exemplo <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — o endereço IPv6 global se estiver disponível; caso contrário, uma nota de que só foi encontrado um endereço link-local.</li>
              </ul>
              <h3>Botões</h3>
              <ul>
                <li><strong>Verificar agora</strong> — executar uma verificação imediatamente sem aguardar o intervalo.</li>
                <li><strong>Pausa / Retomar</strong> — parar ou reiniciar as verificações automáticas; o temporizador fica suspenso durante a pausa.</li>
                <li><strong>Teste IPv6</strong> — executar uma verificação única de conetividade/deteção IPv6.</li>
              </ul>
              <h3>Linha de estado</h3>
              <p>Mostra a hora da última verificação, a contagem decrescente da próxima e o intervalo atual, por exemplo <em>Próxima verificação: 59:54 (a cada 60 min)</em>. Se o serviço em segundo plano estiver a correr, indica que a monitorização foi passada para o serviço.</p>
              <h3>Barra de marca superior</h3>
              <p>A faixa superior degradé tem um link de texto "Sobre" à direita; clique para abrir a caixa de diálogo Sobre. A cápsula de estado ao lado mostra se a monitorização está ativa.</p>` },
            { html: `<h3>Ligações de rede locais</h3>
              <p>Uma tabela das placas ativas, com capacidade de Internet e não virtuais: nome, IPv4 e IPv6. As placas virtuais (VPN, Hyper-V, VMware, VirtualBox, loopback) são excluídas automaticamente. Cada resultado de verificação também é escrito no registo das placas locais.</p>` },
            { html: `<h3>Histórico de mudanças de IP</h3>
              <p>Uma linha por mudança real: hora de verificação, IP antigo, IP novo e estado do correio. Clique com o botão direito numa linha para copiar o IP, reenviar essa notificação ou limpar todos os registos.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Separador Definições",
          blocks: [
            { img: "settings.png", cap: "Separador Definições." },
            { html: `<h3>Servidor de correio SMTP</h3>
              <p>Predefinições integradas: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Escolher uma predefinição preenche servidor, porta e segurança; escolha “Personalizado” para os introduzir manualmente. Uma dica sob os campos lembra-o de como obter o código de aplicação para o fornecedor selecionado.</p>
              <h3>Monitorização</h3>
              <table>
                <thead><tr><th>Definição</th><th>Significado</th></tr></thead>
                <tbody>
                  <tr><td>Idioma</td><td>Idioma da interface. Qualquer pacote <code>.ini</code> na pasta <code>lang</code> aparece aqui.</td></tr>
                  <tr><td>Intervalo de verificação (minutos)</td><td>Com que frequência verificar o IP público. Predefinido 60.</td></tr>
                  <tr><td>Tempo limite de ligação (segundos)</td><td>Tempo limite do pedido por origem. Mínimo 3, predefinido 10.</td></tr>
                  <tr><td>Nome do dispositivo</td><td>Um nome para esta máquina, mostrado nos e-mails de notificação para distinguir vários PCs.</td></tr>
                  <tr><td>Iniciar com o Windows</td><td>Registar o programa para iniciar automaticamente com o utilizador atual.</td></tr>
                  <tr><td>Minimizar para a bandeja ao fechar</td><td>Fechar a janela oculta-a na área de notificação em vez de sair.</td></tr>
                  <tr><td>Notificar em caso de mudança de IP</td><td>Mostrar um balão na bandeja quando o IP muda.</td></tr>
                  <tr><td>Enviar e-mail de linha de base no primeiro arranque</td><td>Quando ainda não há histórico, enviar uma mensagem de linha de base.</td></tr>
                </tbody>
              </table>
              <h3>Monitorização de IP local</h3>
              <table>
                <thead><tr><th>Definição</th><th>Significado</th></tr></thead>
                <tbody>
                  <tr><td>Activar e-mail de mudança de IP local</td><td>Enviar também e-mail quando mudar o endereço de uma placa local. As informações das placas são sempre mostradas no ecrã principal, independentemente desta opção.</td></tr>
                  <tr><td>Preferir IPv4 público (não privado)</td><td>Ao escolher o “IPv4 local”, preferir um endereço público (não RFC1918) se existir.</td></tr>
                </tbody>
              </table>
              <h3>Serviço de monitorização em segundo plano</h3>
              <p>Marcar “Activar serviço de monitorização em segundo plano (executa no arranque, sem necessidade de iniciar sessão)” instala um serviço que corre como SYSTEM e começa a monitorizar/enviar no arranque, antes de alguém iniciar sessão. Consulte a secção “Serviço de monitorização em segundo plano”.</p>` },
            { html: `<h3>Botões</h3>
              <ul>
                <li><strong>Guardar</strong> — validar e escrever a configuração em <code>config\\config.json</code>.</li>
                <li><strong>Enviar teste</strong> — enviar uma mensagem de teste com as definições atuais (primeiro guarda).</li>
                <li><strong>Abrir pasta de dados</strong> — abrir o explorador de pastas integrado para <code>config</code>.</li>
                <li><strong>Activar IPv6 local</strong> — ativação guiada de IPv6, requer direitos de administrador.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "E-mail de notificação",
          blocks: [
            { html: `<p>Todas as notificações — mudança de IP público, mudança de rede local e e-mail de teste — partilham um formato unificado:</p>
              <ol>
                <li><strong>Hora</strong> e <strong>nome de anfitrião</strong>.</li>
                <li><strong>Motivo da mudança</strong> (IP público mudou / placa local mudou / teste).</li>
                <li><strong>Detalhes do IP público</strong> — IPv4 e IPv6 se disponível, com a origem de deteção.</li>
                <li><strong>Lista de placas de rede locais</strong> — cada placa ativa com o seu IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Só as mudanças reais enviam e-mail", body: "Uma pesquisa falhada ou um endereço inalterado não envia um e-mail de mudança. As falhas são registadas e mostradas na linha de estado." },
            { note: "tip", title: "Lembrete de renovação", body: "Após a subscrição expirar, a aplicação envia um lembrete de renovação em vez de e-mails de mudança de IP; renovar restaura as notificações normais de mudança." },
          ],
        },
        {
          id: "ref-history", title: "Histórico e ficheiros de dados",
          blocks: [
            { html: `<table>
              <thead><tr><th>Caminho</th><th>Objetivo</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Todas as definições. As palavras-passe são encriptadas com Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Histórico de mudanças de IP (limite predefinido 500 linhas).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Registo de execução, falhas de deteção, erros de origem.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Instantâneos estruturados das placas, um por verificação.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "A janela integrada da pasta de dados (Abrir pasta de dados)." },
            { note: "warn", title: "A palavra-passe está ligada a este computador", body: "As palavras-passe são encriptadas com DPAPI para o utilizador atual. Depois de mudar para outro PC, tem de reintroduzir o código de aplicação; o valor encriptado antigo não pode ser desencriptado noutro lugar." },
          ],
        },
        {
          id: "ref-tray", title: "Ícone da bandeja e menu",
          blocks: [
            { html: `<p>Fechar a janela (com “minimizar para a bandeja” ativo) oculta-a na área de notificação. Clique com o botão esquerdo no ícone da bandeja para restaurar a janela.</p>
              <p>O botão direito abre o menu da bandeja. Abrir o menu deliberadamente <strong>não</strong> eleva nem restaura a janela principal.</p>
              <ul>
                <li><strong>Mostrar janela principal</strong> — restaurar a janela.</li>
                <li><strong>Verificar agora</strong> — executar uma verificação.</li>
                <li><strong>Pausa / Retomar</strong> — alternar a verificação automática.</li>
                <li><strong>Iniciar com o Windows</strong> — o estado assinalado reflete a definição atual.</li>
                <li><strong>Ajuda / Guia do utilizador</strong> — mudar para o separador Ajuda integrado.</li>
                <li><strong>Sobre</strong> — versão, pasta de dados, estado de licença, intervalo, destinatários, servidor SMTP e lista de origens de deteção.</li>
                <li><strong>Subscrever / Comprar…</strong> — abrir a página de subscrição na Microsoft Store.</li>
                <li><strong>Serviço em segundo plano</strong> — assinalado significa que o serviço está a correr; clique para iniciar/parar.</li>
                <li><strong>Sair</strong> — terminar completamente o programa.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "O menu da bandeja ao clicar com o botão direito.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Caixa de diálogo Sobre",
          blocks: [
            { html: `<p>A caixa de diálogo Sobre pode ser aberta a partir de dois locais: o link de texto “Sobre” à direita da faixa de marca superior, ou o menu da bandeja → Sobre; ambos fazem o mesmo.</p>
              <p>A caixa mostra a versão, créditos de design e código, pasta de dados, pasta de registos, intervalo de verificação, destinatários e servidor SMTP configurados, a lista ordenada de origens de deteção de IP, e o <strong>estado de licença</strong> atual (teste / dias restantes / a expirar / subscrito / expirado). As origens são tentadas por ordem e a primeira IPv4 bem-sucedida é usada.</p>` },
            { img: "about-new.png", cap: "Caixa de diálogo Sobre com estado de licença e lista de origens de deteção.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Serviço de monitorização em segundo plano",
          blocks: [
            { html: `<p>Por defeito, a aplicação é um programa de secretária normal: monitoriza apenas enquanto tem a sessão iniciada e a aplicação está a correr. Se quiser que monitorize logo no arranque, sem que ninguém tenha iniciado sessão (por exemplo, um servidor que reinicia sem supervisão), active “Activar serviço de monitorização em segundo plano” nas Definições.</p>
              <ul>
                <li>Ao activar, a aplicação instala um serviço que corre como SYSTEM e arranca automaticamente no arranque.</li>
                <li>Enquanto o serviço corre, o serviço realiza as verificações periódicas e envia e-mail; a GUI apenas mostra estado e definições, e o emblema diz “Serviço a monitorizar”.</li>
                <li>Quando o serviço para, a GUI retoma a monitorização automaticamente.</li>
                <li>Activar/desactivar o serviço requer direitos de administrador (UAC).</li>
              </ul>` },
            { note: "warn", title: "Partilha um único ficheiro de configuração", body: "O serviço e a GUI leem o mesmo <code>config\\config.json</code>. Preencha e guarde SMTP, intervalo e outras definições antes de activar o serviço." },
            { note: "info", title: "Alternar também a partir da bandeja", body: "O item 'Serviço de monitorização em segundo plano' no menu da bandeja com o botão direito também inicia/para o serviço; a sua marca mostra se está a correr." },
          ],
        },
        {
          id: "ref-ipv6", title: "Suporte de IPv6",
          blocks: [
            { html: `<p>A monitorização automática de mudanças cobre apenas a saída <strong>IPv4</strong> pública. O software também deteta o endereço IPv6 global da máquina e mostra-o no cartão principal e nas notificações. O botão “Teste IPv6” executa uma verificação única e “Activar IPv6 local” guia-o na ativação do IPv6 com direitos de administrador (é reiniciado com elevação e comunica o resultado).</p>` },
            { note: "info", title: "Ainda é necessário o suporte do router", body: "Activar o IPv6 no PC não basta; o router/ISP também tem de fornecer IPv6. Atrás de uma NAT de nível operador, as ligações de entrada continuam impossíveis." },
          ],
        },
        {
          id: "ref-language", title: "Pacotes de idioma",
          blocks: [
            { html: `<p>A interface é totalmente localizada através de pacotes <code>.ini</code> na pasta <code>lang</code> (<code>key=value</code>, UTF-8). Clique no botão do globo para mudar de idioma; a escolha é guardada e aplicada imediatamente. Para adicionar um idioma, coloque um novo ficheiro <code>&lt;locale&gt;.ini</code> em <code>lang</code>; aparecerá na lista no próximo arranque.</p>` },
            { note: "tip", title: "As chaves em falta têm alternativa", body: "Se faltar uma chave a um pacote, o software volta ao texto em inglês integrado (ou mostra a própria chave), pelo que uma tradução parcial também funciona." },
          ],
        },
        {
          id: "ref-license", title: "Teste e subscrição",
          blocks: [
            { html: `<p>O IP Poster é gratuito para experimentar durante <strong>30 dias</strong> com todas as funcionalidades ativas. Após o teste custa <strong>1,99 USD por ano</strong>, faturado através da <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Teste</strong> — 30 dias, funcionalidade completa.</li>
                <li><strong>Subscrição</strong> — 1,99 USD/ano via Microsoft Store. A licença segue a sua conta Microsoft, pelo que reinstalar ou mudar para outro PC com a mesma conta a restaura automaticamente.</li>
                <li><strong>Após expiração</strong> — os novos e-mails de mudança de IP param e é enviado um lembrete de renovação em vez disso; renovar restaura todas as notificações.</li>
                <li><strong>Estado</strong> — o software verifica o estado da subscrição através da Microsoft Store no arranque.</li>
              </ul>` },
            { note: "info", title: "Ver dias restantes em Sobre", body: "A caixa de diálogo Sobre mostra dias de teste restantes, aviso de expiração iminente ou estado subscrito. Após expiração, renove via Store usando a entrada Subscrever no menu da bandeja ou a caixa de diálogo Sobre." },
            { note: "warn", title: "Gira a faturação na Store", body: "Compra, renovação, cancelamento e reembolsos são tratados pela Microsoft Store. As regras de subscrição e pagamento seguem os termos da Store." },
          ],
        },
        {
          id: "ref-faq", title: "Resolução de problemas / FAQ",
          blocks: [
            { faq: [
              { q: "Não chega nenhum e-mail", a: "Verifique o servidor SMTP, a porta e o modo de segurança e certifique-se de que usa uma palavra-passe específica da aplicação, não a sua palavra-passe de início de sessão. Use “Enviar teste” para ver o erro exato. Verifique também a pasta de spam." },
              { q: "Código de aplicação rejeitado", a: "A maioria dos fornecedores exige uma palavra-passe específica da aplicação (código de autorização) gerada nas definições web do fornecedor. O QQ e o 163 também exigem que o serviço SMTP esteja activado." },
              { q: "A deteção do IP público falha", a: "Todas as origens de deteção podem estar inacessíveis. Verifique a sua ligação à Internet e a firewall. As origens são tentadas por ordem; a caixa de diálogo Sobre lista-as." },
              { q: "Chinês ilegível na interface", a: "O projeto é compilado com /utf-8. Se o modificar e recompilar, mantenha essa opção do compilador." },
              { q: "“Abrir pasta de dados” não faz nada", a: "O programa usa uma janela de pasta integrada em vez do Explorador. Se o próprio Explorador estiver danificado, reinicie-o ou reinicie o sistema." },
              { q: "A lista de idiomas parece incompleta", a: "A lista pendente de idiomas agora tem uma barra de deslocamento; desloque-a para ver todos os pacotes. Use a caixa de pesquisa no topo desta página para encontrar tópicos em vários idiomas." },
              { q: "Recebi um aviso sem uma mudança real", a: "A monitorização das placas locais é separada da monitorização do IP público. Se estiver ativa, uma mudança de um endereço LAN/IPv6 também aciona uma notificação." },
              { q: "A configuração antiga não abre depois de mudar de PC", a: "As palavras-passe são encriptadas com DPAPI para o utilizador original. Reintroduza o código de aplicação na nova máquina; o resto das definições é portátil." },
              { q: "Pode monitorizar sem ter a aplicação aberta?", a: "Sim. Active o serviço de monitorização em segundo plano nas Definições; este corre como SYSTEM no arranque e monitoriza/envia e-mail sem que ninguém tenha iniciado sessão. A ativação requer direitos de administrador (UAC)." },
              { q: "O que é mostrado quando o serviço está a correr?", a: "O emblema de estado diz “Serviço a monitorizar” e indica que a monitorização foi passada para o serviço em segundo plano; a GUI apenas mostra estado e definições." },
              { q: "Onde está Sobre na janela principal?", a: "A faixa de marca superior tem um link de texto “Sobre” à direita; o menu da bandeja também tem um item Sobre." },
              { q: "Posso ainda usá-lo após o teste expirar?", a: "Após a expiração, os novos e-mails de mudança de IP param e é enviado um lembrete de renovação em vez disso. Renovar na Microsoft Store restaura todas as notificações. A caixa de diálogo Sobre mostra dias restantes e estado de subscrição." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Parte 3 · Legal",
      items: [
        {
          id: "disclaimer", title: "Aviso legal",
          blocks: [
            { html: `<h3>Fornecido “como está”</h3>
              <p>O software é fornecido “como está”, sem qualquer garantia expressa ou implícita de adequação, fiabilidade, ausência de erros ou aptidão para um propósito específico.</p>
              <h3>Use por sua conta e risco</h3>
              <p>Compreende e concorda que usa o software por sua conta e risco. Na máxima medida permitida por lei, o programador não é responsável por qualquer perda direta ou indireta, incluindo, mas não se limitando a, perda de dados, interrupção de negócio, danos no dispositivo ou notificações de mudança de IP perdidas ou falsas, decorrentes do uso ou da impossibilidade de usar o software.</p>
              <h3>Não para alertas de produção</h3>
              <p>Esta é uma ferramenta de conveniência para cenários de IP dinâmico. Não dependa dela como único mecanismo de alerta para sistemas de produção ou críticos para a segurança.</p>
              <h3>Subscrição</h3>
              <p>Uma subscrição concede uma licença para usar o software. Não é um compromisso sobre os resultados da monitorização ou a disponibilidade do serviço. A faturação, a renovação e os reembolsos são executados pela Microsoft Store nos seus próprios termos.</p>` },
          ],
        },
        {
          id: "privacy", title: "Política de privacidade",
          blocks: [
            { html: `<p>Esta aplicação é executada inteiramente no seu próprio computador e não carrega definições, registos ou resultados de deteção para nenhum servidor. Só se liga à internet para:</p>
              <ol>
                <li><strong>Ler o seu IP público</strong> — são enviados pedidos aos serviços de consulta de IP para obter o seu endereço público; como em qualquer pedido web, o serviço pode ver o seu endereço IP. As fontes podem ser alteradas em <code>config.json</code>.</li>
                <li><strong>A caixa de correio que configurar</strong> — os e-mails de notificação (IP público, informações das placas locais) são enviados apenas para os destinatários que especificar, através do servidor SMTP que introduzir.</li>
                <li><strong>Microsoft Store</strong> — comunicação padrão da Store para licenciamento e faturação da subscrição.</li>
              </ol>
              <p>Todos os resultados de deteção, definições e registos são guardados na pasta de dados do IPPoster (abrível a partir das Definições). Nada é carregado para outro lugar. Não há telemetria, análises nem publicidade.</p>` },
            { note: "tip", title: "Está no controlo", body: "Elimine a pasta de dados para remover todos os dados locais. Como nada é armazenado remotamente, desinstalar o programa não deixa nenhuma cópia no servidor." },
          ],
        },
      ],
    },
  ],
};