# TEST11 / M_BCC 验证计划

## 1. 验证目标

验证主芯片 TEST11 对 BCC 接收器 M 值选择的控制：TEST11 为 0 时选择自动计算值，为 1 时选择 `BCC_M[3:0]` 寄存器值；同时确认两种模式下 BCC 命令及应答能够正常工作。

## 2. 功能依据

- `TEST11` 对应数字输入 `M_BCC_I`，经数字逻辑传至 BCC 接收器的 `M_BCC`。
- `BCC_M[3:0]` 位于 I2C 地址 `0x93[3:0]`，RTL 输出默认值为 `2`，输出受 `LSI_PRTECT` 控制。
- 接收器自动值为 `max(2 * boe_bcc_prescale_low - boe_bcc_prescale, 0)`，手动值来自 `BCC_M`；所选值用于上升沿后的 `sample_mask_cnt` 计算。
- 依据本地 `LINK_LOGIC.v`、`LINK_PANEL_CTRL.v`、`bcc_ctrl/boe_rx_bcc_decoder.v` 及 `LC_CPUWR.v`。编译服务器所用 RTL 版本和模拟宏路径需与本地核对。

## 3. 环境与配置

- 使用 `t_bcc_mode1` 的 BCC agent、scoreboard 和复位流程，不发送图像；主芯片 TEST11 通过 `test11_drive` / `test11_pin` 独立驱动，其他芯片仍保持原有连接。
- 等待 350 us 后，通过 I2C 对设备 `0x62` 的 `0xF0/0xF1` 写入 `0x5A/0xA5`，再对设备 `0x70` 的 `0x30` 写入 `0x72`，打开寄存器配置通路。
- 向 `0x93` 写入 `0x02`；手动模式测试前根据当时自动值选择 `2` 或 `3` 并写回，以便切换时两条来源可区分。
- 沿用 BCC 环境的实际引脚及应答检查，不强制数字 `M_BCC_I`。若模拟宏未将 TEST11 传至数字输入，case 应报错，此时不能声称已经覆盖完整 pin 通路。

## 4. 测试流程与检查点

| 步骤 | 激励 | 检查 |
|---|---|---|
| 1 | TEST11=0，配置 `BCC_M=2` | 数字输入为 0；所选 M 与 RTL 自动计算值一致。 |
| 2 | 自动模式下分配 SD ID `10101`，发送 EQ=2 | 复用 BCC scoreboard 检查 ID 分配应答和 EQ 应答；命令结束后再次检查自动值选择。 |
| 3 | 依据步骤 2 后的自动值设置 `BCC_M=2` 或 `3`，切换 TEST11=1 | 数字输入为 1；BCC 解码器收到写入的 `BCC_M`，所选 M 等于该值。 |
| 4 | 手动模式下发送 EQ=4 | 检查 EQ 应答，命令结束后再次检查手动值选择；最后将 TEST11 恢复为 0。 |

每次切换后等待 1 us 再采样。case 在命令前后离散采样选择值，并未持续监测命令期间所有时钟周期；自动模式目前比较 RTL 输出与其内部自动计算结果，并非独立重算公式。

## 5. 判定与波形

- 完成全部步骤，pin 传递、寄存器值、M 来源及 BCC 应答均正确，且无 `UVM_ERROR` / `UVM_FATAL`，判定 PASS。
- 建议观察 `TEST11`、`test11_drive`、`M_BCC_I`、`M_BCC`、`BCC_M[3:0]`、`boe_bcc_prescale_low`、`boe_bcc_prescale`、`boe_bcc_prescale_low_high_delta_t`、`boe_bcc_prescale_low_high_delta`、`sample_mask_cnt` 和 BCC 总线。

## 6. 当前状态

case 已生成并登记回归；本地仅完成 Python 语法、安装和重复安装检查，尚未完成 VCS/UVM 编译及仿真。模拟宏的 TEST11 通路、I2C 生效和两种模式的 BCC 实际应答均需服务器确认。
