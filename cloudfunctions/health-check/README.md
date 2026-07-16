# health-check 测试云函数

这是 WARM-HOME-007.7 的非业务测试函数，用于验证当前云环境中的函数执行和 `system_test` 集合写入能力。

- 使用 `cloud.DYNAMIC_CURRENT_ENV`，部署到哪个环境就访问哪个环境。
- 只写入固定文档 `system_test/health-check`，可重复执行。
- 不读取、不修改用户、订单、评价或信用数据。
- 部署前必须先在目标环境创建 `system_test` 集合。
