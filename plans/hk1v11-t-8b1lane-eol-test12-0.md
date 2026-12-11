# t_8b1lane_eol_test12_0 验证计划

## 验证目标

验证 TEST12=0 时，正常帧序列在左右两路均产生完整 LENB 脉冲。

## 激励与检查

1. 启用本 case 的 EOL 检查窗口并 force `chip_tb_top.TEST12=0`。
2. 分别监视 `LENB_L`、`LENB_R` 的完整高低脉冲；只在 `eol_check_window` 内计数。
3. 按 case 配置的帧数和有效行数计算期望值 `FRAME_NUM * VACT`。

## 通过判据与范围

左右计数均须等于 `FRAME_NUM * VACT`，否则输出 `EOL/CHECK` UVM_ERROR。该 case 开启 data_merge、digital_top 与 analog checker，关闭 chopper checker；各 checker 仍按自身配置判定。完整 UVM 仿真结果需单独记录。

## 依据

`t_8b1lane_eol_test12_0.sv` 中的 `count_complete_lenb_l/r` 与 `main_phase`。
