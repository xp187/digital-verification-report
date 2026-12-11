# LOOP_SEL 引脚验证计划

## 1. 验证目标

验证主芯片 `LOOP_SEL[2:0]` 到数字配置逻辑的传递，覆盖八种输入组合对 CDR ICP 和 KVCO 默认配置的影响，并验证寄存器覆盖及复位恢复。此计划检查数字配置选择，不判断模拟环路带宽或实际电流值。

## 2. 功能依据

当前本地 RTL 中，`LOOP_SEL_I` 经 `BUFFER_I.LOOP_SEL_buf` 传至 `LC_CPUWR.Loop_sel`：

- `Loop_sel[2]` 选择 `reg_kvco_ctrl` 默认值：0 对应 A，1 对应 8。
- `Loop_sel[1:0]` 选择 `reg_cdr_icp` 默认值：00、01、10、11 分别对应 4、6、8、C。
- `reg_cdr_rlpf` 默认值为 C，不由 LOOP_SEL 选择。
- `LSI_PRTECT=1` 且相应地址的写入标记有效时，`reg_cdr_icp` 和 `reg_kvco_ctrl` 分别由 `0x25[7:4]` 和 `0x26[7:4]` 的寄存器值覆盖。

依据 `BUFFER_I.v`、`LINK_CONFIG_CTRL.v` 和 `LC_CPUWR.v`。实现前需对照最新 IO 表原始映射表及服务器实际 RTL；当前数字顶层和模拟宏是否具备完整 pin 连接也需确认。

## 3. 环境准备

- 为主芯片 `LOOP_SEL[2:0]` 提供独立驱动；若芯片端口为 inout，使用变量驱动 wire，再连接端口。其他芯片连接保持原样。
- 确认实际芯片顶层和模拟宏将三个 pin 传至数字输入；检查外部输入与 `LOOP_SEL_I`、`LOOP_SEL_buf` 一致。不能以 force 内部信号冒充完整 pin 通路覆盖。
- 默认值阶段避免通过 CTRL_F 或 I2C 意外写入 `0x25`、`0x26`。本地 RTL 在地址写入时置位相应写入标记，即便写入默认值也可能影响后续选择。
- 覆盖阶段采用环境已有解锁及写入方式，确认 `LSI_PRTECT`、寄存器值和写入标记实际生效；采样前等待信号稳定。

## 4. 测试步骤

### 4.1 八种默认配置

复位后，确认两个写入标记均为 0。依次设置以下组合并检查 pin 传递和输出（数值为十六进制）：

| LOOP_SEL[2:0] | reg_kvco_ctrl | reg_cdr_icp | reg_cdr_rlpf |
|---|---|---|---|
| 000 | A | 4 | C |
| 001 | A | 6 | C |
| 010 | A | 8 | C |
| 011 | A | C | C |
| 100 | 8 | 4 | C |
| 101 | 8 | 6 | C |
| 110 | 8 | 8 | C |
| 111 | 8 | C | C |

每次切换后等待稳定；若输入或被检查输出出现 X/Z，应报告错误。

### 4.2 寄存器覆盖

1. 根据当前环境解锁并写入 `0x25[7:4]`，使用不同于 4、6、8、C 的 ICP 测试值；确认 `LSI_PRTECT`、写入标记及写入值生效。
2. 切换 LOOP_SEL，检查 `reg_cdr_icp` 保持写入值，尚未被覆盖的 `reg_kvco_ctrl` 仍随 `LOOP_SEL[2]` 变化。
3. 写入 `0x26[7:4]`，使用不同于 A、8 的 KVCO 测试值；确认写入标记及写入值生效。
4. 再次切换 LOOP_SEL，检查 `reg_cdr_icp` 和 `reg_kvco_ctrl` 均保持各自的寄存器值。

### 4.3 复位恢复

触发能清除 `R_REG37_F_WR` 和 `R_REG38_F_WR` 的实际复位；确认两个标记清零，之后切换 LOOP_SEL 时两个输出重新遵循第 4.1 节的默认映射。具体复位方式需结合 `N_RST_NLOCK_NORMAL` 在服务器上的连接确定。

## 5. 判定与波形

八种默认组合、两个独立覆盖及复位恢复均完成，检查值正确且无 `UVM_ERROR`、`UVM_FATAL` 时判定 PASS。

建议观察 `LOOP_SEL[2:0]`、`LOOP_SEL_I`、`LOOP_SEL_buf`、`LSI_PRTECT`、`R_REG37_F_WR`、`R_REG38_F_WR`、`R_REG37_F`、`R_REG38_F`、`reg_cdr_icp`、`reg_kvco_ctrl`、`reg_cdr_rlpf`、写入地址及复位信号。

## 6. 状态

仅完成验证计划，尚未实现 case、修改 testbench 或运行 VCS/UVM。最新 IO 映射、服务器 RTL 和模拟宏 pin 通路待确认。
