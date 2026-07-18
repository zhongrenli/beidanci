import type { StarterTheme } from "./types";

export function getYangyangStarterData(): StarterTheme[] {
  return [
    {
      route: "YANGYANG",
      titleZh: "人体",
      titleEn: "Body",
      sortOrder: 1,
      levels: [
        {
          title: "人体 第 1 关",
          orderInTheme: 1,
          items: [
            item("foot", "脚", "/fut/", "n.", "This is my foot."),
            item("head", "头", "/hed/", "n.", "This is my head."),
            item("face", "脸", "/feis/", "n.", "This is my face."),
            item("hand", "手", "/haend/", "n.", "This is my hand."),
            item("leg", "腿", "/leg/", "n.", "This is my leg."),
            item("eye", "眼睛", "/ai/", "n.", "This is my eye."),
            item("ear", "耳朵", "/ie(r)/", "n.", "This is my ear."),
            item("nose", "鼻子", "/neuz/", "n.", "This is my nose."),
            item("mouth", "嘴巴", "/mauθ/", "n.", "This is my mouth."),
            item("hair", "头发", "/heə(r)/", "n.", "This is my hair.")
          ]
        }
      ]
    },
    {
      route: "YANGYANG",
      titleZh: "学习用品",
      titleEn: "School Supplies",
      sortOrder: 2,
      levels: [
        {
          title: "学习用品 第 1 关",
          orderInTheme: 1,
          items: [
            item("pencil", "铅笔", "/'pensl/", "n.", "I have a pencil."),
            item("book", "书", "/buk/", "n.", "I have a book."),
            item("eraser", "橡皮", "/i'reizə(r)/", "n.", "I have an eraser."),
            item("notebook", "笔记本", "/'neutbuk/", "n.", "This is my notebook."),
            item("textbook", "教科书", "/'tekstbuk/", "n.", "This is my textbook."),
            item("dictionary", "词典", "/'dikʃənri/", "n.", "I have a dictionary."),
            item("calculator", "计算器", "/'kaelkjuleitə(r)/", "n.", "I have a calculator."),
            item("ruler", "尺子", "/'ru:lə(r)/", "n.", "This is my ruler."),
            item("schoolbag", "书包", "/'sku:lbaeg/", "n.", "This is my schoolbag."),
            item("pen", "钢笔", "/pen/", "n.", "I have a pen.")
          ]
        }
      ]
    }
  ];
}

function item(
  english: string,
  chinese: string,
  phonetic: string,
  partOfSpeech: string,
  exampleSentence: string
) {
  return {
    english,
    chinese,
    phonetic,
    partOfSpeech,
    exampleSentence,
    type: "word" as const,
    route: "YANGYANG" as const
  };
}
