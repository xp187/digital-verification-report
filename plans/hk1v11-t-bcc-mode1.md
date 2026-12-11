# t_bcc_mode1 验证计划

## 目标
验证单芯片 BCC ID 分配、EQ 扫描、训练结果应答、BCC3 训练脉冲及训练后图像发送。

## 流程与检查
1. 等待初始化，分配 SDID=21；检查 BCC 响应与 ID。
2. 使用 EQ 步长 2 扫描，各档发送 CHPI training packet 并请求训练结果；应用最后一档 EQ。
3. 发送 Start Training，检查 BCC3 低电平延迟和持续时间，当前配置均为 100 us，容差 10 us，释放高电平超时 115 us。
4. 启用训练后图像发送，按本 case 实际开启的 checker 比较数据与完成情况。

## 判定
BCC 协议应答、脉冲时序和启用的图像检查均符合当前 checker 期望；无相关 UVM_ERROR/FATAL。具体帧数及数据以 case 配置为准。计划不代表仿真结果。
