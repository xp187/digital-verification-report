# t_8b1lane_chpi_regw_chipsel1 验证计划

## 验证目标

验证 CHIP_SEL=1 场景下，通过 CHPI 配置帧写入的寄存器值与 chip1 的寄存器映射/配置值一致。

## 激励与检查

1. 使用 case 已有 `cfg_frame*.txt` 和 CHPI sequence 完成配置，不更改原配置帧顺序。
2. 执行 `cfg_frame_all_checks_chip1.sv` 中定义的信号检查，由 `cfg_frame_get_cfg_val_chip1.sv` 读取实际配置值。
3. 每项比较 `get_cfg_val(sig_name)` 与该帧期望值；不一致时报 `CHPI REGW CHECK` UVM_ERROR。

## 通过判据与范围

所有生成的 chip1 配置检查均匹配，且仿真无相关 UVM_ERROR/FATAL。此 case 关闭 data_merge、digital_top、chopper、analog checker，因此该附件只描述寄存器写入检查，不代表图像/模拟数据路径已覆盖。具体字段与期望值以 case 配置帧及同目录生成检查文件为准。

## 依据

`tests/t_8b1lane_chpi_regw_chipsel1/t_8b1lane_chpi_regw_chipsel1.sv` 及其 include 文件。附件不改变 case、波形或注释。
