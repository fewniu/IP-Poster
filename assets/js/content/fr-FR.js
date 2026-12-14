/* IP Poster aide — Français (France) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["fr-FR"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Rechercher dans l'aide…",
    searchEmpty: "Aucun sujet correspondant",
    tocTitle: "Sommaire",
    langSearchPlaceholder: "Rechercher une langue…",
    themeLight: "Passer au mode clair",
    themeDark: "Passer au mode sombre",
    onThisPage: "Sur cette page",
    prev: "Précédent",
    next: "Suivant",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Partie 1 · Premiers pas",
      items: [
        {
          id: "intro", title: "Ce que fait ce logiciel",
          blocks: [
            { html: `<p class="lead">IP Poster est un outil Windows portable qui vérifie l'adresse IPv4 publique de cet ordinateur selon un calendrier et vous envoie un e-mail chaque fois que cette adresse change. Il peut également surveiller les adresses de chaque carte réseau locale (LAN / IPv6).</p>` },
            { html: `<p>Il est conçu pour le haut débit résidentiel avec IP dynamique, l'accès à distance (Bureau à distance, NAS, SSH) et les scénarios DDNS où un nom d'hôte fixe pointe vers une adresse changeante. Il n'y a ni serveur ni compte : tout s'exécute localement sur votre machine. Vous pouvez l'utiliser comme une application de bureau normale, ou activer le « service de surveillance en arrière-plan » optionnel dans les Paramètres pour qu'il commence à surveiller et à envoyer des mails au démarrage, même avant que quelqu'un ne se connecte.</p>` },
            { note: "tip", title: "S'exécute entièrement sur votre PC", body: "Les seules connexions sortantes vont vers la boîte aux lettres que vous configurez et vers le Microsoft Store pour la licence. Rien d'autre." },
          ],
        },
        {
          id: "install", title: "Installation et premier lancement",
          blocks: [
            { html: `<p>IP Poster est un seul exécutable plus un dossier <code>lang</code> et un dossier <code>config</code> accessible en écriture. Vous pouvez l'obtenir de deux manières :</p>
              <ul>
                <li><strong>Microsoft Store</strong> — installez-le comme n'importe quelle autre application du Store ; la licence est gérée automatiquement.</li>
                <li><strong>Copie portable</strong> — extrayez le dossier dans n'importe quel emplacement accessible en écriture et lancez <code>IPPoster.exe</code>. Aucune installation n'est requise.</li>
              </ul>` },
            { html: `<p>Au premier lancement, le logiciel vérifie qu'une seule instance s'exécute, charge votre pack de langue et commence la surveillance après environ cinq secondes. La première vérification ne fait qu'enregistrer une ligne de base ; aucun e-mail n'est envoyé tant que l'adresse ne change pas réellement (sauf si vous activez l'option d'e-mail de ligne de base).</p>` },
            { note: "warn", title: "Évitez les dossiers protégés", body: "Si vous placez la version portable sous <code>C:\\Program Files</code> ou un autre emplacement protégé, un utilisateur normal ne peut pas écrire dans le dossier <code>config</code>. Placez-la dans un emplacement accessible en écriture, par exemple <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "L'onglet Surveiller au premier lancement, affichant déjà l'IP publique actuelle et les cartes locales." },
          ],
        },
        {
          id: "quickstart", title: "Démarrage rapide (3 minutes)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Ouvrez Paramètres</strong> et renseignez le serveur SMTP, le compte, le mot de passe d'application, l'expéditeur et les destinataires.</li>
              <li><strong>Cliquez sur « Envoyer un test »</strong> pour confirmer que vous recevez bien du courrier.</li>
              <li><strong>Définissez l'intervalle de vérification</strong> (en minutes) et cliquez sur « Enregistrer ».</li>
              <li><strong>Revenez à l'onglet Surveiller</strong> et attendez la première vérification automatique.</li>
            </ol>` },
            { note: "info", title: "La ligne de base d'abord", body: "La première vérification réussie ne fait que définir la ligne de base. Seuls les vrais changements créent une ligne d'historique et déclenchent un e-mail." },
          ],
        },
        {
          id: "configure-mail", title: "Configurer votre boîte aux lettres",
          blocks: [
            { html: `<p>La plupart des fournisseurs ne nécessitent que le préréglage. Choisissez votre fournisseur et le serveur, le port et le mode de sécurité sont remplis pour vous.</p>` },
            { img: "settings.png", cap: "L'onglet Paramètres : serveur SMTP, options de surveillance et surveillance IP locale." },
            { html: `<table>
              <thead><tr><th>Champ</th><th>Signification</th></tr></thead>
              <tbody>
                <tr><td>Fournisseur de messagerie</td><td>Un préréglage qui remplit le serveur, le port et la sécurité. Choisissez « Personnalisé » pour les saisir manuellement.</td></tr>
                <tr><td>Serveur</td><td>L'hôte SMTP, p. ex. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Port</td><td>En général 465 (SSL/TLS) ou 587 (STARTTLS).</td></tr>
                <tr><td>Sécurité</td><td>SSL/TLS 465, STARTTLS 587 ou non chiffré 25.</td></tr>
                <tr><td>Compte</td><td>Votre adresse de boîte aux lettres complète, p. ex. <code>name@qq.com</code>.</td></tr>
                <tr><td>Mot de passe / code d'application</td><td>Le mot de passe spécifique à l'application (code d'autorisation), pas votre mot de passe de connexion.</td></tr>
                <tr><td>Expéditeur</td><td>L'adresse From. Laissez vide pour utiliser l'adresse du compte.</td></tr>
                <tr><td>Destinataires</td><td>Une ou plusieurs adresses, séparées par des points-virgules.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Codes d'application, pas mots de passe", body: "QQ, 163, Gmail, Outlook et la plupart des fournisseurs exigent un mot de passe spécifique à l'application généré dans les réglages web du fournisseur. Voir « Obtenir un mot de passe d'application » ci-dessous." },
          ],
        },
        {
          id: "test-mail", title: "Envoyer un e-mail de test",
          blocks: [
            { html: `<p>Cliquez sur <strong>Envoyer un test</strong> dans l'onglet Paramètres. Le logiciel effectue une véritable recherche d'IP publique et une analyse des cartes locales, puis envoie un message dans le même format unifié utilisé pour les notifications de changement. Une boîte de dialogue de succès signifie que vos réglages SMTP sont corrects.</p>` },
            { note: "info", title: "Même format que le courrier réel", body: "L'e-mail de test affiche l'heure actuelle, le nom d'hôte, le motif, les détails de l'IP publique et la liste complète des cartes locales, afin que vous puissiez prévisualiser exactement à quoi ressemble une vraie notification." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Partie 2 · Référence",
      items: [
        {
          id: "ref-monitor", title: "Onglet Surveiller (fenêtre principale)",
          blocks: [
            { html: `<p>L'onglet Surveiller est l'écran principal. Il affiche l'IP publique actuelle, les cartes réseau locales et l'historique des changements d'IP.</p>` },
            { img: "main-monitor.png", cap: "Onglet Surveiller." },
            { html: `<h3>Carte IP publique</h3>
              <ul>
                <li><strong>IP publique actuelle</strong> — la dernière adresse IPv4 de sortie détectée, avec un badge d'état (Surveillance / En pause / Vérification / Surveillance par le service).</li>
                <li><strong>Réseau local</strong> — l'IPv4 LAN principale de cette machine, p. ex. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — l'adresse IPv6 globale si disponible, sinon une note indiquant qu'une seule adresse link-local a été trouvée.</li>
              </ul>
              <h3>Boutons</h3>
              <ul>
                <li><strong>Vérifier maintenant</strong> — exécuter une vérification immédiatement sans attendre l'intervalle.</li>
                <li><strong>Pause / Reprendre</strong> — arrêter ou redémarrer les vérifications automatiques ; le minuteur est suspendu pendant la pause.</li>
                <li><strong>Test IPv6</strong> — exécuter une vérification ponctuelle de connectivité/détection IPv6.</li>
              </ul>
              <h3>Ligne d'état</h3>
              <p>Affiche l'heure de la dernière vérification, le compte à rebours de la suivante et l'intervalle actuel, p. ex. <em>Prochaine vérification : 59:54 (toutes les 60 min)</em>. Si le service d'arrière-plan est en cours d'exécution, il est noté que la surveillance a été confiée au service.</p>
              <h3>Barre de marque supérieure</h3>
              <p>La bannière à dégradé supérieure a un lien texte « À propos » à droite ; cliquez dessus pour ouvrir la boîte de dialogue À propos. La pilule d'état à côté indique si la surveillance est active.</p>` },
            { html: `<h3>Connexions réseau locales</h3>
              <p>Un tableau des cartes actives, connectées à Internet et non virtuelles : nom, IPv4 et IPv6. Les cartes virtuelles (VPN, Hyper-V, VMware, VirtualBox, bouclage) sont exclues automatiquement. Chaque résultat de vérification est également écrit dans le journal des cartes locales.</p>` },
            { html: `<h3>Historique des changements d'IP</h3>
              <p>Une ligne par changement réel : heure de vérification, ancienne IP, nouvelle IP et état du courrier. Cliquez avec le bouton droit sur une ligne pour copier l'IP, renvoyer cette notification ou effacer tous les enregistrements.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Onglet Paramètres",
          blocks: [
            { img: "settings.png", cap: "Onglet Paramètres." },
            { html: `<h3>Serveur de messagerie SMTP</h3>
              <p>Préréglages intégrés : QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Choisir un préréglage remplit le serveur, le port et la sécurité ; choisissez « Personnalisé » pour les saisir manuellement. Un indice sous les champs vous rappelle comment obtenir le code d'application pour le fournisseur sélectionné.</p>
              <h3>Surveillance</h3>
              <table>
                <thead><tr><th>Réglage</th><th>Signification</th></tr></thead>
                <tbody>
                  <tr><td>Langue</td><td>Langue de l'interface. Tout pack <code>.ini</code> dans le dossier <code>lang</code> apparaît ici.</td></tr>
                  <tr><td>Intervalle de vérification (minutes)</td><td>Fréquence de vérification de l'IP publique. Par défaut 60.</td></tr>
                  <tr><td>Délai de connexion (secondes)</td><td>Délai de requête par source. Minimum 3, défaut 10.</td></tr>
                  <tr><td>Nom de l'appareil</td><td>Un nom pour cette machine, affiché dans les e-mails de notification pour distinguer plusieurs PC.</td></tr>
                  <tr><td>Démarrer avec Windows</td><td>Enregistrer le programme pour qu'il démarre automatiquement avec l'utilisateur actuel.</td></tr>
                  <tr><td>Réduire dans la zone de notification à la fermeture</td><td>Fermer la fenêtre la masque dans la zone de notification au lieu de quitter.</td></tr>
                  <tr><td>Notifier en cas de changement d'IP</td><td>Afficher une bulle dans la zone de notification quand l'IP change.</td></tr>
                  <tr><td>Envoyer un e-mail de ligne de base au premier lancement</td><td>Lorsqu'il n'y a pas encore d'historique, envoyer un message de ligne de base.</td></tr>
                </tbody>
              </table>
              <h3>Surveillance IP locale</h3>
              <table>
                <thead><tr><th>Réglage</th><th>Signification</th></tr></thead>
                <tbody>
                  <tr><td>Activer l'e-mail de changement d'IP locale</td><td>Envoyer aussi un e-mail lorsqu'une adresse de carte locale change. Les informations sur les cartes sont toujours affichées sur l'écran principal, indépendamment de cette option.</td></tr>
                  <tr><td>Préférer l'IPv4 publique (non privée)</td><td>Lors du choix de l'« IPv4 locale », préférer une adresse publique (non RFC1918) si elle existe.</td></tr>
                </tbody>
              </table>
              <h3>Service de surveillance en arrière-plan</h3>
              <p>Cocher « Activer le service de surveillance en arrière-plan (s'exécute au démarrage, sans connexion) » installe un service qui s'exécute en tant que SYSTEM et commence la surveillance/l'envoi au démarrage, avant que quelqu'un ne se connecte. Voir la section « Service de surveillance en arrière-plan ».</p>` },
            { html: `<h3>Boutons</h3>
              <ul>
                <li><strong>Enregistrer</strong> — valider et écrire la configuration dans <code>config\\config.json</code>.</li>
                <li><strong>Envoyer un test</strong> — envoyer un message de test avec les réglages actuels (enregistre d'abord).</li>
                <li><strong>Ouvrir le dossier de données</strong> — ouvrir l'explorateur de dossiers intégré pour <code>config</code>.</li>
                <li><strong>Activer l'IPv6 locale</strong> — activation guidée de l'IPv6, nécessite des droits d'administrateur.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "E-mail de notification",
          blocks: [
            { html: `<p>Toutes les notifications — changement d'IP publique, changement de réseau local et e-mail de test — partagent un format unifié :</p>
              <ol>
                <li><strong>Heure</strong> et <strong>nom d'hôte</strong>.</li>
                <li><strong>Motif du changement</strong> (IP publique changée / carte locale changée / test).</li>
                <li><strong>Détails de l'IP publique</strong> — IPv4, et IPv6 si disponible, avec la source de détection.</li>
                <li><strong>Liste des cartes réseau locales</strong> — chaque carte active avec son IPv4/IPv6.</li>
              </ol>` },
            { note: "info", title: "Seuls les vrais changements envoient un e-mail", body: "Une recherche échouée ou une adresse inchangée n'envoie pas d'e-mail de changement. Les échecs sont consignés et affichés dans la ligne d'état à la place." },
            { note: "tip", title: "Rappel de renouvellement", body: "Après l'expiration de l'abonnement, l'application envoie un rappel de renouvellement au lieu des e-mails de changement d'IP ; le renouvellement restaure les notifications de changement normales." },
          ],
        },
        {
          id: "ref-history", title: "Historique et fichiers de données",
          blocks: [
            { html: `<table>
              <thead><tr><th>Chemin</th><th>Rôle</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Tous les réglages. Les mots de passe sont chiffrés avec Windows DPAPI.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>Historique des changements d'IP (limite par défaut 500 lignes).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Journal d'exécution, échecs de détection, erreurs de source.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Instantanés structurés des cartes, un par vérification.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "La fenêtre intégrée du dossier de données (Ouvrir le dossier de données)." },
            { note: "warn", title: "Le mot de passe est lié à cet ordinateur", body: "Les mots de passe sont chiffrés avec DPAPI pour l'utilisateur actuel. Après avoir changé de PC, vous devez ressaisir le code d'application ; l'ancienne valeur chiffrée ne peut pas être déchiffrée ailleurs." },
          ],
        },
        {
          id: "ref-tray", title: "Icône de zone de notification et menu",
          blocks: [
            { html: `<p>Fermer la fenêtre (avec « réduire dans la zone de notification » activé) la masque dans la zone de notification. Cliquez avec le bouton gauche sur l'icône pour restaurer la fenêtre.</p>
              <p>Le clic droit ouvre le menu de la zone de notification. Ouvrir le menu ne fait volontairement <strong>pas</strong> remonter ni restaurer la fenêtre principale.</p>
              <ul>
                <li><strong>Afficher la fenêtre principale</strong> — restaurer la fenêtre.</li>
                <li><strong>Vérifier maintenant</strong> — exécuter une vérification.</li>
                <li><strong>Pause / Reprendre</strong> — basculer la vérification automatique.</li>
                <li><strong>Démarrer avec Windows</strong> — l'état coché reflète le réglage actuel.</li>
                <li><strong>Aide / Guide utilisateur</strong> — basculer vers l'onglet Aide intégré.</li>
                <li><strong>À propos</strong> — version, dossier de données, statut de licence, intervalle, destinataires, serveur SMTP et liste des sources de détection.</li>
                <li><strong>S'abonner / Acheter…</strong> — ouvrir la page d'abonnement dans le Microsoft Store.</li>
                <li><strong>Service en arrière-plan</strong> — coché signifie que le service est en cours d'exécution ; cliquer pour démarrer/arrêter.</li>
                <li><strong>Quitter</strong> — fermer complètement le programme.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Le menu de la zone de notification au clic droit.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Boîte de dialogue À propos",
          blocks: [
            { html: `<p>Vous pouvez ouvrir la boîte de dialogue À propos depuis deux endroits : le lien texte « À propos » à droite de la bannière de marque supérieure, ou le menu de la zone de notification → À propos ; les deux font la même chose.</p>
              <p>La boîte de dialogue affiche la version, les crédits de conception et de code, le dossier de données, le dossier des journaux, l'intervalle de vérification, les destinataires et le serveur SMTP configurés, la liste ordonnée des sources de détection d'IP, et le <strong>statut de licence</strong> actuel (essai / jours restants / expiration proche / abonné / expiré). Les sources sont essayées dans l'ordre et la première IPv4 réussie est utilisée.</p>` },
            { img: "about-new.png", cap: "Boîte de dialogue À propos avec statut de licence et liste des sources de détection.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Service de surveillance en arrière-plan",
          blocks: [
            { html: `<p>Par défaut, l'application est un programme de bureau normal : elle surveille seulement pendant que vous êtes connecté et qu'elle est en cours d'exécution. Si vous voulez qu'elle surveille dès le démarrage, sans que personne ne soit connecté (par exemple, un serveur qui redémarre sans surveillance), activez « Activer le service de surveillance en arrière-plan » dans les Paramètres.</p>
              <ul>
                <li>Lorsqu'il est activé, l'application installe un service qui s'exécute en tant que SYSTEM et démarre automatiquement au démarrage.</li>
                <li>Pendant que le service s'exécute, le service effectue les vérifications périodiques et envoie les mails ; l'interface graphique n'affiche que le statut et les paramètres, et le badge indique « Surveillance par le service ».</li>
                <li>Lorsque le service s'arrête, l'interface graphique reprend la surveillance automatiquement.</li>
                <li>L'activation/désactivation du service nécessite des droits d'administrateur (invite UAC).</li>
              </ul>` },
            { note: "warn", title: "Partage un seul fichier de configuration", body: "Le service et l'interface graphique lisent le même <code>config\\config.json</code>. Remplissez et enregistrez les paramètres SMTP, l'intervalle et autres avant d'activer le service." },
            { note: "info", title: "Basculement aussi depuis la zone de notification", body: "L'élément 'Service de surveillance en arrière-plan' dans le menu droit de la zone de notification démarre/arrête aussi le service ; sa coche indique s'il est en cours d'exécution." },
          ],
        },
        {
          id: "ref-ipv6", title: "Prise en charge d'IPv6",
          blocks: [
            { html: `<p>La surveillance automatique des changements ne couvre que la sortie <strong>IPv4</strong> publique. Le logiciel détecte également l'adresse IPv6 globale de la machine et l'affiche sur la carte principale et dans les notifications. Le bouton « Test IPv6 » exécute une vérification ponctuelle, et « Activer l'IPv6 locale » vous guide pour activer IPv6 avec des droits d'administrateur (il se relance en mode élevé et rapporte le résultat).</p>` },
            { note: "info", title: "La prise en charge du routeur reste nécessaire", body: "Activer IPv6 sur le PC ne suffit pas ; votre routeur/FAI doit aussi fournir IPv6. Derrière une NAT opérateur, les connexions entrantes restent impossibles." },
          ],
        },
        {
          id: "ref-language", title: "Packs de langues",
          blocks: [
            { html: `<p>L'interface est entièrement localisée via des packs <code>.ini</code> dans le dossier <code>lang</code> (<code>key=value</code>, UTF-8). Cliquez sur le bouton globe pour changer de langue ; le choix est enregistré et appliqué immédiatement. Pour ajouter une langue, déposez un nouveau fichier <code>&lt;locale&gt;.ini</code> dans <code>lang</code> ; il apparaît dans la liste au prochain lancement.</p>` },
            { note: "tip", title: "Les clés manquantes ont une valeur de repli", body: "Si un pack ne contient pas une clé, le logiciel revient au texte anglais intégré (ou affiche la clé elle-même), de sorte qu'une traduction partielle fonctionne aussi." },
          ],
        },
        {
          id: "ref-license", title: "Essai et abonnement",
          blocks: [
            { html: `<p>IP Poster est gratuit à essayer pendant <strong>30 jours</strong> avec toutes les fonctions activées. Après l'essai, il coûte <strong>1,99 $ US par an</strong>, facturé via le <strong>Microsoft Store</strong>.</p>
              <ul>
                <li><strong>Essai</strong> — 30 jours, fonctionnalité complète.</li>
                <li><strong>Abonnement</strong> — 1,99 $ US/an via Microsoft Store. La licence suit votre compte Microsoft, donc une réinstallation ou un changement de PC avec le même compte la restaure automatiquement.</li>
                <li><strong>Après expiration</strong> — les nouveaux e-mails de changement d'IP s'arrêtent et un rappel de renouvellement est envoyé à la place ; le renouvellement restaure toutes les notifications.</li>
                <li><strong>Statut</strong> — le logiciel vérifie l'état de l'abonnement via le Microsoft Store au démarrage ; vous pouvez aussi le voir dans la boîte de dialogue À propos.</li>
              </ul>` },
            { note: "info", title: "Voir les jours restants dans À propos", body: "La boîte de dialogue À propos affiche les jours d'essai restants, un avis d'expiration proche ou l'état abonné. Après expiration, renouvelez via le Store en utilisant l'entrée S'abonner dans le menu de la zone de notification ou la boîte de dialogue À propos." },
            { note: "warn", title: "Gérez la facturation dans le Store", body: "L'achat, le renouvellement, l'annulation et les remboursements sont gérés par le Microsoft Store. Les règles d'abonnement et de paiement suivent les conditions du Store." },
          ],
        },
        {
          id: "ref-faq", title: "Dépannage / FAQ",
          blocks: [
            { faq: [
              { q: "Aucun e-mail n'arrive", a: "Vérifiez le serveur SMTP, le port et le mode de sécurité, et assurez-vous d'utiliser un mot de passe spécifique à l'application, pas votre mot de passe de connexion. Utilisez « Envoyer un test » pour voir l'erreur exacte. Vérifiez aussi le dossier spam." },
              { q: "Code d'application rejeté", a: "La plupart des fournisseurs exigent un mot de passe spécifique à l'application (code d'autorisation) généré dans les réglages web du fournisseur. QQ et 163 exigent également que le service SMTP soit activé." },
              { q: "La détection de l'IP publique échoue", a: "Toutes les sources de détection peuvent être inaccessibles. Vérifiez votre connexion Internet et votre pare-feu. Les sources sont essayées dans l'ordre ; la boîte de dialogue À propos les liste." },
              { q: "Chinois illisible dans l'interface", a: "Le projet est compilé avec /utf-8. Si vous le modifiez et le recompilez vous-même, conservez cette option du compilateur." },
              { q: "« Ouvrir le dossier de données » ne fait rien", a: "Le programme utilise une fenêtre de dossier intégrée au lieu de l'Explorateur. Si l'Explorateur lui-même est cassé, redémarrez-le ou redémarrez le système." },
              { q: "La liste des langues semble incomplète", a: "La liste déroulante des langues a maintenant une barre de défilement ; faites défiler pour voir tous les packs. Utilisez le champ de recherche en haut de cette page pour trouver des sujets dans plusieurs langues." },
              { q: "J'ai reçu un avis sans changement réel", a: "La surveillance des cartes locales est distincte de la surveillance de l'IP publique. Si elle est activée, un changement d'adresse LAN/IPv6 déclenche aussi une notification." },
              { q: "L'ancienne configuration ne s'ouvre pas après avoir changé de PC", a: "Les mots de passe sont chiffrés avec DPAPI pour l'utilisateur d'origine. Ressaisissez le code d'application sur la nouvelle machine ; le reste des réglages est portable." },
              { q: "Peut-il surveiller sans que l'application soit ouverte ?", a: "Oui. Activez le service de surveillance en arrière-plan dans les Paramètres ; il s'exécute en tant que SYSTEM au démarrage et surveille/envoie des mails sans que personne ne soit connecté. L'activation nécessite des droits d'administrateur (UAC)." },
              { q: "Qu'est-ce qui s'affiche quand le service est en cours d'exécution ?", a: "Le badge d'état indique « Surveillance par le service » et note que la surveillance est confiée au service d'arrière-plan ; l'interface graphique n'affiche que le statut et les paramètres." },
              { q: "Où est À propos dans la fenêtre principale ?", a: "La bannière de marque supérieure a un lien texte « À propos » à droite ; le menu de la zone de notification a aussi un élément À propos." },
              { q: "Puis-je encore l'utiliser après l'expiration de l'essai ?", a: "Après expiration, les nouveaux e-mails de changement d'IP s'arrêtent et un rappel de renouvellement est envoyé à la place. Le renouvellement dans le Microsoft Store restaure toutes les notifications. La boîte de dialogue À propos affiche les jours restants et l'état de l'abonnement." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Partie 3 · Légal",
      items: [
        {
          id: "disclaimer", title: "Avertissement",
          blocks: [
            { html: `<h3>Fourni « en l'état »</h3>
              <p>Le logiciel est fourni « en l'état », sans aucune garantie expresse ou implicite d'aptitude, de fiabilité, d'absence d'erreur ou d'adéquation à un usage particulier.</p>
              <h3>Utilisation à vos propres risques</h3>
              <p>Vous comprenez et acceptez que vous utilisez le logiciel à vos propres risques. Dans la mesure maximale permise par la loi, le développeur n'est pas responsable de toute perte directe ou indirecte, y compris, sans s'y limiter, la perte de données, l'interruption d'activité, les dommages matériels ou les notifications de changement d'IP manquées ou fausses, découlant de l'utilisation ou de l'impossibilité d'utiliser le logiciel.</p>
              <h3>Pas pour l'alerte de production</h3>
              <p>Il s'agit d'un outil pratique pour les scénarios à IP dynamique. Ne vous fiez pas à lui comme unique mécanisme d'alerte pour les systèmes de production ou critiques pour la sécurité.</p>
              <h3>Abonnement</h3>
              <p>Un abonnement accorde une licence pour utiliser le logiciel. Ce n'est pas un engagement concernant les résultats de surveillance ou la disponibilité du service. La facturation, le renouvellement et les remboursements sont exécutés par le Microsoft Store selon ses propres conditions.</p>` },
          ],
        },
        {
          id: "privacy", title: "Politique de confidentialité",
          blocks: [
            { html: `<p>Cette application s'exécute entièrement sur votre ordinateur et ne téléverse aucun réglage, journal ou résultat de détection vers un serveur. Elle ne se connecte à internet que pour :</p>
              <ol>
                <li><strong>Lire votre IP publique</strong> : des requêtes sont envoyées aux services de recherche d'IP pour obtenir votre adresse publique ; comme pour toute requête web, le service peut voir votre adresse IP. Les sources se modifient dans <code>config.json</code>.</li>
                <li><strong>La boîte aux lettres que vous configurez</strong> — les e-mails de notification (IP publique, informations sur les cartes locales) ne sont envoyés qu'aux destinataires que vous précisez, via le serveur SMTP que vous saisissez.</li>
                <li><strong>Microsoft Store</strong> — communication standard du Store pour la licence et la facturation de l'abonnement.</li>
              </ol>
              <p>Tous les résultats de détection, réglages et journaux sont enregistrés dans le dossier de données IPPoster (ouvrable depuis les Paramètres). Rien n'est téléversé ailleurs. Il n'y a ni télémétrie, ni analyse, ni publicité.</p>` },
            { note: "tip", title: "Vous avez le contrôle", body: "Supprimez le dossier de données pour retirer toutes les données locales. Comme rien n'est stocké à distance, désinstaller le programme ne laisse aucune copie côté serveur." },
          ],
        },
      ],
    },
  ],
};