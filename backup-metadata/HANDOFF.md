# Site-007 Keepsake — 交接文档

## 项目概述

**站点**: Site-007 Keepsake — 个性化礼品 & 定制商品独立站
**框架**: Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
**目标市场**: 美国（仅美国境内发货）
**dev server**: `http://localhost:3207`（端口 3207）
**项目路径**: `D:\site-factory\sites\site-007-personalized-gifts\nextjs\`

---

## 快速启动

```powershell
# 杀掉旧进程
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3207*" -or $_.CommandLine -like "*site-007*" } | Stop-Process -Force
# 清缓存并启动 dev server
Remove-Item -LiteralPath "D:\site-factory\sites\site-007-personalized-gifts\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3207" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-007-personalized-gifts\nextjs"
# 等待启动后验证（首次编译较慢，需 30-60 秒）
Start-Sleep -Seconds 40
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3207,path:'/',timeout:60000},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{console.log('HOME:',res.statusCode);process.exit(0);})});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1);});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1);});"
```

---

## 当前站点状态

### 路由清单（23 路由，全部 HTTP 200）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（Hero + Trust Bar + 分类卡片 + 精选产品 + 礼品指南 + 品牌承诺 + 品牌故事 + Newsletter） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + pills） |
| `/shop?cat=xxx` | 页面 | 分类过滤 |
| `/product/[id]` | 页面 | 产品详情（JSON-LD + 条件评价 + notFound + 变体选择 + SKU + Specs） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步 demo 结账（Contact→Shipping→Review） |
| `/search` | 页面 | 实时搜索（前端 + 分类过滤） |
| `/login` | 页面 | 登录 |
| `/register` | 页面 | 注册 |
| `/account` | 页面 | 账户 |
| `/about` | 页面 | 品牌故事（无虚构历史） |
| `/contact` | 页面 | 联系表单 + 信息 |
| `/faq` | 页面 | FAQ（18题 + 6分类 + 手风琴交互） |
| `/size-guide` | 页面 | 戒指/项链/手链尺寸表 |
| `/care-guide` | 页面 | 4类材质保养 + 维修服务入口 |
| `/privacy` | 政策 | 16 条（CCPA + CPRA + COPPA + CAN-SPAM + 数据泄露 + 第三方处理器） |
| `/terms` | 政策 | 24 条（仲裁 + 集体诉讼放弃 + JAMS + FAA + 责任上限 + 不可抗力 + UGC） |
| `/refund` | 政策 | 10 条（部分退款 + 换货差价 + 取消订单 + 非退款项） |
| `/returns` | 政策 | 10 条（换货 + 退货标签 + 高价值$500 + 保险 + 损坏品48h） |
| `/shipping` | 政策 | 11 条（PO Box + APO/FPO + HI/AK + 关税 + 延迟免责） |
| `/warranty` | 政策 | 10 条（1年 + 不可转让 + 付费维修 + 90天延长） |
| `/accessibility` | 政策 | 7 条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 8 条（独立 Cookie Policy） |
| `/prop65` | 政策 | 加州 Proposition 65 警告 |
| `/api/products` | API | 产品列表（支持 id/sort/category/limit） |
| `/api/categories` | API | 分类列表（含产品计数） |
| `/api/search` | API | 全文搜索 |
| `/api/auth/login` | API | Mock 登录 |
| `/api/auth/register` | API | Mock 注册 |
| `/api/auth/logout` | API | Mock 登出 |
| `/sitemap.xml` | SEO | 动态 sitemap |
| `/robots.txt` | SEO | robots.txt |

### 产品数据
- **172 个真实产品**（6 分类，全部 Shopify CDN 图片）
  - custom-jewelry: 30
  - drinkware: 30
  - home-decor: 30
  - accessories: 30
  - stationery: 30
  - photo-gifts: 22
- 全部含 SKU（KEE-CUS-0001 格式）
- 全部含 Materials（按品类匹配，如 925 Sterling Silver / Ceramic / Full-Grain Leather）
- 全部含 Specs（5-6 项/产品：Metal/Finish/Capacity/Care 等）
- Variant 标题已替换 "One Size" → 具体规格（如 "Silver / 18\""、"White / 16oz"）
- 0 个 Default Title / 0 个 Unsplash / reviewCount === reviews.length（全 0）
- 产品来源：Rifle Paper Co. + Great Jones + Miansai + The Tie Bar + Luminox + Uncommon James + Fellow Products（7个 Shopify 店铺）

### 设计系统
- **色调**: Plum #6B3D5C + Champagne #FBF7F4 + Blush #C99BA3（暖色系浅底）
- **字体**: Cormorant Garamond (display serif) + Figtree (body sans)
- **CSS**: Tailwind v4 + CSS 变量 + `@theme inline` + `globals.css`
- **动画**: Framer Motion（RevealOnScroll 组件）
- **布局**: 浅色背景 + 圆角 + Bento 卡片

### Hero 背景图
- 静态图 `public/hero-gift-lifestyle.jpg`（真实礼品生活场景，Unsplash，364KB）
- `opacity: 70%`，左侧渐变遮罩 `from-85%/via-60%/to-transparent`
- 备选图在 `public/` 目录：hero-gift-flowers.jpg, hero-gift-craft.jpg, hero-gift-ribbon.jpg, hero-gift-box.jpg, hero-pillow.jpg, hero-keychain.jpg, hero-wallart.jpg, hero-tote.jpg, hero-mug2.jpg, hero-gifts.jpg
- 切换方法：改 `app/page.tsx` 中 `const heroBgImage = "/hero-gift-lifestyle.jpg"`

### Footer
- Newsletter 订阅表单
- 6 列布局：Brand / Shop / Support / Guides / Legal / Contact
- Legal 列包含：Privacy, Cookie Policy, Terms, Refund, Prop 65, Do Not Sell My Info
- 底栏：版权 + Accessibility 链接 + 支付图标（Visa/Mastercard/AMEX/PayPal）

---

## 合规要点（美国 DTC 独立站）

### 政策页对标
| 政策页 | 条款数 | 关键内容 |
|--------|--------|----------|
| Terms | 24 | 仲裁(JAMS+FAA) / 集体诉讼放弃 / 责任上限 / 不可抗力 / UGC / 订阅预留 |
| Privacy | 16 | CCPA+CPRA / COPPA / CAN-SPAM / 数据泄露72h / 第三方处理器列表 |
| Shipping | 11 | PO Box / APO-FPO / HI-AK附加费 / 关税声明 / 延迟免责 / 丢失包裹 |
| Returns | 10 | 7天窗口 / 换货流程 / 退货标签 / 高价值$500+保险 / 损坏品48h |
| Refund | 10 | 原路退回 / 部分退款 / 换货差价 / 取消订单 / 非退款项 |
| Warranty | 10 | 1年 / 不可转让 / 付费维修 / 90天延长 |
| Cookie | 8 | 4类必要cookie / 未来规划 / 浏览器管理 / CCPA |
| Prop 65 | 8 | 铅/镉/镍披露 / Metal-Containing Jewelry Law / OEHHA链接 |
| Accessibility | 7 | WCAG 2.1 AA / ADA / 已知限制 |

### 退货窗口
- **7 天**（在 config/site.ts 的 `returnsWindowDays` 统一定义）
- 全站同步：Returns / Refund / Terms / FAQ / Product Detail / Trust Strip

### Footer 必备链接
- "Do Not Sell My Info" → `/privacy#ccpa`
- "Prop 65 Warning" → `/prop65`
- "Cookie Policy" → `/cookie-policy`
- "Accessibility" → `/accessibility`

