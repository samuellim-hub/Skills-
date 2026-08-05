/**
 * Prescription and over-the-counter medication.
 *
 * Every strength option, quantity tier and price below is taken from the live
 * zesttee.com checkout pages. One shape drives one template, so Sildenafil,
 * Cialis, Generic Cialis, Spedra, Levitra, Priligy, Finasteride and Minoxidil
 * all get the same direct-to-cart page rather than a bespoke build each.
 */

export type Strength = {
  /** Shown on the pill: "50mg". */
  dose: string
  /** Shown above it: "Standard", "High", "Max". */
  label: string
  /** Optional clarifier under the selector. */
  note?: string
}

export type Tier = {
  qty: number
  /** Full pack price in SGD. */
  total: number
  /** SGD per tablet or per bottle. */
  perUnit: number
  badge?: string
}

export type MedicationSection = 'sexual-health' | 'hair-loss'

export type Medication = {
  slug: string
  section: MedicationSection
  /** SEO H1 on the live site: "Buy Priligy Online". */
  buyTitle: string
  /** Product title under the H1: "Priligy Tablets". */
  productTitle: string
  /** Short name for nav, cards and breadcrumbs. */
  short: string
  generic?: string
  /** 'tablet' or 'bottle' — pluralised automatically. */
  unit: string
  rx: boolean
  registered: boolean
  /** The one-line sales promise at the top of the page. */
  promise: string
  /** The headline proof point, rendered as a black stat badge. */
  efficacy: { value: string; label: string }
  strengths: Strength[]
  tiers: Tier[]
  image: string
  remoteImage?: string
  onset: string
  duration: string
  what: string
  how: string
  notFor: string[]
  howToTake: string[]
  sideEffects: string
  faqs: { q: string; a: string }[]
  seoTitle: string
  seoDescription: string
}

