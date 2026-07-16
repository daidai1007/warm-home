# Contributing to Warm Home

感谢参与暖心家服务开源项目。

## 开发范围

当前版本为 `v0.1.0-family`，定位为个人家庭使用的小程序 MVP。提交代码前请确认：

- 不引入云开发、支付、后台或真实登录依赖；
- 不提交真实 AppID、密钥、个人数据或本地开发配置；
- 不破坏本地 Storage 数据结构和既有订单状态流转；
- UI 调整应兼容微信小程序测试号和不同屏幕尺寸。

## 本地检查

```powershell
python tests/validate_structure.py
```

## 提交建议

请使用清晰的提交信息，例如：

```text
fix: correct publisher navigation state
docs: update family MVP guide
```

新业务功能需要先提出 Issue 并说明范围、数据影响和测试方案。当前版本处于 MVP Freeze，优先接受缺陷修复和文档改进。
