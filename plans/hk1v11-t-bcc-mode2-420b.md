# t_bcc_mode2_420b 验证计划

## 目标与配置
在 420b 配置下验证 BCC ID 分配、EQ 扫描及训练脉冲。此 case 的 test_lib 继承 `t_bcc_mode2`；分辨率、port 数和 CHIP_SEL 以本目录 user_def 与 cfg_frame 为准。

## 流程与检查
1. 分配 SDID=21；按继承 sequence 的 EQ 步长 7 扫描，每档发送训练包并请求结果。
2. 应用最后 EQ 后发送 Start Training，检查协议应答以及 BCC3 拉低、持续和释放。
3. 继承 case 将 PULLBCC_LOW_TIME 强制为 500，checker 的低电平延迟、持续时间均为 25 us，容差 10 us，释放高电平超时 35 us。

## 判定
BCC 应答和时序符合启用的 checker，且无相关 UVM_ERROR/FATAL。继承 sequence 未调用训练后图像发送。
