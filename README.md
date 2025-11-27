# Training Assistant - AI 健身训练助手

一个基于微信小程序的智能健身训练助手，通过 AI 生成个性化训练计划。

## 项目简介

Training Assistant 是一个微信小程序项目，帮助用户根据当前状态和目标部位生成个性化的训练计划，并记录训练数据。

## 功能特性

- 🎯 **智能计划生成**: 根据用户状态和目标部位生成训练计划
- 📊 **训练记录**: 记录每次训练的实际数据（重量、次数、RPE）
- 📈 **计划管理**: 查看和管理训练计划
- 👤 **个人档案**: 管理个人信息和训练历史

## 技术栈

- 微信小程序原生开发 (WXML, WXSS, JavaScript)
- Mock API 服务层（用于前端开发阶段）

## 项目结构

```
miniprogram/
├── app.js              # 小程序入口文件
├── app.json            # 小程序配置文件
├── app.wxss            # 全局样式
├── pages/              # 页面目录
│   ├── index/          # 首页（训练）
│   ├── plan/           # 计划页面
│   ├── logger/         # 记录页面
│   └── profile/        # 档案页面
├── services/           # 服务层
│   └── mock_api.js     # Mock API 服务
└── utils/              # 工具函数
```

## 开发计划

详见 [FRONTEND_PLAN.md](./FRONTEND_PLAN.md)

## 开始使用

1. 使用微信开发者工具打开 `miniprogram` 目录
2. 配置小程序 AppID
3. 开始开发

## License

MIT

