# Royal Flush Tavern

# 项目：德州扑克主题酒馆 · 顾客端前端原型（仅前端）

## 背景

一家德州扑克主题酒馆（单店，店内 A/B 两张桌，每桌最多 10 人），顾客通过微信小程序提前预约到店、查看活动和冠军榜。请为这个产品设计并实现一套精美的微信小程序前端原型。

## 任务边界（严格遵守）

- 只做顾客端，不要做商家管理后台。

- 只做前端：所有数据本地 mock 写死即可，禁止创建后端、数据库、API、登录鉴权、Supabase 或任何环境变量。

- 把全部精力放在视觉设计和交互细节上。设计必须紧扣「德州扑克 × 酒吧」的主题气质，有品牌记忆点，避免做成通用模板。

## 产品需求

请基于以下需求**自行设计**页面结构、信息架构、视觉语言和交互方式，不要等我给逐页设计稿。
一、甲方已确认的硬性范围

项内容定位德州扑克主题酒馆，单店核心目标微信小程序提前预约到店（首页主按钮「立即预约」）容量A/B 两桌，每桌最多 10 人，全店同时段最多 20 人特色功能冠军榜 + 积分体系保留功能酒吧展示、在线订座、扫码点单、会员中心、活动中心、营销优惠、商家管理后台已砍功能存酒取酒、娱乐互动（点歌/大屏/拼桌/小游戏）——小程序与后台都移除

二、顾客端（5 个页面）

首页 — 门店实景、营业时间、导航、公告、近期活动、酒单入口，首屏「立即预约」

预约 — 按日期看场次余量，选人数（1–10），填称呼电话

活动详情 — 主题、时间、名额，复用同一预约流程

冠军榜 — 月榜、总榜、近期冠军，展示昵称/匿名代号 + 积分 + 夺冠次数

我的 — 预约详情、取消预约、个人成绩、签到码

底部四 Tab：首页、预约、冠军榜、我的。浏览免登录，提交预约和个人功能才登录。

三、预约业务规则

排期：店长选时间段 + 用桌（A/B/两桌）发布；普通订座与活动共用同一份桌位库存；同桌场次不可重叠

分桌：整组必须同一桌，优先安排能容纳全组且余位更少的桌；两桌各剩 1 位时拒绝 2 人组；>10 人由店员拆分安排

占位：提交后「待门店确认」，默认占位 30 分钟（或到场次开始，取早）；确认/拒绝/取消/超时都需准确释放名额，且只释放一次

签到：店员按预约号/手机号核对，登记实际人数，支持分批签到；开场留座 15 分钟，到期释放未到名额

边界：免费预约、无支付、无候补；换桌需事务内校验余位

四、冠军榜与积分

一场一个冠军，默认加 10 分（分值可按场次设置，开场前锁定）

只有实际到店且绑定微信账号的签到人员可录为冠军（同行人可代订但需本人出示签到码绑定）

店员录草稿 → 店长复核发布；重复发布不重复加分

错录可更正：积分流水冲销旧分、计入新分，保留操作记录

排名：积分降序 → 夺冠次数降序，相同并列；月榜按场次开始时间归月
然后我们是有三个模式。68元2万积分。138元6万积分。258元15万积分，附件一是商标，## 验收标准

打开即是一套完整可点的高保真原型：能走通全流程 mock 交互；冠军榜、活动、我的各页面视觉完整,商业级软件交付标准；整体呈现扑克酒馆主题

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e5b933a4-a3bf-421a-b38e-14c7de169d83).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
