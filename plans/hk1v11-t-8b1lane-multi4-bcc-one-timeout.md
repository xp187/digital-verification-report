# t_8b1lane_multi4_bcc_one_timeout 验证计划

## 验证目标

验证四颗 HK1V11 共用 BCC3 时，driver0 出现一次 BCC 接收超时/输入卡低故障后停止后续 CT 发送；其余三颗仍完成 EQ 配置、接收广播 Start Training 并完成图像 sequence。

## 激励流程

1. 配置四颗 DUT 共用 BCC3，按顺序分配 SDID 21–24。
2. chip0 等待 VCOM detect 后将其 BCC3_I 强制为低 55 us，确认 AUTO_EQ_PERIOD 已拉低，再释放故障并关闭该 driver 的 continuous CT。
3. chip1–3 各执行 EQ sweep 与 training packet；确认三颗均完成准备后，只广播一次 Start Training。
4. 仅对 chip1–3 启动共享 BCC 图像 sequence；chip0 不进入本场景图像发送。

## 检查点与通过判据

- 故障注入须在 100 us 等待上限内观察到 driver0 VCOM detect；55 us 后 AUTO_EQ_PERIOD 必须为低，否则 UVM_FATAL。
- shared BCC monitor 对共享总线只检查一次；BCC checker 仅在 chip0 开启，其余三个 BCC monitor 被替换为空闲 monitor，避免同一总线重复计数。
- 三个 peer DUT 完成 EQ sweep，broadcast 前 `prepared == 4'b1110` 且 APAD pulldown 已释放。
- 广播后 chip1–3 的图像 sequence 均返回。按源码配置，chip0 的 data-merge、digital-top、analog checker 关闭；本计划不将 chip0 的图像数据列为通过条件。
- 检查源码当前开启的 BCC 检查、时序完成/sequence 返回及 UVM_ERROR/FATAL。仿真执行结果须单独记录；本附件不是运行结果。

## 依据与范围

依据 `t_8b1lane_multi4_bcc_one_timeout.sv` 的 `inject_driver0_fault()`、`bcc_sweep_eq_with_training_packet()`、广播和 image sequence，以及 `multi4_base.sv` / `multi4_checker.sv` 实际配置。此计划不改动激励、checker、case 记录或波形。
