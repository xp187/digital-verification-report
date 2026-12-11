# t_8b1lane_chpi_regw_password_mismatch 验证计划

## 验证目标

验证 CHIP_SEL=0 且 CHPI 密码不匹配时，密码保护配置写入按 case 的期望值处理，并由生成的配置检查捕获错误值。

## 激励与检查

1. 在 `main_phase` 将 `LC_CPUWR.R_REG48_F[7:0]` 强制为 `8'h71`，随后执行本 case 的配置帧。
2. 执行 `cfg_frame_all_checks_chip0_pwd_mismatch.sv`；实际值由对应 `get_cfg_val` 映射取得。
3. 对每个配置检查比较实际值与该 pwd_mismatch 检查文件给出的 expected value；不匹配时报 UVM_ERROR。

## 通过判据与范围

所有 pwd_mismatch 配置检查均符合 include 文件中的期望值，且无相关 UVM_ERROR/FATAL。该 test 关闭 data_merge、digital_top、chopper、analog checker，故不把数据通路比较列为本 case 覆盖。不要将写保护之外的字段行为扩展到源码未列出的寄存器。

## 依据

`t_8b1lane_chpi_regw_password_mismatch.sv` 与两个 password-mismatch include 文件；寄存器字段及期望值以其生成内容为准。