---

## 关键文件路径

```
sites/site-007-personalized-gifts/nextjs/
├── app/
│   ├── page.tsx                 # 首页（8区段）
│   ├── layout.tsx               # 根布局（Cormorant Garamond + Figtree）
│   ├── globals.css              # 全局样式 + CSS变量 + @theme inline
│   ├── sitemap.ts               # 动态 sitemap
│   ├── robots.ts                # robots.txt
│   ├── icon.svg                 # 站点图标
│   ├── product/[id]/page.tsx    # 产品详情（含 SKU + Specs 展示）
│   ├── shop/page.tsx            # 商城
│   ├── checkout/page.tsx        # 3步结账
│   ├── search/page.tsx          # 搜索
│   ├── login/page.tsx           # 登录
│   ├── register/page.tsx        # 注册
│   ├── account/page.tsx         # 账户
│   ├── about/page.tsx           # 品牌故事
│   ├── contact/page.tsx         # 联系表单
│   ├── faq/page.tsx             # FAQ（18题）
│   ├── size-guide/page.tsx      # 尺寸指南
│   ├── care-guide/page.tsx      # 保养指南
│   ├── privacy/page.tsx         # 隐私政策（16条）
│   ├── terms/page.tsx           # 服务条款（24条）
│   ├── refund/page.tsx          # 退款政策（10条）
│   ├── returns/page.tsx         # 退货政策（10条）
│   ├── shipping/page.tsx        # 运输政策（11条）
│   ├── warranty/page.tsx        # 保修政策（10条）
│   ├── accessibility/page.tsx   # 无障碍声明
│   ├── cookie-policy/page.tsx   # Cookie政策（8条）
│   ├── prop65/page.tsx          # 加州Prop 65警告
│   └── api/
│       ├── products/route.ts    # 产品API
│       ├── categories/route.ts  # 分类API
│       ├── search/route.ts      # 搜索API
│       └── auth/
│           ├── login/route.ts   # Mock登录
│           ├── register/route.ts # Mock注册
│           └── logout/route.ts  # Mock登出
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # sticky header + 搜索 + 用户图标
│   │   ├── Footer.tsx           # 6列 + newsletter + 全政策链接
│   │   ├── CookieBanner.tsx     # necessary-only
│   ├── product/ProductCard.tsx  # h-full + flex-col + mt-auto + Sold Out
│   ├── cart/CartDrawer.tsx      # 居中弹窗 + spring 动画
│   ├── animations/RevealOnScroll.tsx
│   ├── ui/Toast.tsx
│   ├── ui/button.tsx
│   └── Reveal.tsx               # 兼容 shim
├── lib/
│   ├── data/products.ts         # 172产品数据（含SKU/Materials/Specs）
│   ├── api/client.ts            # API客户端
│   ├── api/types.ts             # 类型定义（含 sku 字段）
│   ├── store/
│   │   ├── cart.ts              # Zustand购物车
│   │   ├── auth.ts              # Zustand认证
│   │   └── ui.ts                # Zustand UI状态
│   ├── format.ts                # formatUSD
│   └── utils.ts                 # cn + formatPrice + slugify
├── config/
│   └── site.ts                  # 品牌配置 + 分类 + 导航 + returnsWindowDays
├── public/
│   ├── hero-gift-lifestyle.jpg  # 当前hero背景（礼品生活场景）
│   ├── hero-gift-flowers.jpg    # 备选-花束
│   ├── hero-gift-craft.jpg      # 备选-手工
│   ├── hero-gift-ribbon.jpg     # 备选-丝带
│   ├── hero-gift-box.jpg        # 备选-礼盒
│   ├── hero-pillow.jpg          # 备选-抱枕
│   ├── hero-keychain.jpg        # Gift Guide 1 图
│   ├── hero-wallart.jpg         # Gift Guide 2 图
│   ├── hero-tote.jpg            # Gift Guide 3 图
│   ├── hero-mug2.jpg            # Brand Story 图
│   └── hero-gifts.jpg           # 分类 fallback 图
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── fetch-rifle.cjs               # 产品抓取脚本
├── fetch-more.cjs                # 扩展抓取脚本
├── enrich-products.cjs           # 产品数据充实脚本（SKU/Materials/Specs）
├── rebalance.cjs                 # 分类平衡脚本
└── check.cjs                     # 质量检查脚本
```

