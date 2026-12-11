# t_bcc_mode4 验证计划

## 目标
验证 BCC ID 参数不匹配场景及后续 EQ 扫描、训练结果和 BCC3 训练脉冲。

## 流程与检查
1. 调用 `bcc_assign_id(5'b10101, 5'b11000)`，检查 ID 分配响应及 scoreboard 的 ID 判定；实际协议字段解释以 sequence 定义为准。
2. 按 EQ 步长 7 扫描，发送 training packet 并请求训练结果；应用最后一档 EQ。
3. PULLBCC_LOW_TIME 强制为 500，发送 Start Training；检查 BCC3 拉低延迟和持续时间均为 25 us、容差 10 us，释放高电平超时 35 us。

## 判定与范围
响应满足当前 sequence 和 scoreboard 期望，脉冲时序符合 checker 且无相关 UVM_ERROR/FATAL。当前流程等待 ID 分配响应，不能将该场景直接解释为“不应收到任何响应”。
