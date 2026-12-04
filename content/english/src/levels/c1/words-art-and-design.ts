// C1 words of art and design: the styles, tools and methods of art, and the words of decoration and
// craft (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const making = vocabularyTopic({
  id: "c1-words-art-and-design-1",
  title: t("Art and design, 1", "艺术与设计（一）"),
  summary: t(
    "Styles, tools and methods of art: impressionist and cubism; a sketchbook, a paintbrush, watercolor and charcoal; a collage, an etching, engrave and sculpt.",
    "艺术的风格、工具和方法：印象派的和立体主义；速写本、画笔、水彩和炭笔；拼贴画、蚀刻画、雕刻和雕塑。",
  ),
  intro: t(
    "**Impressionist** painters tried to show light and the feeling of a moment, while **cubism** broke objects into shapes like cubes. An artist carries a **sketchbook** for quick drawings. With a **paintbrush** and **watercolor**, you can paint soft, see-through colors, and a stick of **charcoal** gives dark, smoky lines. A **collage** is made by sticking paper and pictures onto a board. To **engrave** is to cut a design into metal or stone, and an **etching** is a print made from a metal plate. To **sculpt** is to shape stone, wood or clay into a figure.",
    "**impressionist**（印象派的）画家试图表现光线和瞬间的感觉，而 **cubism**（立体主义）把物体分解成立方体般的形状。艺术家随身带着 **sketchbook**（速写本）画速写。用 **paintbrush**（画笔）和 **watercolor**（水彩）可以画出柔和透明的颜色，一支 **charcoal**（炭笔）能画出深色、烟雾般的线条。**collage**（拼贴画）是把纸和图片贴在板上做成的。**engrave**（雕刻）是把图案刻进金属或石头，**etching**（蚀刻画）是用金属版印出的画。**sculpt**（雕塑）是把石头、木头或黏土塑造成形象。",
  ),
  prerequisites: ["c1-words-music-2"],
  words: [
    word(
      "impressionist impressionists",
      "about a style of painting that shows light and the feeling of a moment; a painter in that style",
      "印象派的；印象派画家",
      "Monet was a famous {impressionist} painter.|ornamental decorative | The {impressionists} painted outdoors to catch changing light.|potters sculptors | {Impressionist} paintings often show water, gardens and sunlight.|Ornamental Decorative",
      "impressive expressionist",
    ),
    word(
      "cubism cubist",
      "a style of art that shows objects as cubes and other shapes seen from many sides",
      "立体主义",
      "Picasso helped to start {cubism}.|charcoal collage | In {cubism}, a face can be seen from the front and the side at once.|charcoal watercolor | The museum has a room of {cubist} paintings.|charcoal watercolor",
      "cube realism",
    ),
    word(
      "sketchbook sketchbooks",
      "a book of plain paper for drawing",
      "速写本；素描本",
      "She filled a {sketchbook} with drawings of birds.|paintbrush collage | Carry a {sketchbook} and draw what you see.|paintbrush collage | His old {sketchbooks} show how his style changed.|paintbrushes collages",
      "notebook sketch",
    ),
    word(
      "paintbrush paintbrushes",
      "a brush used for painting",
      "画笔；漆刷",
      "Wash your {paintbrush} before you change colors.|sketchbook etching | She used a tiny {paintbrush} for the eyes.|sketchbook charcoal | The {paintbrushes} stood in a jar of water.|sketchbooks etchings",
      "brush pencil",
    ),
    word(
      "watercolor watercolors",
      "paint mixed with water, or a picture painted with it",
      "水彩；水彩画",
      "{Watercolor} gives soft, see-through colors.|Charcoal Cubism | She painted the sea in {watercolors}.|charcoals collages | A small {watercolor} of the village hangs in the hall.|charcoal sketchbook",
      "oil paint",
    ),
    word(
      "charcoal",
      "a black stick of burned wood used for drawing; black burned wood used as fuel",
      "炭笔；木炭",
      "He drew the portrait in {charcoal}, with dark, smoky lines.|watercolor cubism | {Charcoal} smudges easily, so spray the drawing to fix it.|Watercolor Cubism | We cooked the sausages over {charcoal}.|watercolor cubism",
      "coal chalk",
    ),
    word(
      "collage collages",
      "a picture made by sticking paper, photos or cloth onto a surface",
      "拼贴画",
      "The children made a {collage} from magazine pictures.|sketchbook paintbrush | Her {collage} mixes photos, tickets and old letters.|sketchbook paintbrush | The film is a {collage} of memories.|sketchbook paintbrush",
      "college montage",
    ),
    word(
      "etching etchings",
      "a print made from a metal plate with lines cut into it by acid",
      "蚀刻画；蚀刻",
      "The museum has an {etching} of the old harbor.|ornament impressionist | Each {etching} is printed from the same metal plate.|ornament impressionist | Rembrandt made hundreds of {etchings}.|ornaments impressionists",
      "engraving sketch",
    ),
    word(
      "engrave engraves engraved engraving engravings",
      "to cut words or a design into metal, stone or wood",
      "雕刻；镌刻",
      "Her name was {engraved} on the silver cup.|sculpted adorned | The jeweler can {engrave} a message inside the ring.|sculpt adorn | The day was {engraved} on his memory forever.|sculpted adorned",
      "carve print",
    ),
    word(
      "sculpt sculpts sculpted sculpting",
      "to make a figure by shaping stone, wood or clay",
      "雕塑；塑造",
      "She {sculpted} a horse from a block of wood.|engraved adorned | Michelangelo {sculpted} the statue from a single piece of marble.|engraved adorned | Wind and water have {sculpted} the rocks into strange shapes.|engraved adorned",
      "sculpture carve",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Impressionist* painting shows light and moments; *cubism* breaks things into shapes; you draw in a *sketchbook* with *charcoal* or paint with a *paintbrush* and *watercolor*.",
        "*impressionist* 绘画表现光线和瞬间；*cubism* 把东西分解成形状；你可以在 *sketchbook* 上用 *charcoal* 画，或用 *paintbrush* 和 *watercolor* 画。",
      ),
      meaning: t(
        "A *collage* is stuck together; an *etching* is printed from a metal plate; to *engrave* is to cut a design in; to *sculpt* is to shape a figure.",
        "*collage* 是拼贴的；*etching* 由金属版印出；*engrave* 是刻上图案；*sculpt* 是塑造形象。",
      ),
      spell: t(
        "*Collage* is not *college*; *watercolor* is *watercolour* in British English; *sculpt* ends in -pt: SKULPT.",
        "*collage* 不是 *college*；*watercolor* 英式拼作 *watercolour*；*sculpt* 读 SKULPT。",
      ),
    },
    notes: `
      impressionist|Monet;painting outdoors;water, gardens and sunlight|impressionist shows light and moments; impressive means very good|impressionist 是印象派的；impressive 是令人印象深刻的|ornamental=Monet wasn't a painter of decorations=ornamental 是装饰的;decorative=*a decorative painter* paints rooms, not Monet's style=decorative 是装饰性的;potters=potters make pots, not paintings of light=potter 是陶工;sculptors=sculptors shape stone, not paint outdoors=sculptor 是雕塑家;Ornamental=*ornamental paintings* isn't a style of painting=ornamental 是装饰的;Decorative=*decorative paintings* isn't the name of a style=decorative 是装饰性的|an impressionist painter · the impressionists|*impression* gives *impressionist*|*impression* 派生 *impressionist*
      cubism|Picasso;a face from two sides;a room of paintings|cubism shows many sides at once; realism shows things as they look|cubism 是立体主义；realism 是现实主义|charcoal=Picasso didn't start a stick of burned wood=charcoal 是炭笔;collage=*started collage* isn't the style that shows a face from two sides=collage 是拼贴画;watercolor=*watercolor paintings* are a kind of paint, not a style of many sides=watercolor 是水彩|cubist paintings · early cubism|*cube* gives *cubism*|*cube* 派生 *cubism*
      sketchbook|drawings of birds;drawing what you see;a changing style|a sketchbook is for drawing; a notebook is for writing|sketchbook 是速写本；notebook 是笔记本|paintbrush/paintbrushes=you can't fill a brush with drawings or look through old brushes to see style=paintbrush 是画笔;collage/collages=*carry a collage and draw* isn't how you draw what you see=collage 是拼贴画|fill a sketchbook · a sketchbook of|*sketch* + *book*|*sketch* 加 *book*
      paintbrush|washing between colors;the eyes;a jar of water|a paintbrush puts on paint; a pencil draws lines|paintbrush 是画笔；pencil 是铅笔|sketchbook/sketchbooks=you don't wash a book between colors or stand books in water=sketchbook 是速写本;etching/etchings=you don't wash a print or stand prints in a jar of water=etching 是蚀刻画;charcoal=*a tiny charcoal* is a drawing stick, but it isn't painted with=charcoal 是炭笔|a fine paintbrush · paintbrush strokes|*paint* + *brush*|*paint* 加 *brush*
      watercolor|soft see-through colors;the sea;a village|watercolor is paint mixed with water; oil paint is thick|watercolor 是水彩；oil paint 是油画颜料|Charcoal/charcoal/charcoals=charcoal is black, not soft see-through colors=charcoal 是炭笔;Cubism=a style doesn't give see-through colors=cubism 是立体主义;collages=*painted the sea in collages* isn't English=collage 是拼贴画;sketchbook=*a small sketchbook of the village* is a book, not a painting that hangs=sketchbook 是速写本|paint in watercolors · a watercolor of|British *watercolour*|英式拼作 *watercolour*
      charcoal|a portrait with smoky lines;smudging;cooking sausages|charcoal is burned wood for drawing or fuel; chalk is white and soft|charcoal 是炭笔、木炭；chalk 是粉笔|watercolor/Watercolor=watercolor doesn't give smoky lines, smudge like dust or cook food=watercolor 是水彩;cubism/Cubism=a style can't smudge or cook sausages=cubism 是立体主义|drawn in charcoal · a charcoal grill|*char* means to burn black|*char* 意为烧焦
      collage|magazine pictures;photos, tickets and letters;a film of memories|a collage is stuck together; a montage is a film made of joined clips|collage 是拼贴画；montage 是蒙太奇|sketchbook=you don't make a book of drawings from magazine pictures=sketchbook 是速写本;paintbrush=a brush isn't made from pictures, and *her paintbrush mixes photos* isn't English=paintbrush 是画笔|make a collage · a collage of|*collage* is kuh · LAHZH, not *college*|*collage* 读 kuh · LAHZH
      etching|an old harbor;the same metal plate;Rembrandt's hundreds|an etching is made with acid; an engraving is cut with a tool|etching 是蚀刻画；engraving 是雕版画|ornament/ornaments=an ornament is a decoration, not a print from a plate=ornament 是装饰品;impressionist/impressionists=*an impressionist of the harbor* is a painter, not a print=impressionist 是印象派画家|an etching of · a copper etching|*etch* means to cut with acid|*etch* 意为蚀刻
      engrave|a name on a silver cup;a message in a ring;a day in memory|engrave is to cut into a surface; carve is to cut a shape out of wood or stone|engrave 是雕刻、镌刻；carve 是雕刻|sculpted/sculpt=a name isn't shaped into a figure on a cup or ring=sculpt 是雕塑;adorned/adorn=a name doesn't decorate a cup by being added on top, and *adorned on his memory* isn't English=adorn 是装饰|engraved on · engrave a ring|*engraved on his memory* means never forgotten|*engraved on his memory* 意为铭记
      sculpt|a horse from wood;a statue from marble;rocks shaped by wind|sculpt is to shape a figure; sculpture is the figure|sculpt 是雕塑；sculpture 是雕塑作品|engraved=cutting a design into a surface doesn't make a horse or statue=engrave 是雕刻;adorned=decorating something doesn't shape it from wood or marble=adorn 是装饰|sculpt in clay · sculpted from|*sculpt* is SKULPT|*sculpt* 读 SKULPT
    `,
  },
});

