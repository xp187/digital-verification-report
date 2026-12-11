# t_reg_i2c_rst 验证计划

## 验证目标

在 I2C enable 与密码配置后，逐地址读取有效寄存器并核对 reset 值。

## 激励与检查

1. 写 0xF0=0x5A、0xF1=0xA5，随后写密码地址 0x30=0x72 并检查读回。
2. 遍历 0x00–0x98，仅对 `reg_mask!=0` 且非 0x30 的地址读回。
3. 用 `rst_value[addr]` 作为 expected value，由 `check_i2c` 比较；最后向 0xF0/0xF1 写 0x6A/0xA6 关闭/切换 enable key。

## 通过判据与范围

所有纳入循环的寄存器读值等于 `rst_value`，密码地址读回 0x72，且无 I2C compare UVM_ERROR。具体有效位以 `reg_mask` 定义为准；不包含 mask=0 地址。

## 依据

`t_reg_i2c_rst.sv` 及 `reg_defines_i2c.svh`。
