import type { CategoryId } from './catalog'

export type Choice = {
  id: string
  label: string
  note?: string
  /** Marks an answer that must be reviewed by a doctor before anything is dispensed. */
  flags?: boolean
}

export type Question = {
  id: string
  eyebrow: string
  title: string
  help?: string
  multi?: boolean
  choices: Choice[]
}

export const questions: Question[] = [
  {
    id: 'concern',
    eyebrow: 'Step 1',
    title: 'What brings you here?',
    help: 'Pick everything that applies. Most men choose more than one.',
    multi: true,
    choices: [
      { id: 'ed', label: 'Erections', note: 'Getting hard, or staying hard' },
      { id: 'pe', label: 'Lasting longer', note: 'Finishing sooner than you want' },
      { id: 'testosterone', label: 'Energy & drive', note: 'Low motivation, low libido, flat mood' },
      { id: 'prostate', label: 'Prostate & urination', note: 'Flow, frequency, getting up at night' },
      { id: 'size', label: 'Size & fullness', note: 'Girth and length' },
      { id: 'hair', label: 'Hair loss', note: 'A receding hairline or thinning crown' },
    ],
  },
  {
    id: 'duration',
    eyebrow: 'Step 2',
    title: 'How long has this been going on?',
    choices: [
      { id: 'recent', label: 'Less than 3 months' },
      { id: 'months', label: '3 to 12 months' },
      { id: 'years', label: 'More than a year' },
      { id: 'always', label: 'For as long as I can remember' },
    ],
  },
  {
    id: 'age',
    eyebrow: 'Step 3',
    title: 'How old are you?',
    help: 'Age changes what we can prescribe and what we would recommend.',
    choices: [
      { id: '18-29', label: '18 – 29' },
      { id: '30-39', label: '30 – 39' },
      { id: '40-49', label: '40 – 49' },
      { id: '50+', label: '50 or older' },
    ],
  },
  {
    id: 'health',
    eyebrow: 'Step 4',
    title: 'Do any of these apply to you?',
    help: 'This is the safety check. Be honest — some combinations are genuinely dangerous.',
    multi: true,
    choices: [
      { id: 'nitrates', label: 'I take nitrates or heart medication', flags: true },
      { id: 'cardiac', label: 'I have a heart condition or had a stroke', flags: true },
      { id: 'bp', label: 'I have very high or very low blood pressure', flags: true },
      { id: 'none', label: 'None of these apply to me' },
    ],
  },
  {
    id: 'preference',
    eyebrow: 'Step 5',
    title: 'How would you rather approach this?',
    choices: [
      { id: 'fast', label: 'Something that works tonight', note: 'Prescription medication' },
      { id: 'natural', label: 'Build it up naturally', note: 'Daily supplement packs' },
      { id: 'both', label: 'Both — treat it now, fix it properly', note: 'Medication plus a daily pack' },
      { id: 'unsure', label: 'I want a doctor to decide', note: 'We will recommend at consult' },
    ],
  },
]

/** Products we surface per concern, split by how quickly the man wants results. */
const recommendationMap: Record<CategoryId, { fast: string[]; natural: string[] }> = {
  ed: { fast: ['sildenafil', 'cialis'], natural: ['zesttee-ultra-performance-pack', 'zesttee-performance-pack'] },
  pe: { fast: ['priligy', 'control-spray'], natural: ['zesttee-control-pack'] },
  testosterone: { fast: [], natural: ['zesttee-testosterone-pack'] },
  prostate: { fast: [], natural: ['zesttee-prostate-pack'] },
  size: { fast: [], natural: ['zesttee-am-size-pack'] },
  hair: { fast: ['finasteride', 'minoxidil'], natural: ['zesttee-hair-pack'] },
}

export type Answers = Record<string, string[]>

export const isFlagged = (answers: Answers): boolean =>
  (answers.health ?? []).some((id) => questions[3].choices.find((c) => c.id === id)?.flags)

/**
 * Builds the recommended product list. A flagged health answer suppresses
 * medication entirely — that call belongs to the doctor, not a quiz.
 */
export function recommend(answers: Answers): string[] {
  const concerns = (answers.concern ?? []) as CategoryId[]
  const pref = answers.preference?.[0] ?? 'both'
  const flagged = isFlagged(answers)

  const wantsFast = !flagged && (pref === 'fast' || pref === 'both')
  const wantsNatural = pref === 'natural' || pref === 'both' || pref === 'unsure' || flagged

  const out: string[] = []
  for (const c of concerns) {
    const map = recommendationMap[c]
    if (!map) continue
    if (wantsFast) out.push(...map.fast)
    if (wantsNatural) out.push(...map.natural)
    if (!wantsFast && !wantsNatural) out.push(...map.natural)
  }
  return [...new Set(out)].slice(0, 4)
}
