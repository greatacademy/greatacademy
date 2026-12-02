// More words of B2, first part: everyday words of the Ministry of Education's senior selective list (curriculum
// §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const body = vocabularyTopic({
  id: "b2-words-parts-of-the-body",
  title: t("Parts of the Body", "身体部位"),
  summary: t(
    "Ankles, wrists and the waist; cheeks, foreheads and jaws; fists, beards and wrinkles.",
    "脚踝、手腕和腰；脸颊、前额和下巴；拳头、胡须和皱纹。",
  ),
  intro: t(
    "Grandpa has a white **beard** and **wrinkles** on his **forehead**. When he laughs, his **cheeks** go red. Last winter he fell on the ice and hurt his **wrist** and his **ankle**. These words name the parts of the body you can see.",
    "爷爷留着白 **beard**（胡子），**forehead**（额头）上有 **wrinkles**（皱纹）。他一笑，**cheeks**（脸颊）就红了。去年冬天他在冰上摔倒，伤了 **wrist**（手腕）和 **ankle**（脚踝）。这些词说的是身体看得见的部位。",
  ),
  prerequisites: ["b2-words-organs"],
  words: [
    word(
      "ankle ankles",
      "the joint between your foot and your leg",
      "脚踝",
      "I hurt my {ankle} when I fell down the stairs, and now I can't walk.|wrist waist | The water came up to my {ankles}, so my shoes got wet.|wrists cheeks | Socks cover your feet and your {ankles}.|wrists cheeks",
      "wrist waist",
    ),
    word(
      "beard beards",
      "hair that grows on a man's chin and cheeks",
      "胡须",
      "My grandfather has a long white {beard}.|wrinkle forehead | He cut off his {beard}, and now he looks younger.|wrinkles fist | The old man's {beard} was so long that it touched his chest.|forehead jaw",
      "forehead wrinkle",
    ),
    word(
      "cheek cheeks",
      "the soft side of your face below each eye",
      "脸颊",
      "She kissed her grandmother on the {cheek}.|ankle waist | When he is shy, his {cheeks} turn red.|ankles wrists | Tears ran down her {cheeks}.|ankles wrists",
      "ankle waist",
    ),
    word(
      "forehead foreheads",
      "the part of your face above your eyes",
      "前额",
      "She touched his {forehead} to see if he had a fever.|ankle waist | He has a scar on his {forehead}, just above his left eye.|ankle wrist | Wipe the sweat from your {forehead}.|ankle fist",
      "ankle waist",
    ),
    word(
      "jaw jaws",
      "the bone that holds your teeth and moves when you talk or eat",
      "颌；下巴",
      "He fell and broke his {jaw}, so he couldn't eat for weeks.|wrinkle beard | A crocodile has powerful {jaws} full of teeth.|ankles wrinkles | Her {jaw} dropped in surprise when she heard the news.|ankle waist",
      "ankle waist",
    ),
    word(
      "waist waists",
      "the middle part of your body, where a belt goes",
      "腰",
      "These trousers are too big around the {waist}.|ankle cheek | She tied a belt around her {waist}.|forehead jaw | He measured his {waist} to buy the right size of trousers.|forehead cheek",
      "ankle wrist",
    ),
    word(
      "wrist wrists",
      "the joint between your hand and your arm",
      "手腕",
      "She wears her watch on her left {wrist}.|ankle waist | He broke his {wrist} playing basketball, so he can't write.|ankle jaw | Turn your {wrists} slowly to warm up.|cheeks foreheads",
      "ankle waist",
    ),
    word(
      "fist fists",
      "a hand with the fingers closed tightly",
      "拳头",
      "He was so angry that he hit the table with his {fist}.|cheek waist | Make a {fist} and then open your hand again.|wrist waist | The baby held my finger in her tiny {fist}.|cheek jaw",
      "wrist cheek",
    ),
    word(
      "wrinkle wrinkles",
      "a line in the skin, especially of old people, or in cloth",
      "皱纹；褶皱",
      "My grandmother's face is full of {wrinkles}.|beards fists | Iron your shirt to get the {wrinkles} out.|beards cheeks | Smiling a lot gives you {wrinkles} around your eyes.|beards fists",
      "beard fist",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "The *wrist* joins hand and arm, and the *ankle* foot and leg. The *waist* is where a belt goes. Look for clues like *watch*, *socks*, *belt* or *teeth*.",
        "*wrist* 连接手和手臂，*ankle* 连接脚和腿。*waist* 是系腰带的地方。找 *watch*、*socks*、*belt* 或 *teeth* 这样的线索。",
      ),
      meaning: t(
        "The *forehead* is above the eyes, the *cheeks* are below them, and the *jaw* holds the teeth. A *fist* is a closed hand, a *beard* is hair on a man's chin, and *wrinkles* are lines in skin or cloth.",
        "*forehead* 在眼睛上方，*cheeks* 在下方，*jaw* 长着牙齿。*fist* 是握紧的手，*beard* 是下巴上的胡子，*wrinkles* 是皮肤或布上的皱纹。",
      ),
      spell: t(
        "*Wrist* and *wrinkle* have a silent w, *waist* sounds like *waste*, and *beard* has ea said like *ear*.",
        "*wrist* 和 *wrinkle* 的 w 不发音，*waist* 和 *waste* 同音，*beard* 的 ea 读 ear。",
      ),
    },
    notes: `
      ankle|falling down the stairs;water over the shoes;socks|the ankle joins the foot to the leg; the wrist joins the hand to the arm|ankle 是脚踝；wrist 是手腕|wrist/wrists=the wrist joins your hand to your arm, so a hurt wrist doesn't stop you walking=wrist 是手腕，在手上;waist=the waist is the middle of your body, far above the water in your shoes=waist 是腰;cheeks=your cheeks are on your face, and socks don't cover them=cheek 是脸颊|twist your ankle · ankle socks|*ankle* has k: don't mix it up with *angle*|*ankle* 有 k，别和 *angle* 混淆
      beard|a grandfather;looking younger;touching his chest|a beard is hair on a man's chin; a forehead is the top of the face|beard 是胡须；forehead 是前额|forehead=a forehead is skin above your eyes, not hair that grows long=forehead 是前额;wrinkle/wrinkles=wrinkles are lines on the skin, not long white hair=wrinkle 是皱纹;fist=a fist is a closed hand, and you don't cut it off to look younger=fist 是拳头;jaw=the jaw is a bone, and it can't grow down to your chest=jaw 是下巴骨|grow a beard · a long beard|*beard* has ea said like *ear*, not like *bird*|*beard* 的 ea 读 ear
      cheek|a kiss for a grandmother;going red when shy;tears|your cheeks are the sides of your face below the eyes; your ankles are above your feet|cheek 是脸颊；ankle 是脚踝|ankle/ankles=ankles are just above your feet, and tears don't run down them=ankle 是脚踝;waist=the waist is the middle of the body, not where you kiss someone=waist 是腰;wrists=wrists don't turn red when you are shy=wrist 是手腕|red cheeks · a kiss on the cheek|*cheek* has a double e, like *week*|*cheek* 有两个 e
      forehead|checking for a fever;a scar above the eye;sweat|the forehead is the part of the face above the eyes; the ankle is above the foot|forehead 是前额；ankle 是脚踝|ankle=the ankle is above your foot, far from your eyes=ankle 在脚上;waist=the waist is the middle of the body, and you check a fever on the head=waist 是腰;wrist=the wrist is part of your arm, not above your eye=wrist 在手臂上;fist=a fist is a closed hand, and sweat runs from your head=fist 是拳头|on his forehead · wipe your forehead|*forehead* is *fore* + *head*, often said FOR · id|*forehead* 是 *fore* 加 *head*
      jaw|breaking it and not eating;a crocodile's teeth;dropping in surprise|the jaw is the bone that holds your teeth; the ankle is above the foot|jaw 是颌骨、下巴；ankle 是脚踝|ankle/ankles=ankles are above your feet, not full of teeth=ankle 是脚踝;waist=a waist doesn't drop when you are surprised=waist 是腰;wrinkle/wrinkles=a wrinkle is a line on the skin, and it can't break=wrinkle 是皱纹;beard=a beard is hair, not a bone you eat with=beard 是胡须|her jaw dropped · a broken jaw|*jaw* rhymes with *saw* and *law*|*jaw* 和 *saw*、*law* 押韵
      waist|trousers too big;a belt;the right size of trousers|the waist is the middle of your body where a belt goes; the wrist is where a watch goes|waist 是腰；wrist 是手腕|ankle=trousers reach the ankle, but they are too big around the middle=ankle 是脚踝;cheek=a cheek is part of your face, not where trousers fit=cheek 是脸颊;forehead=you don't tie a belt around your forehead=forehead 是前额;jaw=a belt doesn't go around a jaw=jaw 是下巴;wrist=a watch goes on your wrist, a belt around the middle=wrist 是手腕|around the waist · waist size|*waist* sounds like *waste*, but it has ai|*waist* 和 *waste* 同音，拼写有 ai
      wrist|a watch;writing after basketball;warming up|the wrist joins the hand to the arm; the ankle joins the foot to the leg|wrist 是手腕；ankle 是脚踝|ankle=a watch doesn't go above your foot, and a broken ankle doesn't stop you writing=ankle 是脚踝;waist=a watch isn't worn around the middle of your body=waist 是腰;jaw=you don't write with your jaw=jaw 是下巴;cheeks=you can't turn your cheeks to warm up=cheek 是脸颊;foreheads=a forehead can't turn=forehead 是前额|a watch on her wrist · a broken wrist|*wrist* has a silent w, like *write*|*wrist* 的 w 不发音，和 *write* 一样
      fist|hitting the table in anger;then opening the hand;a baby holding a finger|a fist is a hand with the fingers closed; a wrist is where the hand joins the arm|fist 是拳头；wrist 是手腕|wrist=you can't make a wrist or hold a finger in it=wrist 是手腕;waist=a waist is the middle of the body, and you can't hit with it or make one=waist 是腰;cheek=you don't hit a table with your cheek or hold a finger in it=cheek 是脸颊;jaw=a jaw can't hold a finger like a hand=jaw 是下巴|make a fist · shake your fist|*fist* rhymes with *list*|*fist* 和 *list* 押韵
      wrinkle|a grandmother's face;ironing a shirt;smiling a lot|a wrinkle is a line in skin or cloth; a beard is hair on a man's face|wrinkle 是皱纹；beard 是胡须|beard/beards=a beard is hair, and a grandmother's face and a shirt don't have one=beard 是胡须;fist/fists=a fist is a closed hand, not lines around your eyes=fist 是拳头;cheeks=cheeks are parts of the face, and you can't iron them out of a shirt=cheek 是脸颊|full of wrinkles · iron out the wrinkles|*wrinkle* has a silent w, like *wrist*|*wrinkle* 的 w 不发音
    `,
  },
});