export const medications: Medication[] = [
  // ── Erectile dysfunction ────────────────────────────────────────────────
  {
    slug: 'sildenafil',
    section: 'sexual-health',
    buyTitle: 'Buy Sildenafil Online',
    productTitle: 'Sildenafil Citrate Tablets',
    short: 'Sildenafil',
    generic: 'Generic Viagra',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The generic form of Viagra and the most prescribed ED treatment in Singapore. Clinically proven, priced honestly, and delivered in a box that says nothing about what is inside.',
    efficacy: { value: '84%', label: 'of men see improved erections' },
    strengths: [
      { dose: '50mg', label: 'Standard', note: 'Where most men start.' },
      { dose: '100mg', label: 'High', note: 'If 50mg under-delivers.' },
    ],
    tiers: [
      { qty: 6, total: 54, perUnit: 9 },
      { qty: 8, total: 70, perUnit: 8.75 },
      { qty: 12, total: 102, perUnit: 8.5, badge: 'Most popular' },
      { qty: 16, total: 132, perUnit: 8.25, badge: 'Best value' },
    ],
    image: '/products/med-sildenafil.jpg',
    onset: '30–60 minutes',
    duration: '4–6 hours',
    what:
      'Sildenafil is the active ingredient in Viagra. It is the most studied erectile dysfunction medication in the world and the first line of treatment for most men — same molecule, same Singapore-registered manufacturing standard, without the brand-name markup.',
    how:
      'An erection is a blood-flow event. Sildenafil blocks the PDE5 enzyme that shuts that flow down, so when you are aroused the vessels in the penis relax and fill properly. It does not create desire — it removes the mechanical obstacle standing between arousal and a firm erection.',
    notFor: [
      'Men taking nitrates or nitric oxide donors for chest pain',
      'Men with severe heart or liver problems',
      'Men who have had a recent stroke or heart attack',
      'Men with very low blood pressure',
      'Anyone with a known allergy to sildenafil',
    ],
    howToTake: [
      'Take one tablet 30 to 60 minutes before sex, with a glass of water.',
      'A heavy or high-fat meal slows absorption — take it on a lighter stomach for faster onset.',
      'Arousal is still required. The tablet enables the erection; it does not trigger one.',
      'Never take more than one tablet in 24 hours.',
    ],
    sideEffects:
      'Most men have none. The most common are a mild headache, facial flushing, a blocked nose or slight indigestion — all short-lived. Seek immediate medical attention for an erection lasting more than four hours or any sudden change in vision or hearing.',
    faqs: [
      {
        q: 'Is Sildenafil the same as Viagra?',
        a: 'Yes — sildenafil citrate is the active ingredient in Viagra. Our sildenafil is Singapore-registered and held to the same standard. You are paying for the medicine rather than the brand name.',
      },
      {
        q: 'How long does Sildenafil take to work?',
        a: 'Typically 30 to 60 minutes, with effects lasting four to six hours. A large or fatty meal can delay onset by an hour or more.',
      },
      {
        q: 'Should I start on 50mg or 100mg?',
        a: 'Most men start at 50mg. Your doctor may move you to 100mg if the response is not strong enough, or down to 25mg if side effects are bothersome. That decision happens during your free consult.',
      },
      {
        q: 'Can I drink alcohol with Sildenafil?',
        a: 'A drink or two is generally fine. Heavy drinking works directly against the medication — it dampens arousal and lowers blood pressure, which is the opposite of what you want.',
      },
      {
        q: 'Do I need a prescription?',
        a: 'Yes. Complete the free five-minute assessment and a licensed Singapore doctor reviews it. If sildenafil is suitable, it ships within one to two business days in plain packaging.',
      },
    ],
    seoTitle: 'Buy Sildenafil (Generic Viagra) Online in Singapore | Zesttee',
    seoDescription:
      'Buy Singapore-registered sildenafil online from SGD 8.25 per tablet. Generic Viagra, clinically proven in 84% of men. Free doctor consult, discreet delivery in 1–2 days.',
  },
  {
    slug: 'cialis',
    section: 'sexual-health',
    buyTitle: 'Buy Cialis Online',
    productTitle: 'Cialis Tablets',
    short: 'Cialis',
    generic: 'Tadalafil (brand)',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The long-acting one. Up to 36 hours of readiness means you plan the weekend, not the tablet — and the 5mg daily dose treats an enlarged prostate at the same time.',
    efficacy: { value: '81%', label: 'of men respond to Cialis' },
    strengths: [
      { dose: '5mg', label: 'Standard', note: 'Taken daily for erections any time — also treats prostate enlargement.' },
      { dose: '10mg', label: 'High', note: 'Taken about an hour before sex.' },
      { dose: '20mg', label: 'Max', note: 'Taken about an hour before sex for up to 36 hours of easy erection.' },
    ],
    tiers: [{ qty: 28, total: 268.8, perUnit: 9.6, badge: 'One month' }],
    image: '/products/med-cialis.jpg',
    remoteImage: 'https://media.zesttee.com/product/cialis_7297-a.png',
    onset: '30–60 minutes',
    duration: 'Up to 36 hours',
    what:
      'Cialis is the brand-name form of tadalafil and the longest-acting ED medication available. Men call it the weekend tablet for a reason: one dose covers a window long enough that sex stops being something you schedule around a pill.',
    how:
      'Like sildenafil, tadalafil blocks the PDE5 enzyme so blood can fill the penis on arousal. Its advantage is half-life — it stays active far longer, which is also why a low 5mg daily dose keeps you continuously ready and relaxes the smooth muscle of the prostate and bladder neck.',
    notFor: [
      'Men taking nitrates or nitric oxide donors',
      'Men with severe heart, liver or kidney disease',
      'Men who have had a recent stroke or heart attack',
      'Men with uncontrolled blood pressure, high or low',
      'Anyone with a known allergy to tadalafil',
    ],
    howToTake: [
      'On 5mg: take one tablet at the same time each day. You stay ready without timing anything.',
      'On 10mg or 20mg: take one tablet about an hour before sex.',
      'Food and alcohol have little effect on absorption, unlike sildenafil.',
      'Never take more than one tablet in 24 hours.',
    ],
    sideEffects:
      'The most common are headache, indigestion, back or muscle ache, and a blocked nose. Back ache usually settles within 48 hours and often eases at a lower dose. Seek immediate care for an erection lasting more than four hours.',
    faqs: [
      {
        q: 'How long does Cialis really last?',
        a: 'Up to 36 hours. That does not mean a 36-hour erection — it means that for a day and a half, arousal reliably produces one.',
      },
      {
        q: 'Should I take Cialis daily or before sex?',
        a: 'Daily 5mg suits men who want spontaneity and men managing prostate symptoms alongside ED. The 10mg and 20mg doses suit men who prefer to take something before a planned occasion.',
      },
      {
        q: 'What is the difference between Cialis and Generic Cialis?',
        a: 'The active ingredient, tadalafil, is identical. Generic Cialis costs substantially less because it carries no brand premium. Both are Singapore-registered.',
      },
      {
        q: 'Can Cialis be taken with food or alcohol?',
        a: 'Yes. Tadalafil is far less affected by food than sildenafil. Heavy drinking still works against you by lowering blood pressure and blunting arousal.',
      },
      {
        q: 'Does Cialis help with an enlarged prostate?',
        a: 'The 5mg daily dose is used to treat benign prostatic hyperplasia as well as ED, improving urinary flow and urgency. Raise it with your doctor during the consult.',
      },
    ],
    seoTitle: 'Buy Cialis (Tadalafil) Online in Singapore | Zesttee',
    seoDescription:
      'Buy Singapore-registered Cialis online — 28 tablets for SGD 268.80. Up to 36 hours of effect, effective in 81% of men. Free doctor consult and discreet 1–2 day delivery.',
  },
  {
    slug: 'generic-cialis',
    section: 'sexual-health',
    buyTitle: 'Buy Generic Cialis Online',
    productTitle: 'Generic Cialis Tablets',
    short: 'Generic Cialis',
    generic: 'Tadalafil',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The same tadalafil molecule, the same 36-hour window, at a little over half the brand price. This is the value pick for men who want to stay on treatment long term.',
    efficacy: { value: 'SGD 5.64', label: 'per tablet — the lowest 36-hour option' },
    strengths: [
      { dose: '5mg', label: 'Standard', note: 'Take 5mg daily.' },
      { dose: '10mg', label: 'Standard', note: 'Taken before sex.' },
      { dose: '20mg', label: 'Standard', note: 'Taken an hour before sex for 36 hours of easy erection.' },
    ],
    tiers: [{ qty: 28, total: 158, perUnit: 5.64, badge: '5mg × 28 — one month' }],
    image: '/products/med-cialis.jpg',
    remoteImage: 'https://media.zesttee.com/product/cialis_7297-a.png',
    onset: '30–60 minutes',
    duration: 'Up to 36 hours',
    what:
      'Generic Cialis is tadalafil without the brand name. It is Singapore-registered, manufactured to the same standard, and clinically equivalent — the only meaningful difference is what you pay each month.',
    how:
      'Tadalafil blocks PDE5, the enzyme that ends an erection, and stays in your system long enough to keep that pathway open for around a day and a half. At 5mg daily it holds a steady level so you are simply ready, rather than timing a dose.',
    notFor: [
      'Men taking nitrates or nitric oxide donors',
      'Men with severe heart, liver or kidney disease',
      'Men who have had a recent stroke or heart attack',
      'Men with uncontrolled blood pressure, high or low',
      'Anyone with a known allergy to tadalafil',
    ],
    howToTake: [
      'On 5mg: one tablet daily, at roughly the same time.',
      'On 10mg or 20mg: one tablet about an hour before sex.',
      'Take with or without food — absorption is barely affected.',
      'Never exceed one tablet in 24 hours.',
    ],
    sideEffects:
      'Headache, indigestion, a blocked nose and back or muscle ache are the most reported, and usually mild. Persistent back ache often resolves on a lower dose. Seek immediate care for an erection lasting more than four hours.',
    faqs: [
      {
        q: 'Is Generic Cialis as effective as Cialis?',
        a: 'Yes. It contains the same active ingredient, tadalafil, at the same strengths and is held to the same Singapore registration standard.',
      },
      {
        q: 'How much cheaper is it?',
        a: 'SGD 5.64 per tablet against SGD 9.60 for the brand — roughly 40% less for the same molecule.',
      },
      {
        q: 'Which strength should I choose?',
        a: '5mg daily for continuous readiness, 10mg or 20mg for use before a planned occasion. Your doctor will confirm the right starting point in your consult.',
      },
      {
        q: 'Can I switch from sildenafil to tadalafil?',
        a: 'Many men do, usually because they want a longer window and less planning. Do not double up — finish or set aside the other medication and follow your doctor’s guidance.',
      },
      {
        q: 'Do I need a prescription?',
        a: 'Yes. The free assessment takes five minutes and a licensed Singapore doctor reviews it before anything is dispensed.',
      },
    ],
    seoTitle: 'Buy Generic Cialis (Tadalafil) Online in Singapore | Zesttee',
    seoDescription:
      'Buy generic Cialis online in Singapore — SGD 158 for 5mg × 28, just SGD 5.64 per tablet. Up to 36 hours of effect. Free doctor consult, discreet delivery.',
  },
  {
    slug: 'spedra',
    section: 'sexual-health',
    buyTitle: 'Buy Spedra Online',
    productTitle: 'Avanafil Tablets',
    short: 'Spedra',
    generic: 'Avanafil',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The newest molecule in the class and the fastest on record — some men are ready in 15 minutes. Built for spontaneity, with a cleaner side-effect profile than older options.',
    efficacy: { value: '15 min', label: 'onset for some men' },
    strengths: [{ dose: '200mg', label: 'Standard', note: 'The dose Spedra is supplied in.' }],
    tiers: [
      { qty: 4, total: 120, perUnit: 30 },
      { qty: 8, total: 236, perUnit: 29.5 },
      { qty: 12, total: 348, perUnit: 29, badge: 'Most popular' },
      { qty: 16, total: 456, perUnit: 28.5, badge: 'Best value' },
    ],
    image: '/products/med-spedra.jpg',
    remoteImage: 'https://media.zesttee.com/product/spedra_7618-b.png',
    onset: 'As little as 15 minutes',
    duration: '4–6 hours',
    what:
      'Spedra contains avanafil, the newest generation of ED medication. It was engineered to act faster and bind more selectively than sildenafil, which is why men who dislike the flushing and nasal congestion of older tablets often move to it.',
    how:
      'Avanafil blocks PDE5 like the rest of the class, but it is absorbed quickly and targets PDE5 more selectively than related enzymes elsewhere in the body. Faster in, fewer off-target effects, out again in a normal evening.',
    notFor: [
      'Men taking nitrates or nitric oxide donors',
      'Men with severe heart or liver problems',
      'Men who have had a recent stroke or heart attack',
      'Men with uncontrolled blood pressure',
      'Anyone with a known allergy to avanafil',
    ],
    howToTake: [
      'Take one tablet roughly 15 to 30 minutes before sex.',
      'Can be taken with or without food, though a very heavy meal will still slow it.',
      'Arousal is required — the tablet clears the obstacle, it does not create desire.',
      'Never take more than one tablet in 24 hours.',
    ],
    sideEffects:
      'Generally fewer than with older PDE5 inhibitors. Headache and flushing are the most common. Seek immediate medical attention for an erection lasting more than four hours.',
    faqs: [
      {
        q: 'How fast does Spedra actually work?',
        a: 'Clinical data shows some men respond within 15 minutes, with most ready inside 30. It is the fastest option in the class.',
      },
      {
        q: 'Why choose Spedra over sildenafil?',
        a: 'Speed and tolerability. Men who want less planning, or who found sildenafil gave them flushing and a blocked nose, tend to prefer avanafil.',
      },
      {
        q: 'How long does it last?',
        a: 'Around four to six hours — a normal evening rather than Cialis’s day and a half.',
      },
      {
        q: 'Is Spedra safe with alcohol?',
        a: 'A moderate drink is generally fine. Heavy drinking lowers blood pressure and blunts arousal, working against the medication.',
      },
      {
        q: 'Do I need a prescription?',
        a: 'Yes. Complete the free assessment and a licensed Singapore doctor will confirm suitability before dispensing.',
      },
    ],
    seoTitle: 'Buy Spedra (Avanafil) Online in Singapore | Zesttee',
    seoDescription:
      'Buy Spedra 200mg online in Singapore from SGD 28.50 per tablet. Avanafil works in as little as 15 minutes. Free doctor consult, discreet 1–2 day delivery.',
  },
  {
    slug: 'levitra',
    section: 'sexual-health',
    buyTitle: 'Buy Levitra Online',
    productTitle: 'Vardenafil Tablets',
    short: 'Levitra',
    generic: 'Vardenafil',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The reliable alternative when sildenafil underdelivers — and the option doctors reach for first in men with diabetes, where results tend to be stronger.',
    efficacy: { value: 'Diabetes', label: 'often responds better to vardenafil' },
    strengths: [{ dose: '20mg', label: 'Standard', note: 'The dose Levitra is supplied in.' }],
    tiers: [
      { qty: 4, total: 96, perUnit: 24 },
      { qty: 8, total: 184, perUnit: 23 },
      { qty: 12, total: 270, perUnit: 22.5, badge: 'Most popular' },
      { qty: 16, total: 352, perUnit: 22, badge: 'Best value' },
    ],
    image: '/products/med-levitra.jpg',
    remoteImage: 'https://media.zesttee.com/product/levitra_7617-b.png',
    onset: '30–60 minutes',
    duration: '4–8 hours',
    what:
      'Levitra contains vardenafil, a well-established PDE5 inhibitor. It is the standard second look when sildenafil has not produced a good enough result, and evidence in men with diabetes — a group who often respond poorly to other options — is particularly strong.',
    how:
      'Vardenafil blocks PDE5 so blood can fill and stay in the penis during arousal. It is somewhat more potent per milligram than sildenafil, which is part of why it can succeed where sildenafil has not.',
    notFor: [
      'Men taking nitrates or nitric oxide donors',
      'Men with severe heart or liver problems',
      'Men with certain heart-rhythm conditions or on antiarrhythmics',
      'Men who have had a recent stroke or heart attack',
      'Anyone with a known allergy to vardenafil',
    ],
    howToTake: [
      'Take one tablet 30 to 60 minutes before sex.',
      'Avoid a heavy, high-fat meal beforehand — it delays absorption.',
      'Arousal is still required for it to work.',
      'Never take more than one tablet in 24 hours.',
    ],
    sideEffects:
      'Headache, flushing, a blocked nose and mild indigestion are the most common and usually settle quickly. Seek immediate medical attention for an erection lasting more than four hours or sudden vision changes.',
    faqs: [
      {
        q: 'Why is Levitra recommended for diabetics?',
        a: 'Diabetes damages the small blood vessels and nerves that erections rely on, which is why men with diabetes often respond less well to first-line treatment. Vardenafil has consistently produced better results in this group.',
      },
      {
        q: 'How is Levitra different from Viagra?',
        a: 'Same mechanism, different molecule. Vardenafil is more potent per milligram and some men find it works when sildenafil did not.',
      },
      {
        q: 'How long does Levitra last?',
        a: 'Roughly four to eight hours, slightly longer than sildenafil for many men.',
      },
      {
        q: 'Can I take it with food?',
        a: 'Yes, but a heavy or fatty meal slows absorption. A lighter meal gives a more predictable onset.',
      },
      {
        q: 'Do I need a prescription?',
        a: 'Yes. Complete the free assessment and a licensed Singapore doctor reviews your suitability before anything ships.',
      },
    ],
    seoTitle: 'Buy Levitra (Vardenafil) Online in Singapore | Zesttee',
    seoDescription:
      'Buy Levitra 20mg online in Singapore from SGD 22 per tablet. Vardenafil often gives better results for men with diabetes. Free doctor consult, discreet delivery.',
  },

  // ── Premature ejaculation ───────────────────────────────────────────────
  {
    slug: 'priligy',
    section: 'sexual-health',
    buyTitle: 'Buy Priligy Online',
    productTitle: 'Priligy Tablets',
    short: 'Priligy',
    generic: 'Dapoxetine 30mg',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'The only approved medication for premature ejaculation. Take it one to three hours before sex and take back control of the clock — no numbing cream, no guesswork.',
    efficacy: { value: '80%', label: 'of men gain better ejaculation control' },
    strengths: [{ dose: '30mg', label: 'Standard', note: 'The recommended starting dose.' }],
    tiers: [
      { qty: 4, total: 90, perUnit: 22.5 },
      { qty: 8, total: 176, perUnit: 22 },
      { qty: 12, total: 258, perUnit: 21.5, badge: 'Most popular' },
      { qty: 16, total: 336, perUnit: 21, badge: 'Best value' },
    ],
    image: '/products/priligy.jpg',
    remoteImage: 'https://media.zesttee.com/product/priligy_6497-b.png',
    onset: '1–3 hours before sex',
    duration: 'The session itself',
    what:
      'Priligy is dapoxetine — the only medication approved specifically for premature ejaculation, a condition where you ejaculate before you want to. It has been shown to improve ejaculation control in roughly 80% of men.',
    how:
      'It raises activity of serotonin, the neurotransmitter that governs mood and, critically, the timing of the ejaculatory reflex. More serotonin in that pathway means a longer runway. It also takes the edge off the performance anxiety and stress that make PE self-reinforcing.',
    notFor: [
      'Men over 65',
      'Men with significant heart problems — heart failure, valve disease, heart block',
      'Men with severe kidney or liver problems',
      'Men with a history of fainting',
      'Men with a history of bipolar disorder, mania, hypomania, severe depression or other psychiatric illness',
      'Men with uncontrolled epilepsy',
      'Men with extreme sensitivity to lactose',
    ],
    howToTake: [
      'Take one tablet one to three hours before you plan to have sex.',
      'Swallow whole with at least one full glass of water.',
      'Take with or without food.',
      'Never take more than one tablet within 24 hours.',
    ],
    sideEffects:
      'The most common are dizziness, headache and nausea. Standing up slowly and staying well hydrated helps considerably. If dizziness or fainting occurs, stop and speak to your doctor.',
    faqs: [
      {
        q: 'What is Priligy?',
        a: 'Priligy is the brand name for dapoxetine, the only medication approved for the treatment of premature ejaculation. It is taken on demand, not daily.',
      },
      {
        q: 'How should I take Priligy?',
        a: 'One 30mg tablet, one to three hours before sex, swallowed whole with a full glass of water. Never more than one tablet in 24 hours.',
      },
      {
        q: 'Is there anything I should avoid when taking Priligy?',
        a: 'Avoid alcohol — the combination sharply increases dizziness and fainting risk. Also avoid recreational drugs and other serotonergic medication unless your doctor has cleared it.',
      },
      {
        q: 'Do I need to consult a doctor before using Priligy?',
        a: 'Yes. Priligy is prescription-only in Singapore. The free five-minute assessment goes to a licensed Singapore doctor who checks it against your history.',
      },
      {
        q: 'Are there any drugs that should not be taken with Priligy?',
        a: 'Yes — MAO inhibitors, thioridazine, SSRIs and SNRIs, lithium, tramadol, St John’s Wort and certain antifungals and HIV medication. List everything you take in your assessment.',
      },
      {
        q: 'Can I take Priligy more than once per day?',
        a: 'No. One tablet in any 24-hour period. Taking more raises side effects without improving control.',
      },
      {
        q: 'Is Priligy a long-term solution?',
        a: 'It is excellent for immediate results but works best alongside something that addresses the underlying stress response. Most men pair it with the Control Pack, which supports ejaculatory control naturally over time.',
      },
    ],
    seoTitle: 'Buy Priligy (Dapoxetine) Online in Singapore | Zesttee',
    seoDescription:
      'Buy Priligy 30mg online in Singapore from SGD 21 per tablet. The only approved medication for premature ejaculation, effective in 80% of men. Free doctor consult.',
  },

  // ── Hair loss ───────────────────────────────────────────────────────────
  {
    slug: 'finasteride',
    section: 'hair-loss',
    buyTitle: 'Buy Finasteride Online',
    productTitle: '1mg Finasteride Tablets',
    short: 'Finasteride',
    generic: 'Hair regrowth tablets',
    unit: 'tablet',
    rx: true,
    registered: true,
    promise:
      'One tablet a day lowers DHT, the hormone dismantling your hairline. Shown to stop hair loss in 83% of men — and the earlier you start, the more there is to save.',
    efficacy: { value: '83%', label: 'of men stop losing hair' },
    strengths: [{ dose: '1mg', label: 'Standard', note: 'The dose approved for hair loss.' }],
    tiers: [
      { qty: 30, total: 60, perUnit: 2 },
      { qty: 90, total: 135, perUnit: 1.5, badge: 'Most popular' },
      { qty: 180, total: 270, perUnit: 1.5, badge: 'Six months' },
    ],
    // No packaged shot of the finasteride blister exists, so the CDN original is
    // the real source here and the brand box stands in when it cannot be reached.
    image: '/products/yellow-box.jpg',
    remoteImage: 'https://media.zesttee.com/cms/finasteride_9120-a.png',
    onset: '3–6 months to visible change',
    duration: 'Daily, ongoing',
    what:
      'Finasteride is a daily tablet that lowers dihydrotestosterone (DHT), the androgen responsible for male pattern hair loss. Approved for hair loss since 1998, it is the most effective single treatment available and the foundation of nearly every serious regrowth plan.',
    how:
      'DHT shrinks hair follicles until they stop producing visible hair. Finasteride blocks the enzyme that converts testosterone into DHT, cutting scalp DHT substantially. Starve the follicle-shrinking signal and follicles hold their ground — and many recover.',
    notFor: [
      'Women, and women who are or may become pregnant must not handle the tablets',
      'Anyone under 18',
      'Men with severe liver problems',
      'Men with a known allergy to finasteride',
      'Men at hair loss type 5 (IV) or beyond on the Norwood-Hamilton scale, where results are limited',
    ],
    howToTake: [
      'Take one 1mg tablet daily, with or without food.',
      'Pick a fixed time — consistency matters far more than timing.',
      'If you miss a dose, do not double up. Take the next one as usual.',
      'It will not work faster if taken more than once a day.',
    ],
    sideEffects:
      'Fewer than 2% of men report a decrease in sex drive, difficulty getting or keeping an erection, or reduced semen volume. In the large majority of cases these reverse when the medication is stopped.',
    faqs: [
      {
        q: 'What is Finasteride?',
        a: 'A daily 1mg tablet that lowers DHT, the hormone behind male pattern baldness. It has been approved for hair loss since 1998 and is the most effective single treatment available.',
      },
      {
        q: 'How should I take Finasteride?',
        a: 'One tablet a day, with or without food, at roughly the same time. Do not take extra to catch up on a missed dose.',
      },
      {
        q: 'How long before I see results?',
        a: 'Shedding usually slows by month three. Visible thickening typically appears between months three and six, with the full picture at twelve. Take a photo at the start — memory is a poor judge of your own hairline.',
      },
      {
        q: 'What are the side effects of Finasteride?',
        a: 'Less than 2% of men experience sexual side effects — lower drive, erection difficulty or reduced semen volume — and these reverse in the majority of cases once the drug is withdrawn.',
      },
      {
        q: 'Should I use Finasteride with Minoxidil?',
        a: 'Yes, if you can. They work on different mechanisms — finasteride protects follicles from DHT, minoxidil enlarges them and feeds them. Studies show the pair outperforms either alone.',
      },
      {
        q: 'Do I need to consult a doctor?',
        a: 'Yes. Finasteride is prescription-only in Singapore. The free assessment takes five minutes and goes to a licensed Singapore doctor.',
      },
    ],
    seoTitle: 'Buy Finasteride 1mg Online in Singapore | Zesttee Hair Loss',
    seoDescription:
      'Buy Singapore-registered finasteride 1mg online from SGD 1.50 per tablet. Stops hair loss in 83% of men. Free doctor consult and discreet 1–2 day delivery.',
  },
  {
    slug: 'minoxidil',
    section: 'hair-loss',
    buyTitle: 'Buy Minoxidil Online',
    productTitle: 'Topical Minoxidil — 80ml bottle',
    short: 'Minoxidil',
    generic: 'Minoxidil 5% spray',
    unit: 'bottle',
    rx: false,
    registered: true,
    promise:
      'Seven sprays, twice a day. Minoxidil widens the follicle and drives blood to it — shown to improve hair loss in 70% of men, and no prescription needed.',
    efficacy: { value: '70%', label: 'of men see improvement' },
    strengths: [{ dose: '5%', label: 'Standard', note: 'The strength used for male pattern hair loss.' }],
    tiers: [{ qty: 1, total: 75, perUnit: 75, badge: '80ml — one month' }],
    image: '/products/control-spray.jpg',
    remoteImage: 'https://media.zesttee.com/product/minoxidil_7561-c.png',
    onset: '3–6 months to visible change',
    duration: 'Twice daily, ongoing',
    what:
      'Minoxidil is a topical spray applied directly to the scalp to increase the size of hair follicles and enhance growth. It treats androgenetic alopecia and several other forms of hair loss, and it is available over the counter.',
    how:
      'Minoxidil widens the blood vessels feeding each follicle and extends the growth phase of the hair cycle. Follicles that had shrunk to producing fine, barely visible hair are pushed back toward producing thick, pigmented hair.',
    notFor: [
      'Women',
      'Men treating only a receding hairline or balding at the front of the scalp',
      'Anyone under 18',
      'Anyone with a known allergy to minoxidil',
      'Elderly users should note an increased sensitivity to cold temperatures',
    ],
    howToTake: [
      'Do not wash your hair first — hair and scalp must be completely dry before applying.',
      'Apply 7 sprays (1 ml) twice daily, ideally morning and night, to the affected areas.',
      'Massage the scalp gently with your fingertips after each application.',
      'Do not exceed two doses — 14 sprays or 2 ml — per day. Wash your hands after use, and apply to the scalp only.',
    ],
    sideEffects:
      'Most common are scalp irritation, dryness or itching, which usually settle as your scalp adapts. Contact your doctor if you experience chest pain, rapid heartbeat, dizziness or sudden weight gain.',
    faqs: [
      {
        q: 'What is Minoxidil?',
        a: 'A topical spray that enhances hair growth and helps stop androgenetic alopecia. Ours is a 5% formulation in an 80ml bottle — about a month of twice-daily use.',
      },
      {
        q: 'How should I use Minoxidil?',
        a: 'Seven sprays to a dry scalp, twice a day, massaged in with your fingertips. Never more than 14 sprays in a day, and only on the scalp.',
      },
      {
        q: 'Do I need a prescription for Minoxidil?',
        a: 'No. Minoxidil is over the counter. You can order it without a doctor consult, though a consult is still worth having if you are unsure what is driving your hair loss.',
      },
      {
        q: 'How effective is Minoxidil?',
        a: 'Around 70% of men see improvement. Results are strongest at the crown; it is not intended for a receding hairline at the front of the scalp.',
      },
      {
        q: 'Should I use it with Finasteride?',
        a: 'Studies show the combination preserves hair better than either treatment alone. They act on completely different mechanisms, which is why they stack so well.',
      },
      {
        q: 'What happens if I stop?',
        a: 'Hair gained through minoxidil is maintained by continued use. Stopping typically returns you to your original trajectory within a few months.',
      },
    ],
    seoTitle: 'Buy Minoxidil 5% Spray Online in Singapore | Zesttee Hair Loss',
    seoDescription:
      'Buy topical minoxidil 5% online in Singapore — 80ml bottle, SGD 75, no prescription needed. Improves hair loss in 70% of men. Discreet 1–2 day delivery.',
  },
]

export const medicationBySlug = (slug: string) => medications.find((m) => m.slug === slug)
export const medicationsIn = (section: MedicationSection) =>
  medications.filter((m) => m.section === section)
export const medicationPath = (m: Medication) => `/sg/${m.section}/${m.slug}`

/** From-price for cards and nav notes: the cheapest per-unit tier. */
export const fromPrice = (m: Medication) =>
  Math.min(...m.tiers.map((t) => t.perUnit))

/** The three-step buying flow, repeated on every medication page. */
export const rxSteps = [
  {
    n: '1',
    title: 'Choose your prescription',
    body: 'Select the dosage and quantity you prefer, then answer a few questions so we can check the medication is safe and suitable for you.',
  },
  {
    n: '2',
    title: 'Doctor’s consultation',
    body: 'A licensed Singapore doctor reviews your answers and confirms your treatment plan — no clinic visit, no waiting room.',
  },
  {
    n: '3',
    title: 'Discreet shipping',
    body: 'Your treatment arrives in plain packaging within two business days of the consult. Nothing on the box, nothing on the statement.',
  },
]
