// Grade 11: the words the passages of the course use that the lexicon of the earlier packs does not list. Each
// spelling is an entry of its own, so that a spelling another pack already lists does not hide the others.

import type { LexiconEntry } from "@ga/content";

const words = `
abducted accustomed acres aggressive alabama alger's alignment altering amongst amusement annihilation answerable
appropriations assassinated assent attentions australia awe balconies barbarous bathe bathing bicycles bilingualism
birmingham's blasted bliss blouses bombingham braceros brake brazo brethren brother's burnt caged calculator carriages
childcare chinatown chrysanthemums civilized clerks code-switching coffin compleat consanguinity consistency constrains
consult contractors convulsions cooling-off couch david deactivate decent declaring degrades delhi denounces depository
depriving desolation desperately desperation despotism destructive dictate disavow disrespect dissolutions docked
dreamers driveway dwarfed earners earnings educator egotism enclosed enlarged enlarging entitle erected establishment
euros evinces exceptional excuse executioners exhausting exits expansion expelled eyeball fading farmworker farmworkers
fatiguing filing filmed finances fir firebomb first-aid fished fists flagged footpath forestry formerly forty-hour
fourteen-year-old francisco's fraudulent frighten gangway garment gazing ghana gifted gospel gothic granddaughter
grandparent's grape grasshoppers groceries groves guaranteeing hardworking harrass heap henry hermits hit-and-run hither
hoe humiliating hundred-foot iceland's icelanders idleness illegally impel incapable indiana inestimable institute
insulated insulted intend intentions invariably jackpot japan's kentucky laundries legally legislate levitt's levy
lighter-skinned lightweight linguists linking longed loom's loon lotteries lovingly low-interest loyalties machine's
management manly manslaughter medalist migrations misidentify mobs morocco multitude musician's nashville nonviolence
notting novelists nursed obeying obeys obstructing openness oppressions outlasted outsiders overseas paralleled
patterned pavement pecks pensive pickers pictured plowing popularity porches presence pressured programmed prosperous
provocative purest qiaopi quartering rabbi rabbi's racist railroads rampage rating ratings reassuring rebuilding
reclaiming recommit recurring redlining reeled regained regressive reigning rematch render restrooms rider's robes rungs
sabbath salute sausages savages sawmill scalp scandal segregated sequoia sexes shelley's shewn shinrin-yoku shortly
sister's six-game sixty-seven-year-old slashed slung smallness smashing sociologist sod solemnly southerners sporting
sprinklers sprinters stake storing studio sufferable sufferance superior surpass suspending swerve synagogue t tactics
tao's temporarily tenure third-culture thirties three-generation thrilling thyself toilets tongues tranquility
transcendentalism transporting travelling turkey twelve-hour twenty-seven-year-old two-parent typesetters unacknowledged
unauthorized undistinguished unfounded union's unjustly unnecessary unpretentious unreasonable unsettled unstated
untimely unused unwarrantable uplifts usefulness usurpations utterly valued verily viewpoint waging walden warfare warts
wasteland well-kept whatsoever whereby whoso
`;

/** lexicon11 are the words of the passages of grade 11 outside the shared lexicon. */
export const lexicon11: readonly LexiconEntry[] = words
  .split(/\s+/)
  .filter((word) => word !== "")
  .map((word) => ({ word }));
