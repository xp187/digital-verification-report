# t_8b1lane_eol_test12_1 验证计划

## 验证目标

验证 TEST12=1 时，本 case 监视的左右 LENB 完整脉冲被抑制。

## 激励与检查

1. 启用本 case 的 EOL 检查窗口并 force `chip_tb_top.TEST12=1`。
2. 分别监视 `LENB_L`、`LENB_R` 的完整高低脉冲；仅在 `eol_check_window` 内计数。
3. 将左右两路完整 LENB 脉冲期望值设为 0。

## 通过判据与范围

检查窗口结束后左右计数均须为 0，否则输出 `EOL/CHECK` UVM_ERROR。该 case 关闭 data_merge、digital_top、chopper、analog checker，因此只覆盖本 test 的 EOL 脉冲检查；不据此声称图像数据比较通过。

## 依据

`t_8b1lane_eol_test12_1.sv` 中的计数任务及 TEST12=1 检查。
