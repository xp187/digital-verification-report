# t_reg_i2c_rst_chip_sel1 验证计划

## 验证目标

在 CHIP_SEL=1 版本的 I2C reset case 中核对有效寄存器读值与 reset 映射。

## 激励与检查

1. 按 test 源码设置 I2C enable key 0xF0=0x5A、0xF1=0xA5，并写入密码地址 0x30=0x72。
2. 遍历该 test 实际纳入的寄存器地址，使用 `reg_mask` 及 `rst_value` 执行 I2C readback 比较。
3. 逐项通过 `check_i2c` 对照 expected reset value。

## 通过判据与范围

所有当前 test 循环实际覆盖的地址比较匹配，无 I2C compare UVM_ERROR。此文件关闭 data_merge、digital_top、chopper、analog checker；只据 I2C register readback 判断。本附件使用芯片选择为1的 case 变体，不据此推断 CHIP_SEL=0 与1 的寄存器集合完全相同。

## 依据

`t_reg_i2c_rst_chip_sel1.sv` 和寄存器定义 include。地址范围以该源文件循环为准。
