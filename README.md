# 微商城项目

基于 `Vue 3 + Vant + Element Plus + Express + MySQL` 的微商城示例项目，包含：

- 移动端商城：首页、分类、商品详情、消息、购物车、我的、登录
- 后台管理：登录、首页、分类管理、商品管理、个人中心
- 后端 API：登录鉴权、分类/商品 CRUD、购物车、消息、资料维护
- 数据库脚本：`database/schema.sql`

## 目录结构

```text
frontend/   Vue 3 前端
backend/    Express + MySQL API
database/   建表与初始化脚本
```

## 启动方式

1. 初始化 MySQL 数据库

```sql
SOURCE D:/微商城/database/schema.sql;
```

2. 配置后端环境变量

```bash
cd backend
copy .env.example .env
```

3. 安装依赖并启动后端

```bash
cd backend
npm install
npm run dev
```

4. 安装依赖并启动前端

```bash
cd frontend
npm install
npm run dev
```

## 默认账号

- 商城用户：`user / 123456`
- 管理员：`admin / 123456`

## 接口说明

- 前端通过 Vite 代理访问后端 `/api`
- 后端默认端口 `3000`
- 前端默认端口 `5173`
