/* =====================================================================
   SKUPINA BTINOX + BTS — vsebina povezave med podjetjema (SL / EN / DE)

   Ena datoteka za vse jezike in vse strani. Izriše jo skupina.js:
   - povezavo »BTS« v stranskem meniju (vse strani),
   - pas s povezavo v nogi (vse strani),
   - razdelek »BTINOX + BTS« s skupnimi storitvami (domača stran, kjer je <section data-skupina>),
   - značko v uvodni sliki domače strani in pas »BTINOX je ustvaril BTS« na podstraneh,
   - pas s karticami storitev BTS (ograje, vrata …) pod uvodno sliko domače strani in na podstraneh.
   (Mapa skupina/slike/ se trenutno ne uporablja.)

   UREJANJE
   - btsUrl: naslov spletne strani BTS. Vsi gumbi in povezave za BTS (logotip v glavi,
     meni, značka v uvodu, storitve, »Pošljite povpraševanje«, trak v nogi) vodijo tja.
     Ko bo BTS na svoji domeni, zamenjaj samo ta naslov (npr. 'https://www.bts.si/').
   - btsLang: v katero jezikovno različico strani BTS vodi posamezen jezik BTINOX
     (BTS ima sl, en, bs – nemške različice nima, zato de → en).
   - Besedila so v treh jezikih: sl, en, de.
   ===================================================================== */
