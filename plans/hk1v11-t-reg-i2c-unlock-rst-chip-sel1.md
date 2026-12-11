# t_reg_i2c_unlock_rst_chip_sel1 验证计划

## 验证目标

验证 CHIP_SEL=1 变体在 I2C 解锁、`cr_done_lane` 拉低以及 unlock reset 后的寄存器读回行为。

## 激励与检查

1. 按 case 写入 enable key 0x5A/0xA5 和密码 0x72，并对有效地址执行受 mask 限制的写入/读回。
2. force `cr_done_lane=0` 后，按 case 实际地址分段读取，分别对照 `wdata` 或 reset value。
3. 按源码恢复 unlock/reset 阶段，并核对 `unlock_rst_value` 映射。

## 通过判据与范围

所有源码纳入的有效地址比较均匹配，特殊地址与 mask=0 地址按 test 排除，且无 I2C compare UVM_ERROR。仅描述 CHIP_SEL=1 这份测试的实际范围；图像 checker 未启用，不纳入结论。

## 依据

`t_reg_i2c_unlock_rst_chip_sel1.sv` 与其寄存器映射 include。
