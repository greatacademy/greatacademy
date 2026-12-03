/** homeTitles are the home page's title in each language: the name, and what it teaches whom, in the words people search with. */
export const homeTitles = {
  en: "Great Academy: adaptive math, English and Chinese, from first grade to university",
  zh: "Great Academy：数学、英语、语文自适应学习，从小学到大学",
};

/** siteDescriptions say what Great Academy is in a few sentences, in each language: the pages' description by default, and llms.txt's summary. */
export const siteDescriptions = {
  en: "Learn faster and remember what you learn, from first grade to university, for children and adults: on your own, homeschooling or alongside school. Mathematics, English and Chinese, with more subjects on the way. Start where you are, learn in small steps, and review just before you would forget.",
  zh: "学得更快，记得更牢：从小学一年级到大学，孩子和成年人都适用，自学、在家上学或配合学校。数学、英语、语文，更多学科陆续加入。从真实水平开始，小步学习，在快要忘记之前复习。",
};

/** plainText is Markdown as one line of text, for a description. */
export const plainText = (md: string) =>
  md
    .replace(/[*_`#>]/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
