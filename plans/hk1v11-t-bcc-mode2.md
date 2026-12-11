# t_bcc_mode2 验证计划

## 目标
验证单芯片 BCC 训练及缩短 BCC3 低电平时序后的应答和释放行为。

## 流程与检查
1. 分配 SDID=21；以 EQ 步长 7 扫描，逐档发送 training packet 并请求训练结果，应用最后一档 EQ。
2. 将 PULLBCC_LOW_TIME 强制为 500，发送 Start Training。
3. 检查 BCC3 拉低延迟和持续时间：checker 配置均为 25 us，容差 10 us，高电平超时 35 us；核对应答 ID 与数据。

## 判定
按 BCC checker 的应答和脉冲时序判定，所有请求完成且无相关 UVM_ERROR/FATAL。该 sequence 没有调用训练后图像发送，不将图像比较计入本 case。