const decorating = vocabularyTopic({
  id: "c1-words-art-and-design-2",
  title: t("Art and design, 2", "艺术与设计（二）"),
  summary: t(
    "Decoration and craft: an ornament, decorative, adorn, embroidery and a tapestry; a potter, woodcarving, a handicraft, artistry and originality.",
    "装饰与手工艺：装饰品、装饰性的、装饰、刺绣和挂毯；陶工、木雕、手工艺品、艺术技巧和独创性。",
  ),
  intro: t(
    "An **ornament** is a small object that makes a room or a tree look pretty, and a **decorative** plate is for looking at, not eating from. Flowers **adorn** the hall for a wedding. **Embroidery** is a pattern sewn onto cloth, and a **tapestry** is a large woven picture that hangs on a wall. A **potter** makes pots and dishes of baked clay, and **woodcarving** is shaping wood with knives. A **handicraft** is something made skillfully by hand. **Artistry** is great skill in making art, and **originality** is the quality of being new and different.",
    "**ornament**（装饰品）是让房间或圣诞树更漂亮的小物件，**decorative**（装饰性的）盘子是用来看的，不是用来吃饭的。婚礼时鲜花 **adorn**（装饰）大厅。**embroidery**（刺绣）是绣在布上的图案，**tapestry**（挂毯）是挂在墙上的大幅织画。**potter**（陶工）用黏土烧制罐子和盘子，**woodcarving**（木雕）是用刀雕刻木头。**handicraft**（手工艺品）是用手精心制作的东西。**artistry**（艺术技巧）是创作艺术的高超技艺，**originality**（独创性）是新颖独特的品质。",
  ),
  prerequisites: ["c1-words-art-and-design-1"],
  words: [
    word(
      "ornament ornaments ornamental",
      "a small object used to decorate a room or a tree; decoration",
      "装饰品；装饰",
      "We hung glass {ornaments} on the tree.|tapestries potters | A small china {ornament} stood on the shelf.|tapestry potter | The garden has an {ornamental} pond with fish.|original artistic",
      "decoration jewel",
    ),
    word(
      "decorative",
      "made to look pretty rather than to be useful",
      "装饰性的",
      "The plates on the wall are {decorative}: we don't eat from them.|original handicraft | The old fireplace is only {decorative} now.|original handicraft | She sewed a {decorative} border around the cushion.|potter handicraft",
      "decorated useful",
    ),
    word(
      "adorn adorns adorned adorning",
      "to make something more beautiful by adding decorations",
      "装饰；装扮",
      "Flowers {adorned} the hall for the wedding.|sculpted engraved | Paintings {adorn} the walls of the old house.|sculpt engrave | She {adorned} her hair with a ribbon.|sculpted engraved",
      "decorate adore",
    ),
    word(
      "embroidery",
      "patterns sewn onto cloth with colored thread",
      "刺绣；刺绣品",
      "The shirt has fine {embroidery} around the collar.|ceramics pottery | Grandma taught me {embroidery}, stitch by stitch.|ceramics pottery | The tablecloth was covered in flowers of {embroidery}.|ceramics pottery",
      "sewing tapestry",
    ),
    word(
      "tapestry tapestries",
      "a heavy cloth with a picture woven into it, hung on a wall; a rich mix",
      "挂毯；织锦",
      "A huge {tapestry} of a hunting scene hung in the castle.|potter handicraft | Weaving a {tapestry} can take years.|potter ceramics | The city is a rich {tapestry} of cultures.|potter handicraft",
      "carpet embroidery",
    ),
    word(
      "woodcarving woodcarvings",
      "the art of shaping wood with knives and chisels; a figure made this way",
      "木雕；木雕艺术",
      "Grandpa taught me {woodcarving} with a small, sharp knife.|tapestry embroidery | The temple doors are covered in {woodcarvings} of birds.|tapestries embroidery | {Woodcarving} needs patience and very sharp tools.|Tapestry Embroidery",
      "carving sculpture",
    ),
    word(
      "potter potters",
      "a person who makes pots and dishes from clay",
      "陶工；陶艺家",
      "The {potter} shaped the clay on a spinning wheel.|tapestry ornament | Every bowl in the shop was made by a local {potter}.|tapestry ornament | {Potters} bake their work in a very hot oven called a kiln.|Tapestries Ornaments",
      "pottery painter",
    ),
    word(
      "handicraft handicrafts",
      "something made skillfully by hand; the skill of making things by hand",
      "手工艺品；手工艺",
      "The market sells {handicrafts} made by village women.|tapestries potters | Weaving baskets is a traditional {handicraft}.|tapestry potter | Children learn {handicrafts} such as knitting at camp.|ceramic potters",
      "handiwork craft",
    ),
    word(
      "artistry",
      "great skill in art or in doing something",
      "艺术技巧；艺术才能",
      "The dancer's {artistry} left the audience silent.|originality embroidery | Every detail of the carving shows great {artistry}.|embroidery ceramics | The chef cooks with real {artistry}.|embroidery ceramics",
      "artist artistic",
    ),
    word(
      "originality",
      "the quality of being new, different and not copied",
      "独创性；新颖",
      "The judges praised the story for its {originality}.|embroidery ceramics | Her designs are full of {originality}: no one else thinks like her.|embroidery ceramics | The essay lacks {originality}; it repeats other writers.|embroidery ceramics",
      "origin creativity",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *ornament* decorates, *decorative* things are for looking at, and flowers *adorn* a room; *embroidery* is sewn and a *tapestry* is woven.",
        "*ornament* 用来装饰，*decorative* 的东西用来观赏，鲜花 *adorn* 房间；*embroidery* 是绣的，*tapestry* 是织的。",
      ),
      meaning: t(
        "A *potter* makes pots; *woodcarving* shapes wood; a *handicraft* is made by hand; *artistry* is great skill; *originality* is being new and different.",
        "*potter* 制作陶器；*woodcarving* 雕刻木头；*handicraft* 是手工制品；*artistry* 是高超技艺；*originality* 是新颖独特。",
      ),
      spell: t(
        "*Adorn* is not *adore*; *woodcarving* is one word; *tapestry* has one p.",
        "*adorn* 不是 *adore*；*woodcarving* 是一个词；*tapestry* 只有一个 p。",
      ),
    },
    notes: `
      ornament|glass on the tree;china on a shelf;a pond with fish|an ornament is a small decoration; a jewel is a precious stone|ornament 是装饰品；jewel 是宝石|tapestries/tapestry=you don't hang big woven pictures on a tree or stand one on a shelf=tapestry 是挂毯;potters/potter=you don't hang people on a tree or stand one on a shelf=potter 是陶工;original=*an original pond with fish* misses that it's for decoration=original 是原创的;artistic=*an artistic pond* isn't the word for a garden feature=artistic 是艺术的|a Christmas ornament · an ornamental garden|*ornament* gives *ornamental*|*ornament* 派生 *ornamental*
      decorative|plates on the wall;an old fireplace;a border on a cushion|decorative is for looking pretty; useful is for doing a job|decorative 是装饰性的；useful 是有用的|original=*the plates are original: we don't eat from them* doesn't follow=original 是原创的;handicraft=*handicraft* is a noun, not a word for what plates or a fireplace are=handicraft 是手工艺品;potter=*a potter border* isn't English=potter 是陶工|purely decorative · a decorative border|*decorate* gives *decorative*|*decorate* 派生 *decorative*
      adorn|flowers at a wedding;paintings on walls;a ribbon in hair|adorn is to decorate with beautiful things; adore is to love|adorn 是装饰；adore 是喜爱|sculpted/sculpt=flowers and paintings don't shape a hall or walls, and you don't shape hair with a ribbon=sculpt 是雕塑;engraved/engrave=flowers don't cut into a hall, and a ribbon isn't cut into hair=engrave 是雕刻|adorn with · adorned with flowers|*adorn* is not *adore*|*adorn* 不是 *adore*
      embroidery|a collar;stitch by stitch;flowers on a tablecloth|embroidery is sewn patterns; a tapestry is a woven picture|embroidery 是刺绣；tapestry 是挂毯|ceramics=a shirt collar isn't decorated with baked clay, and clay isn't worked stitch by stitch=ceramics 是陶瓷;pottery=pots aren't made with thread, and a tablecloth isn't covered in clay flowers=pottery 是陶器|fine embroidery · do embroidery|*embroider* gives *embroidery*|*embroider* 派生 *embroidery*
      tapestry|a hunting scene in a castle;years of weaving;a city of cultures|a tapestry is woven and hung; a carpet is for the floor|tapestry 是挂毯；carpet 是地毯|potter=a person doesn't hang on a castle wall or get woven=potter 是陶工;handicraft=*a huge handicraft of a hunting scene* isn't the word, and a city isn't a handicraft of cultures=handicraft 是手工艺品;ceramics=*weaving ceramics* isn't possible=ceramics 是陶瓷|a rich tapestry · a medieval tapestry|*tapestry* has one p|*tapestry* 只有一个 p
      woodcarving|a small sharp knife;temple doors;patience and sharp tools|woodcarving is shaping wood; a sculpture can be stone, metal or wood|woodcarving 是木雕；sculpture 可以是石雕、金属雕或木雕|tapestry/tapestries/Tapestry=a woven picture isn't made with a knife or cut into doors, and weaving needs no sharp tools=tapestry 是挂毯;embroidery/Embroidery=sewing uses a needle, not a knife, and doors aren't sewn=embroidery 是刺绣|traditional woodcarving · a woodcarving of|*wood* + *carving*|*wood* 加 *carving*
      potter|a spinning wheel;bowls in a shop;a kiln|a potter makes pots; pottery is what they make|potter 是陶工；pottery 是陶器|tapestry/Tapestries=a woven picture can't shape clay or make bowls=tapestry 是挂毯;ornament/Ornaments=a decoration can't shape clay or bake work=ornament 是装饰品|a local potter · a potter's wheel|*pot* + *-er*|*pot* 加 *-er*
      handicraft|village women at a market;baskets;knitting at camp|a handicraft is made by hand; craft is skill or a thing made|handicraft 是手工艺品；craft 是手艺|tapestries=the market sells many things, not only woven wall pictures=tapestry 是挂毯;potters=a market doesn't sell people=potter 是陶工;tapestry=weaving baskets isn't making a tapestry=tapestry 是挂毯;potter=weaving baskets isn't a potter=potter 是陶工;ceramic=*children learn ceramic such as knitting* isn't English=ceramic 是陶瓷的|traditional handicrafts · a handicraft market|*hand* + *craft*|*hand* 加 *craft*
      artistry|a dancer;the detail of a carving;a chef|artistry is great skill; an artist is a person|artistry 是艺术技巧；artist 是艺术家|originality=the audience was silent at skill, and a carving's detail shows skill rather than newness=originality 是独创性;embroidery=a dancer or a chef has no sewn patterns=embroidery 是刺绣;ceramics=a carving and a chef's cooking aren't baked clay=ceramics 是陶瓷|great artistry · with artistry|*artist* + *-ry*|*artist* 加 *-ry*
      originality|praised by judges;designs no one else thinks of;an essay that repeats|originality is being new; creativity is the power to make new things|originality 是独创性；creativity 是创造力|embroidery=judges don't praise a story for sewn patterns=embroidery 是刺绣;ceramics=designs aren't full of baked clay, and an essay doesn't lack ceramics=ceramics 是陶瓷|lack originality · great originality|*original* gives *originality*|*original* 派生 *originality*
    `,
  },
});

/** topics are the word topics of art and design. */
export const topics: readonly TopicDef[] = [making, decorating].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [making, decorating].map((v) => v.batch);
