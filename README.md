# AI Investment Command Center

AI-powered investment analysis and decision-making platform.

**Version:** 8.0.0

## 快速開始

### 前置需求
- Node.js 18+ 和 npm
- Git

### 安裝與測試

```bash
# 驗 checksum (npm 會自動驗證)
npm install

# 執行測試
npm test

# 本地開發
npm run dev
# 訪問 http://localhost:3000

# 構建生產版本
npm run build

# 啟動生產伺服器
npm start
```

## GitHub → Vercel 自動部署（路線 B）

### Step 1: 推送到 GitHub

```bash
git init
git add .
git commit -m "Release v8.0.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-investment-command-center.git
git push -u origin main
```

### Step 2: Vercel 連接

1. 打開 [Vercel Dashboard](https://vercel.com/dashboard)
2. **Add New** → **Project**
3. **Import Git Repository**
4. 選擇 `AI`
5. Framework 應自動偵測為 **Next.js**
6. Build Command 使用預設：`npm run build`
7. **Deploy**

✅ 完成！將獲得你的部署網址

## 後續版本更新

### 發布 v8.1.0

```bash
# 在 package.json 中更新版本號
# 然後
git add .
git commit -m "Release v8.1.0"
git push origin main
```

✅ Vercel 會自動檢測到 push 並重新部署！

## 項目結構

```
AI/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # 主佈局
│   ├── page.tsx         # 首頁
│   └── globals.css      # 全局樣式
├── package.json         # 依賴配置
├── vercel.json          # Vercel 部署配置
├── next.config.js       # Next.js 配置
├── tsconfig.json        # TypeScript 配置
├── jest.config.js       # 測試配置
└── README.md           # 本檔案
```

## 技術棧

- **Next.js 14** - React 框架
- **React 18** - UI 庫
- **TypeScript** - 型別安全
- **Jest** - 測試框架
- **Vercel** - 部署平台

## npm Scripts

```bash
npm run dev         # 啟動開發伺服器（localhost:3000）
npm run build       # 構建生產版本
npm start          # 啟動生產伺服器
npm run lint       # 執行代碼檢查
npm test           # 執行測試
```

---

**維護者:** [@tysno99mat](https://github.com/tysno99mat)
