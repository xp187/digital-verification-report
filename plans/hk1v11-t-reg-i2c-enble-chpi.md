# t_reg_i2c_enble_chpi 验证计划

## 验证目标

检查 I2C enable 序列后，I2C enable 状态及默认 CHPI 配置检查结果。

## 激励与检查

1. 向 device 0x62 的 0xF0、0xF1 分别写入 0x5A、0xA5。
2. 在 main phase 检查 `I2C_EN` 是否为 1。
3. 在 post-main phase 执行 `cfg_frame_all_checks_chip0_default.sv`，逐项比较 CHPI 配置读值和默认期望值。

## 通过判据与范围

`I2C_EN==1`，并且生成的 CHPI default 配置检查无不匹配或 UVM_ERROR/FATAL。当前 test 配置关闭四类图像 checker；此计划仅覆盖 enable 状态和配置映射检查。源码只用 `$display` 输出 I2C_EN 状态，仿真日志需人工确认该值；不要误读为该条件本身调用 UVM_ERROR。

## 依据

`t_reg_i2c_enble_chpi.sv` 与其 default 配置 include。
