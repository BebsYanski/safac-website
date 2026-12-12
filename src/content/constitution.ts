export type ConstitutionArticle = {
  number: string
  title: string
  summary: string
  points?: string[]
}

/**
 * Plain-language index of the SAFAC Constitution. It is an aid to navigation,
 * not a substitute: the PDF is the authoritative text.
 */
export const CONSTITUTION_ARTICLES: ConstitutionArticle[] = [
  {
    number: 'I',
    title: 'Name',
    summary:
      'The choir is called St. Francis of Assisi Choir Buea Town, abbreviated SAFAC. The governing document is the St. Francis of Assisi Choir Constitution.',
  },
  {
    number: 'II',
    title: 'Motto and salutation',
    summary:
      'The motto is “Peace – Goodness – Fraternity”. The salutation is “I will use my voice to praise the Lord” and is used as the choir’s greeting.',
  },
  {
    number: 'III',
    title: 'Aim',
    summary:
      'The choir exists to promote prayerful singing, enrich the liturgy, encourage ecumenism, raise funds for the choir and church, carry out corporal works of mercy, and foster the formation of choristers.',
  },
  {
    number: 'IV',
    title: 'Membership',
    summary:
      'Membership is open to Catholic Christians interested in liturgical music. New members complete an observation period of at least one month before paying registration. Membership is divided into regular (resident and distant) and alumni categories.',
    points: [
      'New registration: 500 FCFA; yearly renewal: 300 FCFA; monthly dues: 100 FCFA',
      'Observation period: at least one month, in a white long-sleeve shirt and black skirt or trousers',
      'Distant members attend at least five choir activities per year',
      'Alumni registration: 5,000 FCFA; alumni are non-voting and not eligible for Executive Committee office unless they revert to regular membership',
    ],
  },
  {
    number: 'V',
    title: 'Organisation',
    summary:
      'The choir is governed by the Executive Committee, responsible for day-to-day running, and the General Assembly, comprising all registered members. Officers are elected by simple majority and serve two-year terms.',
  },
  {
    number: 'VI',
    title: 'Executive Committee',
    summary:
      'The Executive Committee consists of the President, Vice President, Secretary General, Assistant Secretary, Publicity Secretary, Financial Secretary, Treasurer, Disciplinarian, Social Secretary, Music Directors and Spiritual Director, plus any other officer the General Assembly deems necessary.',
  },
  {
    number: 'VII',
    title: 'Duties of the Executive Committee',
    summary:
      'Each office carries defined responsibilities, from the President’s leadership and casting vote to the Treasurer’s custody of funds and the Music Directors’ responsibility for training and performance.',
  },
  {
    number: 'VIII',
    title: 'General Assembly',
    summary:
      'The General Assembly comprises all registered active members, each with one vote. Decisions are generally by simple majority, and a two-thirds vote may pass a motion of non-confidence in an officer.',
    points: [
      'Candidates for office must have been active members for at least two years',
      'Voting by proxy is not permitted',
      'A member may decline nomination',
    ],
  },
  {
    number: 'IX',
    title: 'Quorum',
    summary:
      'The quorum for a General Assembly is 60% of registered active members; for the Executive Committee it is two-thirds. Without quorum, deliberations may proceed but no binding decision may be taken.',
  },
  {
    number: 'X',
    title: 'Discipline',
    summary:
      'Members are expected to act with respect, humility and Christian love. Minor matters are handled by the Disciplinarian and Music Directors; serious matters go to the Executive Committee, which may impose fines, suspension or dismissal.',
  },
  {
    number: 'XI',
    title: 'Absenteeism',
    summary:
      'Unjustified absence from rehearsals, official engagements, Sunday singing or joint activities attracts fines set by the Constitution. Repeated absenteeism may lead to further disciplinary action.',
  },
  {
    number: 'XII',
    title: 'Late coming',
    summary:
      'Members are expected to arrive punctually. Late arrival at rehearsals, Mass or public activities attracts the fines set out in the Constitution, and repeated lateness may lead to suspension.',
  },
  {
    number: 'XIII',
    title: 'Fines',
    summary:
      'Fines maintain discipline and order. They are collected and recorded by the Financial Secretary. The Executive Committee may adjust amounts with General Assembly approval.',
  },
  {
    number: 'XIV',
    title: 'Warnings',
    summary:
      'Repeated indiscipline or inactivity receives a written warning signed by the President. The Secretary keeps a record of all warnings.',
  },
  {
    number: 'XV',
    title: 'Debt recovery',
    summary:
      'A member indebted to the choir for more than three calendar months may be suspended from choir activities and privileges until the debt is settled, unless the Executive Committee decides otherwise.',
  },
  {
    number: 'XVI',
    title: 'Dismissals',
    summary:
      'Deliberate gross violations of the Constitution, acts intended to divide the choir, or three warnings for the same offence may result in dismissal after investigation by the Executive Committee.',
  },
  {
    number: 'XVII',
    title: 'General meeting rules',
    summary:
      'Members may debate and criticise respectfully. Officers on duty are treated with respect, permission is sought before leaving a gathering or speaking, and female members are treated with courtesy.',
  },
  {
    number: 'XVIII',
    title: 'Social well-being',
    summary:
      'The choir rejoices and sympathises with its members. The Constitution sets out contributions and support for bereavement, weddings, graduations, births, send-offs and other moments in members’ lives.',
  },
  {
    number: 'XIX',
    title: 'Finances',
    summary:
      'Choir finances come from registration and dues, fines and levies, and invitations to sing. For non-member events, the service fee ranges from 35,000 to 50,000 FCFA depending on the occasion. Funds support Masses, sick members, uniforms, transport and corporal works of mercy.',
  },
  {
    number: 'XX',
    title: 'Uniform',
    summary:
      'Every member owns the choir uniform, wears it when required, and obtains it through the Social Secretary after payment to the Financial Secretary. Default attracts a fine.',
  },
  {
    number: 'XXI',
    title: 'Choir practice',
    summary:
      'Rehearsals are held on days and hours agreed by the majority: Mondays at 3 PM and Saturdays at 4 PM. Days and times may change for suitability. Emergency practices may be called by the Music Directors.',
  },
  {
    number: 'XXII',
    title: 'Revision of the Constitution',
    summary:
      'The Constitution is reviewed every two years by a five-member Constitutional Review Committee elected by the General Assembly. Amendments require a two-thirds majority of members present and voting.',
  },
]

export const CONSTITUTION_KEY_FACTS = [
  { label: 'Full name', value: 'St. Francis of Assisi Choir Buea Town' },
  { label: 'Abbreviation', value: 'SAFAC' },
  { label: 'Motto', value: 'Peace – Goodness – Fraternity' },
  { label: 'Salutation', value: 'I will use my voice to praise the Lord' },
  { label: 'Rehearsals', value: 'Mondays 3 PM · Saturdays 4 PM' },
  { label: 'Review cycle', value: 'Every two years' },
] as const
