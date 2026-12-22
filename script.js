/* =========================================================
   Damin Detailing — interactions
   ========================================================= */
(() => {
  'use strict';

  const WA_NUMBER = '33666168939';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------------- i18n ----------------
     Le français est écrit directement dans le HTML.
     Le dictionnaire ci-dessous contient l'anglais. */
  const EN = {
    skip: 'Skip to content',
    'nav.formulas': 'Packages', 'nav.process': 'How it works', 'nav.results': 'Before / After',
    'nav.area': 'Area', 'nav.faq': 'FAQ', 'nav.book': 'Book now', 'nav.open': 'Open menu',
    'hero.badge': 'Premium detailing · At your door',
    'hero.title': 'Meticulous care,<br><em>at your door.</em>',
    'hero.lead': 'Leather, Alcantara, paintwork: every surface treated with the right products, at your home, across the Pays de Gex and around Lake Geneva. You don\u2019t lift a finger.',
    'f.products': 'Professional products',
    'ft.ei': 'Sole proprietorship',
    'hero.cta': 'Book on WhatsApp', 'hero.cta2': 'See packages', 'hero.from': 'Packages from',
    'hero.alt': 'Freshly detailed midnight-blue saloon with a glossy finish under soft light',
    'trust.1t': 'I come to you', 'trust.1d': 'Right at your home',
    'trust.2t': '7 days a week', 'trust.2d': 'Sunday: exterior package only',
    'trust.3t': 'Material-specific care', 'trust.3d': 'Fabric, leather, alcantara',
    'trust.4t': 'France & Switzerland', 'trust.4d': 'Pays de Gex · Lake Geneva',
    'f.eyebrow': 'Packages',
    'f.title': 'Three packages,<br><em>one standard of care.</em>',
    'f.lead': 'Same price in euros and Swiss francs. The final price, based on the vehicle’s size and condition, is confirmed before I start.',
    'f.from': 'From', 'f.fromLower': 'from', 'f.choose': 'Choose this package',
    'f.int.tag': 'Interior', 'f.int.name': 'Interior Package', 'f.int.time': '3 to 5 hours',
    'f.int.alt': 'Spotless quilted black leather cabin seen through the open driver door',
    'f.int.1': 'Full vacuuming',
    'f.int.2': 'Seats and carpets cleaned according to material (fabric, leather, alcantara)',
    'f.int.3': 'Detailed surfaces and plastics',
    'f.int.4': 'Streak-free interior windows',
    'f.int.5': 'Satin finish with UV protection',
    'f.int.6': 'Door seals, sills and jambs',
    'f.ext.tag': 'Exterior', 'f.ext.name': 'Exterior Package', 'f.ext.time': '1 to 2 hours',
    'f.ext.alt': 'Close-up of the wheel and glossy black bodywork of a saloon in front of a house',
    'f.ext.1': 'Full bodywork cleaning', 'f.ext.2': 'Windows and mirrors', 'f.ext.3': 'Wheels',
    'f.ext.5': 'High-gloss protective finish',
    'f.ext.sunday': 'Also available on Sundays',
    'f.full.tag': 'Best value', 'f.full.name': 'Complete Package', 'f.full.time': '4 to 7 hours',
    'f.full.alt': 'Black saloon with doors and boot open during a full detail in front of a house',
    'f.full.save': 'Save €20',
    'f.full.1': '<strong>The full Interior Package</strong>: vacuuming, seats, plastics, windows, seals and sills, UV protection',
    'f.full.2': '<strong>The full Exterior Package</strong>: bodywork, windows, wheels, high-gloss finish',
    'f.full.3': 'A spotless car, inside and out, in a single visit',
    'p.eyebrow': 'How it works',
    'p.title': 'Easy for you,<br><em>meticulous for your car.</em>',
    'p.1t': 'You book', 'p.1d': 'Choose your package and send your request on WhatsApp. I quickly confirm the time slot and price.',
    'p.2t': 'I come to you', 'p.2d': 'Right at your home, with all the equipment and products suited to each material.',
    'p.3t': 'You get back a spotless car', 'p.3d': 'Every detail is checked before I hand back your keys. You didn’t have to do a thing.',
    'p.prep': 'What you need to provide',
    'p.prep1': '<strong>A power outlet</strong> within reach of the vehicle',
    'p.prep2': '<strong>Covered parking or shelter</strong> if it rains',
    'p.prep3': '<strong>On Sundays</strong>: exterior package only (noise restrictions)',
    'ba.eyebrow': 'Before / After',
    'ba.title': 'The difference,<br><em>in one swipe.</em>',
    'ba.lead': 'Drag to compare. Real customers’ cars.',
    'ba.before': 'Before', 'ba.after': 'After',
    'ba.cabin': 'Cabin', 'ba.frunk': 'Front boot',
    'ba.aria1': 'Compare before and after: cabin', 'ba.aria2': 'Compare before and after: front boot',
    'ba.p1before': 'Porsche 911 Carrera 4S cabin before cleaning', 'ba.p1after': 'Porsche 911 Carrera 4S cabin after cleaning',
    'ba.p2before': 'Porsche 911 Carrera 4S front boot before cleaning, carpet covered in debris',
    'ba.p2after': 'Porsche 911 Carrera 4S front boot after cleaning, clean carpet',
    'ba.front': 'Front seats', 'ba.rear': 'Rear seats', 'ba.merc': 'Mercedes GLA',
    'ba.tabs': 'Choose a vehicle', 'ba.photos': '2 photos', 'ba.videos': '2 videos',
    'ba.v1': 'Video of the Mercedes GLA front cabin, before then after cleaning',
    'ba.v2': 'Video of the Mercedes GLA rear bench, before then after cleaning',
    'ba.aria3': 'Compare before and after: front seats', 'ba.aria4': 'Compare before and after: rear seats',
    'ba.p3before': 'Lexus NX F Sport front seats before cleaning, mats covered in leaves and debris',
    'ba.p3after': 'Lexus NX F Sport front seats after cleaning, clean mats and seats',
    'ba.p4before': 'Lexus NX F Sport rear bench before cleaning',
    'ba.p4after': 'Lexus NX F Sport rear bench after cleaning, clean leather and carpet',
    'z.eyebrow': 'Service area',
    'z.title': 'On both sides<br><em>of the border.</em>',
    'z.lead': 'I cover the whole Pays de Gex and the Lake Geneva region, in France and in Switzerland.',
    'z.fr': 'Pays de Gex', 'z.ch': 'Lake Geneva region', 'z.count': '17 towns',
    'z.note': 'Your town isn’t listed? <a href="#reserver">Message me</a> and I’ll confirm whether I can come.',
    'z.mapTitle': 'Service area map: Pays de Gex and Lake Geneva region',
    'z.legend': 'Towns served',
    'o.barTag': 'Launch offer', 'o.barCta': 'Book now', 'o.full': 'Complete',
    'o.barLong': 'Up to <strong>€40 off</strong> every package, until 3 January',
    'o.barShort': 'Up to <strong>€40 off</strong> · until 3/01',
    'pr.line': '<strong>My promise:</strong> I don’t leave until you’re satisfied.',
    'pr.eyebrow': 'My promise',
    'pr.text': '“I don’t leave until you’re satisfied.”',
    'pr.sub': 'At the end, we walk around the car together. Something isn’t right? I fix it on the spot.',
    'b.f0': 'I don’t leave until you’re satisfied',
    'g.on': 'on Google', 'g.count': '2 reviews', 'g.see': 'See reviews',
    'o.note': '<strong>Launch offer until 3 January inclusive</strong>: €30 off the Interior, €20 off the Exterior, €40 off the Complete package. For any booking request sent before the offer ends.',
    'o.book': '<strong>Launch offer</strong>: reduced prices for any request sent until 3 January inclusive.',
    'r.eyebrow': 'Customer reviews',
    'r.title': 'Your feedback,<br><em>my best showcase.</em>',
    'r.stars5': '5 out of 5 stars', 'r.google': 'Google review', 'r.oct2026': 'October 2026',
    'r.ctaText': 'Have you booked Damin Detailing? Your review helps other drivers in the Pays de Gex and Geneva discover the service.',
    'r.cta': 'Leave a Google review', 'r.see': 'See reviews on Google',
    'q.eyebrow': 'FAQ',
    'q.title': 'Everything you need<br><em>to know first.</em>',
    'q.lead': 'Another question? <a href="https://wa.me/33666168939" target="_blank" rel="noopener">Message me on WhatsApp</a>.',
    'q.1q': 'What do I need to provide?',
    'q.1a': 'Just access to a power outlet near the vehicle. If it rains, covered parking or a shelter is also needed so I can work properly.',
    'q.2q': 'How long does it take?',
    'q.2a': 'Allow 3 to 5 hours for the Interior Package, 1 to 2 hours for the Exterior Package and 4 to 7 hours for the Complete Package, depending on the size and condition of the vehicle.',
    'q.3q': 'Do you work at weekends?',
    'q.3a': 'Yes, I work 7 days a week. On Sundays only the Exterior Package is available, in line with the noise regulations that apply on that day.',
    'q.4q': 'Why “from” prices?',
    'q.4a': 'The final price depends on the size of the vehicle and its condition (heavy soiling, amount of pet hair…). It is always confirmed before the appointment: no surprises.',
    'q.5q': 'Can I pay in euros or Swiss francs?',
    'q.5a': 'Yes. Prices are the same in euros and Swiss francs, whether you are on the French or the Swiss side.',
    'q.6q': 'Where exactly do you operate?',
    'q.6a': 'Throughout the Pays de Gex (Gex, Divonne, Ferney-Voltaire, Saint-Genis-Pouilly…) and the Lake Geneva region (Geneva, Versoix, Coppet, Founex…). If your town isn’t listed, get in touch.',
    'q.7q': 'How do I book?',
    'q.7a': 'Fill in the form below: it automatically prepares your WhatsApp message. Send it with one or two photos of your car, and I’ll reply with the final price and a time slot.',
    'b.eyebrow': 'Booking',
    'b.title': 'Ready for a<br><em>spotless car?</em>',
    'b.lead': 'A few fields, and your request opens in WhatsApp. Nothing is sent without your approval.',
    'b.f1': '7 days a week — Sunday: exterior package only', 'b.f2': 'Pays de Gex & Lake Geneva region',
    'b.plan': 'Package', 'b.errPlan': 'Please choose a package.',
    'b.name': 'Your first name', 'b.car': 'Vehicle (make, model)', 'b.carPh': 'e.g. Peugeot 3008',
    'b.city': 'Town', 'b.errCity': 'Please enter your town so I can check travel.',
    'b.date': 'Preferred date', 'b.errSunday': 'On Sundays only the Exterior Package is available (noise restrictions).',
    'b.slot': 'Time slot', 'b.slotFlex': 'Flexible', 'b.slotAm': 'Morning', 'b.slotPm': 'Afternoon',
    'b.shelter': 'Garage or covered parking?', 'b.power': 'Power outlet available?',
    'b.yes': 'Yes', 'b.no': 'No', 'b.unsure': 'Not sure',
    'b.shelterHint': 'Helps me pick the right day if it rains.',
    'b.powerHint': 'Near the car (an extension cable is fine).',
    'b.errChoice': 'Please choose an answer.',
    'd.title': 'Just one more step!',
    'd.lead': 'Your message is ready in WhatsApp. So I can confirm the final price:',
    'd.s1': '<strong>Send the message</strong> in WhatsApp.',
    'd.s2': '<strong>Add 1–2 photos</strong> of your car (inside and outside) to the chat.',
    'd.s3': '<strong>I’ll reply</strong> with the final price and a time slot.',
    'd.reopen': 'Reopen WhatsApp', 'd.edit': 'Edit my request',
    'b.msg': 'Details', 'b.optional': '(optional)', 'b.msgPh': 'Pet hair, specific stains, access…',
    'b.submit': 'Send my request on WhatsApp',
    'b.help': 'WhatsApp opens with your pre-filled message. You can review it before sending.',
    'ft.tag': 'Mobile car detailing in the Pays de Gex and the Lake Geneva region.',
    'ft.nav': 'Navigation', 'ft.navAria': 'Footer links', 'ft.contact': 'Contact',
    'ft.hours': 'Every day · Sunday: exterior package only', 'ft.top': 'Back to top ↑',
    'wa.aria': 'Message on WhatsApp',
    'proto.open': 'See the detailed process', 'proto.close': 'Close',
    'proto.eyebrow': 'Detailed process', 'proto.book': 'Book this package',
    'legal.link': 'Legal notice', 'legal.title': 'Legal notice', 'legal.updated': 'Last updated: December 2026',
    'ck.title': 'Your cookie preferences',
    'ck.text': 'I use Google cookies to measure how well my ads perform. You can accept or refuse them: the website works the same way either way.',
    'ck.deny': 'Refuse', 'ck.accept': 'Accept', 'ck.more': 'Learn more', 'ck.manage': 'Manage cookies',
    'legal.h1': 'Website publisher',
    'legal.p1': 'The website damindetailing.com is published by <strong>Damin ABDULAZIZ</strong>, sole trader (French “entrepreneur individuel – EI”, micro-entreprise), trading as <strong>Damin Detailing</strong>.',
    'legal.l1': '<strong>Address:</strong> 546 Rue François Estier, 01170 Échenevex, France',
    'legal.l2': '<strong>SIRET:</strong> 923 142 418 00014 — registered with the French National Business Register (RNE)',
    'legal.l3': '<strong>VAT:</strong> VAT not applicable, article 293 B of the French General Tax Code',
    'legal.l4': '<strong>Phone / WhatsApp:</strong> <a href="https://wa.me/33666168939" target="_blank" rel="noopener">+33 6 66 16 89 39</a>',
    'legal.l5': '<strong>Email:</strong> <a href="mailto:damindetailing@gmail.com">damindetailing@gmail.com</a>',
    'legal.l6': '<strong>Publication director:</strong> Damin ABDULAZIZ',
    'legal.h2': 'Hosting',
    'legal.p2': 'The website is hosted by <strong>GitHub, Inc.</strong> (GitHub Pages service), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States — <a href="https://github.com" target="_blank" rel="noopener">github.com</a>.',
    'legal.h3': 'Services and prices',
    'legal.p3': 'Services are carried out at the customer’s home, in the Pays de Gex and the Lake Geneva region. Prices are shown in euros and Swiss francs as “from” prices: the final price depends on the size and condition of the vehicle and is always confirmed to the customer before the appointment. VAT not applicable, article 293 B of the French General Tax Code.',
    'legal.h4': 'Consumer mediation',
    'legal.p4': 'In accordance with articles L.612-1 et seq. of the French Consumer Code, if a dispute cannot be settled amicably, consumer customers may use the following consumer mediator free of charge: <strong>CM2C</strong>, 49 rue de Ponthieu, 75008 Paris, France — tel. +33 1 89 47 00 14 — <a href="mailto:litiges@cm2c.net">litiges@cm2c.net</a> — online claims: <a href="https://www.cm2c.net/declarer-un-litige.php" target="_blank" rel="noopener">cm2c.net/declarer-un-litige.php</a>. Before contacting the mediator, the customer must first send a written complaint to Damin Detailing.',
    'legal.h5': 'Personal data',
    'legal.p5': 'This website does not store any personal data on its servers (for ad measurement, see “Cookies and third-party services” below). The booking form does not send anything by itself: it prepares a message that you choose whether or not to send via WhatsApp (a service provided by WhatsApp Ireland Ltd., Meta group).',
    'legal.p6': 'The information you send this way (first name, vehicle, town, preferred date, details) is used solely to respond to your request, organise the service and provide customer follow-up. It is never sold or passed on. It is kept for the duration of the business relationship, then for no more than 3 years after the last contact, unless a longer retention period is required by law (invoices in particular).',
    'legal.p7': 'Under the General Data Protection Regulation (GDPR) and, for customers living in Switzerland, the Swiss Federal Act on Data Protection (nFADP), you have the right to access, rectify, erase, object to and restrict the processing of your data. To exercise these rights, contact Damin Detailing via WhatsApp or by email at <a href="mailto:damindetailing@gmail.com">damindetailing@gmail.com</a>. You may also lodge a complaint with the CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>) or, in Switzerland, with the Federal Data Protection and Information Commissioner (<a href="https://www.edoeb.admin.ch" target="_blank" rel="noopener">edoeb.admin.ch</a>).',
    'legal.h6': 'Cookies and third-party services',
    'legal.p8': 'With your consent only, this website uses Google Tag Manager and Google Ads (Google Ireland Ltd.) to measure the effectiveness of its ads, for example whether a booking request follows a click on an ad. These tools set cookies and may transfer data to Google, including outside the European Union. They are only activated if you click “Accept” in the banner shown on your first visit; your choice is kept for 6 months and you can change it at any time via “Manage cookies” at the bottom of the page. Your language preference (French / English) is also stored in your browser: this technical storage does not require consent.',
    'legal.p9': 'To display the website, some content is loaded from third-party services, which may receive your IP address: the fonts (Google Fonts, Google Ireland Ltd.) and the service area map (OpenStreetMap).',
    'legal.h7': 'Intellectual property',
    'legal.p10': 'All elements of this website (logo, text, photographs, layout) are the property of Damin Detailing or used with permission. Any full or partial reproduction or reuse without prior written permission is prohibited.',
    'legal.h8': 'Liability',
    'legal.p11': 'The information on this website is provided for information purposes only and may be changed at any time. Damin Detailing cannot be held responsible for the content of external websites linked from this site.',
    'legal.h9': 'Applicable law',
    'legal.p12': 'This legal notice is governed by French law. In the event of a dispute, and failing an amicable or mediated resolution, the competent French courts shall have jurisdiction, subject to mandatory consumer protection rules.',
    'proto.int.lead': 'A deep-cleaned cabin, material by material, right into every corner.',
    'proto.int.1t': 'A full vacuum before any cleaning.',
    'proto.int.1d': 'Seats, mats, carpets, boot: ground-in dirt is loosened first, then fully vacuumed. A dust-free cabin is the foundation of a successful clean.',
    'proto.int.2t': 'The right product for every material.',
    'proto.int.2d': 'Fabric, leather, alcantara, plastics: each surface is cleaned with the product that suits it, for a deep result without damaging or discolouring the materials.',
    'proto.int.3t': 'Detail right into the corners.',
    'proto.int.3d': 'Air vents, seams, buttons, console edges, door seals and sills: the areas where dust builds up are worked with a brush, where a simple cloth can’t reach.',
    'proto.int.4t': 'Dedicated microfibres for every surface.',
    'proto.int.4d': 'A microfibre suited to each use, so dirt is never transferred from one area to another, and interior windows are left crisp and streak-free.',
    'proto.int.5t': 'A finish that protects.',
    'proto.int.5d': 'The cabin is finished with a satin UV-protective dressing: a clean, natural, non-greasy look that helps protect surfaces from the sun.',
    'proto.full.lead': 'Both processes combined in a single visit: your car spotless, inside and out.',
    'proto.ext.lead': 'A method designed to protect your paint, from the first touch to the final finish.',
    'proto.ext.1t': 'A rinseless wash, designed to protect your paint.',
    'proto.ext.1d': 'Products that encapsulate dirt and lift it gently, with no dry rubbing and no pressure washer.',
    'proto.ext.2t': 'Premium microfibres, replaced without compromise.',
    'proto.ext.2d': 'Seamless microfibres, one per area, washed to a strict protocol. That’s the difference between a clean car and preserved paintwork.',
    'proto.ext.3t': 'Professional products suited to every surface.',
    'proto.ext.3d': 'Recognised professional brands, chosen for their effectiveness and gentleness, all diluted in demineralised water for a crisp, streak-free finish.',
    'proto.ext.4t': 'A finish that protects.',
    'proto.ext.4d': 'Every exterior ends with a sealant that revives the gloss, makes water bead and helps the car stay clean for longer.',
    'proto.ext.5t': 'A 100% at-home service.',
    'proto.ext.5d': 'I come to you with all the equipment needed: no driving anywhere, no waiting at a car wash.'
  };

  const META = {
    fr: {
      title: 'Damin Detailing — Detailing automobile à domicile · Pays de Gex & Genève',
      desc: 'Detailing automobile à domicile dans le Pays de Gex et le bassin lémanique. Formules intérieur, extérieur et complète. Réservation rapide sur WhatsApp, 7j/7.'
    },
    en: {
      title: 'Damin Detailing — Mobile car detailing · Pays de Gex & Geneva',
      desc: 'Mobile car detailing in the Pays de Gex and the Lake Geneva region. Interior, exterior and complete packages. Quick booking on WhatsApp, 7 days a week.'
    }
  };

  /* ========= OFFRE LIMITÉE =========
     Active jusqu'à `end` (heure de Paris), puis le site repasse tout seul aux prix normaux.
     Pour une nouvelle offre : changer `end` et `price`, et les textes o.* (FR dans index.html, EN ci-dessus). */
  const PRICE = { interieur: 140, exterieur: 60, complete: 180 };
  const OFFER = {
    end: '2026-12-22T00:00:00+01:00',          // offre arrêtée le 22/12/2026 (date passée = offre désactivée)
    price: { interieur: 110, exterieur: 40, complete: 140 }
  };
  const offerOn = Date.now() < Date.parse(OFFER.end);
  const priceOf = plan => (offerOn ? OFFER.price[plan] : PRICE[plan]);

  const PLAN_LABEL = {
    fr: { interieur: 'Formule Intérieur', exterieur: 'Formule Extérieur', complete: 'Formule Complète' },
    en: { interieur: 'Interior Package', exterieur: 'Exterior Package', complete: 'Complete Package' }
  };
  function planName(l, plan) {
    const name = PLAN_LABEL[l][plan], p = priceOf(plan);
    if (l === 'en') {
      return offerOn ? `${name} (launch offer: from €${p} / CHF ${p} instead of ${PRICE[plan]})` : `${name} (from €${p} / CHF ${p})`;
    }
    return offerOn ? `${name} (offre de lancement : dès ${p} € / CHF au lieu de ${PRICE[plan]})` : `${name} (dès ${p} € / CHF)`;
  }

  // « Plus que 12 jours » / « Dernier jour ! », recalculé à chaque changement de langue
  function renderOfferCount() {
    if (!offerOn) return;
    const days = Math.ceil((Date.parse(OFFER.end) - Date.now()) / 864e5);
    const txt = lang === 'en'
      ? (days <= 1 ? 'Last day!' : `${days} days left`)
      : (days <= 1 ? 'Dernier jour !' : `Plus que ${days} jours`);
    $$('[data-offer-count]').forEach(el => { el.textContent = txt; });
  }

  function initOffer() {
    if (!offerOn) return;
    document.documentElement.classList.add('offer-on');
    $$('[data-offer]').forEach(el => { el.hidden = false; });
    $$('[data-offer-hide]').forEach(el => { el.hidden = true; });
    $$('[data-price]').forEach(el => {
      const plan = el.dataset.price;
      if (!(plan in OFFER.price)) return;
      el.textContent = OFFER.price[plan];
      const old = document.createElement('s');
      old.className = 'price-old';
      old.textContent = PRICE[plan];
      el.before(old);
    });
  }

  const WA_TEXT = {
    fr: {
      hello: 'Bonjour Damin Detailing, je souhaite des informations sur vos formules.',
      intro: 'Bonjour Damin Detailing, je souhaite réserver :',
      sep: ' : ',
      plan: 'Formule', car: 'Véhicule', city: 'Commune', date: 'Date souhaitée', slot: 'Créneau', name: 'Prénom', msg: 'Précisions',
      shelter: 'Garage / abri couvert', power: 'Prise électrique',
      answers: { yes: 'Oui', no: 'Non', unsure: 'Je ne sais pas' },
      slots: { flex: 'Flexible', am: 'Matin', pm: 'Après-midi' },
      photo: '📷 Je vous envoie des photos de mon véhicule (intérieur et extérieur) juste après ce message.'
    },
    en: {
      hello: 'Hello Damin Detailing, I would like some information about your packages.',
      intro: 'Hello Damin Detailing, I would like to book:',
      sep: ': ',
      plan: 'Package', car: 'Vehicle', city: 'Town', date: 'Preferred date', slot: 'Time slot', name: 'First name', msg: 'Details',
      shelter: 'Garage / covered parking', power: 'Power outlet',
      answers: { yes: 'Yes', no: 'No', unsure: 'Not sure' },
      slots: { flex: 'Flexible', am: 'Morning', pm: 'Afternoon' },
      photo: '📷 I’ll send photos of my car (inside and outside) right after this message.'
    }
  };

  let lang = 'fr';
  const fr = new Map(); // élément -> { prop: valeur FR }

  const I18N_BINDINGS = [
    ['data-i18n', 'textContent'],
    ['data-i18n-html', 'innerHTML'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-ph', 'placeholder'],
    ['data-i18n-title', 'title'],
    ['data-i18n-aria', 'aria-label']
  ];

  function snapshotFrench() {
    I18N_BINDINGS.forEach(([attr, prop]) => {
      $$(`[${attr}]`).forEach(el => {
        const store = fr.get(el) || {};
        store[prop] = prop === 'aria-label' ? el.getAttribute('aria-label') : el[prop];
        fr.set(el, store);
      });
    });
  }

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'fr';
    I18N_BINDINGS.forEach(([attr, prop]) => {
      $$(`[${attr}]`).forEach(el => {
        const key = el.getAttribute(attr);
        const value = lang === 'en' ? EN[key] : (fr.get(el) || {})[prop];
        if (value == null) return;
        if (prop === 'aria-label') el.setAttribute('aria-label', value);
        else el[prop] = value;
      });
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[lang].desc);
    $$('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    updateWaLinks();
    renderOfferCount();
    try { localStorage.setItem('damin-lang', lang); } catch (e) { /* stockage indisponible */ }
  }

  function initialLang() {
    // ?lang=fr / ?lang=en dans l'URL (ex. pubs Google Ads) : prioritaire sur tout le reste
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q === 'fr' || q === 'en') return q;
    } catch (e) { /* ignore */ }
    try {
      const saved = localStorage.getItem('damin-lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    const nav = (navigator.language || 'fr').toLowerCase();
    return nav.startsWith('en') ? 'en' : 'fr';
  }

  const waUrl = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  function updateWaLinks() {
    $$('[data-wa]').forEach(a => { a.href = waUrl(WA_TEXT[lang][a.dataset.wa]); });
  }

  /* ---------------- Navigation ---------------- */
  function initNav() {
    const header = $('.nav');
    const toggle = $('.nav__toggle');
    const links = $('#nav-links');

    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-label', open ? (lang === 'en' ? 'Close menu' : 'Fermer le menu') : (lang === 'en' ? 'Open menu' : 'Ouvrir le menu'));
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    links.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', e => {
      if (links.classList.contains('is-open') && !e.target.closest('.nav__inner')) setOpen(false);
    });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { header.classList.toggle('is-scrolled', window.scrollY > 24); ticking = false; });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Lien actif selon la section visible
    const map = new Map($$('.nav__links a').map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        map.forEach(a => a.classList.remove('is-active'));
        const a = map.get(entry.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Apparition au scroll ---------------- */
  function initReveal() {
    const items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(el => io.observe(el));
  }

  /* ---------------- Avant / Après ---------------- */
  function initBeforeAfter() {
    $$('.ba').forEach(ba => {
      const range = $('.ba__range', ba);
      const set = v => ba.style.setProperty('--pos', `${v}%`);
      range.addEventListener('input', () => set(range.value));
      set(range.value);
    });
  }

  /* Onglets des réalisations (1 onglet = 1 véhicule) */
  function initBATabs() {
    const list = $('.ba-tabs');
    if (!list) return;
    const tabs = $$('.ba-tab', list);
    const select = (tab, focus) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        const p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
      // Sur mobile la barre d'onglets défile : on centre l'onglet choisi (horizontalement seulement)
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      document.dispatchEvent(new CustomEvent('ba:tab'));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        select(tabs[(k + tabs.length) % tabs.length], true);
      });
    });
  }

  /* ---------------- Formulaire de réservation ---------------- */
  function initBooking() {
    const form = $('#booking-form');
    const date = $('#f-date');
    const city = $('#f-city');
    const errPlan = $('#err-plan');
    const errCity = $('#err-city');
    const errDate = $('#err-date');

    // Date minimale = aujourd'hui
    const today = new Date();
    const pad = n => String(n).padStart(2, '0');
    date.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    // Les boutons « Choisir cette formule » présélectionnent la formule
    $$('[data-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        const radio = form.querySelector(`input[name="plan"][value="${btn.dataset.plan}"]`);
        if (radio) { radio.checked = true; errPlan.hidden = true; checkSunday(); }
      });
    });

    const selectedPlan = () => (form.querySelector('input[name="plan"]:checked') || {}).value;
    const isSunday = () => {
      if (!date.value) return false;
      const [y, m, d] = date.value.split('-').map(Number);
      return new Date(y, m - 1, d).getDay() === 0;
    };
    function checkSunday() {
      const bad = isSunday() && selectedPlan() && selectedPlan() !== 'exterieur';
      errDate.hidden = !bad;
      date.setAttribute('aria-invalid', String(!!bad));
      return !bad;
    }

    date.addEventListener('change', checkSunday);
    form.addEventListener('change', e => {
      if (e.target.name === 'plan') { errPlan.hidden = true; checkSunday(); }
    });
    city.addEventListener('blur', () => {
      if (city.value.trim()) { errCity.hidden = true; city.removeAttribute('aria-invalid'); }
    });

    // Questions Oui / Non / Je ne sais pas (abri, prise)
    const choices = ['shelter', 'power'].map(name => ({
      name,
      group: form.querySelector(`input[name="${name}"]`).closest('.choice'),
      err: $(`#err-${name}`)
    }));
    const choiceValue = name => (form.querySelector(`input[name="${name}"]:checked`) || {}).value;
    form.addEventListener('change', e => {
      const c = choices.find(c => c.name === e.target.name);
      if (c) { c.err.hidden = true; c.group.removeAttribute('aria-invalid'); }
    });

    // Message WhatsApp, toujours dans la langue choisie sur le site
    function buildMessage() {
      const t = WA_TEXT[lang];
      const v = name => (form.elements[name].value || '').trim();
      const line = (label, value) => value && `• ${label}${t.sep}${value}`;
      let dateTxt = '';
      if (v('date')) {
        const [y, m, d] = v('date').split('-').map(Number);
        dateTxt = new Date(y, m - 1, d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      }
      const details = [
        line(t.plan, planName(lang, selectedPlan())),
        line(t.city, v('city')),
        line(t.shelter, t.answers[choiceValue('shelter')]),
        line(t.power, t.answers[choiceValue('power')]),
        line(t.car, v('car')),
        line(t.date, dateTxt),
        line(t.slot, t.slots[v('slot')]),
        line(t.name, v('name')),
        line(t.msg, v('msg'))
      ].filter(Boolean);
      return [t.intro, ...details].join('\n') + '\n\n' + t.photo;
    }

    const done = $('#booking-done');
    const reopen = $('#done-reopen');
    reopen.addEventListener('click', () => { reopen.href = waUrl(buildMessage()); });
    $('#done-edit').addEventListener('click', () => {
      done.hidden = true;
      form.hidden = false;
      (form.querySelector('input[name="plan"]:checked') || form.querySelector('input[name="plan"]')).focus();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const plan = selectedPlan();
      let firstInvalid = null;

      errPlan.hidden = !!plan;
      if (!plan) firstInvalid = firstInvalid || form.querySelector('input[name="plan"]');

      const hasCity = !!city.value.trim();
      errCity.hidden = hasCity;
      city.setAttribute('aria-invalid', String(!hasCity));
      if (!hasCity) firstInvalid = firstInvalid || city;

      choices.forEach(c => {
        const ok = !!choiceValue(c.name);
        c.err.hidden = ok;
        c.group.setAttribute('aria-invalid', String(!ok));
        if (!ok) firstInvalid = firstInvalid || form.querySelector(`input[name="${c.name}"]`);
      });

      if (!checkSunday()) firstInvalid = firstInvalid || date;

      if (firstInvalid) { firstInvalid.focus(); return; }

      window.open(waUrl(buildMessage()), '_blank', 'noopener');

      // Conversion principale pour Google Ads : demande de réservation envoyée vers WhatsApp
      track('whatsapp_booking', { formule: plan, value: priceOf(plan) || 0, currency: 'EUR', offre: offerOn });
      // Conversion Google Ads « Réservation WhatsApp » (extrait d'événement fourni par Google Ads)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: 'AW-18639190466/JWBaCOivldAdEMLz7bdF',
          value: priceOf(plan) || 0,
          currency: 'EUR'
        });
      }

      // Rappel de la dernière étape : envoyer des photos
      form.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      done.focus({ preventScroll: true });
    });
  }

  /* ---------------- Protocoles détaillés (pop-up) ---------------- */
  function initProtocols() {
    const root = document.documentElement;

    $$('[data-proto]').forEach(btn => {
      const dialog = document.getElementById(btn.dataset.proto);
      if (!dialog || typeof dialog.showModal !== 'function') { btn.hidden = true; return; }
      btn.addEventListener('click', () => {
        dialog.showModal();
        root.classList.add('modal-open');
        $('.modal__body', dialog).scrollTop = 0;
      });
    });

    $$('dialog.modal').forEach(dialog => {
      dialog.addEventListener('close', () => root.classList.remove('modal-open'));
      // Fermeture : bouton ×, ou clic sur le fond assombri
      dialog.addEventListener('click', e => {
        if (e.target.closest('[data-close]') || e.target === dialog) dialog.close();
      });
      // « Réserver cette formule » : fermer puis aller au formulaire (formule déjà cochée)
      $$('[data-modal-book]', dialog).forEach(link => {
        link.addEventListener('click', e => {
          e.preventDefault();
          dialog.close();
          const book = $('#reserver');
          book.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
          const radio = $(`input[name="plan"][value="${link.dataset.plan}"]`);
          if (radio) radio.focus({ preventScroll: true });
        });
      });
    });
  }

  /* ---------------- Bouton WhatsApp flottant ---------------- */
  function initFloat() {
    const btn = $('.wa-float');
    const bar = $('.mbar');
    const book = $('#reserver');
    const hero = $('.hero');
    if (!btn || !('IntersectionObserver' in window)) return;
    const state = { hero: true, book: false };
    const update = () => {
      btn.classList.toggle('is-hidden', state.hero || state.book);
      // Barre mobile : visible partout sauf quand le formulaire de réservation est à l'écran
      if (bar) bar.classList.toggle('is-hidden', state.book);
    };
    new IntersectionObserver(([e]) => { state.hero = e.isIntersecting; update(); }, { threshold: .35 }).observe(hero);
    new IntersectionObserver(([e]) => { state.book = e.isIntersecting; update(); }, { threshold: .15 }).observe(book);
  }

  /* ---------------- Cookies : consentement + mesure des conversions ---------------- */
  const CONSENT_KEY = 'damin-consent';
  const CONSENT_DAYS = 182; // le choix est redemandé après 6 mois

  function readConsent() {
    try {
      const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (c && (c.s === 'granted' || c.s === 'denied') && Date.now() - c.t < CONSENT_DAYS * 864e5) return c.s;
    } catch (e) { /* ignore */ }
    return null;
  }

  // Événement envoyé à Google Tag Manager (ignoré tant que l'utilisateur n'a pas accepté)
  function track(event, data = {}) {
    window.dataLayer = window.dataLayer || [];
    // Format Google Tag Manager (déclencheur « Événement personnalisé »)
    window.dataLayer.push({ event, ...data });
    // Format balise Google (conversion Google Ads « basée sur un événement »)
    if (typeof window.gtag === 'function') window.gtag('event', event, data);
  }

  function initConsent() {
    const banner = $('#cookie-banner');
    if (!banner) return;
    const root = document.documentElement;
    const show = open => { banner.hidden = !open; root.classList.toggle('cookie-open', open); };

    $$('[data-consent]', banner).forEach(btn => btn.addEventListener('click', () => {
      const choice = btn.dataset.consent;
      const before = readConsent();
      try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ s: choice, t: Date.now() })); } catch (e) { /* ignore */ }
      show(false);
      if (choice === 'granted') window.loadGTM && window.loadGTM();
      else if (window.__gtmLoaded || before === 'granted') {
        // Retrait du consentement : on recharge pour couper Google Tag Manager
        if (typeof window.gtag === 'function') window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
        location.reload();
      }
    }));

    const manage = $('#cookie-manage');
    if (manage) manage.addEventListener('click', () => { show(true); $('[data-consent="granted"]', banner).focus(); });

    if (!readConsent()) show(true);

    // Clics vers WhatsApp (bouton flottant, FAQ, contact…)
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="wa.me"]');
      if (!a) return;
      const where = a.closest('section, footer, .wa-float, .book-done');
      track('whatsapp_click', { link_location: (where && (where.id || where.className.split(' ')[0])) || 'page' });
    });
  }

  /* ---------------- Carrousel des formules (mobile) ---------------- */
  function initPlansCarousel() {
    const track = $('.plans');
    const dotsBox = $('.plans__dots');
    if (!track || !dotsBox) return;
    // Ordre visuel (la formule complète passe en premier sur mobile)
    const cards = () => $$('.plan', track).sort((a, b) => a.offsetLeft - b.offsetLeft);
    const dots = $$('.plan', track).map(() => {
      const d = document.createElement('button');
      d.type = 'button'; d.className = 'plans__dot'; d.tabIndex = -1;
      dotsBox.appendChild(d);
      return d;
    });
    const update = () => {
      const list = cards();
      const x = track.scrollLeft;
      let idx = 0, best = Infinity;
      list.forEach((c, i) => {
        const dist = Math.abs(c.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft) - x);
        if (dist < best) { best = dist; idx = i; }
      });
      if (x + track.clientWidth >= track.scrollWidth - 4) idx = list.length - 1;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    };
    dots.forEach((d, i) => d.addEventListener('click', () => {
      const c = cards()[i];
      track.scrollTo({ left: c.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: 'smooth' });
    }));
    let raf = 0;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------- Carte de la zone : communes surlignées ---------------- */
  function loadAsset(tag, attrs) {
    return new Promise((resolve, reject) => {
      const el = document.createElement(tag);
      Object.assign(el, attrs);
      el.onload = resolve; el.onerror = reject;
      document.head.appendChild(el);
    });
  }

  /* Vidéos avant → après : lecture quand visibles, étiquette synchronisée */
  function initBAVideos() {
    const boxes = $$('.bav');
    if (!boxes.length) return;
    boxes.forEach(box => {
      const v = box.querySelector('video');
      const at = parseFloat(box.dataset.switch) || 0;
      const sync = () => box.classList.toggle('is-after', v.currentTime >= at);
      v.addEventListener('timeupdate', sync);
      v.addEventListener('seeked', sync);
      if (reduceMotion) { v.controls = true; v.preload = 'metadata'; }
    });
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    // Les vidéos ont la même durée : on les lance ensemble et on les garde calées sur la première.
    // Elles ne jouent que si leur onglet est ouvert ET qu'elles sont à l'écran.
    const vids = boxes.map(b => b.querySelector('video'));
    const lead = vids[0];
    const wrap = boxes[0].closest('.ba-videos') || boxes[0];
    const panel = wrap.closest('.ba-panel');
    let inView = false;
    lead.addEventListener('timeupdate', () => {
      vids.slice(1).forEach(v => {
        if (!v.paused && Math.abs(v.currentTime - lead.currentTime) > 0.2) v.currentTime = lead.currentTime;
      });
    });
    const update = () => {
      if (inView && !(panel && panel.hidden)) {
        vids.forEach(v => { v.currentTime = lead.currentTime; const p = v.play(); if (p) p.catch(() => { v.controls = true; }); });
      } else vids.forEach(v => v.pause());
    };
    new IntersectionObserver(entries => {
      entries.forEach(e => { inView = e.isIntersecting; update(); });
    }, { threshold: 0.35 }).observe(wrap);
    document.addEventListener('ba:tab', () => {
      if (panel && !panel.hidden) vids.forEach(v => { v.currentTime = 0; });
      update();
    });
  }

  function initZoneMap() {
    const box = $('#zone-map');
    if (!box) return;
    const chips = $$('#zone .chips li');
    const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    const STYLE = { color: '#8C7851', weight: 1.5, opacity: .9, fillColor: '#C9A962', fillOpacity: .42 };
    const HOVER = { color: '#0E1C3A', weight: 2.5, fillColor: '#8C7851', fillOpacity: .55 };
    let started = false;

    const start = async () => {
      if (started) return; started = true;
      try {
        await Promise.all([
          loadAsset('link', { rel: 'stylesheet', href: 'assets/vendor/leaflet/leaflet.css' }),
          loadAsset('script', { src: 'assets/vendor/leaflet/leaflet.js' })
        ]);
        const data = await fetch('assets/data/zone.json').then(r => r.json());
        const L = window.L;
        const touch = window.matchMedia('(pointer: coarse)').matches;
        const map = L.map(box, {
          // Sur mobile : vue d'ensemble fixe (pas de piège au défilement), on touche une commune pour son nom
          scrollWheelZoom: false, dragging: !touch, touchZoom: !touch, doubleClickZoom: !touch,
          zoomControl: !touch, boxZoom: false, keyboard: false, tap: false, zoomSnap: .25,
          attributionControl: true
        });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 16, minZoom: 8,
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        const layers = {};
        const geo = L.geoJSON(data, {
          style: () => STYLE,
          onEachFeature: (f, layer) => {
            layers[norm(f.properties.name)] = layer;
            layer.bindTooltip(f.properties.name, { sticky: !touch, direction: 'top', className: 'zone-tip' });
            layer.on('mouseover', () => highlight(f.properties.name, false));
            layer.on('mouseout', () => highlight(null));
            layer.on('click', () => highlight(f.properties.name));
          }
        }).addTo(map);
        const fit = () => map.fitBounds(geo.getBounds(), { padding: [14, 14] });
        fit();
        new ResizeObserver(() => { map.invalidateSize(); }).observe(box);

        let current = null;
        function highlight(name, openTip = true) {
          if (current) { current.setStyle(STYLE); current.closeTooltip(); }
          chips.forEach(c => c.classList.toggle('is-active', !!name && norm(c.textContent) === norm(name)));
          current = name ? layers[norm(name)] : null;
          if (!current) return;
          current.setStyle(HOVER); current.bringToFront();
          if (openTip) current.openTooltip(current.getBounds().getCenter());
        }

        chips.forEach(chip => {
          if (!layers[norm(chip.textContent)]) return;
          chip.classList.add('chip--link');
          chip.tabIndex = 0;
          chip.setAttribute('role', 'button');
          const show = () => highlight(chip.textContent);
          chip.addEventListener('mouseenter', show);
          chip.addEventListener('focus', show);
          chip.addEventListener('mouseleave', () => highlight(null));
          chip.addEventListener('blur', () => highlight(null));
          chip.addEventListener('click', () => {
            highlight(chip.textContent);
            if (touch) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
          chip.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
        });
      } catch (err) {
        box.classList.add('is-error');
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); }
      }, { rootMargin: '400px 0px' });
      io.observe(box);
    } else start();
  }

  /* La formule complète recopie les étapes des protocoles intérieur et extérieur
     (avant la mémorisation des textes FR, pour que la traduction s'applique aux copies). */
  function buildProtocolIncludes() {
    $$('[data-proto-include]').forEach(slot => {
      const list = $(`#${slot.dataset.protoInclude} .proto`);
      if (!list) return;
      const copy = list.cloneNode(true);
      copy.querySelectorAll('h3').forEach(h => {
        const h4 = document.createElement('h4');
        Array.from(h.attributes).forEach(a => h4.setAttribute(a.name, a.value));
        h4.innerHTML = h.innerHTML;
        h.replaceWith(h4);
      });
      slot.replaceWith(copy);
    });
  }

  /* ---------------- Init ---------------- */
  buildProtocolIncludes();
  initOffer();
  snapshotFrench();
  $$('.lang__btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  applyLang(initialLang());
  initNav();
  initReveal();
  initBeforeAfter();
  initBATabs();
  initBooking();
  initProtocols();
  initFloat();
  initPlansCarousel();
  initZoneMap();
  initConsent();
  initBAVideos();
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
