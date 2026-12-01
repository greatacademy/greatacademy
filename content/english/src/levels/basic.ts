// The basic words of English that the texts of Pre-A1 to A2 may use before a word topic teaches them
// (docs/english-development-plan.md E10.5): the words that hold a sentence together, the numbers, titles and sounds, and
// the everyday words of a beginner's first year that a sentence about a child's day needs: the things of a home, a
// school and a street, the body, food, animals and people. Any other word of a text is taught by a word topic of its level or
// a lower one, is a term its topic teaches in bold, or is a name.

/** basicWords are the basic words, in lowercase. */
export const basicWords: ReadonlySet<string> = new Set(
  `
a an the this that these those i me my mine myself you your yours yourself he him his himself she her hers herself it its
itself we us our ours ourselves they them their theirs themselves
is am are was were be been being isn't aren't wasn't weren't i'm you're he's she's it's we're they're there's that's
what's who's where's here's let's i've you've we've they've i'll you'll he'll she'll it'll we'll they'll i'd you'd he'd
she'd we'd they'd
do does did done don't doesn't didn't have has had haven't hasn't hadn't can can't could couldn't will won't would
wouldn't shall should shouldn't may might must
and or but so because if than as not no yes although while though
in on at to of for with from by up down out off into onto about over under above below across along around after before
behind between near next past through till until inside outside
what who whom where when why how which whose
here there now then today tonight tomorrow yesterday ago again always never often sometimes usually soon later early late
just only also too very really still even already yet maybe please thanks thank sorry hello hi bye goodbye okay ok oh
all any both each every few little lot lots many more most much no none other another same some such enough own
something someone somebody somewhere anything anyone anybody anywhere nothing nobody nowhere everything everyone
everybody everywhere
zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen
nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third last next
half
go come get give take make put let say tell ask answer see look watch hear listen know think want need like love feel
find keep leave stay start stop begin end finish try use help work play run walk sit stand open close turn show call
bring carry move live wait wear meet happen belong compare capitalize
time day night morning afternoon evening week month year hour minute today home house room door window thing way place
end side top bottom middle front back left right part kind lot
man woman men women boy girl child children baby people person friend family name
good bad big small little long short new old young high low hot cold warm cool fast slow happy sad nice fine great
right wrong easy hard full empty dark light open ready sure same different best better worse worst tall correct broken
bright deep popular round flat
mr mrs ms dr mmm wow meow woof
ball box bus bike car egg apple tree sky sun grass hat doctor teacher student parent parents letter word sentence line
step seat post telephone present presents field farm cow park shop street school class exam test lesson tooth teeth neck
knee knees north south east west noon twice catch touch kick feed pass practice study
yuan dollar cafe fridge tennis ham jam prefer ill sick knock save runner dinosaur elephant chopsticks ink sore throat
stomachache headache painting picture net king queen
`
    .split(/\s+/u)
    .filter(Boolean),
);
