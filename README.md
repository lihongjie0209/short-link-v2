# 短链平台 (Short Link Platform)

基于 Next.js 15 开发的短链生成平台，使用 UUIDv7 + Base62 编码生成短链，数据存储在本地 SQLite 数据库中。

## 功能特性

- ✨ 简洁美观的 Web UI 界面
- 🔗 快速生成短链接
- 📊 点击次数统计
- 💾 SQLite 本地存储
- 🎯 UUIDv7 + Base62 编码算法
- 📱 响应式设计
- ⚡ Next.js 15 App Router

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: SQLite (better-sqlite3)
- **UUID**: uuid v7
- **编码**: Base62 (base-x)

## 安装依赖

```bash
npm install
```

## 运行项目

开发模式：

```bash
npm run dev
```

生产构建：

```bash
npm run build
npm start
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 项目结构

```
short-link-v2/
├── app/
│   ├── [code]/          # 短链重定向页面
│   │   └── page.tsx
│   ├── actions.ts       # Server Actions
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页
├── components/
│   ├── LinkForm.tsx     # 短链生成表单
│   └── LinkList.tsx     # 短链列表
├── lib/
│   ├── database.ts      # 数据库操作
│   └── shortlink.ts     # 短链生成逻辑
├── next.config.ts       # Next.js 配置
├── package.json
├── tailwind.config.ts   # Tailwind 配置
└── tsconfig.json        # TypeScript 配置
```

## 使用说明

1. **生成短链**：在首页输入长链接，点击"生成短链"按钮
2. **复制短链**：生成成功后可一键复制短链
3. **访问短链**：访问生成的短链会自动重定向到原始链接
4. **查看统计**：在首页可以查看所有生成的短链和点击次数

## 短链生成算法

1. 使用 UUIDv7 生成唯一标识符（时间排序）
2. 将 UUID 转换为字节数组
3. 使用 Base62 编码（0-9, A-Z, a-z）
4. 取前 10 个字符作为短码

优势：
- ✅ 全局唯一
- ✅ 时间排序
- ✅ URL 友好
- ✅ 无需数据库自增 ID

## 数据库设计

```sql
CREATE TABLE links (
  id TEXT PRIMARY KEY,           -- UUIDv7
  short_code TEXT UNIQUE NOT NULL,  -- Base62 编码的短码
  original_url TEXT NOT NULL,    -- 原始 URL
  created_at INTEGER NOT NULL,   -- 创建时间戳
  clicks INTEGER DEFAULT 0       -- 点击次数
);

CREATE INDEX idx_short_code ON links(short_code);
```

## 环境要求

- Node.js 18.17 或更高版本
- npm 或 yarn 或 pnpm

## 开发说明

本项目不提供 REST API，所有功能都通过 Next.js Server Actions 实现，数据在服务器端处理，客户端通过表单提交和页面重新渲染获取数据。

## License

MIT
