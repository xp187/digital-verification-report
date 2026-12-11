# TEST5、TEST6 引脚验证计划

## 1. 验证目标

验证 TEST5、TEST6 输入到 AABB 选择逻辑的完整路径，检查四种 pin 组合对 STB_A 与 STB_B 间隔的影响，以及 pin 值与 AABB 寄存器值的逐位异或关系。参考现有 `t_8b1lane_AABB` 的帧配置和边沿间隔检查。

## 2. 功能依据

- IO 表：TEST5 对应 `AABB_SEL[0]`，TEST6 对应 `AABB_SEL[1]`。
- 当前 RTL：`R_AABB_ECO = R_AABB ^ AABB_SEL_I`；有效选择值 00、01、10、11 对应 STB_B 相对 STB_A 延迟 0、4、8、16 DCLK，IO 表分别描述为 0、8、16、32 packet。
- 相关代码：`cmodel/test/HV2A31/HK1V11_digital_top/seperated_code/LINK_LOGIC.v`、`CHPI_SD_CTRL.v`，参考 `tests/t_8b1lane_AABB/aabb_checker.sv`。

## 3. 激励与环境准备

- 基于现有 AABB case，使用 3840×16 正常发图流程，保持链路 lock，确认 PORSD 和显示区有效，并保留原有数据 checker。
- 当前 `tb/chip_tb_top.sv` 的 TEST5 和 TEST6 共接 `iodata0`。实现时为目标芯片的两个外部 pin 配置独立驱动信号，默认均为 0；确认实际编译的芯片顶层连接和 pad 极性。禁止通过驱动共享的 `iodata0` 影响其他 pin。
- 在帧边界的安全时段切换输入；检查前等待 AABB 寄存器实际生效和 pin 路径稳定。CTRL_F 配置帧与观察帧的实际对应关系以环境时序为准，表中帧编号表示观察帧，不预设配置当帧立即生效。
- 检查 `LSI_PRTECT` 等生效条件，非零寄存器测试需确认 `R_AABB` 的实际值。

## 4. 帧安排

共计划 12 个有效观察帧；前八帧遍历 pin，后四帧检查非零寄存器与 pin 的异或作用。

| 观察帧 | R_AABB | TEST6 | TEST5 | 期望 R_AABB_ECO | STB_B 相对 STB_A |
|---|---|---:|---:|---|---|
| F0–F1 | 00 | 0 | 0 | 00 | 0 DCLK，0 packet |
| F2–F3 | 00 | 0 | 1 | 01 | 4 DCLK，8 packet |
| F4–F5 | 00 | 1 | 0 | 10 | 8 DCLK，16 packet |
| F6–F7 | 00 | 1 | 1 | 11 | 16 DCLK，32 packet |
| F8 | 01 | 0 | 0 | 01 | 4 DCLK，8 packet |
| F9 | 01 | 0 | 1 | 00 | 0 DCLK，0 packet |
| F10 | 10 | 0 | 0 | 10 | 8 DCLK，16 packet |
| F11 | 10 | 1 | 0 | 00 | 0 DCLK，0 packet |

F8–F11 分别验证两位寄存器对选择值的影响，以及两个对应 pin 的翻转作用。若实际配置生效时间不足以在相邻观察帧稳定切换，应调整发送配置帧或增加过渡帧，保留表中全部有效检查。

## 5. 检查点

1. 核对 TEST5、TEST6 实际引脚值和内部 `AABB_SEL_I[1:0]`，确认两位映射、极性及四种组合。
2. 核对生效的 `R_AABB[1:0]`；根据计划输入独立计算异或期望，检查 `R_AABB_ECO[1:0]`。
3. 参考现有 AABB checker，在 `R_BKDU=0` 的稳定显示区检查第 2–6 行，采样 `STB_A_PRE`、`STB_B_PRE`，检查对应上升沿和下降沿的 DCLK 间隔。0 DCLK 场景需同周期采样，确保同步边沿也能匹配。
4. 每个有效观察帧要求有 5 组上升沿和 5 组下降沿匹配；输入或被检查信号出现 X/Z、缺少边沿或间隔不符时报告错误。切换过程与配置未稳定阶段不计入有效检查。
5. 保留环境原有数据 checker；所有计划场景完成且无 UVM_ERROR/FATAL 才判 PASS。

## 6. 波形证据

记录 TEST5、TEST6、`AABB_SEL_I[1:0]`、`R_AABB[1:0]`、`R_AABB_ECO[1:0]`、`LSI_PRTECT`、`DCLK`、`R_BKDU`、`STB_A_PRE`、`STB_B_PRE`。分别保留四种 pin 组合及非零寄存器异或场景的波形，标出同向边沿间隔。

## 7. 状态

本文件为验证计划；尚未实现 case 和独立 pin 驱动，也未运行编译或仿真。实际 pad 路径、配置生效帧和测量时序需在服务器环境验证。
