> 来源：`HK1V11_top_20261204/tests/t_8b1lane_XON/VERIFICATION_PLAN.md`。此附件描述测试计划，不代表仿真通过。

# XON 引脚验证计划

## 验证目标

验证正常发图过程中 XON 拉低及释放时，数字输出控制和 SIM_OUT 的响应与恢复。根据用户确认，XON 低电平保持 10 us，低电平时每个有效 SIM_OUT 通道预期为 10'h088。

## 测试流程

1. XON 默认高，使用正常 CHPI 配置发图，等待两个 VS_O 上升沿。
2. 检查 XON 向数字输入传递，将 XON 拉低；保持 10 us，在第 9 us 采样检查。
3. 释放 XON，检查引脚传递；等待下一帧，检查数字控制恢复和 SIM_OUT 无未知值。

## 检查点

- XON 高、低时，XON_I 和 XON_buf 正确跟随。
- XON 低电平期间，检查 960 个通道的 SIM_OUT 为 10'h088；在 POFF_DRA_AMP=0 时检查 HIZ_SRC1/2、HSR_DRA、DRA_CS、CS_VCOM。
- 恢复阶段检查数字控制恢复、SIM_OUT 无 X/Z。通用 analog scoreboard 关闭，当前未独立比较恢复后图像数据。
- 正常发帧与检查均完成，无 UVM_ERROR/FATAL；缺少有效激励或超时不可判 PASS。

## 状态与范围

IO 表描述 XON 用于上下电；运行中切换是本专项场景，是否符合使用条件需设计确认。当前已生成 case，尚未运行 VCS/UVM；有效通道范围、真实模拟宏传递及恢复时序待服务器验证。模拟端电压及实际放电行为不由数字检查证明。
