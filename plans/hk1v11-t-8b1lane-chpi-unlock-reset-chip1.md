> 来源：`HK1V11_top_20261204/tests/t_8b1lane_chpi_unlock_reset/VERIFICATION_PLAN.md`。此附件描述测试计划，不代表仿真通过。

# CHPI 寄存器 unlock reset 验证计划

## 目标和范围

通过 CHPI 写入 CTRL_F 和 CTRL_L 的可写寄存器，检查写入值；强制 unlock 后检查需要复位的字段和需要保持的字段。按 CHIP_SEL=0、1 分别运行，使用同一套检查流程。I2C-only、只读和 reserved 位不作为写入目标。参考 `HK1V11_Register_20261203.xlsm`、现有 CHPI regw case 和 I2C unlock reset case；实现前逐字段核对最新版表及 RTL。

## 配置及写入

1. 正常训练链路，确认进入可接收配置状态。I2C_EN 保持关闭，以便检查正常 unlock reset 域；不通过 I2C 写入目标寄存器。
2. checksum 关闭：CTRL_F 的 `CTRLF_CHECKSUM=4'h5`。密码保护以协议配置满足写入条件；如通过测试配置绕过保护，必须确认不影响 unlock reset，而不是强制屏蔽复位。记录实际方式。
3. 每个可写字段以寄存器表中的默认值按位取反作为写入值，经 CTRL_F、CTRL_L 发送。CTRL_L 按帧配置；最后一帧最后一行使用配置中的 FSYNC=1 和 BKDU=1，检查写入及 unlock 后复位为 0。checksum 控制字段设为关闭，密码字段按访问条件设置；控制链路的字段必要时分组运行，无法覆盖时记录原因。
4. 配置稳定后，按寄存器地址和可写字段 mask 检查实际存储值与发送值。检查必须先于 unlock；未写入成功的字段不能计作后续 reset 覆盖。预期独立于 DUT 当前读值。

## 强制 unlock 与检查

1. 写入检查完成后，暂停或结束 CHPI 发送，避免 unlock 期间或检查前再次覆盖寄存器。
2. 参考现有 I2C case，force `chip_tb_top.u_HK1V11.cr_done_lane = 0`，确认实际 unlock reset 生效并等待规定稳定时间。I2C_EN 须保持关闭。
3. 逐地址、逐字段依据最新寄存器表的 unlock reset 属性比较：参与复位的字段等于表中默认值；保持字段等于已确认的默认值取反写入值。同一字节使用独立 mask 处理，避免将保持位当作默认值。对依赖锁状态或有特殊复位域的字段按规格单列预期。
4. 检查结束后 release force。异常日志包含 CHIP_SEL、地址、字段或 mask、写入值、预期值和实际值。

## 覆盖与通过标准

- 分别列出 CHIP_SEL=0、1 的 CTRL_F/CTRL_L 目标字段、写入值、复位或保持属性及检查结果；列明无法覆盖的字段及原因。
- 每个目标字段均完成写入和 unlock 后检查；无非预期 UVM_ERROR/UVM_FATAL。测试不能以检查次数为零或未完成提前结束判通过。
- 保存 FSDB 和日志，至少观察一次配置写入、实际 unlock reset 以及字段复位/保持。编译和 DUT 仿真在服务器执行，结果单独记录。

两个 CHIP_SEL case 已生成，编译及 DUT 仿真待服务器执行。
