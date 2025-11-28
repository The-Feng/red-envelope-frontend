# Red Envelope Frontend

链上抢红包系统 - React 前端项目

## 安装

```bash
npm install
```

## 启动开发服务器

```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

## 构建生产版本

```bash
npm run build
```

## 环境变量

创建 `.env` 文件：

```env
REACT_APP_CONTRACT_ADDRESS=your_deployed_contract_address
```

## 功能

- 钱包连接（MetaMask、注入式钱包）
- ENS 名称显示
- 发红包功能
- 抢红包功能
- 实时事件监听
- 友好的用户提示

## 技术栈

- React 19
- TypeScript
- Wagmi v3
- Viem
- TanStack Query