---

## 设计差异化声明（与已有6站对比）

| 维度 | 已有站点 | 本站 |
|------|---------|------|
| Hero | 006:全屏满铺 / 004:左右分栏 | Z轴堆叠 + 左侧渐变遮罩 |
| 配色 | 006:Slate+Terracotta暗 / 005:Olive暖白 | Plum+Champagne浅色暖调 |
| 字体 | 006:Sora+DM Sans / 005:Outfit+JetBrains | Cormorant Garamond(serif)+Figtree |
| 分类 | 006:列表 / 004:Bento | Bento 3列 bezel 嵌套卡片 |
| 卡片圆角 | 006:直角 / 005:圆角 | 混合圆角 (lg/xl) |
| 动画 | 006:RevealOnScroll | RevealOnScroll + staggered |

**注意:** 用户反馈与已有站相似度偏高，后续 SITE-008+ 需要更激进的布局差异化。

---

## 已知问题 & 待办

### 待优化
1. **设计相似度** — 用户反馈与已有站相似度偏高，后续站需研究更多 GitHub 模板（vercel/commerce、medusajs、shadcn/ui 之外的新参考），增加布局差异度检查
2. **支付功能** — 当前为 demo 结账，需接入 Stripe/PayPal
3. **用户认证** — Mock API，需接入真实后端
4. **产品评价** — 数据结构已预留（Review interface），但无实际评价数据
5. **photo-gifts 仅 22 个产品**（目标 30）— Shopify 429 限速，需等待后补抓

