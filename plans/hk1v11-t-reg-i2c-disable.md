# t_reg_i2c_disable 验证计划

## 验证目标

检查本 case 写入 I2C 控制地址 0xF0/0xF1 的 `0x55/0xAA` 后，配置状态及默认配置检查是否符合当前 test 的预期。

## 激励与检查

1. 等待 100 us 后向 device 0x62 的 0xF0 写 0x55、0xF1 写 0xAA。
2. 按 `reg_mask` 遍历 0x00–0xEF 可写地址，写入经 mask 处理的反向 reset 值。
3. 执行 `cfg_frame_all_checks_chip0_default.sv`，由 `check_cfg_signal` 比较实际配置和 default include 中的期望值。

## 通过判据与范围

生成的 CHIP0 default 配置检查全部匹配且无 UVM_ERROR/FATAL。注意此源码在反向写寄存器循环中没有执行 I2C readback；不要把逐地址读回验证写成已覆盖。I2C enable/disable 的语义及 0x55/0xAA 解码依当前 RTL/spec 定义。

## 依据

`t_reg_i2c_disable.sv`、`reg_defines_i2c.svh` 和默认配置 include。
