import type { BlogArticle } from './types';

export const ARTICLES_PRACTICAL_PART_1: BlogArticle[] = [
  {
    slug: 'morocco-money-atm-tipping-souk-bargaining-guide',
    issueNumber: '052',
    desk: 'guides',
    cityId: 'marrakech',
    publishedAt: '2026-12-27',
    readTimeMinutes: 7,
    heroImageKey: 'fes-craft',
    featured: true,
    linkedPlaces: [
      { kind: 'things', city: 'agadir', slug: 'souk-el-had' },
      { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' },
    ],
    translations: {
      en: {
        title: 'Morocco Money Guide: Dirham, ATM Fees, Tipping & How to Haggle',
        deck: 'Practical on-the-ground answers on exchange rates, bank ATM fees, paying by card in souks, taxi cash, tipping amounts, and respectful bargaining.',
        seoTitle: 'Morocco Money Guide: ATM Fees, Cards, Tipping & Haggling',
        seoDescription: 'Avoid ATM fee traps in Morocco, check where cash vs card works in souks and taxis, learn exact tipping amounts, and haggle politely in MAD.',
        seoKeywords: [
          'Morocco dirham exchange rate',
          'ATM fees Morocco',
          'can I pay by card in souks Morocco',
          'how much to tip in Morocco',
          'how to haggle in a Moroccan souk',
        ],
        authorName: 'Anas',
        authorRole: 'Practical Guides Desk',
        kickerCityLabel: 'Morocco',
        heroCaption: 'Artisan goods and fixed-price vs negotiated stalls across traditional Moroccan markets.',
        faqs: [
          {
            question: 'What is the best way to get Moroccan Dirhams (MAD)?',
            answer: 'Withdraw MAD from a bank ATM (always declining the screen’s home-currency conversion option) rather than changing large sums at airport desks.',
          },
          {
            question: 'Can you pay by card in souks and taxis in Morocco?',
            answer: 'No. Taxis, street snacks, and most medina stalls are cash-only. Carry 5, 10, 20, and 50 MAD bills and coins.',
          },
          {
            question: 'How much should I tip in Morocco?',
            answer: 'Leave 2–5 MAD at cafés, 8–10% at casual restaurants, 30–50 MAD per night for riad staff, 100–150 MAD per day for private drivers, and 150–250 MAD per day for licensed guides.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Cash still runs daily life in Morocco—especially inside medinas, taxis, and neighborhood cafés. Before withdrawing money or stepping into a souk, open our free ' },
              { type: 'link', label: 'Dirham Converter & ATM Fee Calculator', to: '/tools/dirham-converter' },
              { type: 'text', text: ' to check live rates and see the real fee on every ATM withdrawal.' },
            ],
          },
          { type: 'heading', id: 'atm-fees-and-cards', index: '01', text: 'ATM Fees, Cash & Card Reality' },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Standard bank ATM fees',
                segments: [{ type: 'text', text: 'Major banks (Attijariwafa, BMCE Bank of Africa, Banque Populaire) usually charge 30–35 MAD per withdrawal, with typical limits of 2,000 MAD per transaction.' }],
              },
              {
                lead: 'Always decline DCC',
                segments: [{ type: 'text', text: 'When the ATM asks to charge your card in EUR, USD, or GBP, always press "Continue in MAD" / "Without Conversion" to avoid 5–10% hidden markups.' }],
              },
              {
                lead: 'Where cards work',
                segments: [{ type: 'text', text: 'Supermarkets (Marjane, Carrefour), hotels, malls, and modern Ville Nouvelle restaurants accept Visa and Mastercard. Small cafés, souks, and petit taxis almost always require cash.' }],
              },
            ],
          },
          { type: 'heading', id: 'tipping-guide', index: '02', text: 'How Much to Tip in Morocco' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Small tips go a long way for hospitality staff. Use our interactive ' },
              { type: 'link', label: 'Morocco Tipping Calculator', to: '/tools/tipping-calculator' },
              { type: 'text', text: ' for exact MAD amounts and polite Darija phrases.' },
            ],
          },
          {
            type: 'field-ledger',
            title: 'Everyday Tipping Ranges (MAD)',
            rows: [
              { label: 'Café / Mint Tea', value: '2–5 MAD', detail: 'Coins left on the table or rounding up' },
              { label: 'Casual Restaurant', value: '8–10%', detail: 'Leave cash even if paying food bill by card' },
              { label: 'Riad Staff', value: '30–50 MAD / night', detail: 'Pooled tip box at checkout' },
              { label: 'Private Driver', value: '100–150 MAD / day', detail: 'Full-day excursions & desert routes' },
              { label: 'Licensed Tour Guide', value: '150–250 MAD / day', detail: '80–120 MAD for a half-day walk' },
            ],
          },
          { type: 'heading', id: 'how-to-haggle', index: '03', text: 'How to Haggle Politely in a Souk' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Bargaining is friendly conversation, not a battle. Never bargain if you do not intend to buy, and always smile. Check realistic counter-offers inside our ' },
              { type: 'link', label: 'Souk Haggling & Fair Price Calculator', to: '/tools/haggle-calculator' },
              { type: 'text', text: '. At fixed-price cooperatives such as ' },
              { type: 'place', label: 'Coopérative Forestière Tighanimine Argan Souss', ref: { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' } },
              { type: 'text', text: ', prices are already posted fairly—whereas big markets like ' },
              { type: 'place', label: 'Souk El Had', ref: { kind: 'things', city: 'agadir', slug: 'souk-el-had' } },
              { type: 'text', text: ' mix fixed-price food lanes with negotiable craft stalls.' },
            ],
          },
        ],
      },
      fr: {
        title: 'Argent au Maroc : Dirham, Frais DAB, Pourboires & Marchandage',
        deck: 'Réponses concrètes sur le taux du dirham, les frais de retrait DAB, les paiements par carte au souk, les pourboires et l’art de négocier.',
        seoTitle: 'Argent au Maroc : Frais DAB, Pourboires & Marchandage',
        seoDescription: 'Évitez les frais DAB cachés au Maroc, vérifiez où payer par carte, les montants de pourboire et comment marchander avec respect.',
        seoKeywords: ['taux change dirham maroc', 'frais dab maroc', 'pourboire maroc', 'comment marchander souk maroc'],
        authorName: 'Anas',
        authorRole: 'Rubrique Guides Pratiques',
        kickerCityLabel: 'Maroc',
        heroCaption: 'Artisanat et étals à prix fixe ou négociable dans les marchés marocains.',
        faqs: [
          {
            question: 'Comment éviter les frais élevés aux distributeurs au Maroc ?',
            answer: 'Retirez en plus gros montants moins souvent et refusez toujours la conversion en euros affichée sur l’écran (choisissez MAD).',
          },
          {
            question: 'Peut-on payer par carte dans les taxis et souks ?',
            answer: 'Non, gardez toujours de la monnaie et des billets de 20 à 50 MAD pour les taxis, cafés et stands de souk.',
          },
          {
            question: 'Combien laisser de pourboire au Maroc ?',
            answer: 'Comptez 2 à 5 MAD au café, 8 à 10 % au restaurant, 30 à 50 MAD par nuit au riad, 100 à 150 MAD par jour pour un chauffeur et 150 à 250 MAD pour un guide officiel.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Le liquide reste indispensable au quotidien au Maroc, surtout dans les médinas, les taxis et les cafés de quartier. Utilisez notre ' },
              { type: 'link', label: 'Convertisseur Dirham & Frais DAB', to: '/tools/dirham-converter' },
              { type: 'text', text: ' pour vérifier le taux en direct et le vrai coût de chaque retrait.' },
            ],
          },
          { type: 'heading', id: 'frais-dab', index: '01', text: 'Frais DAB, espèces et paiements par carte' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Frais bancaires locaux', segments: [{ type: 'text', text: 'Les grandes banques (Attijariwafa, Bank of Africa, Banque Populaire) facturent souvent 30 à 35 MAD par retrait, avec un plafond courant de 2 000 MAD.' }] },
              { lead: 'Refusez la conversion dynamique', segments: [{ type: 'text', text: 'Sélectionnez toujours « Continuer en MAD » / « Sans conversion » pour éviter 5 à 10 % de marge cachée.' }] },
              { lead: 'Où la carte fonctionne', segments: [{ type: 'text', text: 'Supermarchés (Marjane, Carrefour), hôtels et restaurants modernes acceptent Visa/Mastercard. Taxis, cafés et étals de souk demandent du liquide.' }] },
            ],
          },
          { type: 'heading', id: 'pourboires', index: '02', text: 'Combien laisser de pourboire' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Calculez le bon montant selon la situation avec notre ' },
              { type: 'link', label: 'Calculateur de Pourboires Maroc', to: '/tools/tipping-calculator' },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'field-ledger',
            title: 'Repères de pourboire au quotidien (MAD)',
            rows: [
              { label: 'Café / Thé à la menthe', value: '2–5 MAD', detail: 'Pièces laissées sur la table' },
              { label: 'Restaurant décontracté', value: '8–10 %', detail: 'En espèces même si vous payez l’addition par carte' },
              { label: 'Équipe du riad', value: '30–50 MAD / nuit', detail: 'Boîte commune au départ' },
              { label: 'Chauffeur privé', value: '100–150 MAD / jour', detail: 'Excursions à la journée et désert' },
              { label: 'Guide officiel', value: '150–250 MAD / jour', detail: '80–120 MAD pour une demi-journée' },
            ],
          },
          { type: 'heading', id: 'marchandage', index: '03', text: 'Marchander au souk avec respect' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Négocier reste un échange amical : ne marchandez pas sans intention d’acheter. Testez notre ' },
              { type: 'link', label: 'Calculateur de Prix Juste au Souk', to: '/tools/haggle-calculator' },
              { type: 'text', text: '. Les coopératives comme ' },
              { type: 'place', label: 'Coopérative Forestière Tighanimine Argan Souss', ref: { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' } },
              { type: 'text', text: ' affichent des prix fixes, tandis que ' },
              { type: 'place', label: 'Souk El Had', ref: { kind: 'things', city: 'agadir', slug: 'souk-el-had' } },
              { type: 'text', text: ' mêle stands alimentaires à prix fixe et artisanat négociable.' },
            ],
          },
        ],
      },
      es: {
        title: 'Dinero en Marruecos: Dírham, Cajeros, Propinas y Regateo',
        deck: 'Guía práctica sobre tipo de cambio, comisiones en cajeros, tarjetas en el zoco, efectivo en taxis, propinas y cómo regatear con respeto.',
        seoTitle: 'Dinero en Marruecos: Cajeros, Propinas y Cómo Regatear',
        seoDescription: 'Evita comisiones abusivas en cajeros de Marruecos, consulta dónde usar tarjeta, propinas habituales y cómo regatear en los zocos.',
        seoKeywords: ['cambio dirham marruecos', 'comisiones cajeros marruecos', 'propinas marruecos', 'como regatear zoco marruecos'],
        authorName: 'Anas',
        authorRole: 'Sección Guías Prácticas',
        kickerCityLabel: 'Marruecos',
        heroCaption: 'Artesanía y puestos de precio fijo o negociable en mercados marroquíes.',
        faqs: [
          {
            question: '¿Cómo ahorrar en comisiones de cajero en Marruecos?',
            answer: 'Saca cantidades mayores menos veces y rechaza siempre la conversión a euros/dólares en pantalla: elige MAD.',
          },
          {
            question: '¿Se puede pagar con tarjeta en taxis y zocos?',
            answer: 'No. Lleva siempre billetes pequeños (10, 20 y 50 MAD) y monedas para taxis, cafés y puestos del zoco.',
          },
          {
            question: '¿Cuánta propina se deja en Marruecos?',
            answer: 'Deja 2–5 MAD en cafés, 8–10 % en restaurantes, 30–50 MAD por noche en el riad, 100–150 MAD al día para chófer y 150–250 MAD para guía oficial.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'El efectivo sigue siendo esencial en Marruecos. Abre nuestro ' },
              { type: 'link', label: 'Conversor de Dírham y Calculadora ATM', to: '/tools/dirham-converter' },
              { type: 'text', text: ' para comprobar el cambio en directo y el coste real de cada retirada.' },
            ],
          },
          { type: 'heading', id: 'cajeros-y-tarjetas', index: '01', text: 'Cajeros, efectivo y tarjetas' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Comisión habitual', segments: [{ type: 'text', text: 'Los grandes bancos (Attijariwafa, Bank of Africa, Banque Populaire) suelen cobrar 30–35 MAD por retirada, con límite típico de 2.000 MAD.' }] },
              { lead: 'Rechaza el DCC', segments: [{ type: 'text', text: 'Elige siempre «Continuar en MAD» / «Sin conversión» para evitar recargos ocultos del 5–10 %.' }] },
              { lead: 'Dónde aceptan tarjeta', segments: [{ type: 'text', text: 'Supermercados (Marjane, Carrefour), hoteles y restaurantes modernos aceptan Visa y Mastercard; taxis y zocos usan efectivo.' }] },
            ],
          },
          { type: 'heading', id: 'propinas-marruecos', index: '02', text: 'Cuánta propina dejar en Marruecos' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Revisa la ' },
              { type: 'link', label: 'Calculadora de Propinas', to: '/tools/tipping-calculator' },
              { type: 'text', text: ' para calcular el importe exacto y ver frases amables.' },
            ],
          },
          {
            type: 'field-ledger',
            title: 'Referencias diarias de propina (MAD)',
            rows: [
              { label: 'Café / Té a la menta', value: '2–5 MAD', detail: 'Monedas sobre la mesa' },
              { label: 'Restaurante casual', value: '8–10 %', detail: 'Mejor dejarla en efectivo aunque pagues con tarjeta' },
              { label: 'Personal del riad', value: '30–50 MAD / noche', detail: 'Caja común al hacer check-out' },
              { label: 'Conductor privado', value: '100–150 MAD / día', detail: 'Excursiones y rutas al desierto' },
              { label: 'Guía oficial', value: '150–250 MAD / día', detail: '80–120 MAD por media jornada' },
            ],
          },
          { type: 'heading', id: 'como-regatear', index: '03', text: 'Cómo regatear con respeto en el zoco' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'El regateo es una conversación amable, no una discusión. Calcula contraofertas en la ' },
              { type: 'link', label: 'Calculadora de Regateo en el Zoco', to: '/tools/haggle-calculator' },
              { type: 'text', text: '. En cooperativas como ' },
              { type: 'place', label: 'Coopérative Forestière Tighanimine Argan Souss', ref: { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' } },
              { type: 'text', text: ' los precios son fijos; en ' },
              { type: 'place', label: 'Souk El Had', ref: { kind: 'things', city: 'agadir', slug: 'souk-el-had' } },
              { type: 'text', text: ' encontrarás alimentación a precio fijo y puestos de artesanía negociable.' },
            ],
          },
        ],
      },
      de: {
        title: 'Geld in Marokko: Dirham, ATM-Gebühren, Trinkgeld & Handeln',
        deck: 'Alles zu Wechselkurs, Geldautomaten-Gebühren, Kartenzahlung im Souk, Trinkgeld-Richtwerten und freundlichem Feilschen.',
        seoTitle: 'Geld in Marokko: ATM-Gebühren, Trinkgeld & Handeln',
        seoDescription: 'Spare Gebühren an marokkanischen Geldautomaten, prüfe Kartenzahlung im Souk, faire Trinkgelder und Tipps zum Verhandeln.',
        seoKeywords: ['dirham wechselkurs marokko', 'atm gebuehren marokko', 'trinkgeld marokko', 'handeln souk marokko'],
        authorName: 'Anas',
        authorRole: 'Praxis-Ratgeber',
        kickerCityLabel: 'Marokko',
        heroCaption: 'Handwerkskunst und Stände mit Fest- oder Verhandlungspreisen im Souk.',
        faqs: [
          {
            question: 'Wie vermeide ich hohe ATM-Gebühren in Marokko?',
            answer: 'Wähle am Automaten immer Abrechnung in MAD (Umrechnung ablehnen) und hebe größere Beträge seltener ab.',
          },
          {
            question: 'Kann man im Souk oder Taxi mit Karte zahlen?',
            answer: 'Nein. Nimm immer kleinere Scheine (10, 20 und 50 MAD) sowie Münzen für Taxis, Cafés und Stände mit.',
          },
          {
            question: 'Wie viel Trinkgeld gibt man in Marokko?',
            answer: '2–5 MAD im Café, 8–10 % im Restaurant, 30–50 MAD pro Nacht fürs Riad-Team, 100–150 MAD pro Tag für Fahrer und 150–250 MAD für lizenzierte Guides.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Bargeld ist im Alltag in Marokko unverzichtbar. Nutze unseren ' },
              { type: 'link', label: 'Dirham- & ATM-Rechner', to: '/tools/dirham-converter' },
              { type: 'text', text: ' für aktuelle Kurse und die echte Gebühr pro Abhebung.' },
            ],
          },
          { type: 'heading', id: 'atm-und-karten', index: '01', text: 'ATM-Gebühren, Bargeld & Kartenzahlung' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Übliche Automatengebühren', segments: [{ type: 'text', text: 'Große Banken (Attijariwafa, Bank of Africa, Banque Populaire) berechnen meist 30–35 MAD pro Abhebung bei etwa 2.000 MAD Limit.' }] },
              { lead: 'DCC immer ablehnen', segments: [{ type: 'text', text: 'Wähle am Geldautomaten stets „Weiter in MAD“ / „Ohne Umrechnung“, um 5–10 % versteckte Aufschläge zu sparen.' }] },
              { lead: 'Wo Karten funktionieren', segments: [{ type: 'text', text: 'Supermärkte (Marjane, Carrefour), Hotels und moderne Restaurants akzeptieren Visa/Mastercard; Souks und Taxis bleiben bar.' }] },
            ],
          },
          { type: 'heading', id: 'trinkgeld-marokko', index: '02', text: 'Trinkgeld-Richtwerte in Marokko' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Den passenden Betrag berechnest du schnell mit unserem ' },
              { type: 'link', label: 'Trinkgeldrechner', to: '/tools/tipping-calculator' },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'field-ledger',
            title: 'Übliche Trinkgelder im Alltag (MAD)',
            rows: [
              { label: 'Café / Minztee', value: '2–5 MAD', detail: 'Münzen auf dem Tisch liegen lassen' },
              { label: 'Restaurant', value: '8–10 %', detail: 'Am besten bar, auch bei Kartenzahlung' },
              { label: 'Riad-Team', value: '30–50 MAD / Nacht', detail: 'Gemeinsame Trinkgeldbox beim Check-out' },
              { label: 'Privater Fahrer', value: '100–150 MAD / Tag', detail: 'Tagesausflüge und Wüstentouren' },
              { label: 'Lizenzierter Guide', value: '150–250 MAD / Tag', detail: '80–120 MAD für einen halben Tag' },
            ],
          },
          { type: 'heading', id: 'feilschen-im-souk', index: '03', text: 'Freundlich handeln im Souk' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Feilschen ist ein höfliches Gespräch: verhandle nur bei echtem Kaufinteresse. Orientiere dich mit unserem ' },
              { type: 'link', label: 'Souk-Preisrechner', to: '/tools/haggle-calculator' },
              { type: 'text', text: '. Faire Festpreise findest du in der ' },
              { type: 'place', label: 'Coopérative Forestière Tighanimine Argan Souss', ref: { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' } },
              { type: 'text', text: '; im ' },
              { type: 'place', label: 'Souk El Had', ref: { kind: 'things', city: 'agadir', slug: 'souk-el-had' } },
              { type: 'text', text: ' mischen sich Festpreis-Lebensmittel und verhandelbares Handwerk.' },
            ],
          },
        ],
      },
      ar: {
        title: 'المال في المغرب: الدرهم ورسوم الصراف الآلي والبقشيش والمساومة',
        deck: 'دليل عملي لأسعار الصرف، رسوم السحب من الصرافات، الدفع بالبطاقة في الأسواق، البقشيش المناسب، وآداب المساومة.',
        seoTitle: 'المال في المغرب: الصرف، الصراف الآلي، البقشيش والمساومة',
        seoDescription: 'تجنب رسوم الصراف الآلي المرتفعة في المغرب، واعرف أماكن الدفع بالبطاقة وقيم البقشيش الصحيحة وطريقة المساومة بلباقة.',
        seoKeywords: ['سعر الدرهم المغربي', 'رسوم الصراف الآلي المغرب', 'البقشيش في المغرب', 'المساومة في السوق المغربي'],
        authorName: 'أنس',
        authorRole: 'قسم الأدلة العملية',
        kickerCityLabel: 'المغرب',
        heroCaption: 'المنتجات الحرفية والأسعار الثابتة أو القابلة للتفاوض في الأسواق المغربية.',
        faqs: [
          {
            question: 'ما أفضل طريقة لتقليل رسوم السحب من الصراف؟',
            answer: 'اسحب مبالغ أكبر مرات أقل واختر دائماً الخصم بالدرهم المغربي مع رفض التحويل الفوري على شاشة الجهاز.',
          },
          {
            question: 'هل يمكن الدفع بالبطاقة في الطاكسي والأسواق التقليدية؟',
            answer: 'لا. احرص دائماً على حمل فئات صغيرة من الدرهم (10 و20 و50 درهماً) والقطع النقدية لسيارات الأجرة والمقاهي والأسواق.',
          },
          {
            question: 'كم يبلغ البقشيش المناسب في المغرب؟',
            answer: '2–5 دراهم في المقهى، 8–10% في المطاعم، 30–50 درهماً لكل ليلة لفريق الرياض، 100–150 درهماً يومياً للسائق، و150–250 درهماً للمرشد المرخص.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'يبقى النقد أساسياً في الأسواق وسيارات الأجرة والمقاهي الشعبية. استخدم ' },
              { type: 'link', label: 'محول الدرهم وحاسبة الصراف', to: '/tools/dirham-converter' },
              { type: 'text', text: ' لمعرفة السعر المباشر والرسوم الفعلية لكل عملية سحب.' },
            ],
          },
          { type: 'heading', id: 'atm-and-cards-ar', index: '01', text: 'رسوم الصراف الآلي والدفع بالبطاقة' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'الرسوم البنكية المعتادة', segments: [{ type: 'text', text: 'تفرض معظم البنوك الكبرى (التجاري وفا، بنك إفريقيا، البنك الشعبي) ما بين 30 و35 درهماً لكل عملية سحب بحد يقارب 2000 درهم.' }] },
              { lead: 'ارفض التحويل الفوري', segments: [{ type: 'text', text: 'اختر دائماً الدفع بالدرهم (Without Conversion) لتجنب فروق صرف مرتفعة قد تصل إلى 10%.' }] },
              { lead: 'أين تقبل البطاقة', segments: [{ type: 'text', text: 'تقبل المتاجر الكبرى مثل مرجان وكارفور والفنادق والمطاعم الحديثة بطاقات فيزا وماستركارد، بينما تعتمد الأسواق والطاكسي على النقد.' }] },
            ],
          },
          { type: 'heading', id: 'tipping-ar', index: '02', text: 'قيم البقشيش المعتادة في المغرب' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'يمكنك حساب المبلغ المناسب بسرعة عبر ' },
              { type: 'link', label: 'حاسبة البقشيش في المغرب', to: '/tools/tipping-calculator' },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'field-ledger',
            title: 'مرجع سريع للبقشيش (بالدرهم المغربي)',
            rows: [
              { label: 'المقهى / الشاي بالنعناع', value: '2–5 دراهم', detail: 'تُترك نقداً على الطاولة' },
              { label: 'مطعم عادي', value: '8–10%', detail: 'يُفضّل تركها نقداً حتى عند الدفع بالبطاقة' },
              { label: 'طاقم الرياض', value: '30–50 درهماً / ليلة', detail: 'صندوق مشترك عند المغادرة' },
              { label: 'سائق خاص', value: '100–150 درهماً / يوم', detail: 'في الرحلات اليومية ومسارات الصحراء' },
              { label: 'مرشد سياحي مرخص', value: '150–250 درهماً / يوم', detail: '80–120 درهماً لنصف يوم' },
            ],
          },
          { type: 'heading', id: 'haggling-ar', index: '03', text: 'آداب المساومة في السوق' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'المساومة حوار ودي لا جدال فيه، لذا لا تتفاوض إلا إذا كنت تنوي الشراء فعلاً. جرب ' },
              { type: 'link', label: 'حاسبة المساومة والسعر العادل', to: '/tools/haggle-calculator' },
              { type: 'text', text: '. وتجد أسعاراً ثابتة وواضحة في ' },
              { type: 'place', label: 'Coopérative Forestière Tighanimine Argan Souss', ref: { kind: 'place', city: 'agadir', category: 'shopping', slug: 'cooperative-forestiere-tighanimine-argan-souss' } },
              { type: 'text', text: '، وتنوعاً بين الأسعار الثابتة والحرف القابلة للتفاوض في ' },
              { type: 'place', label: 'Souk El Had', ref: { kind: 'things', city: 'agadir', slug: 'souk-el-had' } },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'morocco-safety-solo-female-water-dress-code-guide',
    issueNumber: '053',
    desk: 'guides',
    cityId: 'marrakech',
    publishedAt: '2026-12-27',
    readTimeMinutes: 8,
    heroImageKey: 'chefchaouen-blue',
    linkedPlaces: [
      { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' },
      { kind: 'things', city: 'agadir', slug: 'agadir-beach' },
    ],
    translations: {
      en: {
        title: 'Morocco Safety, Tap Water, Dress Code, SIM Cards & Outlets',
        deck: 'Clear answers to the top pre-flight questions: solo female travel safety, drinking water brands, what to wear by setting, eSIM vs local SIM, and European plugs.',
        seoTitle: 'Morocco Safety, Tap Water, Dress Code, eSIM & Plug Guide',
        seoDescription: 'Is Morocco safe for tourists and solo female travelers? Check tap water advice, medina dress code, SIM card vs eSIM options, and European plug compatibility.',
        seoKeywords: [
          'is Morocco safe for tourists',
          'solo female travel Morocco',
          'can you drink tap water in Morocco',
          'what to wear in Morocco medina',
          'Morocco SIM card eSIM',
          'do outlets in Morocco match Europe',
        ],
        authorName: 'Anas',
        authorRole: 'Practical Guides Desk',
        kickerCityLabel: 'Morocco',
        heroCaption: 'Walking respectfully through Morocco’s historic medinas with comfortable breathable layers.',
        faqs: [
          {
            question: 'Do power outlets in Morocco match Europe?',
            answer: 'Yes. Morocco uses Type C and E outlets at 220–230V (50Hz), matching France, Spain, and Germany. UK, US, and Australian travelers need a simple Type C/E adapter.',
          },
          {
            question: 'Can tourists drink tap water in Morocco?',
            answer: 'Drink sealed bottled water (Sidi Ali, Aïn Saïss, or Oulmès sparkling). Tap water is generally fine for brushing teeth and showering.',
          },
          {
            question: 'Is a local SIM card or eSIM better in Morocco?',
            answer: 'Choose an eSIM for instant data after a late arrival. For trips over 5 days or rural desert/mountain routes, a local Maroc Telecom or Orange SIM gives better coverage at lower cost.',
          },
          {
            question: 'What is the dress code in Morocco?',
            answer: 'Swimwear is normal at beaches and hotel pools. In medinas and markets, light layers covering shoulders and knees feel most comfortable. Mosques open to tours (Hassan II Mosque) strictly require covered shoulders, chest, and knees.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'First-time visitors almost always ask the same five questions before flying. Everything below gives you direct, practical answers—and if you also need live exchange rates or tipping numbers, check our ' },
              { type: 'link', label: 'Morocco Travel Calculators', to: '/tools' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'safety-and-solo', index: '01', text: 'Safety & Solo Female Travel' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Morocco welcomes millions of visitors every year and violent crime against tourists is rare. Inside dense medinas, most hassles are minor sales persistence or taxi overcharging. A calm, firm "La, chokran" (No, thank you) ends unsolicited directions immediately. Solo female travelers usually feel most comfortable staying in well-lit central riads, using official taxis or ride apps at night, and keeping shoulders and knees lightly covered in traditional neighborhoods.' },
            ],
          },
          { type: 'heading', id: 'power-outlets', index: '02', text: 'Power Outlets & Plug Adapter Compatibility' },
          {
            type: 'comparison-table',
            columns: ['Home Region', 'Adapter Needed?', 'Voltage & Plug Details'],
            rows: [
              { cells: ['Continental Europe (FR, ES, DE, IT, NL)', 'No adapter needed', 'Direct fit for Moroccan Type C & E (220–230V, 50Hz)'] },
              { cells: ['United Kingdom / Ireland (Type G)', 'Yes — Type C/E adapter', 'Check 100–240V label on chargers; plug shape differs'] },
              { cells: ['USA / Canada (Type A/B)', 'Yes — Type C/E adapter', 'Phones & laptops work (dual voltage); avoid single-voltage 110V hair tools'] },
              { cells: ['Australia / NZ (Type I)', 'Yes — Type C/E adapter', 'Most modern electronics handle 220–230V with a simple pin adapter'] },
            ],
          },
          { type: 'heading', id: 'water-and-sim', index: '03', text: 'Tap Water & SIM Card vs eSIM' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Drinking water brands', segments: [{ type: 'text', text: 'Stick to sealed bottled water—popular trusted brands include Sidi Ali, Aïn Saïss (still), and Oulmès (sparkling). Always check the cap seal clicks intact.' }] },
              { lead: 'Brushing teeth & ice', segments: [{ type: 'text', text: 'Tap water is fine for brushing teeth in major cities. Modern cafés and hotels use filtered ice, though avoid loose street-cart ice.' }] },
              { lead: 'Local SIM (Maroc Telecom / Orange / inwi)', segments: [{ type: 'text', text: 'Sold right at airport kiosks (passport required). Cheapest per gigabyte; Maroc Telecom has the strongest coverage in Atlas mountains and desert routes.' }] },
              { lead: 'Travel eSIM', segments: [{ type: 'text', text: 'Best for short city breaks or late-night landings when you want WhatsApp, maps, and ride apps working immediately without queueing.' }] },
            ],
          },
          { type: 'heading', id: 'dress-code', index: '04', text: 'What to Wear: Beach vs Medina vs Mosque' },
          {
            type: 'comparison-table',
            columns: ['Setting', 'Recommended Clothing', 'Notes'],
            rows: [
              { cells: ['Beach & Resort Pools', 'Normal swimwear', 'Wear a cover-up when walking back through streets or cafés'] },
              { cells: ['Historic Medinas & Souks', 'Loose shirts, trousers, midi skirts', 'Breathable linen/cotton protects from sun and feels respectful'] },
              { cells: ['Mosque Tours (Hassan II)', 'Covered shoulders, chest & knees', 'Shoes removed at entrance; carry a light scarf'] },
              { cells: ['Atlas Mountains & Desert', 'Layers + warm jacket at night', 'Desert temperatures drop sharply after sunset, especially Oct–Apr'] },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Context matters more than strict rules. Swimwear is normal on ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ', loose linen works effortlessly inside medinas, and entering ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' requires modest dress and slip-off shoes. Also read our ' },
              { type: 'blog', label: 'Hammam Etiquette, Mosques & Souk Hours Guide', slug: 'traditional-hammam-etiquette-mosques-morocco' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      fr: {
        title: 'Sécurité, Eau du Robinet, Tenue, SIM/eSIM & Prises au Maroc',
        deck: 'Réponses claires avant de partir : sécurité et voyage solo féminin, eau potable, code vestimentaire, carte SIM ou eSIM et prises européennes.',
        seoTitle: 'Maroc Pratique : Sécurité, Eau, Tenue, eSIM & Prises',
        seoDescription: 'Le Maroc est-il sûr ? Eau du robinet, tenue en médina, carte SIM vs eSIM et compatibilité des prises électriques européennes.',
        seoKeywords: ['securite maroc', 'eau du robinet maroc', 'tenue vestimentaire maroc', 'esim maroc', 'prises electriques maroc'],
        authorName: 'Anas',
        authorRole: 'Rubrique Guides Pratiques',
        kickerCityLabel: 'Maroc',
        heroCaption: 'Tenue légère et confortable pour explorer les médinas marocaines.',
        faqs: [
          {
            question: 'Les prises européennes fonctionnent-elles au Maroc ?',
            answer: 'Oui, le Maroc utilise les prises Type C et E (220–230V, 50Hz), exactement comme en France, Espagne et Allemagne.',
          },
          {
            question: 'Peut-on boire l’eau du robinet au Maroc ?',
            answer: 'Privilégiez l’eau en bouteille scellée (Sidi Ali, Aïn Saïss, Oulmès). L’eau du robinet convient généralement pour se brosser les dents.',
          },
          {
            question: 'Vaut-il mieux une carte SIM locale ou une eSIM ?',
            answer: 'L’eSIM est idéale dès l’atterrissage tardif ; une carte SIM Maroc Telecom ou Orange achetée à l’aéroport est plus économique avec une meilleure couverture rurale.',
          },
        ],
        blocks: [
          { type: 'heading', id: 'securite-fr', index: '01', text: 'Sécurité et voyage solo féminin' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Les crimes violents envers les touristes sont rares au Maroc. Dans les médinas, les désagréments concernent surtout l’insistance commerciale. Un calme « La, chokran » (Non, merci) suffit souvent. Pour voyager sereinement seule, privilégiez des riads centraux bien éclairés et les taxis officiels le soir.' },
            ],
          },
          { type: 'heading', id: 'prises-fr', index: '02', text: 'Prises électriques et adaptateurs' },
          {
            type: 'comparison-table',
            columns: ['Région d’origine', 'Adaptateur ?', 'Détails tension'],
            rows: [
              { cells: ['Europe continentale (FR, ES, DE)', 'Aucun adaptateur', 'Prises Type C & E compatibles (220–230V, 50Hz)'] },
              { cells: ['Royaume-Uni / Irlande', 'Oui (Type C/E)', 'Vérifiez la compatibilité 100–240V'] },
              { cells: ['États-Unis / Canada', 'Oui (Type C/E)', 'Chargeurs modernes OK ; évitez les sèche-cheveux 110V'] },
            ],
          },
          { type: 'heading', id: 'eau-sim-fr', index: '03', text: 'Eau potable, SIM locale et eSIM' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Eau en bouteille', segments: [{ type: 'text', text: 'Choisissez Sidi Ali, Aïn Saïss ou Oulmès (pétillante) en vérifiant le bouchon scellé.' }] },
              { lead: 'SIM locale', segments: [{ type: 'text', text: 'Maroc Telecom offre la meilleure couverture dans l’Atlas et le désert (passeport demandé à l’aéroport).' }] },
              { lead: 'eSIM', segments: [{ type: 'text', text: 'Parfaite pour un court séjour et avoir cartes/WhatsApp dès la sortie de l’avion.' }] },
            ],
          },
          { type: 'heading', id: 'tenue-fr', index: '04', text: 'Que porter selon le lieu' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'La tenue de plage est normale à ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ', des vêtements amples en lin sont parfaits en médina, et une tenue couvrant épaules et genoux est exigée à la ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: '. Besoin de calculer vos devises ou pourboires ? Ouvrez nos ' },
              { type: 'link', label: 'Calculateurs Maroc', to: '/tools' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      es: {
        title: 'Seguridad, Agua del Grifo, Ropa, SIM/eSIM y Enchufes en Marruecos',
        deck: 'Respuestas claras antes de volar: viajar sola, agua potable, qué ropa llevar en la medina, tarjeta SIM frente a eSIM y enchufes europeos.',
        seoTitle: 'Marruecos Práctico: Seguridad, Agua, Ropa, eSIM y Enchufes',
        seoDescription: '¿Es seguro Marruecos? Agua del grifo, código de vestimenta, SIM vs eSIM y si valen los enchufes europeos.',
        seoKeywords: ['seguridad marruecos', 'agua del grifo marruecos', 'que ropa llevar marruecos', 'esim marruecos', 'enchufes marruecos'],
        authorName: 'Anas',
        authorRole: 'Sección Guías Prácticas',
        kickerCityLabel: 'Marruecos',
        heroCaption: 'Ropa fresca y respetuosa para pasear por las medinas.',
        faqs: [
          {
            question: '¿Valen los enchufes españoles en Marruecos?',
            answer: 'Sí, Marruecos utiliza enchufes Tipo C y E a 220–230V (50Hz), igual que España y la mayoría de Europa.',
          },
          {
            question: '¿Se puede beber agua del grifo en Marruecos?',
            answer: 'Es mejor beber agua embotellada precintada (Sidi Ali, Aïn Saïss o Oulmès). El agua del grifo suele valer para lavarse los dientes.',
          },
          {
            question: '¿Qué conviene más: SIM local o eSIM?',
            answer: 'La eSIM es comodísima al llegar de noche; para más de 5 días o rutas rurales, una SIM local de Maroc Telecom u Orange sale mucho más barata.',
          },
        ],
        blocks: [
          { type: 'heading', id: 'seguridad-es', index: '01', text: 'Seguridad y viaje de mujeres solas' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Marruecos recibe millones de viajeros al año y la delincuencia violenta contra turistas es poco común. En las medinas, un amable pero firme «La, chokran» (No, gracias) evita insistencias. Al viajar sola, elige riads céntricos bien iluminados y taxis oficiales por la noche.' },
            ],
          },
          { type: 'heading', id: 'enchufes-es', index: '02', text: 'Enchufes y adaptadores' },
          {
            type: 'comparison-table',
            columns: ['Origen', '¿Adaptador?', 'Voltaje y clavija'],
            rows: [
              { cells: ['Europa continental (ES, FR, DE)', 'No hace falta', 'Compatibilidad directa Tipo C y E (220–230V, 50Hz)'] },
              { cells: ['Reino Unido / Irlanda', 'Sí (Tipo C/E)', 'Revisa que el cargador admita 100–240V'] },
              { cells: ['EE. UU. / Canadá / Latam (Tipo A/B)', 'Sí (Tipo C/E)', 'Móviles y portátiles valen; evita aparatos solo de 110V'] },
            ],
          },
          { type: 'heading', id: 'agua-sim-es', index: '03', text: 'Agua potable y tarjeta SIM vs eSIM' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Agua embotellada', segments: [{ type: 'text', text: 'Marcas fiables: Sidi Ali, Aïn Saïss y Oulmès con gas. Comprueba siempre que el precinto esté intacto.' }] },
              { lead: 'SIM local', segments: [{ type: 'text', text: 'Se vende en el aeropuerto con pasaporte. Maroc Telecom destaca en montaña y desierto.' }] },
              { lead: 'eSIM', segments: [{ type: 'text', text: 'Ideal para escapadas cortas y aterrizajes nocturnos sin colas.' }] },
            ],
          },
          { type: 'heading', id: 'ropa-es', index: '04', text: 'Qué ropa llevar según el lugar' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'La ropa de baño es normal en ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: '; en las medinas resultan muy cómodas las prendas sueltas de lino, y en la ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' hay que cubrir hombros y rodillas. Consulta también nuestras ' },
              { type: 'link', label: 'Calculadoras de Viaje', to: '/tools' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      de: {
        title: 'Sicherheit, Wasser, Kleidung, SIM/eSIM & Steckdosen in Marokko',
        deck: 'Kompakte Antworten vor dem Abflug: Sicherheit & Alleinreisende, Leitungswasser, Kleiderordnung, eSIM vs. lokale SIM und EU-Stecker.',
        seoTitle: 'Marokko Praxis: Sicherheit, Wasser, Kleidung, eSIM & Stecker',
        seoDescription: 'Ist Marokko sicher? Leitungswasser, Medina-Kleiderordnung, SIM vs. eSIM und ob europäische Steckdosen passen.',
        seoKeywords: ['sicherheit marokko', 'leitungswasser marokko', 'kleidung marokko', 'esim marokko', 'steckdosen marokko'],
        authorName: 'Anas',
        authorRole: 'Praxis-Ratgeber',
        kickerCityLabel: 'Marokko',
        heroCaption: 'Luftige, respektvolle Kleidung für Altstädte und Ausflüge.',
        faqs: [
          {
            question: 'Passen EU-Stecker in Marokko?',
            answer: 'Ja, Typ C und E mit 220–230V (50Hz) sind identisch mit Deutschland, Österreich und Frankreich.',
          },
          {
            question: 'Kann man Leitungswasser in Marokko trinken?',
            answer: 'Trinke versiegeltes Flaschenwasser (Sidi Ali, Aïn Saïss, Oulmès). Zum Zähneputzen ist Leitungswasser meist problemlos.',
          },
          {
            question: 'Lokale SIM oder eSIM in Marokko?',
            answer: 'Eine eSIM ist sofort nach der Landung aktiv; ab 5 Tagen oder für Atlas/Wüste lohnt sich eine lokale Maroc-Telecom- oder Orange-SIM.',
          },
        ],
        blocks: [
          { type: 'heading', id: 'sicherheit-de', index: '01', text: 'Sicherheit & alleinreisende Frauen' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Schwere Kriminalität gegen Reisende ist in Marokko selten. In Medinas begegnest du eher hartnäckigen Verkäufern: ein ruhiges „La, chokran“ (Nein, danke) hilft sofort. Alleinreisende Frauen fühlen sich in zentralen, gut beleuchteten Riads und mit offiziellen Taxis am Abend am wohlsten.' },
            ],
          },
          { type: 'heading', id: 'steckdosen-de', index: '02', text: 'Steckdosen & Reiseadapter' },
          {
            type: 'comparison-table',
            columns: ['Herkunft', 'Adapter nötig?', 'Spannung & Details'],
            rows: [
              { cells: ['Kontinentaleuropa (DE, AT, FR, ES)', 'Kein Adapter', 'Direkt kompatibel mit Typ C & E (220–230V, 50Hz)'] },
              { cells: ['Großbritannien / Irland', 'Ja (Typ C/E)', '100–240V-Hinweis auf Ladegerät prüfen'] },
              { cells: ['USA / Kanada', 'Ja (Typ C/E)', 'Moderne Geräte okay; keine 110V-Föhne anschließen'] },
            ],
          },
          { type: 'heading', id: 'wasser-sim-de', index: '03', text: 'Trinkwasser, SIM & eSIM' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Flaschenwasser', segments: [{ type: 'text', text: 'Sidi Ali, Aïn Saïss und Oulmès (mit Kohlensäure) sind überall erhältlich; achte auf ein intaktes Siegel.' }] },
              { lead: 'Lokale SIM-Karte', segments: [{ type: 'text', text: 'Am Flughafen mit Reisepass erhältlich. Maroc Telecom bietet die beste Abdeckung auf dem Land.' }] },
              { lead: 'eSIM', segments: [{ type: 'text', text: 'Optimal für Kurztrips oder späte Ankünfte ohne Warteschlange.' }] },
            ],
          },
          { type: 'heading', id: 'kleidung-de', index: '04', text: 'Kleidung nach Umgebung' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Bademode passt an den ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: '; in Medinas sind lockere Leinenlagen angenehm, und in der ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' müssen Schultern und Knie bedeckt sein. Für Wechselkurs und Trinkgeld nutze unsere ' },
              { type: 'link', label: 'Marokko-Rechner', to: '/tools' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      ar: {
        title: 'السلامة وماء الصنبور والملابس والشرائح والقوابس في المغرب',
        deck: 'إجابات واضحة لأهم الأسئلة قبل السفر: أمان السياح والسفر الفردي للنساء، مياه الشرب، اللباس المناسب، SIM وeSIM والقوابس الأوروبية.',
        seoTitle: 'أساسيات المغرب: السلامة، الماء، الملابس، الشريحة والقوابس',
        seoDescription: 'هل المغرب آمن للسياح؟ تعرف على نصائح ماء الشرب والملابس في المدينة القديمة وشريحة الاتصال وتوافق المقابس الأوروبية.',
        seoKeywords: ['هل المغرب آمن للسياح', 'ماء الصنبور في المغرب', 'ماذا أرتدي في المغرب', 'شريحة esim المغرب'],
        authorName: 'أنس',
        authorRole: 'قسم الأدلة العملية',
        kickerCityLabel: 'المغرب',
        heroCaption: 'ملابس مريحة ومحتشمة مناسبة للتجول في المدن العتيقة.',
        faqs: [
          {
            question: 'هل تتوافق قوابس الكهرباء في المغرب مع أوروبا؟',
            answer: 'نعم، يستخدم المغرب النوعين C وE بجهد 220–230 فولت وتردد 50 هرتز، تماماً مثل فرنسا وإسبانيا وألمانيا.',
          },
          {
            question: 'هل يُنصح بشرب ماء الصنبور في المغرب؟',
            answer: 'الأفضل شرب المياه المعدنية المعبأة والمحكمة الإغلاق مثل سيدي علي وعين سايس وولماس، بينما يصلح ماء الصنبور لتنظيف الأسنان.',
          },
          {
            question: 'أيهما أفضل: شريحة SIM محلية أم eSIM؟',
            answer: 'الـ eSIM مناسبة جداً للوصول المتأخر والرحلات القصيرة، بينما توفر شريحة اتصالات المغرب أو أورانج المحلية تكلفة أقل وتغطية أقوى في المناطق الجبلية والصحراوية.',
          },
        ],
        blocks: [
          { type: 'heading', id: 'safety-ar', index: '01', text: 'السلامة والسفر الفردي للنساء' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'يستقبل المغرب ملايين الزوار سنوياً وتُعد الجرائم العنيفة ضد السياح نادرة. في الأسواق المزدحمة، تكفي عبارة «لا، شكراً» الهادئة والواثقة لإنهاء أي إلحاح. ويُنصح بالبقاء في رياضات مركزية مضاءة جيداً واستخدام سيارات الأجرة الرسمية ليلاً.' },
            ],
          },
          { type: 'heading', id: 'plugs-ar', index: '02', text: 'القوابس الكهربائية والمحولات' },
          {
            type: 'comparison-table',
            columns: ['المنطقة', 'هل تحتاج محولاً؟', 'الجهد والمقبس'],
            rows: [
              { cells: ['أوروبا القارية (فرنسا، إسبانيا، ألمانيا)', 'لا حاجة لمحول', 'متوافق مباشرة مع النوعين C وE (220–230 فولت)'] },
              { cells: ['بريطانيا وأيرلندا', 'نعم (النوع C/E)', 'تأكد أن الشاحن يدعم 100–240 فولت'] },
              { cells: ['أمريكا وكندا', 'نعم (النوع C/E)', 'الهواتف والحواسيب تعمل بأمان؛ تجنب أجهزة 110 فولت فقط'] },
            ],
          },
          { type: 'heading', id: 'water-sim-ar', index: '03', text: 'مياه الشرب وشريحة الاتصال' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'المياه المعبأة الموثوقة', segments: [{ type: 'text', text: 'سيدي علي وعين سايس وولماس (فوارة). تحقق دائماً من سلامة ختم الغطاء.' }] },
              { lead: 'الشريحة المحلية', segments: [{ type: 'text', text: 'تتوفر في المطار بجواز السفر، وتتفوق اتصالات المغرب في تغطية الأطلس والصحراء.' }] },
              { lead: 'شريحة eSIM', segments: [{ type: 'text', text: 'مثالية لتشغيل الخرائط والرسائل فور الهبوط دون انتظار.' }] },
            ],
          },
          { type: 'heading', id: 'dress-ar', index: '04', text: 'ماذا ترتدي حسب المكان' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'ملابس السباحة مناسبة في ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: '، وتناسب الملابس الفضفاضة التجول في المدن العتيقة، بينما يتطلب دخول ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' ملابس محتشمة تغطي الكتفين والركبتين. ولحساب العملة أو البقشيش استخدم ' },
              { type: 'link', label: 'حاسبات السفر في المغرب', to: '/tools' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'oncf-train-ctm-bus-taxi-guide-morocco',
    issueNumber: '054',
    desk: 'transport',
    cityId: 'casablanca',
    publishedAt: '2026-12-27',
    readTimeMinutes: 6,
    heroImageKey: 'marrakech-airport-transport',
    linkedPlaces: [
      { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' },
      { kind: 'things', city: 'agadir', slug: 'agadir-beach' },
    ],
    translations: {
      en: {
        title: 'ONCF Trains, CTM Buses & Taxis in Morocco: How to Get Around',
        deck: 'Compare Al Boraq high-speed trains, ONCF intercity rail, CTM/Supratours buses, petit vs grand taxis, and how to agree on fair fares.',
        seoTitle: 'Morocco Transport Guide: ONCF Train, CTM Bus & Taxi Rules',
        seoDescription: 'Plan Morocco travel smoothly: ONCF train routes and tickets, CTM/Supratours buses, petit vs grand taxi rules, and avoiding fare overcharges.',
        seoKeywords: [
          'ONCF train schedule Morocco',
          'CTM bus tickets Morocco',
          'petit taxi vs grand taxi Morocco',
          'agree on taxi fare before ride Morocco',
        ],
        authorName: 'Anas',
        authorRole: 'Transport & Routes Desk',
        kickerCityLabel: 'Morocco',
        heroCaption: 'Choosing between rail, highway coaches, petit taxis, and shared grand taxis across Morocco.',
        faqs: [
          {
            question: 'Should I take the ONCF train or CTM bus?',
            answer: 'Take ONCF trains whenever rails connect your cities (Tangier, Rabat, Casablanca, Marrakech, Fès, Meknès). Use CTM or Supratours buses for Essaouira, Agadir, Chefchaouen, and desert gateways.',
          },
          {
            question: 'How do I avoid overpaying in a Moroccan taxi?',
            answer: 'Ask for the meter (compteur) in petit taxis; if the driver quotes a flat fee, confirm the total price in MAD before getting inside.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Getting between Moroccan cities is simple once you know which routes have rail and which use highway coaches. Compare any two cities inside the ' },
              { type: 'link', label: 'Between Cities tab in Move Around', to: '/move-around?tab=intercity' },
              { type: 'text', text: '—and for short rides inside Marrakech or Agadir, check real neighborhood fares inside ' },
              { type: 'link', label: 'Move Around', to: '/move-around' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'oncf-and-ctm', index: '01', text: 'ONCF Trains & CTM / Supratours Buses' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Al Boraq high-speed train', segments: [{ type: 'text', text: 'Links Tangier, Kenitra, Rabat, and Casablanca in around 2 hours 10 minutes.' }] },
              { lead: 'Standard ONCF rail', segments: [{ type: 'text', text: 'Reliable links connecting Casablanca, Marrakech, Rabat, Meknès, and Fès. Book official seats on oncf-voyages.ma.' }] },
              { lead: 'CTM & Supratours coaches', segments: [{ type: 'text', text: 'Air-conditioned buses serving coastal and mountain destinations like Agadir, Essaouira, and Chefchaouen. Reserve on ctm.ma during peak seasons.' }] },
            ],
          },
          { type: 'heading', id: 'petit-vs-grand-taxi', index: '02', text: 'Petit Taxi vs Grand Taxi' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Petit taxis stay inside city borders (up to 3 passengers, metered). Grand taxis are larger shared cars running fixed intercity or beach routes such as Agadir to Taghazout—or hired privately for sightseeing stops like ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' or down the promenade toward ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: '. Always confirm whether a grand taxi quote is per seat or for the whole vehicle.' },
            ],
          },
        ],
      },
      fr: {
        title: 'Trains ONCF, Bus CTM & Taxis au Maroc : Guide Pratique',
        deck: 'Al Boraq, trains ONCF, autocars CTM/Supratours, petit vs grand taxi et règles simples pour payer le juste prix.',
        seoTitle: 'Transport Maroc : Trains ONCF, Bus CTM & Taxis',
        seoDescription: 'Comparez les trains ONCF, les bus CTM et Supratours, la différence entre petit et grand taxi et les règles de tarif au Maroc.',
        seoKeywords: ['horaire train oncf maroc', 'billet bus ctm maroc', 'petit taxi vs grand taxi maroc'],
        authorName: 'Anas',
        authorRole: 'Rubrique Transport',
        kickerCityLabel: 'Maroc',
        heroCaption: 'Choisir entre train, autocar, petit taxi et grand taxi au Maroc.',
        faqs: [
          {
            question: 'Train ONCF ou bus CTM ?',
            answer: 'Privilégiez le train entre Tanger, Rabat, Casablanca, Marrakech et Fès, et CTM/Supratours pour Essaouira, Agadir et Chefchaouen.',
          },
          {
            question: 'Comment éviter de payer trop cher en taxi ?',
            answer: 'Demandez toujours le compteur en petit taxi ou confirmez le prix total en MAD avant de monter dans le véhicule.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Comparez les trajets entre villes dans l’onglet ' },
              { type: 'link', label: 'Entre villes de Move Around', to: '/move-around?tab=intercity' },
              { type: 'text', text: ' et consultez les prix de quartier sur ' },
              { type: 'link', label: 'Move Around', to: '/move-around' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'oncf-ctm-fr', index: '01', text: 'Trains ONCF & Autocars CTM / Supratours' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'TGV Al Boraq', segments: [{ type: 'text', text: 'Relie Tanger, Kénitra, Rabat et Casablanca en environ 2 h 10.' }] },
              { lead: 'Trains ONCF classiques', segments: [{ type: 'text', text: 'Desservent Casablanca, Marrakech, Rabat, Meknès et Fès (billets sur oncf-voyages.ma).' }] },
              { lead: 'CTM & Supratours', segments: [{ type: 'text', text: 'Autocars climatisés pour Agadir, Essaouira et Chefchaouen (réservation sur ctm.ma).' }] },
            ],
          },
          { type: 'heading', id: 'taxi-fr', index: '02', text: 'Petit taxi vs Grand taxi' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Le petit taxi reste en ville (3 passagers max, compteur obligatoire). Le grand taxi relie les villes ou plages voisines. Près de la ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' ou vers ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ', demandez toujours si le prix annoncé est par place ou pour la voiture entière.' },
            ],
          },
        ],
      },
      es: {
        title: 'Trenes ONCF, Buses CTM y Taxis en Marruecos: Cómo Moverse',
        deck: 'Compara Al Boraq, trenes ONCF, buses CTM/Supratours, petit vs grand taxi y consejos para acordar el precio justo.',
        seoTitle: 'Transporte Marruecos: Tren ONCF, Bus CTM y Taxis',
        seoDescription: 'Guía clara de trenes ONCF, billetes CTM, diferencia entre petit taxi y grand taxi y tarifas justas en Marruecos.',
        seoKeywords: ['horarios tren oncf marruecos', 'billetes bus ctm marruecos', 'petit taxi vs grand taxi'],
        authorName: 'Anas',
        authorRole: 'Sección Transporte',
        kickerCityLabel: 'Marruecos',
        heroCaption: 'Cómo elegir entre tren, autobús y taxis en Marruecos.',
        faqs: [
          {
            question: '¿Tren ONCF o bus CTM?',
            answer: 'Usa el tren entre Tánger, Rabat, Casablanca, Marrakech y Fez; CTM/Supratours cubre Essaouira, Agadir y Chefchaouen.',
          },
          {
            question: '¿Cómo evitar pagar de más en un taxi?',
            answer: 'Pide siempre el taxímetro (compteur) en petit taxi o confirma el precio total en MAD antes de subir.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Planifica rutas interurbanas en la pestaña ' },
              { type: 'link', label: 'Entre ciudades de Move Around', to: '/move-around?tab=intercity' },
              { type: 'text', text: ' y revisa precios de taxis urbanos en ' },
              { type: 'link', label: 'Move Around', to: '/move-around' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'oncf-ctm-es', index: '01', text: 'Trenes ONCF y autobuses CTM / Supratours' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Alta velocidad Al Boraq', segments: [{ type: 'text', text: 'Conecta Tánger, Kenitra, Rabat y Casablanca en unas 2 horas y 10 minutos.' }] },
              { lead: 'Tren ONCF regular', segments: [{ type: 'text', text: 'Une Casablanca, Marrakech, Rabat, Meknes y Fez (billetes en oncf-voyages.ma).' }] },
              { lead: 'CTM y Supratours', segments: [{ type: 'text', text: 'Buses cómodos con aire acondicionado hacia Agadir, Essaouira y Chefchaouen (ctm.ma).' }] },
            ],
          },
          { type: 'heading', id: 'taxi-es', index: '02', text: 'Petit taxi vs Grand taxi' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'El petit taxi opera solo dentro de la ciudad (máximo 3 pasajeros, taxímetro). El grand taxi conecta pueblos cercanos. Tanto en ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' como en ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ', aclara siempre si el precio es por asiento o por coche completo.' },
            ],
          },
        ],
      },
      de: {
        title: 'ONCF-Züge, CTM-Busse & Taxis in Marokko: Der Praxisguide',
        deck: 'Al Boraq, ONCF-Fernzüge, CTM-/Supratours-Busse, Petit vs. Grand Taxi und faire Fahrpreis-Regeln.',
        seoTitle: 'Transport Marokko: ONCF-Zug, CTM-Bus & Taxi-Regeln',
        seoDescription: 'Vergleiche ONCF-Züge, CTM-Busse, Petit und Grand Taxis in Marokko und erfahre, wie du faire Taxipreise sicherstellst.',
        seoKeywords: ['oncf zug fahrplan marokko', 'ctm bus tickets marokko', 'petit taxi grand taxi marokko'],
        authorName: 'Anas',
        authorRole: 'Transport-Redaktion',
        kickerCityLabel: 'Marokko',
        heroCaption: 'Unterwegs mit Zug, Reisebus, Petit Taxi und Grand Taxi.',
        faqs: [
          {
            question: 'Wann Zug und wann Bus?',
            answer: 'Züge verbinden Tanger, Rabat, Casablanca, Marrakech und Fès; Busse fahren nach Essaouira, Agadir und Chefchaouen.',
          },
          {
            question: 'Wie vermeide ich überhöhte Taxipreise?',
            answer: 'Bitte im Petit Taxi immer ums Taxameter oder kläre den Gesamtpreis in MAD vor dem Einsteigen.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Vergleiche Fernstrecken direkt im Tab ' },
              { type: 'link', label: 'Zwischen Städten in Move Around', to: '/move-around?tab=intercity' },
              { type: 'text', text: ' und konkrete Stadtpreise in ' },
              { type: 'link', label: 'Move Around', to: '/move-around' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'oncf-ctm-de', index: '01', text: 'ONCF-Züge & CTM-/Supratours-Busse' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'Al Boraq Schnellzug', segments: [{ type: 'text', text: 'Verbindet Tanger, Kenitra, Rabat und Casablanca in rund 2 Stunden 10 Minuten.' }] },
              { lead: 'ONCF Fernzüge', segments: [{ type: 'text', text: 'Verlässliche Verbindungen zwischen Casablanca, Marrakech, Rabat, Meknès und Fès (oncf-voyages.ma).' }] },
              { lead: 'CTM & Supratours', segments: [{ type: 'text', text: 'Klimatisierte Reisebusse nach Agadir, Essaouira und Chefchaouen (ctm.ma).' }] },
            ],
          },
          { type: 'heading', id: 'taxi-de', index: '02', text: 'Petit Taxi vs. Grand Taxi' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'Petit Taxis fahren nur innerhalb der Stadt (bis 3 Personen, Taxameter). Grand Taxis bedienen Überlandstrecken. Rund um die ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' und den ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ' gilt: immer klären, ob ein Grand-Taxi-Preis pro Sitz oder für das ganze Auto gilt.' },
            ],
          },
        ],
      },
      ar: {
        title: 'قطارات ONCF وحافلات CTM والطاكسي في المغرب: دليل التنقل',
        deck: 'مقارنة بين البراق وقطارات ONCF وحافلات CTM وSupratours والفرق بين الطاكسي الصغير والكبير.',
        seoTitle: 'دليل التنقل في المغرب: قطار ONCF، حافلات CTM والطاكسي',
        seoDescription: 'تعرف على أفضل طرق التنقل بين مدن المغرب، والفرق بين الطاكسي الصغير والكبير وكيفية الاتفاق على السعر العادل قبل الانطلاق.',
        seoKeywords: ['مواعيد قطار ONCF المغرب', 'تذاكر CTM المغرب', 'الفرق بين الطاكسي الصغير والكبير'],
        authorName: 'أنس',
        authorRole: 'قسم النقل والمسارات',
        kickerCityLabel: 'المغرب',
        heroCaption: 'اختيار القطار أو الحافلة أو سيارات الأجرة للتنقل بين مدن المغرب.',
        faqs: [
          {
            question: 'متى أستخدم القطار ومتى أستخدم الحافلة؟',
            answer: 'استخدم القطار بين طنجة والرباط والدار البيضاء ومراكش وفاس، واستخدم CTM أو Supratours نحو الصويرة وأكادير وشفشاون.',
          },
          {
            question: 'كيف أتجنب دفع سعر مبالغ فيه للطاكسي؟',
            answer: 'اطلب تشغيل العداد في الطاكسي الصغير، أو اتفق على السعر الإجمالي بالدرهم قبل الركوب.',
          },
        ],
        blocks: [
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'قارن المسارات بين المدن مباشرة داخل قسم ' },
              { type: 'link', label: 'بين المدن في Move Around', to: '/move-around?tab=intercity' },
              { type: 'text', text: ' وراجع أسعار الأحياء في ' },
              { type: 'link', label: 'Move Around', to: '/move-around' },
              { type: 'text', text: '.' },
            ],
          },
          { type: 'heading', id: 'oncf-ctm-ar', index: '01', text: 'قطارات ONCF وحافلات CTM وSupratours' },
          {
            type: 'bullet-list',
            items: [
              { lead: 'القطار فائق السرعة البراق', segments: [{ type: 'text', text: 'يربط طنجة والقنيطرة والرباط والدار البيضاء في نحو ساعتين و10 دقائق.' }] },
              { lead: 'قطارات ONCF العادية', segments: [{ type: 'text', text: 'تربط الدار البيضاء ومراكش والرباط ومكناس وفاس عبر الموقع الرسمي oncf-voyages.ma.' }] },
              { lead: 'حافلات CTM وSupratours', segments: [{ type: 'text', text: 'حافلات مكيفة نحو أكادير والصويرة وشفشاون (الحجز عبر ctm.ma في المواسم المزدحمة).' }] },
            ],
          },
          { type: 'heading', id: 'taxi-ar', index: '02', text: 'الطاكسي الصغير مقابل الطاكسي الكبير' },
          {
            type: 'paragraph',
            segments: [
              { type: 'text', text: 'يعمل الطاكسي الصغير داخل المدينة فقط بعداد رسمي، بينما يربط الطاكسي الكبير بين المدن والشواطئ القريبة. عند التوجه إلى ' },
              { type: 'place', label: 'Hassan II Mosque', ref: { kind: 'things', city: 'casablanca', slug: 'hassan-ii-mosque' } },
              { type: 'text', text: ' أو ' },
              { type: 'place', label: 'Agadir Beach', ref: { kind: 'things', city: 'agadir', slug: 'agadir-beach' } },
              { type: 'text', text: ' تأكد دائماً هل السعر للمقعد الواحد أم للسيارة كاملة.' },
            ],
          },
        ],
      },
    },
  },
];