window.SKUPINA = {

  btsUrl: 'https://skrablrok.github.io/bts/',   // zamenjaj z domeno BTS, ko bo objavljena
  btsLang: { sl: '', en: 'en/', de: 'en/' },

  logos: {
    btinox: 'logo/logo.png',
    bts: 'logo/bts_logo.png',
    btsWhite: 'logo/bts_logo_white.png'   // bela različica za prosojno glavo
  },

  /* ---------------- besedila ---------------- */
  text: {
    sl: {
      nav: 'BTS Engineering',
      tag: 'Skupina BTINOX',
      title: 'BTS Engineering – inženiring podjetje, ki ga je ustvaril BTINOX',
      lead: 'BTS Engineering je inženiring podjetje, ki je nastalo v okviru BTINOX. BTINOX izdeluje procesno opremo iz nerjavečega jekla za farmacevtsko, biofarmacevtsko in živilsko industrijo, BTS pa prevzema jeklene konstrukcije in ključavničarska dela – od ograj in drsnih vrat do požarnih stopnic in delovnih ploščadi.',
      lead2: 'Za naročnika to pomeni enega sogovornika za inox opremo in jeklene elemente na istem objektu.',
      allTitle: 'Kaj izvajamo skupaj',
      more: 'Preberi več',
      contact: 'Pošljite povpraševanje',
      footer: 'BTS Engineering je inženiring podjetje, ki ga je ustvaril BTINOX – jeklene konstrukcije in ključavničarska dela.',
      footerLink: 'Spoznajte BTS',
      hero: 'Skupina BTINOX: spoznajte BTS Engineering, naše inženiring podjetje',
      founder: 'Ustanovitelj',
      founderSub: 'Procesna oprema iz nerjavečega jekla',
      created: 'je ustvaril',
      child: 'Inženiring podjetje',
      childSub: 'Jeklene konstrukcije in ključavničarska dela',
      bandTitle: 'BTINOX je ustvaril BTS Engineering',
      bandLead: 'Inženiring podjetje za jeklene konstrukcije, ograje, vrata, stopnice in ključavničarska dela. Za naročnika en sogovornik za inox opremo in jeklene elemente na istem objektu.',
      heroSub: 'Inženiring podjetje, ki ga je ustvaril BTINOX',
      showTag: 'BTS Engineering · skupina BTINOX',
      showTitle: 'Ograje, drsna vrata, nadstreški in jeklene konstrukcije',
      showLead: 'Vse to izdeluje BTS Engineering, inženiring podjetje, ki ga je ustvaril BTINOX.',
      illus: 'Ilustracija',
      ctaTitle: 'Imate projekt?',
      ctaText: 'Pošljite povpraševanje za ograjo, vrata, stopnice ali konstrukcijo.'
    },
    en: {
      nav: 'BTS Engineering',
      tag: 'BTINOX group',
      title: 'BTS Engineering – the engineering company created by BTINOX',
      lead: 'BTS Engineering is an engineering company created by BTINOX. BTINOX manufactures stainless steel process equipment for the pharmaceutical, biopharmaceutical and food industries, while BTS takes on steel structures and metalwork – from fences and sliding gates to fire escape stairs and work platforms.',
      lead2: 'For the client, this means one point of contact for stainless steel equipment and steel elements on the same site.',
      allTitle: 'What we do together',
      more: 'Read more',
      contact: 'Send an inquiry',
      footer: 'BTS Engineering is the engineering company created by BTINOX – steel structures and metalwork.',
      footerLink: 'Meet BTS',
      hero: 'BTINOX group: meet BTS Engineering, our engineering company',
      founder: 'Founder',
      founderSub: 'Stainless steel process equipment',
      created: 'created',
      child: 'Engineering company',
      childSub: 'Steel structures and metalwork',
      bandTitle: 'BTINOX created BTS Engineering',
      bandLead: 'An engineering company for steel structures, fences, gates, stairs and metalwork. For the client, one point of contact for stainless steel equipment and steel elements on the same site.',
      heroSub: 'The engineering company created by BTINOX',
      showTag: 'BTS Engineering · BTINOX group',
      showTitle: 'Fences, sliding gates, canopies and steel structures',
      showLead: 'All made by BTS Engineering, the engineering company created by BTINOX.',
      illus: 'Illustration',
      ctaTitle: 'Have a project?',
      ctaText: 'Send an inquiry for a fence, gate, stairs or steel structure.'
    },
    de: {
      nav: 'BTS Engineering',
      tag: 'BTINOX-Gruppe',
      title: 'BTS Engineering – das von BTINOX gegründete Ingenieurunternehmen',
      lead: 'BTS Engineering ist ein Ingenieurunternehmen, das von BTINOX ins Leben gerufen wurde. BTINOX fertigt Prozessanlagen aus Edelstahl für die Pharma-, Biopharma- und Lebensmittelindustrie, BTS übernimmt Stahlkonstruktionen und Schlosserarbeiten – von Zäunen und Schiebetoren bis zu Fluchttreppen und Arbeitsbühnen.',
      lead2: 'Für den Kunden bedeutet das einen Ansprechpartner für Edelstahlanlagen und Stahlelemente auf derselben Baustelle.',
      allTitle: 'Was wir gemeinsam ausführen',
      more: 'Mehr erfahren',
      contact: 'Anfrage senden',
      footer: 'BTS Engineering ist das von BTINOX gegründete Ingenieurunternehmen – Stahlkonstruktionen und Schlosserarbeiten.',
      footerLink: 'BTS kennenlernen',
      hero: 'BTINOX-Gruppe: Lernen Sie BTS Engineering kennen, unser Ingenieurunternehmen',
      founder: 'Gründer',
      founderSub: 'Prozessanlagen aus Edelstahl',
      created: 'gründete',
      child: 'Ingenieurunternehmen',
      childSub: 'Stahlkonstruktionen und Schlosserarbeiten',
      bandTitle: 'BTINOX hat BTS Engineering gegründet',
      bandLead: 'Ein Ingenieurunternehmen für Stahlkonstruktionen, Zäune, Tore, Treppen und Schlosserarbeiten. Für den Kunden ein Ansprechpartner für Edelstahlanlagen und Stahlelemente auf derselben Baustelle.',
      heroSub: 'Das von BTINOX gegründete Ingenieurunternehmen',
      showTag: 'BTS Engineering · BTINOX-Gruppe',
      showTitle: 'Zäune, Schiebetore, Vordächer und Stahlkonstruktionen',
      showLead: 'Alles gefertigt von BTS Engineering, dem von BTINOX gegründeten Ingenieurunternehmen.',
      illus: 'Illustration',
      ctaTitle: 'Haben Sie ein Projekt?',
      ctaText: 'Senden Sie eine Anfrage für Zaun, Tor, Treppe oder Stahlkonstruktion.'
    }
  },

  /* ---------------- BTINOX ---------------- */
  btinox: {
    name: 'BTINOX',
    sub: { sl: 'Procesna oprema iz nerjavečega jekla', en: 'Stainless steel process equipment', de: 'Prozessanlagen aus Edelstahl' },
    link: { sl: 'far_biofar_ind.html', en: 'far_biofar_ind-eng.html', de: 'far_biofar_ind-de.html' },
    services: [
      { sl: 'SKID sistemi in procesni sistemi', en: 'SKID and process systems', de: 'SKID- und Prozesssysteme' },
      { sl: 'Tlačne in procesne posode', en: 'Pressure and process vessels', de: 'Druck- und Prozessbehälter' },
      { sl: 'Platforme in podesti iz inoksa', en: 'Stainless steel platforms and access structures', de: 'Edelstahlbühnen und Podeste' },
      { sl: 'Cevovodi in orbitalno varjenje', en: 'Piping and orbital welding', de: 'Rohrleitungen und Orbitalschweißen' },
      { sl: 'Varjenje TIG', en: 'TIG welding', de: 'WIG-Schweißen' },
      { sl: 'Poliranje in brušenje', en: 'Polishing and grinding', de: 'Polieren und Schleifen' },
      { sl: 'Vzdrževanje procesne opreme', en: 'Maintenance of process equipment', de: 'Wartung von Prozessanlagen' }
    ]
  },

  /* ---------------- BTS ----------------
     url = podstran na spletni strani BTS (uporabi se, ko je btsUrl vpisan) */
  bts: {
    name: 'BTS',
    sub: { sl: 'Ključavničarska dela in jeklene konstrukcije', en: 'Metalwork and steel structures', de: 'Schlosserarbeiten und Stahlkonstruktionen' },
    services: [
      { url: 'ograje.html', img: 'skupina/slike/ograje.jpg', sl: 'Ograje', en: 'Fences and railings', de: 'Zäune und Geländer',
        desc: { sl: 'Balkonske, stopniščne, terasne in dvoriščne ograje po meri.', en: 'Balcony, stair, terrace and garden railings and fences made to measure.', de: 'Balkon-, Treppen-, Terrassen- und Hofgeländer nach Maß.' } },
      { url: 'drsna-vrata.html', img: 'skupina/slike/drsna-vrata.jpg', sl: 'Drsna vrata', en: 'Sliding gates', de: 'Schiebetore',
        desc: { sl: 'Samonosna in tirna drsna vrata za dvorišča in industrijo, ročna ali z avtomatiko.', en: 'Cantilever and track sliding gates for yards and industry, manual or automated.', de: 'Freitragende und schienengeführte Schiebetore für Höfe und Industrie, manuell oder automatisch.' } },
      { url: 'nadstreski.html', img: 'skupina/slike/nadstreski.jpg', sl: 'Nadstreški', en: 'Canopies and carports', de: 'Vordächer und Carports',
        desc: { sl: 'Nadstrešnice za avto, vhodni nadstreški in pokritja dvorišč po meri objekta.', en: 'Carports, entrance canopies and yard covers made to fit the building.', de: 'Carports, Eingangsvordächer und Hofüberdachungen nach Maß.' } },
      { url: 'stopnice.html', img: 'skupina/slike/stopnice.jpg', sl: 'Stopnice', en: 'Steel stairs', de: 'Stahltreppen',
        desc: { sl: 'Notranje in zunanje stopnice – ravne, zavite ali spiralne, z nastopi po meri.', en: 'Indoor and outdoor stairs – straight, winding or spiral, with custom treads.', de: 'Innen- und Außentreppen – gerade, gewendelt oder spiralförmig, mit Stufen nach Maß.' } },
      { url: 'pozarne-stopnice.html', img: 'skupina/slike/pozarne-stopnice.jpg', sl: 'Požarne stopnice', en: 'Fire escape stairs', de: 'Fluchttreppen',
        desc: { sl: 'Zunanje evakuacijske stopnice s podesti, izdelane po zahtevah požarne varnosti.', en: 'External escape stairs with landings, built to fire safety requirements.', de: 'Außenliegende Fluchttreppen mit Podesten nach den Brandschutzanforderungen.' } },
      { url: 'konstrukcije.html', img: 'skupina/slike/konstrukcije.jpg', sl: 'Jeklene konstrukcije', en: 'Steel structures', de: 'Stahlkonstruktionen',
        desc: { sl: 'Ploščadi, nosilci, mostički in fasadne podkonstrukcije za nove in obstoječe objekte.', en: 'Platforms, beams, walkways and facade substructures for new and existing buildings.', de: 'Bühnen, Träger, Laufstege und Fassadenunterkonstruktionen für Neu- und Bestandsbauten.' } },
      { url: 'kljucavnicarska-dela.html', img: 'skupina/slike/kljucavnicarska-dela.jpg', sl: 'Ključavničarska dela', en: 'Locksmith and metalwork', de: 'Schlosserarbeiten',
        desc: { sl: 'Vhodna vrata, varnostne rešetke, nabiralniki, korita in drugi kosi po meri.', en: 'Entrance doors, security grilles, letterboxes, planters and other custom pieces.', de: 'Eingangstüren, Sicherheitsgitter, Briefkästen, Pflanzkübel und weitere Teile nach Maß.' } }
    ]
  }
};
