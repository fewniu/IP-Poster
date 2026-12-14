/* IP Poster ayuda — Español (España) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["es-ES"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Buscar en la ayuda…",
    searchEmpty: "Sin temas coincidentes",
    tocTitle: "Contenido",
    langSearchPlaceholder: "Buscar idioma…",
    themeLight: "Cambiar a modo claro",
    themeDark: "Cambiar a modo oscuro",
    onThisPage: "En esta página",
    prev: "Anterior",
    next: "Siguiente",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Parte 1 · Primeros pasos",
      items: [
        {
          id: "intro", title: "Qué hace este software",
          blocks: [
            { html: `<p class="lead">IP Poster es una herramienta portable de Windows que comprueba la dirección IPv4 pública de este equipo según un horario y le envía un correo cuando esa dirección cambia. También puede supervisar las direcciones de cada adaptador de red local (LAN / IPv6).</p>` },
            { html: `<p>Está pensado para banda ancha doméstica con IP dinámica, acceso remoto (Escritorio remoto, NAS, SSH) y escenarios DDNS donde un nombre de host fijo apunta a una dirección cambiante. No hay servidor ni cuenta: todo funciona localmente en su equipo. Puede usarlo como una aplicación de escritorio normal, o activar el «servicio de monitorización en segundo plano» opcional en Ajustes para que empiece a monitorizar y enviar correo al arrancar, incluso antes de que alguien inicie sesión.</p>` },
            { note: "tip", title: "Se ejecuta por completo en su PC", body: "Las únicas conexiones salientes son el buzón que usted configura y el Microsoft Store para la licencia. Nada más." },
          ],
        },
        {
          id: "install", title: "Instalación y primera ejecución",
          blocks: [
            { html: `<p>IP Poster es un ejecutable, una carpeta <code>lang</code> y una carpeta <code>config</code> de escritura. Puede obtenerlo de dos formas:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — instálelo como cualquier otra aplicación; la licencia se gestiona automáticamente.</li>
                <li><strong>Copia portable</strong> — extraiga la carpeta a cualquier sitio con permisos de escritura y ejecute <code>IPPoster.exe</code>. No requiere instalación.</li>
              </ul>` },
            { html: `<p>En el primer inicio, la aplicación comprueba la instancia única, carga su idioma y comienza a supervisar a los pocos segundos. La primera comprobación solo registra una línea de base; no se envía correo hasta que la dirección cambie de verdad (salvo que active la opción de correo de línea de base).</p>` },
            { note: "warn", title: "Evite carpetas protegidas", body: "Si coloca la versión portable en <code>C:\\Program Files</code> u otra ubicación protegida, un usuario normal no puede escribir la carpeta <code>config</code>. Colóquela en un sitio con escritura, por ejemplo <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "La pestaña Supervisar en el primer inicio, ya con la IP pública y los adaptadores locales." },
          ],
        },
        {
          id: "quickstart", title: "Inicio rápido (3 minutos)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Abra Configuración</strong> y rellene el servidor SMTP, la cuenta, la contraseña de aplicación, el remitente y los destinatarios.</li>
              <li><strong>Haga clic en “Enviar prueba”</strong> para confirmar que recibe correo.</li>
              <li><strong>Establezca el intervalo de comprobación</strong> (minutos) y haga clic en “Guardar”.</li>
              <li><strong>Vuelva a la pestaña Supervisar</strong> y espere a la primera comprobación automática.</li>
            </ol>` },
            { note: "info", title: "Primero la línea de base", body: "La primera comprobación con éxito solo fija la línea de base. Solo los cambios reales crean una fila de historial y envían un correo." },
          ],
        },
        {
          id: "configure-mail", title: "Configurar su buzón",
          blocks: [
            { html: `<p>La mayoría de proveedores solo necesitan el ajuste predefinido. Elija el proveedor y se rellenarán servidor, puerto y modo de seguridad.</p>` },
            { img: "settings.png", cap: "La pestaña Configuración: servidor SMTP, opciones de supervisión y supervisión de IP local." },
            { html: `<table>
              <thead><tr><th>Campo</th><th>Significado</th></tr></thead>
              <tbody>
                <tr><td>Proveedor de correo</td><td>Un ajuste predefinido que rellena servidor, puerto y seguridad. Elija “Personalizado” para introducirlos manualmente.</td></tr>
                <tr><td>Servidor</td><td>El host SMTP, p. ej. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Puerto</td><td>Normalmente 465 (SSL/TLS) o 587 (STARTTLS).</td></tr>
                <tr><td>Seguridad</td><td>SSL/TLS 465, STARTTLS 587 o sin cifrar 25.</td></tr>
                <tr><td>Cuenta</td><td>La dirección completa del buzón, p. ej. <code>name@qq.com</code>.</td></tr>
                <tr><td>Contraseña / código de app</td><td>La contraseña específica de la aplicación (código de autorización), no su contraseña de inicio de sesión.</td></tr>
                <tr><td>Remitente</td><td>La dirección De. Déjela en blanco para usar la de la cuenta.</td></tr>
                <tr><td>Destinatarios</td><td>Una o más direcciones separadas por punto y coma.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Códigos de app, no contraseñas", body: "QQ, 163, Gmail, Outlook y la mayoría requieren una contraseña específica de aplicación generada en la configuración web. Vea “Obtener una contraseña de app”." },
          ],
        },
        {
          id: "test-mail", title: "Enviar un correo de prueba",
          blocks: [
            { html: `<p>Haga clic en <strong>Enviar prueba</strong> en la pestaña Configuración. La aplicación realizará una consulta real de IP pública y un escaneo de adaptadores locales, y enviará un mensaje con el mismo formato unificado de las notificaciones. Un cuadro de éxito significa que su configuración SMTP es correcta.</p>` },
            { note: "info", title: "Mismo formato que el correo real", body: "El correo de prueba muestra hora, nombre de host, motivo, detalles de IP pública y la lista completa de adaptadores locales, para que vea exactamente cómo es una notificación real." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Parte 2 · Referencia",
      items: [
        {
          id: "ref-monitor", title: "Pestaña Supervisar (ventana principal)",
          blocks: [
            { html: `<p>La pestaña Supervisar es la pantalla principal. Muestra la IP pública actual, los adaptadores de red locales y el historial de cambios de IP.</p>` },
            { img: "main-monitor.png", cap: "Pestaña Supervisar." },
            { html: `<h3>Tarjeta de IP pública</h3>
              <ul>
                <li><strong>IP pública actual</strong> — la última dirección IPv4 de salida detectada, con insignia de estado (Supervisando / En pausa / Comprobando / Servicio supervisando).</li>
                <li><strong>Red local</strong> — la IPv4 LAN principal de este equipo, p. ej. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — la dirección global IPv6 si está disponible; si no, una nota de que solo se encontró una dirección de enlace local.</li>
              </ul>
              <h3>Botones</h3>
              <ul>
                <li><strong>Comprobar ahora</strong> — ejecuta una comprobación inmediatamente sin esperar el intervalo.</li>
                <li><strong>Pausar / Reanudar</strong> — detiene o reinicia las comprobaciones automáticas; el temporizador se suspende.</li>
                <li><strong>Prueba IPv6</strong> — ejecuta una comprobación única de conectividad/detección IPv6.</li>
              </ul>
              <h3>Línea de estado</h3>
              <p>Muestra la última hora de comprobación, la cuenta atrás de la próxima y el intervalo actual, p. ej. <em>Próxima comprobación: 59:54 (cada 60 min)</em>. Si el servicio en segundo plano está ejecutándose, indica que la supervisión se ha delegado al servicio.</p>
              <h3>Barra de marca superior</h3>
              <p>El banner superior degradado tiene un enlace de texto «Acerca de» a la derecha; haga clic para abrir el cuadro Acerca de. La pastilla de estado junto a él muestra si la supervisión está activa.</p>` },
            { html: `<h3>Conexiones de red local</h3>
              <p>Una tabla de adaptadores activos, con acceso a internet y no virtuales: nombre, IPv4 e IPv6. Los adaptadores virtuales (VPN, Hyper-V, VMware, VirtualBox, bucle local) se excluyen automáticamente. Cada resultado también se escribe en el registro de adaptadores locales.</p>` },
            { html: `<h3>Historial de cambios de IP</h3>
              <p>Una fila por cambio real: hora de comprobación, IP anterior, IP nueva y estado del correo. Haga clic derecho en una fila para copiar la IP, reenviar esa notificación o borrar todos los registros.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Pestaña Configuración",
          blocks: [
            { img: "settings.png", cap: "Pestaña Configuración." },
            { html: `<h3>Servidor de correo SMTP</h3>
              <p>Presets integrados: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Elegir un preset rellena servidor, puerto y seguridad; elija “Personalizado” para introducirlos manualmente. Una pista bajo los campos le recuerda cómo obtener el código de app del proveedor elegido.</p>
              <h3>Supervisión</h3>
              <table>
                <thead><tr><th>Opción</th><th>Significado</th></tr></thead>
                <tbody>
                  <tr><td>Idioma</td><td>Idioma de la interfaz. Cualquier paquete <code>.ini</code> en <code>lang</code> aparece aquí.</td></tr>
                  <tr><td>Intervalo de comprobación (min)</td><td>Con qué frecuencia comprobar la IP pública. Por defecto 60.</td></tr>
                  <tr><td>Timeout de conexión (seg)</td><td>Tiempo de espera por fuente. Mínimo 3, por defecto 10.</td></tr>
                  <tr><td>Nombre del dispositivo</td><td>Un nombre para esta máquina, mostrado en los correos de notificación para distinguir varios PCs.</td></tr>
                  <tr><td>Iniciar con Windows</td><td>Registra el programa para que se inicie automáticamente.</td></tr>
                  <tr><td>Minimizar a la bandeja al cerrar</td><td>Cerrar la ventana la oculta en el área de notificación en lugar de salir.</td></tr>
                  <tr><td>Notificar al cambiar la IP</td><td>Muestra una burbuja de la bandeja cuando cambia la IP.</td></tr>
                  <tr><td>Enviar correo de línea de base en el primer inicio</td><td>Cuando aún no hay historial, envía un mensaje de línea de base.</td></tr>
                </tbody>
              </table>
              <h3>Supervisión de IP local</h3>
              <table>
                <thead><tr><th>Opción</th><th>Significado</th></tr></thead>
                <tbody>
                  <tr><td>Activar correo por cambio de IP local</td><td>También envía correo cuando cambia la dirección de un adaptador local. La información del adaptador siempre se muestra en la pantalla principal, con o sin esta opción.</td></tr>
                  <tr><td>Preferir IPv4 pública (no privada)</td><td>Al elegir la “IPv4 local”, prefiere una dirección pública (no RFC1918) si existe.</td></tr>
                </tbody>
              </table>
              <h3>Servicio de monitorización en segundo plano</h3>
              <p>Marcar “Activar servicio de monitorización en segundo plano (se ejecuta al inicio, sin necesidad de iniciar sesión)” instala un servicio que se ejecuta como SYSTEM y comienza a monitorizar/enviar al arrancar, antes de que alguien inicie sesión. Véase la sección “Servicio de monitorización en segundo plano”.</p>` },
            { html: `<h3>Botones</h3>
              <ul>
                <li><strong>Guardar</strong> — valida y escribe la configuración en <code>config\\config.json</code>.</li>
                <li><strong>Enviar prueba</strong> — envía un mensaje de prueba con la configuración actual (guarda antes).</li>
                <li><strong>Abrir carpeta de datos</strong> — abre el explorador de carpetas integrado de <code>config</code>.</li>
                <li><strong>Activar IPv6 local</strong> — activación guiada de IPv6, requiere derechos de administrador.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Correo de notificación",
          blocks: [
            { html: `<p>Todas las notificaciones — cambio de IP pública, cambio de red local y correo de prueba — comparten un formato unificado:</p>
              <ol>
                <li><strong>Hora</strong> y <strong>nombre de host</strong>.</li>
                <li><strong>Motivo del cambio</strong> (IP pública cambiada / adaptador local cambiado / prueba).</li>
                <li><strong>Detalles de la IP pública</strong> — IPv4, y si está disponible IPv6, con la fuente de detección.</li>
                <li><strong>Lista de adaptadores de red local</strong> — cada adaptador activo con su IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Solo los cambios reales envían correo", body: "Una búsqueda fallida o una dirección sin cambios no envía correo de cambio. Los fallos se registran y se muestran en la línea de estado." },
            { note: "tip", title: "Recordatorio de renovación", body: "Tras expirar la suscripción, la aplicación envía un recordatorio de renovación en lugar de correos de cambio de IP; renovar restaura las notificaciones normales de cambio." },
          ],
        },
        {
          id: "ref-history", title: "Historial y archivos de datos",
          blocks: [
            { html: `<table>
              <thead><tr><th>Ruta</th><th>Finalidad</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Toda la configuración. Las contraseñas se cifran con DPAPI de Windows.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Historial de cambios de IP (límite por defecto de 500 filas).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Registro de ejecución, fallos de detección, errores de fuente.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Instantáneas estructuradas de adaptadores, una por comprobación.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "La ventana integrada de carpeta de datos (Abrir carpeta de datos)." },
            { note: "warn", title: "La contraseña está ligada a este equipo", body: "Las contraseñas se cifran con DPAPI del usuario actual. Tras moverse a otro PC debe volver a introducir el código de app; el valor cifrado antiguo no puede descifrarse en otro lugar." },
          ],
        },
        {
          id: "ref-tray", title: "Icono y menú de la bandeja",
          blocks: [
            { html: `<p>Al cerrar la ventana (con “minimizar a la bandeja” activado) se oculta en el área de notificación. Un clic izquierdo en el icono restaura la ventana.</p>
              <p>Un clic derecho abre el menú de la bandeja. Al abrir el menú, deliberadamente <strong>no</strong> eleva ni restaura la ventana principal.</p>
              <ul>
                <li><strong>Mostrar ventana principal</strong> — restaura la ventana.</li>
                <li><strong>Comprobar ahora</strong> — ejecuta una comprobación.</li>
                <li><strong>Pausar / Reanudar</strong> — alterna la comprobación automática.</li>
                <li><strong>Iniciar con Windows</strong> — el estado marcado refleja la configuración actual.</li>
                <li><strong>Ayuda / Guía de usuario</strong> — cambia a la pestaña Ayuda integrada.</li>
                <li><strong>Acerca de</strong> — versión, carpeta de datos, estado de licencia, intervalo, destinatarios, servidor SMTP y lista de fuentes de detección.</li>
                <li><strong>Suscribirse / Comprar…</strong> — abre la página de suscripción en Microsoft Store.</li>
                <li><strong>Servicio en segundo plano</strong> — marcado significa que el servicio está ejecutándose; clic para iniciar/detener.</li>
                <li><strong>Salir</strong> — sale del programa por completo.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "El menú del botón derecho de la bandeja.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Cuadro Acerca de",
          blocks: [
            { html: `<p>El cuadro Acerca de se puede abrir desde dos lugares: el enlace de texto «Acerca de» a la derecha de la banda superior de marca, o el menú de bandeja → Acerca de; ambos hacen lo mismo.</p>
              <p>El cuadro muestra la versión, créditos de diseño y código, carpeta de datos, carpeta de registros, intervalo, destinatarios y servidor SMTP configurados, la lista ordenada de fuentes de detección de IP, y el <strong>estado de licencia</strong> actual (prueba / días restantes / próximo a expirar / suscrito / expirado). Las fuentes se prueban en orden y se usa la primera IPv4 que se resuelve con éxito.</p>` },
            { img: "about-new.png", cap: "Cuadro Acerca de con estado de licencia y lista de fuentes de detección.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Servicio de monitorización en segundo plano",
          blocks: [
            { html: `<p>Por defecto la app es un programa de escritorio normal: solo monitoriza mientras usted ha iniciado sesión y la app está en ejecución. Si quiere que monitorice justo al arrancar, sin que nadie haya iniciado sesión (por ejemplo, un servidor que reinicia desatendido), active “Activar servicio de monitorización en segundo plano” en Configuración.</p>
              <ul>
                <li>Al activarse, la app instala un servicio que se ejecuta como SYSTEM y se inicia automáticamente al arranque.</li>
                <li>Mientras el servicio se ejecuta, el servicio realiza las comprobaciones periódicas y envía correo; la GUI solo muestra estado y ajustes, y la insignia dice “Servicio monitorizando”.</li>
                <li>Cuando el servicio se detiene, la GUI retoma la monitorización automáticamente.</li>
                <li>Activar/desactivar el servicio requiere derechos de administrador (UAC).</li>
              </ul>` },
            { note: "warn", title: "Comparte un único archivo de configuración", body: "El servicio y la GUI leen el mismo <code>config\\config.json</code>. Rellene y guarde SMTP, intervalo y demás ajustes antes de activar el servicio." },
            { note: "info", title: "Alternar también desde la bandeja", body: "El elemento 'Servicio de monitorización en segundo plano' en el menú derecho de la bandeja también inicia/detiene el servicio; su marca indica si está en ejecución." },
          ],
        },
        {
          id: "ref-ipv6", title: "Compatibilidad con IPv6",
          blocks: [
            { html: `<p>La monitorización automática de cambios solo cubre el tráfico de salida <strong>IPv4</strong> público. La aplicación también detecta la dirección IPv6 global del equipo y la muestra en la tarjeta principal y en las notificaciones. El botón “Prueba IPv6” ejecuta una comprobación única, y “Activar IPv6 local” le guía para activar IPv6 con derechos de administrador (se relanza elevado e informa del resultado).</p>` },
            { note: "info", title: "Todavía se requiere soporte del router", body: "Activar IPv6 en el PC no basta; el router/ISP también debe ofrecer IPv6. Detrás de un CGNAT, las conexiones entrantes siguen siendo imposibles." },
          ],
        },
        {
          id: "ref-language", title: "Paquetes de idioma",
          blocks: [
            { html: `<p>La interfaz se localiza por completo mediante paquetes <code>.ini</code> en la carpeta <code>lang</code> (<code>clave=valor</code>, UTF-8). Haga clic en el botón del globo para cambiar de idioma; la elección se guarda y se aplica de inmediato. Para añadir un idioma, deje un nuevo <code>&lt;locale&gt;.ini</code> en <code>lang</code>; aparecerá en la lista en el siguiente inicio.</p>` },
            { note: "tip", title: "Las claves faltantes vuelven a caer", body: "Si a un paquete le falta una clave, la aplicación recurre al texto en inglés integrado (o muestra la propia clave), de modo que una traducción parcial sigue funcionando." },
          ],
        },
        {
          id: "ref-license", title: "Prueba y suscripción",
          blocks: [
            { html: `<p>IP Poster se puede probar gratis durante <strong>30 días</strong> con todas las funciones. Tras la prueba cuesta <strong>1,99 USD al año</strong>, facturado a través del <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Prueba</strong> — 30 días, funcionalidad completa.</li>
                <li><strong>Suscripción</strong> — 1,99 USD/año vía Microsoft Store. La licencia sigue a su cuenta de Microsoft, de modo que al reinstalar o pasar a otro PC (misma cuenta) se restaura automáticamente.</li>
                <li><strong>Tras expiración</strong> — los nuevos correos de cambio de IP se detienen y se envía un recordatorio de renovación en su lugar; renovar restaura todas las notificaciones.</li>
                <li><strong>Estado</strong> — la aplicación comprueba el estado de la suscripción a través del Microsoft Store al iniciar; también puede verlo en el cuadro Acerca de.</li>
              </ul>` },
            { note: "info", title: "Ver días restantes en Acerca de", body: "El cuadro Acerca de muestra días de prueba restantes, aviso de expiración próxima o estado suscrito. Tras expirar, renueve en la Store usando la entrada Suscribirse en el menú de bandeja o el cuadro Acerca de." },
            { note: "warn", title: "Gestione la facturación en la tienda", body: "La compra, renovación, cancelación y devoluciones las gestiona el Microsoft Store. Las reglas de suscripción y pago siguen sus términos." },
          ],
        },
        {
          id: "ref-faq", title: "Solución de problemas / preguntas frecuentes",
          blocks: [
            { faq: [
              { q: "No llega ningún correo", a: "Compruebe el servidor SMTP, el puerto y el modo de seguridad, y asegúrese de usar una contraseña específica de la aplicación, no su contraseña de inicio de sesión. Use “Enviar prueba” para ver el error exacto. Revise también la carpeta de spam." },
              { q: "Se rechaza el código de la app", a: "La mayoría de proveedores requieren una contraseña específica de aplicación (código de autorización) generada en la configuración web. QQ y 163 también requieren activar el servicio SMTP." },
              { q: "Falla la detección de la IP pública", a: "Puede que todas las fuentes estén inaccesibles. Compruebe la conexión y el firewall. Las fuentes se prueban en orden; el cuadro Acerca de las enumera." },
              { q: "Chino ilegible en la interfaz", a: "El proyecto se compila con /utf-8. Si lo modifica y recompila usted mismo, conserve esa opción del compilador." },
              { q: "“Abrir carpeta de datos” no hace nada", a: "El programa usa una ventana de carpetas integrada en lugar del Explorador. Si el Explorador está dañado, reinícielo o reinicie el sistema." },
              { q: "La lista de idiomas parece incompleta", a: "El desplegable de idiomas ahora tiene una barra de desplazamiento; desplácese para ver todos los paquetes. Use el buscador de esta página para hallar temas en varios idiomas." },
              { q: "Notificación sin un cambio real", a: "La supervisión de adaptadores locales es independiente de la de IP pública. Si está activada, un cambio en la dirección LAN/IPv6 también dispara una notificación." },
              { q: "La configuración antigua no abre tras cambiar de PC", a: "Las contraseñas están cifradas con DPAPI del usuario original. Vuelva a introducir el código de app en la nueva máquina; el resto de la configuración es portátil." },
              { q: "¿Puede monitorizar sin tener la app abierta?", a: "Sí. Active el servicio de monitorización en segundo plano en Configuración; se ejecuta como SYSTEM al arranque y monitoriza/envía correo sin que nadie haya iniciado sesión. La activación requiere derechos de administrador (UAC)." },
              { q: "¿Qué se muestra cuando el servicio está ejecutándose?", a: "La insignia de estado dice “Servicio monitorizando” e indica que la monitorización se ha delegado al servicio en segundo plano; la GUI solo muestra estado y ajustes." },
              { q: "¿Dónde está Acerca de en la ventana principal?", a: "La banda superior de marca tiene un enlace de texto “Acerca de” a la derecha; el menú de bandeja también tiene un elemento Acerca de." },
              { q: "¿Puedo seguir usándolo tras expirar la prueba?", a: "Tras la expiración, los nuevos correos de cambio de IP se detienen y se envía un recordatorio de renovación en su lugar. Renovar en Microsoft Store restaura todas las notificaciones. El cuadro Acerca de muestra días restantes y estado de suscripción." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Parte 3 · Legal",
      items: [
        {
          id: "disclaimer", title: "Renuncia de responsabilidad",
          blocks: [
            { html: `<h3>Proporcionado “tal cual”</h3>
              <p>El software se proporciona “tal cual”, sin ninguna garantía expresa o implícita de idoneidad, fiabilidad, ausencia de errores o adecuación a un propósito particular.</p>
              <h3>Úselo bajo su propio riesgo</h3>
              <p>Usted entiende y acepta que usa el software bajo su propio riesgo. En la medida máxima permitida por la ley, el desarrollador no es responsable de ninguna pérdida directa o indirecta, incluidos, entre otros, la pérdida de datos, la interrupción del negocio, los daños al dispositivo o las notificaciones de cambio de IP perdidas o falsas, derivadas del uso o de la imposibilidad de usar el software.</p>
              <h3>No es para alertas de producción</h3>
              <p>Es una herramienta de conveniencia para escenarios de IP dinámica. No dependa de ella como único mecanismo de alerta en sistemas de producción o críticos para la seguridad.</p>
              <h3>Suscripción</h3>
              <p>Una suscripción otorga una licencia para usar el software. No es un compromiso sobre resultados de supervisión ni disponibilidad del servicio. La facturación, la renovación y las devoluciones las ejecuta el Microsoft Store según sus propios términos.</p>` },
          ],
        },
        {
          id: "privacy", title: "Política de privacidad",
          blocks: [
            { html: `<p>Esta aplicación se ejecuta por completo en su propio ordenador y no sube ajustes, registros ni resultados de detección a ningún servidor. Solo se conecta a internet para:</p>
              <ol>
                <li><strong>Leer su IP pública</strong>: se envían solicitudes a servicios de consulta de IP para obtener su dirección pública; como en cualquier solicitud web, el servicio puede ver su dirección IP. Las fuentes se pueden cambiar en <code>config.json</code>.</li>
                <li><strong>El buzón que usted configura</strong> — los correos de notificación (IP pública, información de adaptadores locales) se envían solo a los destinatarios que especifica, a través del servidor SMTP que introduce.</li>
                <li><strong>Microsoft Store</strong> — comunicación estándar de la tienda para la licencia y la facturación de la suscripción.</li>
              </ol>
              <p>Todos los resultados de detección, la configuración y los registros se guardan en la carpeta de datos de IPPoster (se abre desde Configuración). No se sube nada a ningún otro sitio. No hay telemetría, analítica ni publicidad.</p>` },
            { note: "tip", title: "Usted tiene el control", body: "Elimine la carpeta de datos para quitar todos los datos locales. Como no se guarda nada de forma remota, desinstalar el programa no deja copia en el servidor." },
          ],
        },
      ],
    },
  ],
};