const meat = vocabularyTopic({
  id: "b2-words-meat-and-meals",
  title: t("Meat and Meals", "肉食和餐食"),
  summary: t(
    "Bacon, ham, sausages and steak; mushrooms; roasting and toast; barbecues and buffets.",
    "培根、火腿、香肠和牛排；蘑菇；烤和吐司；烧烤和自助餐。",
  ),
  intro: t(
    "The hotel **buffet** has everything: **bacon**, **sausages**, **ham**, **toast** and fried **mushrooms**. In the evening there's a **barbecue** in the garden, with **steaks** and **roast** chicken. These words help you talk about meat and meals.",
    "酒店 **buffet**（自助餐）什么都有：**bacon**（培根）、**sausages**（香肠）、**ham**（火腿）、**toast**（吐司）和煎 **mushrooms**（蘑菇）。晚上花园里有 **barbecue**（烧烤），有 **steaks**（牛排）和 **roast**（烤）鸡。这些词帮你谈论肉食和餐食。",
  ),
  prerequisites: ["b2-words-food-2"],
  words: [
    word(
      "bacon",
      "salty meat from the back or side of a pig, cut in thin slices",
      "培根；咸肉",
      "{Bacon} comes from pigs and is cut into thin, salty slices.|Steak Mushrooms | We fried some {bacon} and eggs for breakfast.|buffet barbecue | The B in a BLT sandwich stands for {bacon}, with lettuce and tomato.|steak sausage",
      "steak mushroom",
    ),
    word(
      "ham hams",
      "meat from a pig's leg, salted or smoked, often eaten cold",
      "火腿",
      "{Ham} is meat from a pig's leg, usually eaten cold in slices.|Steak Bacon | At Christmas we cook a big {ham}, a whole leg of pork.|mushroom buffet | Spanish {ham} is dried for months and cut very thin.",
      "steak mushroom",
    ),
    word(
      "sausage sausages",
      "meat cut very small and put into a long thin skin",
      "香肠",
      "A hot dog is a {sausage} in a long bread roll.|steak mushroom | Meat for {sausages} is cut very small and put into a long thin skin.|steaks mushrooms | We cooked {sausages} on sticks over the fire.|buffets barbecues",
      "steak mushroom",
    ),
    word(
      "steak steaks",
      "a thick flat piece of beef or fish",
      "牛排；鱼排",
      "How would you like your {steak}: well done, or a little red inside?|sausage bacon | A {steak} is a thick piece of beef that you cook quickly.|sausage ham | He cut his {steak} with a sharp knife.|mushroom buffet",
      "sausage mushroom",
    ),
    word(
      "mushroom mushrooms",
      "a plant with a round top and no leaves; many kinds can be eaten, some are poisonous",
      "蘑菇",
      "Some wild {mushrooms} are poisonous, so don't pick them.|sausages hams | {Mushrooms} grow in dark, wet places in the forest.|Sausages Steaks | I'd like a pizza with {mushrooms} and cheese, and no meat.|sausages bacon",
      "sausage steak",
    ),
    word(
      "roast roasts roasted roasting",
      "to cook meat or vegetables in an oven or over a fire; cooked this way",
      "烤；烤制的",
      "We {roasted} a chicken in the oven for two hours.|boiled fried | Beijing is famous for its {roast} duck.|toast buffet | They {roast} coffee beans to give them their rich taste.|boil wash",
      "boil fry",
    ),
    word(
      "toast toasts",
      "bread made brown and crisp by heat; drinking together to wish someone well",
      "吐司；祝酒",
      "I have {toast} with butter for breakfast.|roast steak | Let's drink a {toast} to the happy couple!|roast buffet | Spread some jam on the warm slices of {toast}.|bacon ham",
      "roast steak",
    ),
    word(
      "barbecue barbecues",
      "a meal cooked outside over a fire; the metal frame used for it",
      "烧烤；烤架",
      "We cooked sausages on the {barbecue} outside.|buffet toast | In summer, many families have a {barbecue} in the park, cooking meat over a fire.|buffet toast | Light the {barbecue} an hour before the food goes on.|buffet mushroom",
      "buffet toast",
    ),
    word(
      "buffet buffets",
      "a meal where food is put on a table and people serve themselves",
      "自助餐",
      "The hotel has a breakfast {buffet}: take whatever you like.|barbecue toast | At the {buffet}, you pay once and eat as much as you want.|barbecue sausage | Plates are at the start of the {buffet}, next to the salads.|barbecue toast",
      "barbecue toast",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Bacon* is thin slices of pig meat, *ham* comes from a pig's leg, *steak* is a thick piece of beef and a *sausage* is meat in a long skin. A *mushroom* is not meat at all.",
        "*bacon* 是薄片猪肉，*ham* 来自猪腿，*steak* 是厚牛肉块，*sausage* 是灌进肠衣的肉。*mushroom* 根本不是肉。",
      ),
      meaning: t(
        "To *roast* is to cook meat in an oven or over a fire, but *toast* is bread made brown, and a *toast* is also a drink to wish someone well. A *barbecue* is cooked outside, and at a *buffet* you serve yourself.",
        "*roast* 是在烤箱或火上烤肉，*toast* 是烤面包片，也指祝酒。*barbecue* 在户外烤，*buffet* 是自己取餐。",
      ),
      spell: t(
        "*Steak* sounds like *stake*, *buffet* has a silent t, and *barbecue* is often written *BBQ*.",
        "*steak* 和 *stake* 同音，*buffet* 的 t 不发音，*barbecue* 常写作 *BBQ*。",
      ),
    },
    notes: `
      bacon|pigs and thin slices;eggs for breakfast;a BLT sandwich|bacon is thin salty slices of pig meat; steak is a thick piece of beef|bacon 是培根；steak 是牛排|steak/Steak=steak is a thick piece of beef, not thin slices from pigs, and it doesn't start with B=steak 是牛排;mushroom/Mushrooms=mushrooms grow in the ground and are not meat=mushroom 是蘑菇;buffet=a buffet is a meal where you serve yourself, and you can't fry it=buffet 是自助餐;barbecue=a barbecue is a meal cooked outside, not something fried with eggs=barbecue 是烧烤;sausage=*sausage* starts with S, not B=sausage 以 S 开头|eggs and bacon · a slice of bacon|*bacon* is said BAY · kun|*bacon* 读 BAY · kun
      ham|a pig's leg eaten cold;a whole leg at Christmas;Spanish and dried|ham is meat from a pig's leg; bacon is thin slices from a pig's side or back|ham 是火腿；bacon 是培根|Steak/steak=steak is beef from a cow, not from a pig's leg=steak 是牛排;Bacon=bacon is thin slices from a pig's side, not a whole leg=bacon 不是整条腿;mushroom=a mushroom is not meat=mushroom 是蘑菇;buffet=a buffet is a kind of meal, not a leg of pork=buffet 是自助餐|a ham sandwich · a slice of ham|*ham* rhymes with *jam*|*ham* 和 *jam* 押韵
      sausage|a hot dog;meat in a long thin skin;cooking on sticks over the fire|a sausage is small pieces of meat in a long thin skin; a steak is one thick piece of beef|sausage 是香肠；steak 是牛排|steak/steaks=a steak is one thick piece of beef, not meat in a long skin=steak 是一整块牛肉;mushroom/mushrooms=mushrooms are not meat=mushroom 是蘑菇;buffets=a buffet is a meal, not something on a stick=buffet 是自助餐;barbecues=a barbecue is the meal or the grill, not food on a stick=barbecue 是烧烤|a hot dog sausage · sausages and eggs|*sausage* is said SOS · ij|*sausage* 读 SOS · ij
      steak|well done or a little red inside;a thick piece of beef;cutting with a sharp knife|a steak is a thick piece of beef; a sausage is meat in a long thin skin|steak 是牛排；sausage 是香肠|sausage=a sausage is long and thin, and it isn't cooked a little red inside=sausage 是香肠;bacon=bacon is thin slices of pig meat, not cooked a little red inside=bacon 是培根;ham=ham is pig meat, not beef=ham 是火腿;mushroom=a mushroom is not meat or a thick piece of beef=mushroom 是蘑菇;buffet=you can't cut a buffet with a knife=buffet 是自助餐|a steak dinner · well-done steak|*steak* has ea said like *ay*: it sounds like *stake*|*steak* 的 ea 读 ay
      mushroom|poisonous wild ones;dark, wet forests;a pizza with no meat|a mushroom is a plant with a round top that you can eat; a sausage is meat|mushroom 是蘑菇；sausage 是香肠|sausage/sausages/Sausages=sausages are meat, and they don't grow in forests=sausage 是香肠，是肉;steak/Steaks=steak is beef, and it doesn't grow=steak 是牛排;hams=ham is pig meat, not a wild plant=ham 是火腿;bacon=bacon is meat, but the pizza has no meat=bacon 是肉|wild mushrooms · mushroom soup|*mushroom* is *mush* + *room*|*mushroom* 是 *mush* 加 *room*
      roast|a chicken for two hours in the oven;Beijing's duck;coffee beans|to roast is to cook in an oven or over a fire with dry heat; to boil is to cook in hot water|roast 是烤；boil 是煮|boiled/boil=boiling cooks food in water in a pot, not in an oven=boil 是用水煮;fried/fry=frying uses oil in a pan, not two hours in an oven=fry 是用油煎炸;toast=toast is bread made brown, and we say *roast duck*=toast 用于面包;buffet=a buffet is a meal, not a way of cooking duck=buffet 是自助餐;wash=washing coffee beans doesn't give them their rich taste=wash 是洗|roast duck · roast chicken|*roast* rhymes with *toast* and *coast*|*roast* 和 *toast*、*coast* 押韵
      toast|butter for breakfast;the happy couple;slices with jam|toast is bread made brown by heat, and a toast is also drinking to wish people well; to roast is to cook meat in an oven|toast 是吐司、祝酒；roast 是烤肉|roast=*roast* is used for meat and vegetables, not bread with butter, and you don't drink a roast=roast 用于肉类;steak=steak is beef, not something you eat with butter at breakfast=steak 是牛排;buffet=you don't drink a buffet to a couple=buffet 是自助餐;bacon=bacon is pig meat, not bread you spread jam on=bacon 是培根;ham=ham is pig meat, and you don't spread jam on it=ham 是火腿|a slice of toast · drink a toast to|*toast* rhymes with *roast*|*toast* 和 *roast* 押韵
      barbecue|sausages outside;cooking meat over a fire in the park;lighting it|a barbecue is a meal cooked outside over a fire, or the frame for it; a buffet is a meal where you serve yourself|barbecue 是烧烤；buffet 是自助餐|buffet=a buffet is food set out for people to serve themselves, not a fire you light=buffet 是自助餐;toast=toast is bread, and you don't cook sausages on it=toast 是吐司;mushroom=you don't light a mushroom=mushroom 是蘑菇|have a barbecue · barbecue sauce|*barbecue* is often written *BBQ*|*barbecue* 常缩写为 *BBQ*
      buffet|taking whatever you like at a hotel;paying once and eating as much as you want;plates next to the salads|a buffet is a meal where people serve themselves from a table; a barbecue is a meal cooked over a fire outside|buffet 是自助餐；barbecue 是烧烤|barbecue=a barbecue is cooked outside over a fire, not a hotel breakfast table=barbecue 是烧烤;toast=toast is bread, and you don't pay once for all the toast you want=toast 是吐司;sausage=a sausage is one kind of meat, not a whole meal=sausage 是香肠|a breakfast buffet · a buffet dinner|*buffet* ends in a silent t: BUF · ay|*buffet* 的 t 不发音
    `,
  },
});

