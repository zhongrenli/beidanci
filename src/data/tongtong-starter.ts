import type { StarterTheme } from "./types";

export function getTongtongStarterData(): StarterTheme[] {
  return [
    {
      route: "TONGTONG",
      titleZh: "动物",
      titleEn: "Animals",
      sortOrder: 1,
      levels: [
        {
          title: "动物 第 1 关",
          orderInTheme: 1,
          items: [
            item("cat", "猫"),
            item("dog", "狗"),
            item("bird", "鸟"),
            item("fish", "鱼"),
            item("rabbit", "兔子"),
            item("duck", "鸭子")
          ]
        }
      ]
    },
    {
      route: "TONGTONG",
      titleZh: "颜色",
      titleEn: "Colors",
      sortOrder: 2,
      levels: [
        {
          title: "颜色 第 1 关",
          orderInTheme: 1,
          items: [
            item("red", "红色", "/colors/red"),
            item("blue", "蓝色", "/colors/blue"),
            item("yellow", "黄色", "/colors/yellow"),
            item("green", "绿色", "/colors/green"),
            item("black", "黑色", "/colors/black"),
            item("white", "白色", "/colors/white")
          ]
        }
      ]
    }
  ];
}

function item(english: string, chinese: string, imagePath?: string) {
  return {
    english,
    chinese,
    imagePath,
    type: "word" as const,
    route: "TONGTONG" as const
  };
}
