# t_reg_i2c_unlock_rst 验证计划

## 验证目标

验证寄存器在 I2C 解锁后写入，再将 `cr_done_lane` 拉低触发 unlock reset 时，各地址按 `unlock_rst_value` 或 reset 保持规则返回预期值。

## 激励与检查

1. 写 enable key 0x5A/0xA5 和密码 0x72；对源码范围内 `reg_mask!=0` 的可写寄存器写入 mask 后反向 reset 值并读回。
2. force `chip_tb_top.u_HK1V11.cr_done_lane=0`，对地址段 0x00–0x3F、0x40–0x4F、0x50–0xEF 按各段源码期望执行 readback。
3. 恢复 unlock 状态并重新写入 enable key/密码，遍历有效地址与 `unlock_rst_value` 比较。

## 通过判据与范围

每项读回与当前源码对应的 `wdata`、`rst_value` 或 `unlock_rst_value` 相符；特殊地址 0x30/0x34 和 mask=0 地址按源码排除。I2C compare 失败应报 UVM_ERROR。需结合日志确认强制信号阶段和 reset 前后阶段均执行完成。

## 依据

`t_reg_i2c_unlock_rst.sv` 和 `reg_defines_i2c.svh`。此附件仅描述现有 test 源码，不宣称仿真已通过。
