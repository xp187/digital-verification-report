# t_reg_i2c_w_id_mismatch 验证计划

## 验证目标

验证向错误 I2C device ID 0x37 写入时，不应改变目标 ID 0x70 下读取到的寄存器内容。

## 激励与检查

1. 向 enable controller 0x62 写入 key 0x5A/0xA5。
2. 向密码地址 0x30 使用错误 ID 0x37 写 0x00，再通过正确 ID 0x70 读取并与 test 预期 0x72 比较。
3. 对 0x00–0xEF 中 `reg_mask!=0`、排除 0x30/0x34 的地址，通过错误 ID 写入 mask 后反向 reset 值，再从正确 ID 读回；当前源码将期望值设为 0xFF。

## 通过判据与范围

所有从正确 ID 读取的值符合源码指定 expected value，且无 I2C compare UVM_ERROR。应按 `reg_mask` 和排除地址解释结果；此 case 关闭图像数据 checker，不把视频路径纳入覆盖。

## 依据

`t_reg_i2c_w_id_mismatch.sv` 的 `devid=7'h70`、`devid1=7'h37` 和 `check_i2c`。
