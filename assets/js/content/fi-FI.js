/* IP Poster ohje — Suomi (Suomi) */
window.DOC_I18N = window.DOC_I18N || {};
window.DOC_I18N["fi-FI"] = {
  ui: {
    brand: "IP Poster",
    searchPlaceholder: "Etsi ohjeesta…",
    searchEmpty: "Ei vastaavia aiheita",
    tocTitle: "Sisällysluettelo",
    langSearchPlaceholder: "Etsi kieltä…",
    themeLight: "Vaihda vaaleaan tilaan",
    themeDark: "Vaihda tummaan tilaan",
    onThisPage: "Tällä sivulla",
    prev: "Edellinen",
    next: "Seuraava",
  },
  groups: [
    {
      id: "guide", icon: "fa-graduation-cap", title: "Osa 1 · Aloittaminen",
      items: [
        {
          id: "intro", title: "Mitä tämä ohjelmisto tekee",
          blocks: [
            { html: `<p class="lead">IP Poster on kannettava Windows-työkalu, joka tarkistaa tämän tietokoneen julkisen IPv4-osoitteen aikataulun mukaan ja lähettää sinulle sähköpostin aina kun osoite muuttuu. Se voi myös seurata jokaisen paikallisen verkkosovittimen osoitteita (LAN / IPv6).</p>` },
            { html: `<p>Se sopii dynaamista IP:tä käyttävään kotilaajakaistaan, etäkäyttöön (Etätyöpöytä, NAS, SSH) ja DDNS-skenaarioihin, joissa kiinteä isäntänimi osoittaa muuttuvaan osoitteeseen. Ei palvelinta, ei tiliä: kaikki toimii paikallisesti koneellasi. Voit käyttää sitä normaalina työpöytäsovelluksena, tai aktivoida valinnaisen "tausta-seurantapalvelun" Asetuksissa, jotta se alkaa seurata ja lähettää sähköpostia käynnistyksessä, jopa ennen kuin joku kirjautuu sisään.</p>` },
            { note: "tip", title: "Toimii täysin tietokoneellasi", body: "Ainoat lähtevät yhteydet ovat määrittämääsi sähköpostilaatikkoon ja Microsoft Storeen lisensointia varten. Ei muuta." },
          ],
        },
        {
          id: "install", title: "Asennus ja ensimmäinen käynnistys",
          blocks: [
            { html: `<p>IP Poster muodostuu yhdestä suoritettavasta tiedostosta, <code>lang</code>-kansiosta ja kirjoitettavasta <code>config</code>-kansiosta. Kaksi tapaa hankkia se:</p>
              <ul>
                <li><strong>Microsoft Store</strong> — asenna kuin mikä tahansa Store-sovellus; lisensointi tapahtuu automaattisesti.</li>
                <li><strong>Kannettava kopio</strong> — pura kansio mihin tahansa kirjoitettavaan paikkaan ja suorita <code>IPPoster.exe</code>. Asennusta ei tarvita.</li>
              </ul>` },
            { html: `<p>Ensimmäisellä käynnistyksellä ohjelmisto tarkistaa yksittäisen instanssin, lataa kielipakettisi ja alkaa seurata muutaman sekunnin kuluttua. Ensimmäinen tarkistus vain tallentaa perustason; sähköpostia ei lähetetä ennen kuin osoite todella muuttuu (ellet ota perustason sähköpostia käyttöön).</p>` },
            { note: "warn", title: "Vältä suojattuja kansioita", body: "Jos sijoitat kannettavan version kohtaan <code>C:\\Program Files</code> tai muuhun suojattuun paikkaan, tavallinen käyttäjä ei voi kirjoittaa <code>config</code>-kansioon. Sijoita se kirjoitettavaan paikkaan, esim. <code>D:\\Tools\\IPPoster</code>." },
            { img: "main-monitor.png", cap: "Valvonta-välilehti ensimmäisellä käynnistyksellä, jo näkyvissä julkinen IP ja paikalliset sovittimet." },
          ],
        },
        {
          id: "quickstart", title: "Pika-aloitus (3 minuuttia)",
          blocks: [
            { html: `<ol class="steps">
              <li><strong>Avaa Asetukset</strong> ja täytä SMTP-palvelin, tili, sovellussalasana, lähettäjä ja vastaanottajat.</li>
              <li><strong>Klikkaa ”Lähetä testi”</strong> ja varmista, että saat sähköpostia.</li>
              <li><strong>Aseta tarkistusväli</strong> (minuutteina) ja klikkaa ”Tallenna”.</li>
              <li><strong>Palaa Valvonta-välilehdelle</strong> ja odota ensimmäistä automaattista tarkistusta.</li>
            </ol>` },
            { note: "info", title: "Ensin perustaso", body: "Ensimmäinen onnistunut tarkistus asettaa vain perustason. Vain todelliset muutokset luovat historian rivin ja laukaisevat sähköpostin." },
          ],
        },
        {
          id: "configure-mail", title: "Sähköpostilaatikon määrittäminen",
          blocks: [
            { html: `<p>Useimmille palveluntarjoajille riittää esiasetus. Valitse palveluntarjoaja, niin palvelin, portti ja suojaus täytetään puolestasi.</p>` },
            { img: "settings.png", cap: "Asetukset-välilehti: SMTP-palvelin, seuranta-asetukset ja paikallisen IP:n seuranta." },
            { html: `<table>
              <thead><tr><th>Kenttä</th><th>Merkitys</th></tr></thead>
              <tbody>
                <tr><td>Sähköpostipalveluntarjoaja</td><td>Esiasetus, joka täyttää palvelimen, portin ja suojauksen. Valitse ”Mukautettu” syöttääksesi ne manuaalisesti.</td></tr>
                <tr><td>Palvelin</td><td>SMTP-isäntä, esim. <code>smtp.qq.com</code>.</td></tr>
                <tr><td>Portti</td><td>Yleensä 465 (SSL/TLS) tai 587 (STARTTLS).</td></tr>
                <tr><td>Suojaus</td><td>SSL/TLS 465, STARTTLS 587 tai salaamaton 25.</td></tr>
                <tr><td>Tili</td><td>Postilaatikon täysi osoite, esim. <code>name@qq.com</code>.</td></tr>
                <tr><td>Salasana / sovelluksen koodi</td><td>Sovelluskohtainen salasana (valtuutuskoodi), ei kirjautumissalasanasi.</td></tr>
                <tr><td>Lähettäjä</td><td>From-osoite. Jätä tyhjäksi käyttääksesi tilin osoitetta.</td></tr>
                <tr><td>Vastaanottajat</td><td>Yksi tai useampi osoite puolipisteillä erotettuna.</td></tr>
              </tbody>
            </table>` },
            { note: "tip", title: "Sovelluksen koodeja, ei salasanoja", body: "QQ, 163, Gmail, Outlook ja useimmat edellyttävät sovelluskohtaista salasanaa, joka luodaan verkkopalvelun asetuksissa. Katso ”Sovellussalasanan hankkiminen”." },
          ],
        },
        {
          id: "test-mail", title: "Testisähköpostin lähettäminen",
          blocks: [
            { html: `<p>Klikkaa <strong>Lähetä testi</strong> Asetukset-välilehdellä. Ohjelmisto tekee oikean julkisen IP:n haun ja paikallisten sovittimien tarkistuksen ja lähettää viestin samassa yhtenäisessä muodossa kuin ilmoitukset. Onnistumisikkuna tarkoittaa, että SMTP-asetuksesi ovat oikein.</p>` },
            { note: "info", title: "Sama muoto kuin oikeassa sähköpostissa", body: "Testisähköposti näyttää ajan, isäntänimen, syyn, julkisen IP:n tiedot ja täydellisen paikallisten sovittimien luettelon, joten näet tarkalleen miltä oikea ilmoitus näyttää." },
          ],
        },
      ],
    },
    {
      id: "reference", icon: "fa-book", title: "Osa 2 · Viite",
      items: [
        {
          id: "ref-monitor", title: "Valvonta-välilehti (pääikkuna)",
          blocks: [
            { html: `<p>Valvonta-välilehti on pääikkuna. Se näyttää nykyisen julkisen IP:n, paikalliset verkkosovittimet ja IP-muutoshistorian.</p>` },
            { img: "main-monitor.png", cap: "Valvonta-välilehti." },
            { html: `<h3>Julkisen IP:n kortti</h3>
              <ul>
                <li><strong>Nykyinen julkinen IP</strong> — viimeksi havaittu egress-IPv4-osoite tilamerkillä (Seuranta / Tauolla / Tarkistetaan / Palvelu seuraa).</li>
                <li><strong>Paikallinen verkko</strong> — tämän koneen ensisijainen LAN-IPv4, esim. <code>192.168.1.130</code>.</li>
                <li><strong>IPv6</strong> — globaali IPv6-osoite, jos käytettävissä, muuten huomautus, että löytyi vain link-local-osoite.</li>
              </ul>
              <h3>Painikkeet</h3>
              <ul>
                <li><strong>Tarkista nyt</strong> — suorittaa tarkistuksen heti odottamatta väliä.</li>
                <li><strong>Tauko / Jatka</strong> — pysäyttää tai käynnistää automaattiset tarkistukset; ajastin pysähtyy.</li>
                <li><strong>IPv6-testi</strong> — suorittaa kertaluonteisen IPv6-yhteyden/havaitsemisen tarkistuksen.</li>
              </ul>
              <h3>Tilarivi</h3>
              <p>Näyttää viimeisen tarkistusajan, seuraavaan tarkistukseen kuluvan ajan ja nykyisen välin, esim. <em>Seuraava tarkistus: 59:54 (60 min välein)</em>. Jos taustapalvelu on käynnissä, ilmoitetaan, että seuranta on siirretty palvelulle.</p>
              <h3>Ylin brändirivi</h3>
              <p>Ylin gradientti-bannerissa on "Tietoja"-tekstilinkki oikealla; klikkaa sitä avataksesi Tietoja-ikkunan. Sen vieressä oleva tilakapseli näyttää, onko seuranta aktiivinen.</p>` },
            { html: `<h3>Paikalliset verkkoyhteydet</h3>
              <p>Taulukko aktiivisista, Internetiin yhteydessä olevista ja ei-virtuaalisista sovittimista: nimi, IPv4 ja IPv6. Virtuaaliset sovittimet (VPN, Hyper-V, VMware, VirtualBox, loopback) suljetaan automaattisesti pois. Jokainen tulos kirjoitetaan myös paikallisten sovittimien lokiin.</p>` },
            { html: `<h3>IP-muutoshistoria</h3>
              <p>Yksi rivi jokaista todellista muutosta kohden: tarkistusaika, vanha IP, uusi IP ja sähköpostin tila. Napsauta riviä hiiren oikealla painikkeella kopioidaksesi IP:n, lähettääksesi ilmoituksen uudelleen tai tyhjentääksesi kaikki tietueet.</p>` },
          ],
        },
        {
          id: "ref-settings", title: "Asetukset-välilehti",
          blocks: [
            { img: "settings.png", cap: "Asetukset-välilehti." },
            { html: `<h3>SMTP-postipalvelin</h3>
              <p>Sisäänrakennetut esiasetukset: QQ, QQ Exmail, Aliyun Enterprise Mail, Gmail, Outlook/Microsoft 365, Yahoo, iCloud, Yandex, Fastmail, Zoho, AOL. Esiasetuksen valinta täyttää palvelimen, portin ja suojauksen; valitse ”Mukautettu” syöttääksesi ne manuaalisesti. Kenttien alla oleva vihje muistuttaa, kuinka valitun palveluntarjoajan sovelluskoodi hankitaan.</p>
              <h3>Seuranta</h3>
              <table>
                <thead><tr><th>Asetus</th><th>Merkitys</th></tr></thead>
                <tbody>
                  <tr><td>Kieli</td><td>Käyttöliittymän kieli. Mikä tahansa <code>.ini</code>-paketti <code>lang</code>-kansiossa näkyy tässä.</td></tr>
                  <tr><td>Tarkistusväli (min)</td><td>Kuinka usein julkinen IP tarkistetaan. Oletus 60.</td></tr>
                  <tr><td>Yhteyden aikakatkaisu (s)</td><td>Aikakatkaisu lähdettä kohden. Vähintään 3, oletus 10.</td></tr>
                  <tr><td>Laitteen nimi</td><td>Nimi tälle koneelle, näkyy ilmoitussähköposteissa, jotta useita tietokoneita voi erottaa.</td></tr>
                  <tr><td>Käynnistä Windowsin kanssa</td><td>Rekisteröi automaattisen käynnistyksen nykyiselle käyttäjälle.</td></tr>
                  <tr><td>Pienennä ilmoitusalueelle suljettaessa</td><td>Ikkunan sulkeminen piilottaa sen ilmoitusalueelle lopettamisen sijaan.</td></tr>
                  <tr><td>Ilmoita IP:n muuttuessa</td><td>Näyttää ilmoitusalueen kuplan IP:n muuttuessa.</td></tr>
                  <tr><td>Lähetä perustason sähköposti ensimmäisellä käynnistyksellä</td><td>Kun historiaa ei vielä ole, lähettää yhden perustason viestin.</td></tr>
                </tbody>
              </table>
              <h3>Paikallisen IP:n seuranta</h3>
              <table>
                <thead><tr><th>Asetus</th><th>Merkitys</th></tr></thead>
                <tbody>
                  <tr><td>Ota paikallisen IP:n muutossähköposti käyttöön</td><td>Lähettää myös sähköpostia, kun paikallisen sovittimen osoite muuttuu. Sovitintiedot näytetään aina pääikkunassa riippumatta tästä asetuksesta.</td></tr>
                  <tr><td>Suosi julkista IPv4:tä (ei yksityistä)</td><td>Kun valitset ”paikallisen IPv4:n”, suosi julkista (ei RFC1918) osoitetta, jos sellainen on.</td></tr>
                </tbody>
              </table>
              <h3>Tausta-seurantapalvelu</h3>
              <p>Valitse "Ota tausta-seurantapalvelu käyttöön (käynnistyy käynnistyksessä, kirjautumista ei tarvita)", jotta asennetaan palvelu, joka suoritetaan SYSTEM-käyttäjänä ja alkaa seurata/lähettää käynnistyksessä, ennen kuin joku kirjautuu sisään. Katso "Tausta-seurantapalvelu"-osio.</p>` },
            { html: `<h3>Painikkeet</h3>
              <ul>
                <li><strong>Tallenna</strong> — vahvistaa ja kirjoittaa asetukset kohtaan <code>config\\config.json</code>.</li>
                <li><strong>Lähetä testi</strong> — lähettää testiviestin nykyisillä asetuksilla (tallentaa ensin).</li>
                <li><strong>Avaa datakansio</strong> — avaa sisäänrakennetun kansioselaimen <code>config</code>-kansiolle.</li>
                <li><strong>Ota paikallinen IPv6 käyttöön</strong> — opastettu IPv6:n käyttöönotto, vaatii järjestelmänvalvojan oikeudet.</li>
              </ul>` },
          ],
        },
        {
          id: "ref-notifications", title: "Ilmoitussähköposti",
          blocks: [
            { html: `<p>Kaikki ilmoitukset — julkisen IP:n muutos, paikallisen verkon muutos ja testisähköposti — käyttävät yhtä yhtenäistä muotoa:</p>
              <ol>
                <li><strong>Aika</strong> ja <strong>isäntänimi</strong>.</li>
                <li><strong>Muutoksen syy</strong> (julkinen IP muuttui / paikallinen sovitin muuttui / testi).</li>
                <li><strong>Julkisen IP:n tiedot</strong> — IPv4 ja, jos käytettävissä, IPv6 havaitsemislähteen kanssa.</li>
                <li><strong>Paikallisten verkkosovittimien luettelo</strong> — jokainen aktiivinen sovitin IPv4/IPv6:llään.</li>
              </ol>` },
            { note: "info", title: "Vain todelliset muutokset lähettävät sähköpostia", body: "Epäonnistunut haku tai muuttumaton osoite ei lähetä muutossähköpostia. Virheet lokitetaan ja näytetään tilarivillä." },
            { note: "tip", title: "Uudelleenasetuksemahdollistelu", body: "Tilausten päättyessä sovellus lähettää uudelleenasetuksen muistutuksen IP-muutossähköpostien sijaan; uudelleenostaminen palauttaa normaalit muutoksilmoitukset." },
          ],
        },
        {
          id: "ref-history", title: "Historia ja datatiedostot",
          blocks: [
            { html: `<table>
              <thead><tr><th>Polku</th><th>Tarkoitus</th></tr></thead>
              <tbody>
                <tr><td><code>config\\config.json</code></td><td>Kaikki asetukset. Salasanat salataan Windows DPAPI:lla.</td></tr>
                <tr><td><code>config\\history.json</code></td><td>IP-muutoshistoria (oletusraja 500 riviä).</td></tr>
                <tr><td><code>config\\logs\\*.log</code></td><td>Suoritusloki, havaitsemisvirheet, lähdevirheet.</td></tr>
                <tr><td><code>config\\logs\\localip-*.log</code></td><td>Rakenteelliset sovitinsnapshotit, yksi per tarkistus.</td></tr>
              </tbody>
            </table>` },
            { img: "data-folder.png", cap: "Sisäänrakennettu datakansion ikkuna (Avaa datakansio)." },
            { note: "warn", title: "Salasana on sidottu tähän tietokoneeseen", body: "Salasanat salataan nykyisen käyttäjän DPAPI:lla. Toiselle tietokoneelle siirtymisen jälkeen sinun on syötettävä sovelluskoodi uudelleen; vanhaa salattua arvoa ei voi purkaa muualla." },
          ],
        },
        {
          id: "ref-tray", title: "Ilmoitusalueen kuvake ja valikko",
          blocks: [
            { html: `<p>Kun ikkuna suljetaan (ja ”pienennä ilmoitusalueelle” on päällä), se piilotetaan ilmoitusalueelle. Ikkunan kuvakkeen vasen napsautus palauttaa ikkunan.</p>
              <p>Oikea napsautus avaa ilmoitusalueen valikon. Valikon avaaminen ei tarkoituksella <strong>nosta</strong> eikä palauta pääikkunaa.</p>
              <ul>
                <li><strong>Näytä pääikkuna</strong> — palauttaa ikkunan.</li>
                <li><strong>Tarkista nyt</strong> — suorittaa tarkistuksen.</li>
                <li><strong>Tauko / Jatka</strong> — vaihtaa automaattisen tarkistuksen.</li>
                <li><strong>Käynnistä Windowsin kanssa</strong> — valittu tila kuvastaa nykyistä asetusta.</li>
                <li><strong>Ohje / Käyttöopas</strong> — vaihda sisäänrakennettuun Ohje-välilehteen.</li>
                <li><strong>Tietoja</strong> — versio, datakansio, lisenssitila, väli, vastaanottajat, SMTP-palvelin ja havaitsemislähteiden luettelo.</li>
                <li><strong>Tilaa / Osta…</strong> — avaa tilaaussivu Microsoft Storessa.</li>
                <li><strong>Taustapalvelu</strong> — valittu tarkoittaa, että palvelu on käynnissä; klikkaa käynnistääksesi/pysäyttääksesi.</li>
                <li><strong>Lopeta</strong> — lopettaa ohjelman kokonaan.</li>
              </ul>` },
            { img: "tray-menu.png", cap: "Ilmoitusalueen oikean napsautuksen valikko.", cls: "narrow" },
          ],
        },
        {
          id: "ref-about", title: "Tietoja-ikkuna",
          blocks: [
            { html: `<p>Tietoja-ikkunaa voi avata kahdesta paikasta: ylimmän brändibannerin oikeanpuoleisesta "Tietoja"-tekstilinkistä tai ilmoitusalueen valikosta → Tietoja; molemmat tekevät saman.</p>
              <p>Ikkuna näyttää version, suunnittelun ja koodin tekijät, datakansion, lokikansion, tarkistusvälin, määritetyt vastaanottajat ja SMTP-palvelimen sekä järjestetyn luettelon IP:n havaitsemislähteistä, ja nykyisen <strong>lisenssitilanteen</strong> (kokeilu / jäljellä olevat päivät / vanhentuu pian / tilattu / vanhentunut). Lähteitä kokeillaan järjestyksessä ja ensimmäinen onnistuneesti ratkaistu IPv4 otetaan käyttöön.</p>` },
            { img: "about-new.png", cap: "Tietoja-ikkuna, sisältää lisenssitilan ja havaitsemislähteiden luettelon.", cls: "tight" },
          ],
        },
        {
          id: "ref-service", title: "Tausta-seurantapalvelu",
          blocks: [
            { html: `<p>Oletuksena sovellus on tavallinen työpöytäohjelma: se seuraa vain kun olet kirjautunut sisään ja se on käynnissä. Jos haluat sen seuraavan käynnistyksessä, ilman että ketään kirjaudutaan (esim. palvelin, joka käynnistyy uudelleen ilman valvontaa), ota "Ota tausta-seurantapalvelu käyttöön" käyttöön Asetuksista.</p>
              <ul>
                <li>Kun otettu käyttöön, sovellus asentaa palvelun, joka suoritetaan SYSTEM-käyttäjänä ja käynnistyy automaattisesti käynnistyksessä.</li>
                <li>Kun palvelu on käynnissä, palvelu suorittaa säännölliset tarkistukset ja lähettää sähköpostia; GUI näyttää vain tilaa ja asetuksia, ja merkki lukee "Palvelu seuraa".</li>
                <li>Kun palvelu pysähtyy, GUI ottaa seurannan automaattisesti takaisin.</li>
                <li>Palvelun ottaminen käyttöön/pois käytöstä vaatii järjestelmänvalvojan oikeudet (UAC-kehote).</li>
              </ul>` },
            { note: "warn", title: "Jakaa yhden konfiguraatiotiedoston", body: "Palvelu ja GUI lukevat saman <code>config\\config.json</code>. Täytä ja tallenna SMTP, väli ja muut asetukset ennen palvelun ottamista käyttöön." },
            { note: "info", title: "Vaihto myös tehtäväpalkista", body: "Tehtäväpalkin oikean napsautuksen valikossa oleva 'Tausta-seurantapalvelu'-kohde käynnistää/pysäyttää myös palvelun; sen valinta merkkee, onko se käynnissä." },
          ],
        },
        {
          id: "ref-ipv6", title: "IPv6-tuki",
          blocks: [
            { html: `<p>Automaattinen muutosseuranta kattaa vain julkisen <strong>IPv4</strong>-liikenteen. Ohjelmisto havaitsee myös koneen globaalin IPv6-osoitteen ja näyttää sen pääkortilla ja ilmoituksissa. ”IPv6-testi”-painike suorittaa kertaluonteisen tarkistuksen, ja ”Ota paikallinen IPv6 käyttöön” opastaa IPv6:n käyttöönotossa järjestelmänvalvojan oikeuksin (käynnistyy korotetusti ja raportoi tuloksen).</p>` },
            { note: "info", title: "Reitittimen tuki on edelleen tarpeen", body: "IPv6:n käyttöönotto tietokoneella ei riitä; reitittimen/ISP:n on myös tarjottava IPv6. CGNAT:n takana saapuvat yhteydet ovat edelleen mahdottomia." },
          ],
        },
        {
          id: "ref-language", title: "Kielipaketit",
          blocks: [
            { html: `<p>Käyttöliittymä on täysin lokalisoitu <code>lang</code>-kansion <code>.ini</code>-pakettien (<code>avain=arvo</code>, UTF-8) avulla. Vaihda kieli maapallopainikkeesta; valinta tallennetaan ja otetaan käyttöön heti. Lisätäksesi kielen, lisää uusi <code>&lt;locale&gt;.ini</code> <code>lang</code>-kansioon; se näkyy luettelossa seuraavalla käynnistyksellä.</p>` },
            { note: "tip", title: "Puuttuvat avaimet palaavat oletukseen", body: "Jos paketista puuttuu avain, ohjelmisto palaa sisäänrakennettuun englanninkieliseen tekstiin (tai näyttää itse avaimen), joten osittainen käännös toimii silti." },
          ],
        },
        {
          id: "ref-license", title: "Kokeiluversio ja tilaus",
          blocks: [
            { html: `<p>IP Posteria voi kokeilla ilmaiseksi <strong>30 päivää</strong> kaikki toiminnot käytössä. Kokeilun jälkeen se maksaa <strong>1,99 USD vuodessa</strong>, ja se veloitetaan <strong>Microsoft Storen</strong> kautta.</p>
              <ul>
                <li><strong>Kokeiluversio</strong> — 30 päivää, täysi toiminnallisuus.</li>
                <li><strong>Tilaus</strong> — 1,99 USD/vuosi Microsoft Storen kautta. Lisenssi seuraa Microsoft-tiliäsi, joten uudelleenasennus tai siirtyminen toiseen tietokoneeseen (sama tili) palauttaa sen automaattisesti.</li>
                <li><strong>Vanhenemisen jälkeen</strong> — uudet IP-muutos-sähköpostit lopetetaan ja tilausmuistutus lähetetään sen sijaan; tilauksen uusiminen palauttaa kaikki ilmoitukset.</li>
                <li><strong>Tila</strong> — ohjelmisto tarkistaa tilauksen tilan Microsoft Storen kautta käynnistyksessä.</li>
              </ul>` },
            { note: "info", title: "Näe jäljellä olevat päivät Tietoja-ikkunassa", body: "Tietoja-ikkuna näyttää kokeilupäivien jäljellä, vanhentumisvaroituksen tai tilaustilan. Vanhentumisen jälkeen uusi tilaus Storessa käyttäen tehtäväpalkin Tilaa-kohteen tai Tietoja-ikkunan." },
            { note: "warn", title: "Hallinnoi laskutusta kaupassa", body: "Osto, uusiminen, peruutus ja hyvitykset hoitaa Microsoft Store. Tilauksen ja maksun säännöt noudattavat sen ehtoja." },
          ],
        },
        {
          id: "ref-faq", title: "Vianmääritys / usein kysytyt",
          blocks: [
            { faq: [
              { q: "Sähköpostia ei tule", a: "Tarkista SMTP-palvelin, portti ja suojaus ja varmista, että käytät sovelluskohtaista salasanaa etkä kirjautumissalasanaa. Käytä ”Lähetä testi” -toimintoa nähdäksesi tarkan virheen. Tarkista myös roskapostikansio." },
              { q: "Sovelluskoodi hylätään", a: "Useimmat palveluntarjoajat edellyttävät sovelluskohtaista salasanaa (valtuutuskoodia), joka luodaan verkkopalvelun asetuksissa. QQ ja 163 edellyttävät myös SMTP-palvelun käyttöönottoa." },
              { q: "Julkisen IP:n havaitseminen epäonnistuu", a: "Kaikki lähteet voivat olla tavoittamattomia. Tarkista Internet-yhteys ja palomuuri. Lähteitä kokeillaan järjestyksessä; Tietoja-ikkuna luettelee ne." },
              { q: "Kiinan kielen merkit ovat epäselviä", a: "Projekti käännetään /utf-8:lla. Jos muokkaat ja käännät sitä itse, säilytä tämä kääntäjän asetus." },
              { q: "”Avaa datakansio” ei tee mitään", a: "Ohjelma käyttää sisäänrakennettua kansioikkunaa Resurssienhallinnan sijaan. Jos Resurssienhallinta on rikki, käynnistä se uudelleen tai käynnistä järjestelmä uudelleen." },
              { q: "Kieliluettelo näyttää puutteelliselta", a: "Kielivalikossa on nyt vierityspalkki; vieritä nähdäksesi kaikki paketit. Käytä tämän sivun yläreunan hakukenttää aiheiden löytämiseen eri kielistä." },
              { q: "Ilmoitus ilman todellista muutosta", a: "Paikallisten sovittimien seuranta on erillinen julkisen IP:n seurannasta. Jos se on käytössä, LAN/IPv6-osoitteen muutos laukaisee myös ilmoituksen." },
              { q: "Vanha kokoonpano ei avaudu tietokoneen vaihdon jälkeen", a: "Salasanat salataan alkuperäisen käyttäjän DPAPI:lla. Syötä sovelluskoodi uudelleen uudella koneella; muut asetukset ovat siirrettävissä." },
              { q: "Voiko se seurata ilman että sovellus on auki?", a: "Kyllä. Ota tausta-seurantapalvelu käyttöön Asetuksista; se suoritetaan SYSTEM-käyttäjänä käynnistyksessä ja seuraa/lähettää sähköpostia ilman että ketään kirjautuu. Käyttöönotto vaatii järjestelmänvalvojan oikeudet (UAC)." },
              { q: "Mitä näytetään kun palvelu on käynnissä?", a: "Tilamerkki lukee 'Palvelu seuraa' ja ilmoittaa, että seuranta on siirretty taustapalvelulle; GUI näyttää vain tilaa ja asetuksia." },
              { q: "Missä on Tietoja pääikkunassa?", a: "Ylimmän brändibannerin oikealla on 'Tietoja'-tekstilinkki; tehtäväpalkin valikossa on myös Tietoja-kohde." },
              { q: "Voinko edelleen käyttää sitä kokeilun vanhentuneen jälkeen?", a: "Vanhentumisen jälkeen uudet IP-muutos-sähköpostit lopetetaan ja tilausmuistutus lähetetään sen sijaan. Uudelleenostaminen Microsoft Storessa palauttaa kaikki ilmoitukset. Tietoja-ikkuna näyttää jäljellä olevat päivät ja tilausstatuksen." },
            ] },
          ],
        },
      ],
    },
    {
      id: "legal", icon: "fa-scale-balanced", title: "Osa 3 · Oikeudelliset asiat",
      items: [
        {
          id: "disclaimer", title: "Vastuuvapauslauseke",
          blocks: [
            { html: `<h3>Toimitetaan ”sellaisenaan”</h3>
              <p>Ohjelmisto toimitetaan ”sellaisenaan”, ilman minkäänlaisia nimenomaisia tai epäsuoria takuita soveltuvuudesta, luotettavuudesta, virheettömyydestä tai soveltuvuudesta tiettyyn tarkoitukseen.</p>
              <h3>Käyttö omalla vastuulla</h3>
              <p>Ymmärrät ja hyväksyt käyttäväsi ohjelmistoa omalla vastuullasi. Lain sallimassa enimmäismäärässä kehittäjä ei vastaa mistään välittömästä tai välillisestä vahingosta, mukaan lukien mutta ei rajoittuen tietojen menetykseen, toiminnan keskeytykseen, laitevahinkoihin tai väliin jääneisiin/vääriin IP-muutosilmoituksiin, jotka johtuvat ohjelmiston käytöstä tai käyttökyvyttömyydestä.</p>
              <h3>Ei tuotannon hälytyksiin</h3>
              <p>Tämä on mukavuustyökalu dynaamisen IP:n skenaarioihin. Älä luota siihen ainoana hälytysmekanismina tuotanto- tai turvakriittisissä järjestelmissä.</p>
              <h3>Tilaus</h3>
              <p>Tilaus myöntää lisenssin ohjelmiston käyttöön. Se ei ole sitoumus seurantatuloksista tai palvelun saatavuudesta. Laskutuksen, uusimisen ja hyvitykset hoitaa Microsoft Store omien ehtojensa mukaan.</p>` },
          ],
        },
        {
          id: "privacy", title: "Tietosuojakäytäntö",
          blocks: [
            { html: `<p>Tämä sovellus toimii täysin omalla tietokoneellasi eikä lataa asetuksia, lokeja tai havaitsemistuloksia millekään palvelimelle. Se ottaa yhteyden verkkoon vain silloin, kun:</p>
              <ol>
                <li><strong>Julkisen IP-osoitteen lukeminen</strong> — IP-hakupalveluille lähetetään pyyntöjä julkisen osoitteesi saamiseksi; kuten missä tahansa verkkopyynnössä, palvelu voi nähdä IP-osoitteesi. Lähteitä voi muuttaa tiedostossa <code>config.json</code>.</li>
                <li><strong>Sähköpostilaatikko, jonka määrität</strong> — ilmoitussähköpostit (julkinen IP, paikalliset sovitintiedot) lähetetään vain määrittämillesi vastaanottajille antamasi SMTP-palvelimen kautta.</li>
                <li><strong>Microsoft Store</strong> — normaali Storen viestintä tilauksen lisensointia ja laskutusta varten.</li>
              </ol>
              <p>Kaikki havaitsemistulokset, asetukset ja lokit tallennetaan IPPosterin datakansioon (avattavissa Asetuksista). Mitään ei ladata muualle. Ei telemetriaa, analytiikkaa tai mainontaa.</p>` },
            { note: "tip", title: "Hallitset tietojasi", body: "Poista datakansio, niin kaikki paikalliset tiedot poistuvat. Koska mitään ei säilytetä etänä, ohjelman poistaminen ei jätä palvelimelle kopiota." },
          ],
        },
      ],
    },
  ],
};