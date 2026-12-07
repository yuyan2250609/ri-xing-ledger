# 日省账本 · DailyReview

> 面向学生的一站式「任务打卡 × 课程表 × 番茄专注 × 记账 × 复盘」工具。
> 纯前端单页应用，无需后端，数据只保存在你自己的浏览器里。

**在线体验：** https://yuyan2250609.github.io/ri-xing-ledger/
**演示模式（自动载入示例数据、不写本地账本）：** https://yuyan2250609.github.io/ri-xing-ledger/?demo=1

![桌面端 · 暖阳](screenshots/desktop-warm.webp)

## 功能

- **今日总览**：问候 Hero、今日进度环、待办 / 课程 / 考试 / 习惯 / 支出 / 心情 / 攒钱目标，一屏看清今天。
- **任务**：优先级、重复任务、备注、搜索、逾期顺延、到点提醒。
- **课程表**：7 天 × 10 节周课表，支持增删改、时间冲突提示、开课前 10 分钟提醒。
- **番茄专注**：25/45 分钟专注、短/长休息、自动接续、关联任务、专注统计。
- **记账**：10 秒记一笔、分类统计、月度预算、记录编辑、CSV 导出、删除撤销。
- **复盘**：日报 / 周报 / 月报，可接 OpenAI 兼容接口生成 AI 复盘；含心情、专注、习惯、目标数据。
- **攒钱目标 / 考试倒计时**：目标进度、每月需存金额、D-Day 提醒。
- **8 套皮肤 + 10 种壁纸**：纯 CSS 绘制，离线可用；深色壁纸自动搭配深色皮肤。
- **小曦**：右下角生活小助理，能看任务、账单、课表、考试、专注、习惯、目标，也会在你累的时候陪你聊两句。
- **演示模式**：`?demo=1` 载入示例数据，所有改动只在内存，不污染访客账本。

![桌面端 · 樱粉](screenshots/desktop-sakura.webp)

## 技术说明

- 原生 HTML + CSS + JavaScript，无框架、无构建步骤。
- 数据存储：`localStorage`，不上传任何服务器。
- 图标为内联 SVG，壁纸为 CSS 渐变/纹理，**没有外部图片或字体依赖**。
- 可选 AI：在「设置 → AI 复盘设置」填入自己的 OpenAI 兼容接口地址、Key、模型名；Key 只存在本机浏览器。

## 本地运行

直接双击 `index.html` 即可；或在目录下执行：

```bash
python -m http.server 8080
```

然后访问 <http://localhost:8080/>。

## 部署说明

本站为静态站点，部署只需要以下 3 个文件，且必须放在同一目录：

```
index.html
styles.css
app.js
```

`README.md` 与 `screenshots/` 只是仓库展示用，不影响运行。

### GitHub Pages

1. 上传 `index.html`、`styles.css`、`app.js` 到仓库根目录。
2. Settings → Pages → Source 选 **Deploy from a branch** → `main` / `(root)` → Save。
3. 等待 1–2 分钟，访问 Pages 给出的地址。

## 目录

```
.
├─ index.html
├─ styles.css
├─ app.js
├─ README.md
└─ screenshots/
   ├─ desktop-warm.webp
   ├─ desktop-sakura.webp
   └─ mobile-warm.webp
```

## 数据与隐私

- 所有任务、账单、课程、复盘只保存在浏览器 `localStorage`。
- 换设备请用「设置 → 导出备份（JSON）」迁移。
- 别人打开网址看到的是自己的空白账本；想展示效果请用 `?demo=1`。
- 页面关闭后无法推送提醒，这是浏览器限制；保持页面打开即可到点提醒。

![手机端 · 暖阳](screenshots/mobile-warm.webp)
