/**
 * Executive Committee offices defined by Articles VI and VII of the
 * Constitution. Names are intentionally absent: the choir has not supplied a
 * current list of officers, and this site never invents people.
 */
export const OFFICES = [
  { title: 'President', duty: 'Heads the choir, presides over meetings and ensures decisions are implemented.' },
  { title: 'Vice President', duty: 'Assists the President and acts in their absence.' },
  { title: 'Secretary General', duty: 'Keeps minutes, handles correspondence and maintains membership records.' },
  { title: 'Assistant Secretary', duty: 'Supports the Secretary General and acts in their absence.' },
  { title: 'Financial Secretary', duty: 'Records transactions and hands all monies to the Treasurer within 48 hours.' },
  { title: 'Treasurer', duty: 'Custodian of choir funds; disburses only with proper authorisation.' },
  { title: 'Disciplinarian', duty: 'Maintains order, keeps the register and records fines.' },
  { title: 'Music Directors', duty: 'Train the choir, compose and conduct, and care for the instruments.' },
  { title: 'Spiritual Director', duty: 'A priest or religious who guides the choir’s spiritual life and retreats.' },
  { title: 'Publicity Secretary', duty: 'Represents the choir publicly and notifies members of events.' },
  { title: 'Social Secretary', duty: 'Oversees social activities, uniforms and choir attire.' },
] as const
