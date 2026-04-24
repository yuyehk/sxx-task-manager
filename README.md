# 跨平台事项管理工具 - 项目说明

本项目基于 Flutter + Node.js + MongoDB 构建。

## 目录结构
- `backend/`: Node.js (Express + TypeScript + WebSocket) 后端服务。
- `frontend/`: (待创建) Flutter 跨平台客户端。

## 后端运行指南 (Backend)

1. 进入 `backend` 目录:
   ```bash
   cd backend
   ```
2. 确保本地已安装 [MongoDB](https://www.mongodb.com/try/download/community) 并在 `27017` 端口运行。
3. 启动开发服务器:
   ```bash
   npm run dev
   ```
   > 服务将默认运行在 `http://localhost:3000`。

## 客户端运行指南 (Frontend - Flutter)

当前系统尚未检测到 Flutter 环境。要运行或开发跨平台客户端（Windows/Android），请按以下步骤操作：

1. **安装 Flutter SDK**:
   前往 [Flutter 官方安装指南](https://docs.flutter.dev/get-started/install) 选择您的操作系统下载并配置环境变量。
2. **初始化 Flutter 项目**:
   ```bash
   flutter create frontend --platforms=windows,android
   cd frontend
   ```
3. **添加依赖**:
   在 `pubspec.yaml` 中添加以下核心库：
   ```yaml
   dependencies:
     flutter:
       sdk: flutter
     bitsdojo_window: ^0.1.5    # Windows 置顶无边框浮窗
     system_alert_window: ^1.1.0 # Android 悬浮球
     isar: ^3.1.0               # 高性能本地离线数据库
     isar_flutter_libs: ^3.1.0
     web_socket_channel: ^2.4.0 # WebSocket 实时通信
     riverpod: ^2.4.3           # 状态管理
   ```
4. **运行项目**:
   ```bash
   flutter run -d windows
   ```

## 机器人与飞书对接指南
1. 登录 [飞书开放平台](https://open.feishu.cn/)。
2. 创建企业自建应用，启用“机器人”功能。
3. 配置机器人的事件订阅，填写 Webhook 地址为 `http://你的公网IP:3000/task/add`。
4. 获取 `App ID` 和 `App Secret` 填入 `backend/.env` 文件。
