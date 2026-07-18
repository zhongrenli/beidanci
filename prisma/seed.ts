import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { getTongtongStarterData } from "../src/data/tongtong-starter";
import { getYangyangStarterData } from "../src/data/yangyang-starter";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("ChangeMe123!", 12);

  await prisma.parentUser.upsert({
    where: { email: "parent@example.com" },
    update: { passwordHash },
    create: {
      email: "parent@example.com",
      passwordHash
    }
  });

  await prisma.childProfile.upsert({
    where: { name: "洋洋" },
    update: {
      gender: "BOY",
      route: "YANGYANG"
    },
    create: {
      name: "洋洋",
      gender: "BOY",
      route: "YANGYANG"
    }
  });

  await prisma.childProfile.upsert({
    where: { name: "曈曈" },
    update: {
      gender: "GIRL",
      route: "TONGTONG"
    },
    create: {
      name: "曈曈",
      gender: "GIRL",
      route: "TONGTONG"
    }
  });

  for (const themeData of [...getYangyangStarterData(), ...getTongtongStarterData()]) {
    const theme = await prisma.theme.upsert({
      where: {
        route_titleEn: {
          route: themeData.route,
          titleEn: themeData.titleEn
        }
      },
      update: {
        titleZh: themeData.titleZh,
        sortOrder: themeData.sortOrder
      },
      create: {
        route: themeData.route,
        titleZh: themeData.titleZh,
        titleEn: themeData.titleEn,
        sortOrder: themeData.sortOrder
      }
    });

    for (const levelData of themeData.levels) {
      const level = await prisma.level.upsert({
        where: {
          themeId_orderInTheme: {
            themeId: theme.id,
            orderInTheme: levelData.orderInTheme
          }
        },
        update: {
          title: levelData.title,
          route: themeData.route
        },
        create: {
          themeId: theme.id,
          route: themeData.route,
          title: levelData.title,
          orderInTheme: levelData.orderInTheme
        }
      });

      for (const item of levelData.items) {
        await prisma.vocabularyItem.upsert({
          where: {
            levelId_english: {
              levelId: level.id,
              english: item.english
            }
          },
          update: {
            chinese: item.chinese,
            phonetic: item.phonetic,
            partOfSpeech: item.partOfSpeech,
            exampleSentence: item.exampleSentence,
            imagePath: item.imagePath,
            type: item.type,
            route: item.route
          },
          create: {
            levelId: level.id,
            route: item.route,
            type: item.type,
            english: item.english,
            chinese: item.chinese,
            phonetic: item.phonetic,
            partOfSpeech: item.partOfSpeech,
            exampleSentence: item.exampleSentence,
            imagePath: item.imagePath
          }
        });
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