### 可选优化
- 产品图片 CDN 优化（next/image 配置）
- 搜索引擎索引（Google Search Console 提交 sitemap）
- 社交媒体链接添加到 Footer
- 产品视频展示
- 会员/积分系统
- Gift wrapping 选项集成到结账流程

---

## 建站教训（本次新增）

| 问题 | 原因 | 解决 |
|------|------|------|
| Shopify 429 全线限速 | 短时间请求过多 | 分批+2.5s延迟+重试3次 |
| 产品分类不均(750→172) | custom-jewelry 407个远超需求 | rebalance.cjs 脚本每分类 cap 30 |
| photo-gifts 不足20 | 关键词匹配不够 | 从 home-decor 移动含 print/frame 关键词的产品 |
| CSS `justify-content: gap: 0.5rem` 语法错误 | gap 不是 justify-content 的值 | 改为 `justify-content: center` |
| node_modules 未完整复制 | PowerShell 复制超时 | npm install --prefer-offline 重新安装 |
| 产品缺 SKU/Materials/Specs | 抓取脚本未生成 | enrich-products.cjs 按品类自动充实 |

---

## Codex 新对话提示词

```
你正在接手 Site-007 Keepsake 个性化礼品独立站的后续开发工作。

## 项目位置
D:\site-factory\sites\site-007-personalized-gifts\nextjs\

## 框架
Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11

## 当前状态
- 23 路由全部 HTTP 200，构建通过
- 172 个真实产品（6分类），全部 Shopify CDN 图片
- 每个产品含 SKU + Materials + Specs + 变体规格
- 7天退货窗口（config/site.ts 的 returnsWindowDays）
- 美国市场，仅美国境内发货
- 政策页已对标头部 DTC 站（仲裁/Prop65/CCPA/COPPA/CAN-SPAM 全部就位）
- Hero 背景图：public/hero-gift-lifestyle.jpg（礼品生活场景，Unsplash）

## dev server
端口 3207。启动前先杀旧进程：
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3207*" -or $_.CommandLine -like "*site-007*" } | Stop-Process -Force
Remove-Item -LiteralPath "D:\site-factory\sites\site-007-personalized-gifts\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3207" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-007-personalized-gifts\nextjs"
首次编译需 30-60 秒。验证用 node http.get（不用 PowerShell Invoke-WebRequest，有代理问题）。

## 关键约束
1. 不使用 Unsplash 占位图作为产品图 — 产品图全部来自 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：500 Madison Ave, Suite 12, New York, NY 10022
7. 政策页之间必须有交叉引用链接
8. 品牌色：Plum #6B3D5C + Champagne #FBF7F4，字体：Cormorant Garamond + Figtree
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout demo 禁用 — 明确声明 "no payment processed"
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. 不用 output: 'export'；必须有 postcss.config.mjs
16. PowerShell 验证 localhost 有代理问题，用 node -e "http.get..." 替代

## 交接文档
完整信息见 D:\site-factory\sites\site-007-personalized-gifts\HANDOFF.md

## 待办优先级
1. 设计差异化优化（用户反馈相似度偏高）
2. 补全 photo-gifts 到 30 个产品（需等 Shopify 限速解除）
3. 接入真实支付（Stripe/PayPal）
4. 接入真实用户认证后端
5. Google Search Console 提交 sitemap

## 工厂级文档
- D:\site-factory\FACTORY-HANDOFF.md — 工厂交接文档
- D:\site-factory\BUILD-STANDARDS.md — 建站标准
- D:\site-factory\AGENT-SYSTEM.md — Agent 架构
- D:\site-factory\ERROR-LOG.md — 54条错误教训
```