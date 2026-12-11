# t_8b1lane_TEST13_TEST14 验证计划

## 验证目标

验证 TEST13/TEST14 对应的 HIGH_PEAKING_SEL0/SEL1 选择输入，在四种选择组合下，将预期监控源送到数字输出 `TESTO_O1`。

## 连接与配置

- 按当前 IO 规格映射：TEST13 → HIGH_PEAKING_SEL0，TEST14 → HIGH_PEAKING_SEL1。
- testbench 中 `chip_tb_top.test13_drive/test14_drive` 分别接至主 DUT 的 TEST13/TEST14 引脚；检查数字侧选择值及 `TESTO_O1`。
- test 强制 `TESTO_EN_I=1` 使能监控输出。该 case 检查数字 `TESTO_O1`，不检查外部 TESTO1 pad 的模拟输出，也不验证模拟 high-peaking 性能。

## 场景与检查

| SEL1 | SEL0 | 选择源 | 检查方式 |
| --- | --- | --- | --- |
| 0 | 0 | `STB_IO` 正常监控源 | 源值为 0、1 时分别核对 `TESTO_O1` |
| 0 | 1 | `STB_IO` 正常监控源 | 源值为 0、1 时分别核对，确认 SEL0 不改变该选择 |
| 1 | 0 | `one_wr_flag` | 观察完整上升沿和下降沿，核对输出分别为 1、0 |
| 1 | 1 | `UTC_FLAG` | 核对 UTC_FLAG=0、1 时的输出 |

## 激励流程

1. 按 case sequence 完成训练和帧配置，等待 sequence ready；停止默认 sequence，并保持监控输出使能。
2. 依次设置四种 SEL 组合。SEL1=0 时通过 `STB_IO` 的 0/1 值检查输出；SEL1=1、SEL0=0 时等待 case 激励产生 `one_wr_flag` 完整脉冲；SEL1=1、SEL0=1 时将选择器输入源 `UTC_FLAG` 临时设为 0、1 检查输出，检查后释放 force。
3. 每次输出检查在驱动变化后等待 248 ns，再由 `check_output` 延迟 2 ns 采样。全部检查应在 5 ms 总超时前结束，并释放 TEST13/14 与 TESTO_EN_I 的 force。

## 通过判据与范围

- 四种选择组合均选中表中对应源；所有 `TESTO_O1` 比较无 mismatch。
- `one_wr_flag` 必须观察到完整高、低电平，否则报 `HP` UVM_ERROR。
- sequence 在 5 ms 内完成，无本 case 触发的 UVM_ERROR/FATAL。
- 本 test 关闭 data_merge、digital_top、analog 和 chopper checker；不能据此宣称图像或模拟通路通过。UTC_FLAG 在本场景被 force，故这一项仅验证选择器到 TESTO_O1 的数字逻辑。

## 依据

`HK1V11_top_20261204/tests/t_8b1lane_TEST13_TEST14/VERIFICATION_PLAN.md`、`t_8b1lane_TEST13_TEST14.sv` 和 `tb/chip_tb_top.sv`。计划说明以当前 testbench 实现为准；不是仿真结果。原 case、波形和注释不在本附件修改范围内。
