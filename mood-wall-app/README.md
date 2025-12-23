# 每日心情墙 Web 应用

一个简单的每日心情记录和分享应用，让用户可以发布自己的心情状态和想说的话。

## 功能特性

- 支持发布5种心情：开心 😊、平静 ☮️、焦虑 😰、疲惫 😴、兴奋 🎉
- 每条消息最多100字
- 显示最近20条心情记录（按时间倒序）
- 删除功能（简单实现，无身份验证）
- 简洁美观的响应式界面
- 使用 Tailwind CSS 美化，卡片样式圆角+阴影

## 技术栈

- 后端：Express.js + Node.js
- 数据库：SQLite
- 前端：原生 HTML/CSS/JavaScript + Tailwind CSS CDN

## 数据库表结构

```sql
CREATE TABLE mood_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mood TEXT NOT NULL,
  message TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动服务器：
```bash
npm start
```
或者
```bash
node server.js
```

3. 在浏览器中访问 `http://localhost:3000`

## API 接口

- `POST /api/post` - 发布心情记录
  - 请求体：`{ "mood": "开心", "message": "今天天气真好！" }`
  - 响应：`{ "id": 1 }`

- `GET /api/posts` - 获取最近20条记录
  - 响应：心情记录数组，按时间倒序

- `DELETE /api/posts/:id` - 删除指定ID的记录
  - 响应：成功或错误信息

## 项目结构

```
web_food/
├── server.js          # Express 服务器和 API 接口
├── package.json       # 项目配置和依赖
├── recipes.db         # SQLite 数据库文件（已重命名为心情墙数据）
├── public/
│   └── index.html     # 前端界面
└── README.md          # 项目说明
```

## 使用说明

1. 在下拉菜单中选择你的当前心情
2. 在文本框中输入你想说的话（最多100字）
3. 点击"发布心情"按钮
4. 你的心情记录会显示在下方
5. 点击卡片右上角的删除按钮可以移除记录

## 注意事项

- 删除功能是简单实现，任何人都可以删除任何记录
- 数据存储在本地SQLite数据库中
- 应用会显示最近20条记录
