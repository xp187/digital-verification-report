# t_reg_i2c_password_rw_mismatch 验证计划

## 验证目标

验证错误密码 0x71 下非保护地址仍按 case 预期访问，受密码保护地址被拒绝；随后正确密码 0x72 恢复受保护地址访问。

## 激励与检查

1. 写 enable key 0x5A/0xA5，再向 0x30 写入错误密码 0x71 并读回。
2. 按源码循环对无保护范围 0x00–0x1F、0x40–0x4F 检查写读；对保护范围 0x20–0x3F（排除 0x27/0x30/0x34）及 0x90–0x98 检查错误密码下的读值。
3. 单独检查地址 0x27；再写正确密码 0x72，复查受保护地址的读回值。

## 通过判据与范围

每一项 `check_i2c` 读值须匹配 test 源码设置的 expected value；错误密码下保护范围的期望值以源码中的 0x00 为准，正确密码阶段以 mask 后写值为准。任何 compare mismatch 报 UVM_ERROR。以 `reg_mask` 排除未定义/不可写位，不扩展到源码未枚举地址。

## 依据

`t_reg_i2c_password_rw_mismatch.sv` 的地址段、例外地址与 I2C compare。
