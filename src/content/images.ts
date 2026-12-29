import annivCakeCutting from '../assets/images/anniversary-cake-cutting.webp'
import annivCakeTable from '../assets/images/anniversary-cake-table.webp'
import annivCertificate from '../assets/images/anniversary-certificate.webp'
import annivChurchGroup from '../assets/images/anniversary-choir-in-church.webp'
import annivSinging from '../assets/images/anniversary-choir-singing.webp'
import annivTealChoir from '../assets/images/anniversary-choir-teal.webp'
import annivYellowChoir from '../assets/images/anniversary-choir-yellow.webp'
import annivBlueTrio from '../assets/images/anniversary-members-smiling.webp'
import annivMeal from '../assets/images/anniversary-shared-meal.webp'
import annivStage from '../assets/images/anniversary-stage.webp'
import choirPairPortrait from '../assets/images/choir-members-portrait.webp'
import choirChurchGroup from '../assets/images/choir-outside-church.webp'
import greetingChristmas from '../assets/images/safac-christmas-greeting.webp'
import greetingThanks from '../assets/images/safac-thank-you-greeting.webp'
import hero from '../assets/images/hero-choir-church.webp'
import uniformGroupOutdoor from '../assets/images/uniform-launch-choir-outside.webp'
import uniformIndoorWide from '../assets/images/uniform-launch-congregation.webp'
import uniformGroupPortrait from '../assets/images/uniform-launch-members-outside.webp'
import uniformSeated from '../assets/images/uniform-launch-seated.webp'
import uniformStanding from '../assets/images/uniform-launch-standing.webp'
import uniformTrio from '../assets/images/uniform-launch-three-members.webp'
import uniformPair from '../assets/images/uniform-launch-two-members.webp'
import uniformBack from '../assets/images/uniform-launch-uniform-detail.webp'

/**
 * Photographs and graphics supplied by SAFAC, optimised to WebP.
 * Alt text describes only what is visible; it never identifies members.
 */
export type SiteImage = {
  src: string
  alt: string
}

export const IMG = {
  hero: {
    src: hero,
    alt: 'The choir gathered in front of the church in white and orange uniforms.',
  },
  welcome: {
    src: choirPairPortrait,
    alt: 'Two choir members in white and orange uniforms standing together.',
  },
  rehearsal: {
    src: uniformSeated,
    alt: 'Choir members seated together inside the church in the Christmas uniform.',
  },
  candles: {
    src: annivChurchGroup,
    alt: 'Choir members in yellow and grey outfits gathered inside the church.',
  },
  outreach: {
    src: annivBlueTrio,
    alt: 'Three choir members in matching blue shirts standing together.',
  },
  retreat: {
    src: annivSinging,
    alt: 'Choir members singing together during the anniversary celebration.',
  },
  fellowship: {
    src: annivMeal,
    alt: 'Choir members seated together at a shared meal during the anniversary celebration.',
  },
  celebration: {
    src: annivStage,
    alt: 'The choir on stage during the anniversary celebration in yellow and grey outfits.',
  },
  performance: {
    src: annivYellowChoir,
    alt: 'Choir members in yellow dresses singing together.',
  },
  choirPairPortrait: {
    src: choirPairPortrait,
    alt: 'Two choir members in white and orange uniforms standing together.',
  },
  choirChurchGroup: {
    src: choirChurchGroup,
    alt: 'The choir gathered in front of the church in white and orange uniforms.',
  },
  uniformIndoorWide: {
    src: uniformIndoorWide,
    alt: 'Choir and faithful gathered inside the church in the Christmas uniform.',
  },
  uniformSeated: {
    src: uniformSeated,
    alt: 'Choir members seated together inside the church in the Christmas uniform.',
  },
  uniformStanding: {
    src: uniformStanding,
    alt: 'Choir members standing together inside the church in the Christmas uniform.',
  },
  uniformGroupOutdoor: {
    src: uniformGroupOutdoor,
    alt: 'The choir gathered outside the church in the Christmas uniform.',
  },
  uniformGroupPortrait: {
    src: uniformGroupPortrait,
    alt: 'Choir members gathered outside in the Christmas uniform.',
  },
  uniformPair: {
    src: uniformPair,
    alt: 'Two choristers in white and orange Christmas uniforms standing outside.',
  },
  uniformTrio: {
    src: uniformTrio,
    alt: 'Three choir members in white and orange Christmas uniforms standing outside.',
  },
  uniformBack: {
    src: uniformBack,
    alt: 'Choir members seen from behind in the Christmas uniform.',
  },
  annivChurchGroup: {
    src: annivChurchGroup,
    alt: 'Choir members in yellow and grey outfits gathered inside the church.',
  },
  annivSinging: {
    src: annivSinging,
    alt: 'Choir members singing together during the anniversary celebration.',
  },
  annivStage: {
    src: annivStage,
    alt: 'The choir on stage during the anniversary celebration in yellow and grey outfits.',
  },
  annivCertificate: {
    src: annivCertificate,
    alt: 'Choir members holding a framed certificate during the anniversary celebration.',
  },
  annivCakeCutting: {
    src: annivCakeCutting,
    alt: 'A choir member cutting the anniversary cake.',
  },
  annivCakeTable: {
    src: annivCakeTable,
    alt: 'Choir members gathered around the anniversary cake table.',
  },
  annivYellowChoir: {
    src: annivYellowChoir,
    alt: 'Choir members in yellow dresses singing together.',
  },
  annivTealChoir: {
    src: annivTealChoir,
    alt: 'Choir members in teal outfits singing together.',
  },
  annivMeal: {
    src: annivMeal,
    alt: 'Choir members seated together at a shared meal during the anniversary celebration.',
  },
  annivBlueTrio: {
    src: annivBlueTrio,
    alt: 'Three choir members in matching blue shirts standing together.',
  },
  greetingChristmas: {
    src: greetingChristmas,
    alt: '‘Merry Christmas from SAFAC’ greeting graphic with the choir pictured in front of the church.',
  },
  greetingThanks: {
    src: greetingThanks,
    alt: '‘Thank you and Merry Christmas and Happy New Year’ greeting card with the choir pictured in front of the church.',
  },
} satisfies Record<string, SiteImage>

export type ImageKey = keyof typeof IMG
