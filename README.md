# 贝单词

孩子用的家庭英语学习应用。第一版包含：

- 洋洋：准五年级主题词汇闯关，一关 10 个词。
- 曈曈：幼儿园图片启蒙路线，一关 6 个词。
- 家长后台：查看两个孩子的进度、错词和学习记录。
- 家庭账号：第一版爸爸妈妈共用一个家长登录。
- 自托管部署：Next.js + PostgreSQL + Docker Compose。

## 本地开发

1. 安装依赖：

```bash
npm install
```

2. 准备环境变量：

```bash
cp .env.example .env
```

3. 启动 PostgreSQL。

本机需要提供 `DATABASE_URL` 指向的 PostgreSQL。没有本机数据库时，可以直接用下面的 Docker Compose 方式。

4. 生成 Prisma Client、迁移并写入种子数据：

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
```

5. 启动开发服务：

```bash
npm run dev
```

默认开发账号：

- 邮箱：`parent@example.com`
- 密码：`ChangeMe123!`

生产环境建议在 `.env` 中设置 `DEFAULT_PARENT_EMAIL` 和 `DEFAULT_PARENT_PASSWORD`。种子脚本只会在账号不存在时创建家长账号，不会在每次重启时覆盖已有密码。

## 验证

```bash
bash scripts/deploy-check.sh
```

这个脚本会依次运行 lint、单元测试和生产构建。

## Docker Compose 部署

在服务器上安装 Docker 和 Docker Compose 后：

```bash
docker compose up --build -d
```

应用默认监听 `http://localhost:3000`。可以用 Nginx 或 Caddy 反向代理到域名，并开启 HTTPS。

首次启动时，容器会自动执行：

```bash
npx prisma migrate deploy
npm run prisma:seed
```

## 环境变量

- `DATABASE_URL`：PostgreSQL 连接地址。
- `SESSION_SECRET`：至少 32 位随机字符串，生产环境必须替换。
- `UPLOAD_DIR`：头像和音频等上传文件目录。
- `NEXT_PUBLIC_APP_NAME`：应用名称。
- `DEFAULT_PARENT_EMAIL`：首次初始化的家长邮箱。
- `DEFAULT_PARENT_PASSWORD`：首次初始化的家长密码。
- `RESET_PARENT_PASSWORD`：临时设为 `true` 时，下一次种子脚本会重置家长密码；用完应移除。

## 数据和音频

当前版本先内置小词库，用来跑通完整学习闭环。后续可以继续导入完整 PDF 词库，并批量生成 AI 发音文件。浏览器发音作为兜底。
