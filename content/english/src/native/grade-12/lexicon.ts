// Grade 12: the words the passages of the course use that the lexicon of the earlier packs does not list. Each
// spelling is an entry of its own, so that a spelling another pack already lists does not hide the others.

import type { LexiconEntry } from "@ga/content";

const words = `
abandonment accidentally admirers advantaged afflicted aiming airline analyst aquiver asbestos associations assure
auctioneer's awarded awkward backed basements bespoke bishop blue-black bosom bribing bunch chairman chicken's chords
civilian clash clasped coffins coincide collapsible composedly concealing conceptual contentment corresponded coursing
courthouses coxcomb cozy crafted dancer dangerously dare dashboards deceived defects defended defender defenses desiring
dikes dine discredit dislike disliking doubting driver's eaves elegance elixir emphases enrich evident evil explosions
expressiveness eyesight faithful faithfulness farthing fearfully fellow-creature fewest finders flecks flinging forbade
framed frenchman glancing gracefully gray-blue grip-sack guineas half-shredded hammer harsher hastened heart-shaped
heaven's hedonism heroic hijacked hotel's hundredth imperial implode imploring importunities impudence inability
induction industry's influential inkstone inkstones instructive inwardly jerked josephine's keen latchkey libeled
literary looseness male mallard's many-sided materialists meantime men's misled modestly modifier morally motionless
muckrakers mussel nanny negatives noticeably noun nourish nut oddities onward operas originals ought outraged overstated
oyster painter's paradox parted permissible photographer's photographers photographic pierce piercing plainer pleasing
pleasure poisoning possess possession postponing precincts preface preparedness priced proportionate psychiatrist's
public's quietness reactor's readymades rear rearranged rebates redirecting rediscover refiners refinery regulator
rendered repetitions repetitive researching restrained ripe rods roomy scandals scents seascape seawall seduces selects
self-assertion self-translation sensed shipments shocks shortened shredder sketched sluices smokeless smoky smoothed
society's specialty spectacle spied spirituality stocked strangeness successfully sued suffocated sulfur superiors
supreme swear sweetness terrorist thalidomide thinly thyroid tidal torches translator's travel-stained triangle trolley
truer truthful tumultuously unborn uncontrollably understandable undertakers unfinished unlucky unmixed unplug unsolved
unwittingly urinal veil veiled vividly voltage volts waist wavelengths whaling widest work's wrings yearly yellow-black
yonder
`;

/** lexicon12 are the words of the passages of grade 12 outside the shared lexicon. */
export const lexicon12: readonly LexiconEntry[] = words
  .split(/\s+/)
  .filter((word) => word !== "")
  .map((word) => ({ word }));