const shops = vocabularyTopic({
  id: "b2-words-kitchens-canteens-and-shops",
  title: t("Kitchens, Canteens and Shops", "厨房、食堂和商店"),
  summary: t(
    "Kettles, teapots and saucers; cafeterias, canteens and pubs; groceries, butchers and herbs.",
    "水壶、茶壶和茶碟；自助餐厅、食堂和酒馆；杂货、肉店和香草。",
  ),
  intro: t(
    "At home I fill the **kettle**, warm the **teapot** and put each cup on a **saucer**. At school we eat in the **canteen**. On Saturdays we buy **groceries**, meat from the **butcher** and fresh **herbs** from the market. These words help you talk about kitchens, places to eat and shops.",
    "在家我灌满 **kettle**（水壶），温好 **teapot**（茶壶），把每只杯子放在 **saucer**（茶碟）上。在学校我们在 **canteen**（食堂）吃饭。周六我们买 **groceries**（杂货），在 **butcher**（肉店）买肉，在市场买新鲜 **herbs**（香草）。这些词帮你谈论厨房、吃饭的地方和商店。",
  ),
  prerequisites: ["b2-words-meat-and-meals"],
  words: [
    word(
      "kettle kettles",
      "a pot with a handle for boiling water",
      "烧水壶",
      "Put the {kettle} on, and I'll make some tea.|saucer canteen | The {kettle} is boiling: I can hear it whistle.|teapot saucer | Fill the {kettle} with water and switch it on.|saucer herb",
      "teapot saucer",
    ),
    word(
      "teapot teapots",
      "a pot with a handle, used for making and pouring tea",
      "茶壶",
      "Pour hot water into the {teapot} and add the tea leaves.|saucer kettle | She poured tea from a white {teapot} into four cups.|saucer canteen | A small Chinese {teapot} holds just enough tea for two cups.|kettle saucer",
      "kettle saucer",
    ),
    word(
      "saucer saucers",
      "a small round plate that a cup stands on",
      "茶碟",
      "She put the cup back on its {saucer}.|kettle teapot | We bought six cups and {saucers} with flowers on them.|kettles teapots | A flying {saucer} is a round, flat spaceship in stories.|kettle teapot",
      "kettle teapot",
    ),
    word(
      "cafeteria cafeterias",
      "a restaurant where you carry your own food on a tray, often in a school or an office",
      "自助餐厅",
      "We take a tray and choose our lunch in the school {cafeteria}.|butcher pub | The office {cafeteria} serves cheap hot meals.|butcher grocery | In a {cafeteria}, you carry your own food to the table.|butcher grocery",
      "butcher grocery",
    ),
    word(
      "canteen canteens",
      "a place in a school, a factory or an office where people eat meals; a small water bottle",
      "食堂；水壶",
      "Our school {canteen} serves rice, vegetables and soup every day.|butcher pub | The workers eat lunch together in the factory {canteen}.|grocery butcher | A {canteen} is also a small bottle for water that soldiers carry.|pub grocery",
      "butcher grocery",
    ),
    word(
      "grocery groceries",
      "groceries: food and things for the home that you buy; a grocery: a shop that sells them",
      "食品杂货；杂货店",
      "Can you help me carry the {groceries} in from the car?|butchers canteens | The {grocery} on the corner sells fruit, milk and bread.|canteen butcher | I do the {grocery} shopping every Saturday.|canteen pub",
      "canteen butcher",
    ),
    word(
      "butcher butchers",
      "a person or a shop that sells meat",
      "卖肉的人；肉店",
      "I bought some chicken and beef at the {butcher}'s.|canteen pub | The {butcher} cut the meat into thin slices for us.|grocery canteen | Our local {butcher} sells fresh sausages he makes himself.|canteen pub",
      "grocery canteen",
    ),
    word(
      "pub pubs",
      "a place in Britain where adults go to drink and meet friends",
      "酒馆",
      "In Britain, many people meet friends at the {pub} after work.|canteen butcher | The old {pub} in the village has served beer for 300 years.|canteen butcher | Let's meet at the {pub} for a drink after the football match.",
      "canteen butcher",
    ),
    word(
      "herb herbs",
      "a plant whose leaves are used in cooking or medicine",
      "香草；草药",
      "Add some fresh {herbs} to the soup to give it more taste.|saucers kettles | Chinese medicine uses many {herbs}, roots and flowers.|saucers kettles | She grows {herbs} in small pots by the kitchen window.|saucers butchers",
      "saucer kettle",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *kettle* boils water, a *teapot* holds tea and a *saucer* holds a cup. A *butcher* sells meat, and a *grocery* sells food to take home.",
        "*kettle* 烧水，*teapot* 装茶，*saucer* 托杯子。*butcher* 卖肉，*grocery* 卖带回家的食品。",
      ),
      meaning: t(
        "A *canteen* is where people eat at school or work, and a *cafeteria* is a restaurant where you carry your own tray. A *pub* is a place in Britain where adults drink. A *herb* is a plant used in cooking or medicine.",
        "*canteen* 是学校或单位的食堂，*cafeteria* 是自己端盘子的餐厅。*pub* 是英国成人喝酒的地方。*herb* 是用于烹饪或药用的植物。",
      ),
      spell: t(
        "*Kettle* has a double t, *canteen* a double e, and *grocery* has c said like s.",
        "*kettle* 有两个 t，*canteen* 有两个 e，*grocery* 的 c 读 s。",
      ),
    },
    notes: `
      kettle|putting it on for tea;boiling and whistling;filling it and switching it on|a kettle boils water; a teapot holds tea while it is made|kettle 是烧水壶；teapot 是茶壶|saucer=a saucer is a small plate under a cup, and it can't boil water=saucer 是茶碟;canteen=a canteen is a place to eat, not something you put on=canteen 是食堂;teapot=a teapot holds tea, but it doesn't boil water=teapot 不烧水;herb=a herb is a plant, and you don't switch it on=herb 是香草|boil the kettle · put the kettle on|*kettle* has a double t and ends in -le|*kettle* 有两个 t，以 -le 结尾
      teapot|hot water and tea leaves;pouring into four cups;enough for two cups|a teapot holds tea while it is made and pours it; a kettle boils water|teapot 是茶壶；kettle 是烧水壶|kettle=a kettle boils water, and you don't put tea leaves in it=kettle 只烧水;saucer=a saucer is a small flat plate, and it can't hold tea to pour=saucer 是茶碟;canteen=a canteen is a place, not something tea is poured from=canteen 是食堂|a pot of tea · a white teapot|*teapot* is *tea* + *pot*|*teapot* 是 *tea* 加 *pot*
      saucer|a cup put back;six cups with flowers;a flying one in stories|a saucer is a small plate a cup stands on; a teapot holds tea|saucer 是茶碟；teapot 是茶壶|kettle/kettles=a kettle boils water, and it isn't round and flat=kettle 是水壶;teapot/teapots=a teapot is not flat, and a cup doesn't stand on it=teapot 不是平的|a cup and saucer · a flying saucer|*saucer* is *sauce* + -r: SAW · ser|*saucer* 是 *sauce* 加 r
      cafeteria|lunch on a tray at school;cheap hot meals at the office;carrying your own food|a cafeteria is a place where you take your own food on a tray; a butcher sells raw meat|cafeteria 是自助餐厅；butcher 是肉店|butcher=a butcher sells raw meat to cook at home, not hot lunches on a tray=butcher 是卖肉的;pub=a pub is a place mainly for drinks for adults, not a school lunch room=pub 是酒馆;grocery=a grocery sells food to take home, not hot meals=grocery 是食品杂货店|the school cafeteria · eat in the cafeteria|*cafeteria* comes from Spanish: ca · fe · TEER · i · a|*cafeteria* 来自西班牙语
      canteen|rice and soup at school;lunch in a factory;a soldier's water bottle|a canteen is where people eat at a school or workplace, or a soldier's water bottle; a grocery sells food to take home|canteen 是食堂、水壶；grocery 是食品店|butcher=a butcher sells meat, and workers don't eat lunch there=butcher 是肉店;pub=a pub sells drinks to adults, and schools don't have one=pub 是酒馆;grocery=a grocery is a shop, not a bottle soldiers carry or a place to eat lunch=grocery 是食品店|the school canteen · eat in the canteen|*canteen* has a double e: can · TEEN|*canteen* 有两个 e
      grocery|carrying bags from the car;fruit, milk and bread on the corner;shopping every Saturday|groceries are food and things for the home that you buy; a canteen is a place to eat|grocery 是食品杂货；canteen 是食堂|butchers=a butcher sells meat, and you don't carry butchers from a car=butcher 是肉店或卖肉的人;canteens=canteens are places to eat, not bags you carry=canteen 是食堂;canteen=a canteen serves meals, not milk and bread to take home=canteen 不卖杂货;butcher=a butcher sells meat, not fruit and milk=butcher 只卖肉;pub=a pub sells drinks, and *pub shopping* is not a thing=pub 是酒馆|grocery shopping · a grocery store|*grocery* has c said like s: GROW · ser · y|*grocery* 的 c 读 s
      butcher|chicken and beef;cutting meat into slices;fresh sausages he makes|a butcher is a person or shop that sells meat; a grocery sells many kinds of food|butcher 是肉店、卖肉的人；grocery 是食品店|canteen=a canteen is a place to eat, not a shop that sells raw meat=canteen 是食堂;pub=a pub sells drinks, not raw meat=pub 是酒馆;grocery=a grocery is a shop, and a shop can't cut meat or make sausages himself=grocery 是商店，不是人|the butcher's · a butcher's shop|*butcher* has u said as in *put*: BUTCH · er|*butcher* 的 u 读音同 *put*
      pub|meeting friends after work in Britain;beer for 300 years;a drink after the match|a pub is a place where adults drink and meet in Britain; a canteen is where people eat at school or work|pub 是酒馆；canteen 是食堂|canteen=a canteen serves meals at a school or workplace, not beer for adults=canteen 是食堂;butcher=a butcher sells meat, not drinks=butcher 卖肉|go to the pub · the local pub|*pub* is short for *public house*|*pub* 是 *public house* 的缩写
      herb|fresh in soup;Chinese medicine;small pots by the window|a herb is a plant used in cooking or medicine; a saucer is a small plate|herb 是香草、草药；saucer 是茶碟|saucer/saucers=saucers are plates, and you don't add them to soup or medicine=saucer 是茶碟;kettle/kettles=kettles are pots for water, not plants=kettle 是水壶;butchers=butchers sell meat, and they don't grow in pots=butcher 是卖肉的|fresh herbs · Chinese herbs|*herb* is said with an h in Britain and often without in America|*herb* 的 h 在美式英语中常不发音
    `,
  },
});

