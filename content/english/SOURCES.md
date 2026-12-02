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

Add a row before importing any list. Lists with a non-commercial license, or with none, stay out.
