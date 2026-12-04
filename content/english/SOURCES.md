# Sources of English Content

Every sentence, passage and explanation in this package is original. Records here say where word lists and standards came from, so that their licenses can be checked before a release.

| Material | Source | License | Used for |
| :--- | :--- | :--- | :--- |
| Word parts and roots of the first slice | General knowledge of English morphology; lists written by hand | Not applicable | `base-words-and-affixes` through `greek-roots-1` |
| Words of `academic-words-1` | Chosen by hand as common words of school subjects | Not applicable | `academic-words-1` |
| Passages of the reading units | Written for this package from general knowledge of science and history | Not applicable | `water-on-earth`, `how-plants-live`, `life-on-the-nile`, `weather-and-climate`, `the-human-body`, `our-changing-earth` |
| Idioms of `idioms` | Chosen by hand as common idioms of American English | Not applicable | `idioms` |
| Lexicon of the passages | Taken from the passages themselves | Not applicable | `src/reading/lexicon.ts` |
| Word lists of the levels | Ministry of Education of the People's Republic of China: *义务教育英语课程标准（2022年版）*, appendix 3, levels 2 and 3, read from the scan published at moe.gov.cn; *普通高中英语课程标准（2017年版2020年修订）*, appendix 2, from the text of the PDF in the set published at moe.gov.cn | Official documents of a state organ, issued with the Ministry's notices 教材〔2022〕2号 and of June 2020; Article 5 of the Copyright Law of the PRC leaves them outside copyright. The lists are entries only, with no meanings | `src/levels/ministry-words.ts`, to measure and complete the words of A1 to B2 |
| Words of C1 and C2 | Octanove Labs: *Octanove Vocabulary Profile C1/C2*, version 1.0, `data/word-lists/octanove-vocabulary-profile-c1c2-1.0.csv`, from github.com/openlanguageprofiles/olp-en-cefrj, retrieved 4 December 2026 | Creative Commons Attribution-ShareAlike 4.0 International; the file is kept as it came | `scripts/word-candidates.ts`, to propose the words of C1 and C2 |
| Words of B2 beyond the Ministry's lists | *The CEFR-J Wordlist*, version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies, `data/word-lists/cefrj-vocabulary-profile-1.5.csv`, from the same repository, retrieved 4 December 2026 | Free for research and commercial use, provided the dataset is cited as here; copyright Tono Laboratory, TUFS | `scripts/word-candidates.ts`, for C1 |
| Frequency of general words | Browne, C., Culligan, B., and Phillips, J.: *New General Service List* 1.2, `data/word-lists/NGSL_12_stats.csv`, from newgeneralservicelist.com, retrieved 4 December 2026 | Creative Commons Attribution-ShareAlike 4.0 International; the file is kept as it came | `scripts/word-candidates.ts`, to order the words proposed |
| Academic words | Browne, C., Culligan, B., and Phillips, J.: *New Academic Word List* 1.2, `data/word-lists/NAWL_12_stats.csv`, from newgeneralservicelist.com, retrieved 4 December 2026 | Creative Commons Attribution-ShareAlike 4.0 International; the file is kept as it came | `scripts/word-candidates.ts`, for C1 and to order the words proposed |

The lists choose which words a course teaches; the meanings, sentences and questions of each word are written here.

Add a row before importing any list. Lists with a non-commercial license, or with none, stay out.
