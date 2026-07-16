# Warm Home 云数据库准备区

本目录用于记录集合、索引、权限和迁移脚本的规划。WARM-HOME-007.6 不创建集合、不写入数据。

## 规划内容

- 集合：`users`、`orders`、`orderEvents`、`reviews`、`creditStats`、`notifications`、`migrationRuns`。
- 访问原则：客户端只读公开任务摘要；敏感读取和全部写入通过云函数完成。
- 环境隔离：开发、测试、生产使用独立云环境和独立数据。
- 迁移边界：WARM-HOME-008 才能执行 `warmHomeUser` 与 `warmHomeOrders` 的导入。

详细字段和迁移策略见 `docs/WARM_HOME_007_5_ARCHITECTURE.md` 与 `docs/WARM_HOME_007_6_CLOUD_ENVIRONMENT.md`。
