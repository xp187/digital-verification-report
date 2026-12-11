# t_reg_i2c_password_rw_match 验证计划

## 验证目标

验证正确密码开启后，对 I2C 可写寄存器的访问及受限/只读地址的读值行为。

## 激励与检查

1. 写 enable key 0x5A/0xA5，向寄存器 0x30 写入正确密码 0x72 并读回。
2. 按 `reg_mask` 遍历目标地址：0x00–0x3F 和 0x50–0xEF 对可写地址写入 mask 后的反向 reset 值并读回比较；0x40–0x4F 对应源码检查流程比较 reset 值。
3. 每项由 `check_i2c` 比较期望与 I2C 读回值。

## 通过判据与范围

密码寄存器及所有纳入循环的读写比较均匹配且无 I2C compare UVM_ERROR。地址过滤条件、mask=0 项和源码指定例外按现有代码执行；不能把未纳入地址段声称为已覆盖。

## 依据

`t_reg_i2c_password_rw_match.sv` 与其中的 `reg_mask`/`rst_value` 映射。
