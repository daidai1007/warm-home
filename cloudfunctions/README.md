# Warm Home 云函数工程区

本目录只保存微信云函数的工程规划与后续实现入口。WARM-HOME-007.6 不创建业务函数、不连接云环境、不迁移数据。

## 规划目录

```text
cloudfunctions/
├── _shared/          公共校验、错误码和事件模型
├── authLogin/        微信登录与用户恢复
├── userProfile/      用户资料与社区设置
├── userRole/         currentRole 切换
├── orderCreate/      创建订单
├── orderList/        订单查询
├── orderAccept/      接单
├── orderStart/       开始服务
├── orderComplete/    完成服务
├── orderCancel/      取消订单
├── reviewCreate/     创建评价
├── reviewUpdate/     评价更新
├── notificationList/ 消息查询
├── notificationRead/ 标记已读
├── migrateStorage/   本地 Storage 迁移
└── adminOrderQuery/  运营查询
```

实现阶段每个函数必须独立测试、校验调用身份，并通过环境配置注入云环境信息。禁止把 AppID、环境 ID、密钥或真实数据写入代码。
