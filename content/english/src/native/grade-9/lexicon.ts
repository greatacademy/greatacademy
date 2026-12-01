// Grade 9: the words the passages of the course use that the lexicon of the earlier packs does not list. Each
// spelling is an entry of its own, so that a spelling another pack already lists does not hide the others.

import type { LexiconEntry } from "@ga/content";

const words = `
abort academies accelerator acceptable accompany acid admirable admiration adore adult's adulthood adventurous agony
angels angers anthem aptly astonished astonishingly astonishment avenge awakens backgrounds ballet balm bathes beast
beggar beginnings begs beguiling behaviors betook blessed blurred boasts boldest bombed bombers bombs bookcase boomed
bore borne bosom's brain's break-in brilliance brotherhood bull bust cedar cemeteries censer cheaply childish cider
citrus clasp claw-like clinging coming-of-age composing concentration conditioned countenance cramped crawls credited
crest croaking crumbles culture's cushion's cushioned day's deafness declares delinquents demon demon's demons departs
descends devil dictatorships diluted dips dirges disappointments divine divining doubtless drowns dully eagerly ease
ebony educated electrical eleven-year-old ember embroidered enchanted endings entreating eternal evermore exclaims
experimented explosive eyebrows fancy fantastic fatally fearing feather feuding fiend fiery fireman firemen fisherman
flattened flees flesh flirt flung folklorists follow-up foot-falls foreground formation forties founds fowl frog's gazes
gears gentlemen's girl's glares governess graduation graves grazes grim grimms grips guiding gums gunman half-sister
handrail happiness hath heartbroken helplessness hero's highly humanity immediate inaction industry-funded inflammation
insults internal intestine laden lamp-light lattice laziness leisurely listener long-distance longs loosened lordly lore
lure madam magician maiden makers marries matures mead methought mid-twenties middle-class mien miracle missionaries
mocking mocks monk's monkey's morrow mound much-traveled mustache mystery nameless napping naval nepenthe night's
nightly nineteenth-century novel's o'er obeisance observers offend one-eyed one-third orphan outlived outpour outspoken
outweighs outwitted overloaded overshadowed oxide painting's paradise parting paste peering perfumed physically pierced
pilgrims pistols ploughs plug plume powerless presently privately processed prophet puppet quaff quoth radiation rapping
reclining red-and-white relevancy respite rewrites richness rocket's rowers rustling sainted saintly saints saturated
savage scanned scarcely scent scolds screams scriptures sculptured secrecy self-portraits selfishness seventies shabby
shaven shorn shutter silken sir skulls sleeve slipper smoother snow-capped soaring sociologists soldier's soloists
somersault souls sounding splashing spool stately steering stepmothers storyteller streetcar strengthen strengths
stringed submarines surcease tailor's temper tempest tempter tender terrors thereat thoughts threshold thy ties tinkled
tis token tormenting toured translator truest tufted tumor tumors turtle's twenties two-thirds unbroken unclean ungainly
unmerciful unsmiling unsuitable unwilling upstarting uttered utters vain vainly vanity velvet-violet w wall-sized
warplanes well-balanced well-read widen wretch wrought yogurts yore
`;

/** lexicon9 are the words of the passages of grade 9 outside the shared lexicon. */
export const lexicon9: readonly LexiconEntry[] = words
  .split(/\s+/)
  .filter((word) => word !== "")
  .map((word) => ({ word }));