const house = vocabularyTopic({
  id: "b2-words-around-the-house",
  title: t("Around the House", "家居"),
  summary: t(
    "Blankets, carpets and curtains; ceilings and furniture; vases, cottages, washrooms and basins.",
    "毯子、地毯和窗帘；天花板和家具；花瓶、村舍、洗手间和盆。",
  ),
  intro: t(
    "We rented an old stone **cottage** for the holiday. The **ceilings** were low, there was a thick **carpet** on the floor, heavy **curtains** at the windows and a **vase** of flowers on the table. The **furniture** was old but comfortable. These words help you talk about a house and what is in it.",
    "假期我们租了一间旧石头 **cottage**（小屋）。**ceilings**（天花板）很低，地上铺着厚 **carpet**（地毯），窗上挂着厚 **curtains**（窗帘），桌上有一 **vase**（瓶）花。**furniture**（家具）旧但舒服。这些词帮你谈论房子和屋里的东西。",
  ),
  prerequisites: ["b2-words-materials-2"],
  words: [
    word(
      "blanket blankets",
      "a thick cover for a bed that keeps you warm",
      "毯子",
      "It's cold tonight: put another {blanket} on the bed.|carpet curtain | The baby is wrapped in a soft {blanket}.|ceiling vase | We sat on a {blanket} on the grass and had a picnic.|ceiling vase",
      "carpet curtain",
    ),
    word(
      "carpet carpets",
      "a thick cloth that covers a floor",
      "地毯",
      "Take off your shoes so you don't make the {carpet} dirty. | The living room has a soft red {carpet} on the floor. | Film stars walk on the red {carpet}.",
      "ceiling curtain",
    ),
    word(
      "ceiling ceilings",
      "the top inside surface of a room",
      "天花板",
      "A lamp hangs from the {ceiling}. | The room is so tall that I can't touch the {ceiling}. | There's a spider on the {ceiling} above my bed!",
      "carpet floor",
    ),
    word(
      "curtain curtains",
      "a piece of cloth that hangs across a window or a stage",
      "窗帘；幕布",
      "Close the {curtains}: the sun is too bright.|carpets ceilings | At the end of the play, the {curtain} came down.|ceiling carpet | She opened the {curtains} and looked out of the window.|carpets blankets",
      "carpet blanket",
    ),
    word(
      "furniture",
      "chairs, tables, beds and other things in a room; it has no plural",
      "家具",
      "We bought new {furniture} for the living room: a sofa and two chairs.|blanket ceiling | Our flat is empty: we have no {furniture} yet, not even a bed.|carpet vase | Wooden {furniture} like this table can last for a hundred years.|blanket curtain",
      "carpet vase",
    ),
    word(
      "vase vases",
      "a container for flowers",
      "花瓶",
      "Put the flowers in a {vase} with some water.|ceiling carpet | She broke a valuable old Chinese {vase}.|ceiling curtain | There's a {vase} of roses on the table.|ceiling carpet",
      "ceiling carpet",
    ),
    word(
      "cottage cottages",
      "a small house, especially in the country",
      "小屋；村舍",
      "They live in a little {cottage} by the sea with a garden of roses.|ceiling canteen | We rented a {cottage} in the mountains for the holiday.|canteen vase | The old stone {cottage} has only two rooms.|ceiling carpet",
      "canteen ceiling",
    ),
    word(
      "washroom washrooms",
      "a room with a toilet and a basin, especially in a public building",
      "洗手间",
      "Excuse me, where is the {washroom}? | Please wash your hands in the {washroom} before lunch.|ceiling cottage | The {washrooms} are at the end of the hall, next to the lift.|ceilings vases",
      "ceiling vase",
    ),
    word(
      "basin basins",
      "a bowl or a sink for washing; a large area of low land",
      "盆；洗脸池；盆地",
      "Fill the {basin} with warm water and wash your face.|ceiling vase | The Sichuan {Basin} is surrounded by high mountains.|Ceiling Cottage | Wash your hands in the {basin} in the washroom.|vase cottage",
      "vase ceiling",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *carpet* covers the floor and the *ceiling* is above you. *Curtains* hang at windows, and *blankets* go on beds. Look for *floor*, *window*, *bed* or *flowers*.",
        "*carpet* 铺在地上，*ceiling* 在头顶。*curtains* 挂在窗前，*blankets* 盖在床上。找 *floor*、*window*、*bed* 或 *flowers*。",
      ),
      meaning: t(
        "*Furniture* is chairs, tables and beds, and it has no plural. A *cottage* is a small house in the country, a *washroom* has a toilet and a basin, and a *basin* is a bowl for washing or low land like the Sichuan Basin.",
        "*furniture* 指桌椅床等家具，没有复数。*cottage* 是乡间小屋，*washroom* 有马桶和洗手池，*basin* 是盆，也指四川盆地这样的低地。",
      ),
      spell: t(
        "*Ceiling* has ei after c, *curtain* ends in -ain said tin, and *furniture* is never *furnitures*.",
        "*ceiling* 的 ei 在 c 后，*curtain* 结尾读 tin，*furniture* 不能说 *furnitures*。",
      ),
    },
    notes: `
      blanket|cold on the bed;a baby wrapped up;a picnic on the grass|a blanket is a thick cover that keeps you warm; a carpet covers a floor|blanket 是毯子；carpet 是地毯|carpet=a carpet covers a floor, and you don't put it on a bed=carpet 铺在地上;curtain=a curtain hangs at a window, not on a bed=curtain 是窗帘;ceiling=a ceiling is the top of a room, and you can't wrap a baby in it=ceiling 是天花板;vase=a vase holds flowers, and you can't sit on one=vase 是花瓶|a warm blanket · a blanket of snow|*blanket* is *blank* + -et|*blanket* 是 *blank* 加 -et
      carpet|shoes and dirt;soft and red on the floor;film stars|a carpet covers a floor; a ceiling is the top of a room|carpet 是地毯；ceiling 是天花板|ceiling=a ceiling is above you, so shoes don't make it dirty, and you can't walk on it=ceiling 是天花板;curtain=a curtain hangs at a window, not on the floor=curtain 挂在窗前|a red carpet · a carpet on the floor|*carpet* is said CAR · pit|*carpet* 读 CAR · pit
      ceiling|a lamp hanging;too tall to touch;a spider above the bed|the ceiling is the top of a room; the floor is the bottom|ceiling 是天花板；floor 是地板|carpet=a carpet is on the floor, so a lamp can't hang from it, and you can touch it easily=carpet 在地上;floor=the floor is under your feet, not above your bed=floor 是地板|on the ceiling · a high ceiling|*ceiling* has ei after c, and c said like s|*ceiling* 的 c 读 s，ei 在 c 后
      curtain|bright sun;the end of a play;looking out of the window|a curtain is cloth hanging across a window or a stage; a carpet covers a floor|curtain 是窗帘、幕布；carpet 是地毯|carpets/carpet=a carpet is on the floor, and you can't close it against the sun=carpet 在地上;ceilings/ceiling=a ceiling is the top of a room, and it doesn't come down at the end of a play=ceiling 是天花板;blankets/blanket=blankets go on beds, not across windows=blanket 是毯子|close the curtains · the curtain falls|*curtain* ends in -ain, said tin: CUR · tin|*curtain* 结尾读 tin
      furniture|a sofa and two chairs;not even a bed;a wooden table|furniture is chairs, tables, beds and things like them, and it is not countable; a vase is one thing that holds flowers|furniture 指家具，不可数；vase 是花瓶|blanket=a blanket is a cover for a bed, not a sofa and chairs=blanket 是毯子;ceiling=a ceiling is part of the room, not something you buy=ceiling 是天花板;carpet=a carpet covers a floor, but a bed is not a carpet=carpet 是地毯;vase=a vase holds flowers, but a bed is not a vase=vase 是花瓶;curtain=a curtain is cloth, not a wooden table=curtain 是窗帘|a piece of furniture · new furniture|*furniture* has no plural: never *furnitures*|*furniture* 没有复数形式
      vase|flowers and water;a valuable old Chinese one;roses on the table|a vase is a container for flowers; a carpet covers a floor|vase 是花瓶；carpet 是地毯|ceiling=a ceiling is the top of a room, and you can't put flowers in it=ceiling 是天花板;carpet=a carpet can't hold water or stand on a table=carpet 是地毯;curtain=a curtain is cloth, and it doesn't break=curtain 是窗帘|a vase of flowers · a Chinese vase|*vase* is said VAHZ in Britain and VAYS in America|*vase* 英式读 VAHZ，美式读 VAYS
      cottage|a little home by the sea;a holiday in the mountains;two rooms of stone|a cottage is a small house in the country; a canteen is a place to eat at school or work|cottage 是小屋；canteen 是食堂|ceiling=a ceiling is part of a room, and you can't live in one=ceiling 是天花板;canteen=a canteen is a place to eat, not a home you rent for a holiday=canteen 是食堂;vase=a vase holds flowers, and you can't rent it for a holiday=vase 是花瓶;carpet=a carpet covers a floor, and it has no rooms=carpet 是地毯|a country cottage · a holiday cottage|*cottage* ends in -age, said ij: COT · ij|*cottage* 结尾读 ij
      washroom|asking where it is;washing hands before lunch;at the end of the hall|a washroom is a room with a toilet and a basin; a ceiling is the top of a room|washroom 是洗手间；ceiling 是天花板|ceiling/ceilings=a ceiling is the top of a room, and you can't go into it=ceiling 是天花板;vase/vases=a vase holds flowers, and you can't wash your hands in it=vase 是花瓶;cottage=a cottage is a whole house in the country, not a room in a school=cottage 是村舍|go to the washroom · the men's washroom|*washroom* is *wash* + *room*|*washroom* 是 *wash* 加 *room*
      basin|warm water for your face;Sichuan surrounded by mountains;washing hands in the washroom|a basin is a bowl or sink for washing, or a low area of land; a vase holds flowers|basin 是盆、盆地；vase 是花瓶|ceiling/Ceiling=a ceiling is the top of a room, not something you fill with water or low land=ceiling 是天花板;vase=a vase is tall and holds flowers, not a sink to wash your hands=vase 是花瓶;Cottage/cottage=a cottage is a small house, not a large area of low land=cottage 是小屋|a wash basin · the Sichuan Basin|*basin* is said BAY · sin|*basin* 读 BAY · sin
    `,
  },
});

