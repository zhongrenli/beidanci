export type LearningRoute = "YANGYANG" | "TONGTONG";

export type VocabularyType = "word" | "phrase" | "sentence";

export type StarterVocabularyItem = {
  english: string;
  chinese: string;
  type: VocabularyType;
  route: LearningRoute;
  phonetic?: string;
  partOfSpeech?: string;
  exampleSentence?: string;
  imagePath?: string;
};

export type StarterLevel = {
  title: string;
  orderInTheme: number;
  items: StarterVocabularyItem[];
};

export type StarterTheme = {
  route: LearningRoute;
  titleZh: string;
  titleEn: string;
  sortOrder: number;
  levels: StarterLevel[];
};
