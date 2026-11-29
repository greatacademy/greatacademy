// The words of E4.6's comparison of pronunciation: each read right, in IPA, and with one sound changed, the changes
// learners make, Chinese speakers' among them (think as sink, very as wery, light as right). A route must pass the
// first and fail the second at the checker's low bar.

/** SoundChange is a word, how it is said, and how it is said with one sound changed. */
export interface SoundChange {
  readonly word: string;
  /** right is the word in IPA, as General American says it. */
  readonly right: string;
  /** changed is the word in IPA with one sound changed, added or dropped. */
  readonly changed: string;
}

/** SOUND_CHANGES are the words of the set, one change each. */
export const SOUND_CHANGES: readonly SoundChange[] = [
  // Short and long vowels.
  { word: "ship", right: "ʃɪp", changed: "ʃiːp" },
  { word: "sit", right: "sɪt", changed: "siːt" },
  { word: "live", right: "lɪv", changed: "liːv" },
  { word: "bit", right: "bɪt", changed: "biːt" },
  { word: "fill", right: "fɪl", changed: "fiːl" },
  { word: "sheep", right: "ʃiːp", changed: "ʃɪp" },
  { word: "seat", right: "siːt", changed: "sɪt" },
  { word: "leave", right: "liːv", changed: "lɪv" },
  { word: "speak", right: "spiːk", changed: "spɪk" },
  { word: "full", right: "fʊl", changed: "fuːl" },
  { word: "pull", right: "pʊl", changed: "puːl" },
  { word: "look", right: "lʊk", changed: "luːk" },
  { word: "food", right: "fuːd", changed: "fʊd" },
  { word: "pool", right: "puːl", changed: "pʊl" },
  // Open vowels.
  { word: "bad", right: "bæd", changed: "bɛd" },
  { word: "man", right: "mæn", changed: "mɛn" },
  { word: "cat", right: "kæt", changed: "kɛt" },
  { word: "hat", right: "hæt", changed: "hɛt" },
  { word: "pen", right: "pɛn", changed: "pæn" },
  { word: "bed", right: "bɛd", changed: "bæd" },
  { word: "cup", right: "kʌp", changed: "kæp" },
  { word: "hut", right: "hʌt", changed: "hɑt" },
  { word: "luck", right: "lʌk", changed: "lɑk" },
  { word: "work", right: "wɝk", changed: "wɔk" },
  { word: "girl", right: "ɡɝl", changed: "ɡɛl" },
  { word: "heart", right: "hɑrt", changed: "hɑt" },
  // th.
  { word: "think", right: "θɪŋk", changed: "sɪŋk" },
  { word: "thin", right: "θɪn", changed: "sɪn" },
  { word: "three", right: "θriː", changed: "triː" },
  { word: "mouth", right: "maʊθ", changed: "maʊs" },
  { word: "bath", right: "bæθ", changed: "bæs" },
  { word: "this", right: "ðɪs", changed: "zɪs" },
  { word: "they", right: "ðeɪ", changed: "deɪ" },
  { word: "that", right: "ðæt", changed: "dæt" },
  { word: "sink", right: "sɪŋk", changed: "θɪŋk" },
  // v and w, f and p, b and v.
  { word: "very", right: "ˈvɛri", changed: "ˈwɛri" },
  { word: "vest", right: "vɛst", changed: "wɛst" },
  { word: "van", right: "væn", changed: "wæn" },
  { word: "fan", right: "fæn", changed: "pæn" },
  { word: "fine", right: "faɪn", changed: "paɪn" },
  { word: "coffee", right: "ˈkɔfi", changed: "ˈkɔpi" },
  { word: "berry", right: "ˈbɛri", changed: "ˈvɛri" },
  { word: "boat", right: "boʊt", changed: "voʊt" },
  // l, r and n.
  { word: "light", right: "laɪt", changed: "raɪt" },
  { word: "long", right: "lɔŋ", changed: "rɔŋ" },
  { word: "lock", right: "lɑk", changed: "rɑk" },
  { word: "glass", right: "ɡlæs", changed: "ɡræs" },
  { word: "rice", right: "raɪs", changed: "laɪs" },
  { word: "road", right: "roʊd", changed: "loʊd" },
  { word: "night", right: "naɪt", changed: "laɪt" },
  { word: "nine", right: "naɪn", changed: "laɪn" },
  { word: "rain", right: "reɪn", changed: "reɪŋ" },
  { word: "sun", right: "sʌn", changed: "sʌŋ" },
  // s, sh, ch, j, z and y.
  { word: "sea", right: "siː", changed: "ʃiː" },
  { word: "sip", right: "sɪp", changed: "ʃɪp" },
  { word: "chair", right: "tʃɛr", changed: "ʃɛr" },
  { word: "watch", right: "wɑtʃ", changed: "wɑʃ" },
  { word: "jam", right: "dʒæm", changed: "zæm" },
  { word: "yes", right: "jɛs", changed: "dʒɛs" },
  { word: "zoo", right: "zuː", changed: "suː" },
  { word: "rise", right: "raɪz", changed: "raɪs" },
  { word: "eyes", right: "aɪz", changed: "aɪs" },
  // Final consonants voiced and voiceless, or dropped.
  { word: "bag", right: "bæɡ", changed: "bæk" },
  { word: "dog", right: "dɔɡ", changed: "dɔk" },
  { word: "need", right: "niːd", changed: "niːt" },
  { word: "rope", right: "roʊp", changed: "roʊb" },
  { word: "cap", right: "kæp", changed: "kæb" },
  { word: "desk", right: "dɛsk", changed: "dɛs" },
  { word: "world", right: "wɝld", changed: "wɝd" },
  { word: "hold", right: "hoʊld", changed: "hoʊd" },
];