const sewing = vocabularyTopic({
  id: "b2-words-sewing-and-mending",
  title: t("Sewing and Mending", "缝补和整理"),
  summary: t(
    "Needles, cloth and string; sewing and tailors; collars and handkerchiefs; folding and polishing.",
    "针、布和绳；缝和裁缝；衣领和手帕；折叠和擦亮。",
  ),
  intro: t(
    "My grandmother was a **tailor**. With a **needle** and a piece of **cloth** she could **sew** a shirt in a day, **collar** and all. She **folded** every **handkerchief** neatly and **polished** her shoes every morning. These words help you talk about making and looking after things.",
    "我奶奶是 **tailor**（裁缝）。一根 **needle**（针）、一块 **cloth**（布），她一天就能 **sew**（缝）好一件衬衫，连 **collar**（衣领）都做好。她把每块 **handkerchief**（手帕）都 **folded**（叠）得整整齐齐，每天早上 **polished**（擦亮）皮鞋。这些词帮你谈论制作和照料东西。",
  ),
  prerequisites: ["b2-words-around-the-house"],
  words: [
    word(
      "needle needles",
      "a thin pointed piece of metal with a hole, used for sewing; a thin pointed thing like it",
      "针",
      "You need a {needle} and thread to sew on a button.|collar fold | The nurse put a {needle} into my arm.|collar handkerchief | The {needle} of a compass points north.|collar handkerchief",
      "collar handkerchief",
    ),
    word(
      "sew sews sewed sewn sewing",
      "to join cloth with a needle and thread",
      "缝",
      "Can you {sew} this button back on my shirt?|fold polish | My grandmother {sewed} all her children's clothes by hand.|folded polished | She is learning to {sew} on a machine.|fold polish",
      "fold polish",
    ),
    word(
      "tailor tailors",
      "a person who makes or changes clothes, especially suits",
      "裁缝",
      "The {tailor} made a suit that fits him perfectly.|butcher collar | Take the trousers to a {tailor} to make them shorter.|butcher pub | A {tailor} measures you before making a suit.|butcher collar",
      "butcher collar",
    ),
    word(
      "cloth cloths",
      "material made from cotton, wool, silk and so on; a piece of it for cleaning",
      "布；抹布",
      "This shirt is made of soft cotton {cloth}.|needle collar | Clean the table with a wet {cloth}.|needle string | Mum bought three meters of {cloth} to make curtains.|needle collar",
      "needle collar",
    ),
    word(
      "collar collars",
      "the part of a shirt or coat that goes around the neck; a band around a dog's neck",
      "衣领；项圈",
      "The dog has a red {collar} with its name on it.|needle tailor | He turned up the {collar} of his coat against the cold wind.|needle tailor | Undo the top button of your {collar} if it's too tight.|needle tailor",
      "needle tailor",
    ),
    word(
      "handkerchief handkerchiefs",
      "a small square of cloth for your nose or eyes",
      "手帕",
      "He took out a {handkerchief} and blew his nose.|collar needle | She wiped her tears with a white {handkerchief}.|collar needle | Grandpa always keeps a {handkerchief} in his pocket.|kettle collar",
      "needle collar",
    ),
    word(
      "string strings",
      "thin rope; one of the tight wires of a guitar or a violin",
      "细绳；弦",
      "Tie the box with a piece of {string}.|needle collar | A guitar has six {strings}.|needles collars | The kite flew high on a long {string}.|needle collar",
      "needle collar",
    ),
    word(
      "fold folds folded folding",
      "to bend paper or cloth so that one part lies on another",
      "折叠",
      "{Fold} the paper in half to make a card.|Sew Polish | She {folded} her arms and waited.|sewed polished | Origami is the art of {folding} paper into animals.|sewing polishing",
      "sew polish",
    ),
    word(
      "polish polishes polished polishing",
      "to rub something to make it shine; a cream used for this",
      "擦亮；上光剂",
      "He {polished} his shoes until they shone.|folded sewed | {Polish} the silver spoons with a soft cloth.|Fold Sew | Shoe {polish} makes old shoes look new.|string needle",
      "fold sew",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *sew* is to join cloth with a needle, to *fold* is to bend it over, and to *polish* is to make something shine. A *tailor* makes clothes.",
        "*sew* 是用针缝，*fold* 是折叠，*polish* 是擦亮。*tailor* 是做衣服的人。",
      ),
      meaning: t(
        "A *needle* is for sewing, *cloth* is material, and *string* is thin rope or a wire of a guitar. A *collar* goes around the neck, and a *handkerchief* is a small cloth for your nose.",
        "*needle* 用来缝，*cloth* 是布料，*string* 是细绳或吉他的弦。*collar* 围在脖子上，*handkerchief* 是擦鼻子的小方巾。",
      ),
      spell: t(
        "*Sew* sounds like *so*, *handkerchief* has a silent d, and *cloth* is not *clothes*.",
        "*sew* 和 *so* 同音，*handkerchief* 的 d 不发音，*cloth* 不是 *clothes*。",
      ),
    },
    notes: `
      needle|sewing on a button;a nurse and an arm;a compass pointing north|a needle is a thin pointed piece of metal for sewing or injections; a collar is the part of a shirt around the neck|needle 是针；collar 是衣领|collar=a collar goes around your neck, and you can't sew with it=collar 是衣领;fold=to fold is to bend cloth, not a thing you sew with=fold 是折叠;handkerchief=a handkerchief is soft cloth, not something a nurse puts into an arm or that points north=handkerchief 是手帕|a needle and thread · a sewing needle|*needle* has a double e and ends in -le|*needle* 有两个 e，以 -le 结尾
      sew|a button back on;clothes by hand;a machine|to sew is to join cloth with a needle and thread; to fold is to bend it over|sew 是缝；fold 是折叠|fold/folded=folding bends cloth, but it can't put a button back on or make clothes=fold 是折叠;polish/polished=polishing makes things shine, not joins cloth=polish 是擦亮|sew on a button · sew by hand|*sew* sounds like *so*, not like *new*|*sew* 读音同 *so*
      tailor|a suit that fits;trousers made shorter;measuring before making a suit|a tailor makes or changes clothes; a butcher sells meat|tailor 是裁缝；butcher 是卖肉的|butcher=a butcher cuts meat, not cloth for a suit=butcher 是卖肉的;collar=a collar is part of a shirt, not a person who makes suits=collar 是衣领;pub=a pub is a place for drinks, not where trousers are shortened=pub 是酒馆|a tailor-made suit · go to the tailor|*tailor* ends in -or: TAY · lor|*tailor* 以 -or 结尾
      cloth|cotton for a shirt;a wet one for the table;three meters for curtains|cloth is material for making clothes, or a piece for cleaning; a needle is what you sew it with|cloth 是布；needle 是针|needle=a needle is a thin piece of metal, and you can't make a shirt out of it=needle 是针;collar=a collar is one part of a shirt, not what curtains are made from=collar 是衣领;string=string is thin cord, not a wet piece for cleaning=string 是细绳|a piece of cloth · a wet cloth|*cloth* (material) is not *clothes* (things you wear)|*cloth* 是布，*clothes* 是衣服
      collar|a dog's name;a coat against the wind;a top button too tight|a collar goes around the neck of a shirt, coat or dog; a needle is for sewing|collar 是衣领、项圈；needle 是针|needle=a needle is thin metal for sewing, and it can't go around a dog's neck=needle 是针;tailor=a tailor is a person who makes clothes, not part of a coat=tailor 是裁缝|a shirt collar · a dog collar|*collar* has a double l and ends in -ar|*collar* 有两个 l，以 -ar 结尾
      handkerchief|blowing his nose;wiping tears;in grandpa's pocket|a handkerchief is a small cloth for your nose or eyes; a collar is part of a shirt|handkerchief 是手帕；collar 是衣领|collar=a collar is fixed to a shirt, and you don't take it out to blow your nose=collar 是衣领;needle=a needle is sharp metal, and you'd hurt yourself wiping tears with it=needle 是针;kettle=a kettle is too big for a pocket=kettle 是水壶|a white handkerchief · a paper handkerchief|*handkerchief* has a silent d: HANG · ker · chif|*handkerchief* 的 d 不发音
      string|tying a box;a guitar has six;a kite flying high|string is thin rope, or a wire on an instrument; a needle is for sewing|string 是细绳、弦；needle 是针|needle/needles=a needle is short and sharp, and you can't tie a box or fly a kite with it=needle 是针;collar/collars=a collar goes around a neck, not on a guitar=collar 是衣领|a piece of string · guitar strings|*string* has str like *strong*|*string* 以 str 开头，和 *strong* 一样
      fold|paper in half for a card;arms while waiting;origami|to fold is to bend paper or cloth over itself; to sew is to join it with a needle|fold 是折叠；sew 是缝|Sew/sew/sewed/sewing=sewing joins cloth with a needle, and you can't sew your arms or make a card by sewing paper in half=sew 是缝;Polish/polish/polished/polishing=polishing makes something shine, not bends paper into animals=polish 是擦亮|fold in half · fold your arms|*fold* rhymes with *old* and *hold*|*fold* 和 *old*、*hold* 押韵
      polish|shoes that shine;silver spoons with a soft cloth;making old shoes look new|to polish is to rub something to make it shine; to fold is to bend it|polish 是擦亮、上光剂；fold 是折叠|fold/folded/Fold=folding bends things, but shoes and spoons don't shine from it=fold 是折叠;sew/sewed/Sew=sewing joins cloth, not makes spoons shine=sew 是缝;string=string is thin rope, and it can't make shoes look new=string 是细绳;needle=a needle is for sewing, not for making shoes shine=needle 是针|polish your shoes · shoe polish|*polish* (shine) is not *Polish* (from Poland, said POH · lish)|*polish*（擦亮）不同于 *Polish*（波兰的）
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [body, meat, shops, house, sewing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [body, meat, shops, house, sewing].map((v) => v.batch);
