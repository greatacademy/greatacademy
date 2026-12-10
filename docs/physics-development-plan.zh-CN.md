# 物理开发计划

> [English](physics-development-plan.md) | 简体中文

本文把[物理课程设计](physics-curriculum.zh-CN.md)落成里程碑：做什么、在哪些文件里、每项如何检验、什么结果允许开始下一阶段。设计文档说明物理是什么，本文说明按什么顺序构建。形式沿用[语文开发计划](chinese-development-plan.zh-CN.md)，并复用数学、英语和语文已经建成的部分。

---

## 1. 工作的组织

| 阶段 | 交付 | 需要外部提供 | 结束于 |
| :--- | :--- | :--- | :--- |
| 0 核心 | `quantity` 判定器、可要求其他学科课程的课程、参考资料、计算器、单位键盘和箭头输入（[设计 §11](physics-curriculum.zh-CN.md#11-内容模型与核心改动)） | — | 闸门 PG0 |
| 1 首批：力学 | 物理、高中物理必修和 AP Physics 1 共有的力学，约 150 个 topic，以及接上它的三门课程 | 审阅者、试点学习者 | 闸门 PG1 |
| 2 初中 | 八年级物理和九年级物理、仪器绘图和实验 topic | — | 每门课程达到其标准 |
| 3 高中和 AP 的其余部分 | 电磁学、波与光学、热学和近代物理、AP 考题和评判类 topic | 为解释打分的教师 | 每门课程达到其标准 |
| 4 高考和基于微积分的课程 | 高考物理、AP Physics C、大学物理 I 和 II | — | 每门课程达到其标准 |
| 5 近代物理和高年级课程 | 近代物理、经典力学、电磁学、量子力学、热学与统计物理 | — | 每门课程达到其标准 |

```text
P0 核心 ─► PG0 ─► P1 力学 ─► PG1 ─┬─► P2 初中
                                  ├─► P3 高中和 AP 其余部分 ─► P4 高考、基于微积分的课程 ─► P5 高年级课程
                                  └─► （P2 和 P3 顺序不限）
```

**每个里程碑的规则。**

- 每个阶段都不改动数学、英语和语文：它们的测试、内容和学习者状态都与以前一样。
- 核心保持与学科无关。只有物理需要的放在 `libs/subject-physics` 和 `content/physics`；化学也会用到的，如 `quantity`，放在 `libs/subject-math`。
- 内容为本学科编写。教材只用来参考顺序和覆盖范围，不取 OpenStax、已公开的 AP 题和高考真题的任何内容（[设计 §12](physics-curriculum.zh-CN.md#12-内容来源与权利)）。
- 每个 topic 都达到数学的教学标准：有导入，每段讲解有提示框，解答分步并检验答案。`content/physics/src/content.test.ts` 检查这一点。
- **首批能够教学之后，学习者才看到物理。** 在闸门 PG1 之前，本学科只编译和测试，不在 API 服务器和网站的学科列表（`apps/web/src/lib/catalog-figures.ts`）中注册，学习者不会遇到一个几乎为空的学科。
- **需要人的工作不阻塞不需要人的工作。** 审阅和试点在有人时进行；任何内容在达到其阶段要求的审阅之前都不面向学习者。
- 工作按规模而非日期估计：**S** 是一个包里的几次提交，**M** 跨越几个包，**L** 是大量内容或一种新的输入。
- 每个里程碑都用两种语言更新它改动的文档。阶段完成时更新[路线图](roadmap.zh-CN.md)。

## 2. 阶段 0：核心

| 编号 | 工作 | 规模 | 完成标志 |
| :--- | :--- | :--- | :--- |
| P0.1 | `libs/subject-math` 中的 `quantity` 判定器：带词头的国际单位制单位和物理中与之并用的单位，在容差内比较数值，换算同一量纲的单位，题目要求时检查有效数字，对缺少或用错单位、差 10 的幂和符号给出反馈（已完成） | M | 测试通过，`content/physics` 使用它 |
| P0.2 | `CourseDef.requires` 和 `references`、`SubjectDef.references`，以及 API 服务器对其编译的所有学科运行的 `requirementIssues`（已完成） | S | 编译器拒绝要求本学科课程的写法；其他学科中有未知课程时服务器拒绝启动 |
| P0.3 | `libs/subject-physics`，包含物理的判定器和物理量题、选择题的工具；`content/physics`，包含 `compilePhysics()`、价格、已发布 id 和测试；审计的 `ids` 和 `prices` 覆盖它（已完成） | M | `pnpm nx run-many -t typecheck test lint -p subject-physics content-physics audit` 通过 |
| P0.4 | 课程页和课程选择器列出课程的要求，并链接到对应学科 | S | 有要求的课程在网页和应用中显示这些要求 |
| P0.5 | 在网页和应用中，参考资料可在题目旁打开 | M | 提供参考资料的课程，在练习中打开它不必离开题目 |
| P0.6 | `SubjectDef.calculator`，题目旁的科学计算器 | M | 物理练习中能打开计算器，数学中按其规则禁止时不打开 |
| P0.7 | 数学输入框的单位键盘：带词头的单位，可键入 `m/s^2`，也可从键盘面板选择 | M | 在网页和手机上输入的单位能被 `quantity` 读出 |
| P0.8 | `arrows` 输入和 `forces` 判定器 | M | 受力图可在网页和手机上画出，并作为一组带名称的力评判 |

**闸门 PG0。** P0.1 到 P0.3 以及 P0.7 完成；P0.8 在第一个力的 topic 之前完成，P0.4 到 P0.6 在注册之前完成。

## 3. 阶段 1：首批，力学

### P1. 目标

物理、高中物理必修和 AP Physics 1 共有的力学，约 150 个 topic，使三门课程同时开放，并在本学科最大的部分上检验 `quantity`、`vector`、`forces`、多步题和绘图工具。

### P1.1 单位和直线运动（M，已开始）

| 工作 | 文件 |
| :--- | :--- |
| 国际单位制单位和词头、速度单位换算（已完成） | `content/physics/src/topics/units.ts` |
| 有效数字、测量和不确定度、测量误差（已完成），刻度尺由 `libs/subject-physics` 的 `ruler` 绘制，`quantity` 能读百分数 | `measurement.ts`、`uncertainty.ts`、`libs/subject-physics/src/instruments.ts` |
| 路程和位移、平均速率、平均速度、加速度（已完成） | `motion-1d.ts` |
| 匀变速直线运动的规律、自由落体、停车距离（已完成） | `uniform-acceleration.ts` |
| 位置—时间图像和速度—时间图像，以及 `libs/subject-physics` 中的图像绘图工具 `graph`，它的两条坐标轴各有自己的标度（已完成） | `motion-graphs.ts`、`libs/subject-physics/src/graph.ts` |
| 竖直上抛运动（已完成） | `uniform-acceleration.ts` |
| 标量和矢量、矢量的分解（已完成），即"矢量与平面运动"单元的头两个主题 | `vectors.ts` |
| 相对速度、平抛运动和斜抛运动（已完成），轨迹由 `graph` 绘制，坐标轴末端带箭头 | `motion-2d.ts` |
| 质点和参考系、匀变速直线运动的推论（第 n 秒内的位移、奇数比、Δx = aT²）、追及与相遇、加速度—时间图像（已完成） | `kinematics-2.ts` |

### P1.2 矢量和平面运动（M）

矢量相加和分解、相对速度、抛体运动；`vector` 判定器。

### P1.3 力和牛顿运动定律（L，已开始）

常见的力、用 `arrows` 输入画受力图、牛顿三定律、摩擦力、斜面、连接体、滑轮和弹簧，以及斜面上的物体、滑轮和弹簧的绘图工具。

| 工作 | 文件 |
| :--- | :--- |
| 重力与质量、胡克定律、合力、牛顿三定律、超重与失重、摩擦力、共点力平衡、光滑和粗糙斜面、连接体（已完成），受力图、斜面、滑轮和弹簧由绘图工具画出 | `forces.ts`、`forces-2.ts`、`libs/subject-physics/src/mechanics.ts` |
| 力的合成与分解：合力的范围、任意夹角的两个力的合成、两根绳悬挂重物（已完成） | `forces-3.ts` |
| 用 `arrows` 输入画受力图 | 等待 P0.8 |

### P1.4 圆周运动和万有引力（M，已开始）

匀速圆周运动、向心力、万有引力、天体运动。周期、频率和角速度，向心加速度和向心力，竖直面内的圆周运动，万有引力定律和卫星轨道已完成（`circular.ts`）；倾斜弯道、圆锥摆、高空中的重力加速度、计算天体质量、比较卫星的运动、宇宙速度与同步卫星、开普勒定律也已完成（`circular-2.ts`）。

### P1.5 功、能和功率；动量（L，已开始）

功、动能和势能、机械能守恒、功率、效率；冲量、动量及其守恒、碰撞：前一部分已完成（`energy.ts`、`momentum.ts`），冲量由力–时间图像下的面积求得。

AP 物理 1 的流体也已完成：密度、压强、液体内部的压强、液压系统、浮力、物体的浮沉、连续性方程和伯努利方程（`fluids.ts`），液压机、在液体中称重的物体、管道和漂浮的物体由 `libs/subject-physics/src/fluid-figures.ts` 绘制。

转动和振动也已完成：力矩、转动平衡、质心、转动惯量、转动的运动学、转动的牛顿第二定律、转动动能和角动量（`rotation.ts`），杠杆和横梁由 `libs/subject-physics/src/rotation-figures.ts` 绘制；简谐运动、弹簧振子、单摆、简谐运动的能量、简谐运动的位移–时间图像、阻尼与共振（`oscillations.ts`）。

`physics` 的机械波单元随后完成：波的性质、波速公式、波的图像、弦上的波速、波的叠加与干涉、弦和管中的驻波、波的反射、折射和衍射、多普勒效应和波的强度（`waves.ts`）。图像的坐标轴穿过中间时，它的数字标在网格底部，避开穿过坐标轴的曲线。

### P1.6 课程（S，力学部分已完成）

`content/physics/src/courses.ts` 中的 `physics`、`physics-hs-required` 和 `ap-physics-1`，各按其标准的顺序列出单元，并写明对数学的要求（[设计 §7.2](physics-curriculum.zh-CN.md#72-总表)）；各课程的其他单元由后续阶段加入。

三门课程已按目前完成的力学内容写好：`physics-hs-required` 按必修模块的顺序，`ap-physics-1` 按其课程与考试说明的顺序，从运动学到流体。

### P1.7 模拟、审阅和试点（M，等待人员）

| 工作 | 完成标志 |
| :--- | :--- |
| 在三门课程上运行模拟学生（`tools/simulate`） | 每个 topic 都能到达，没有任务过于频繁地重复同一知识点 |
| 一位在中国学校教物理的教师和一位教 AP Physics 的教师审阅首批内容 | 他们的意见已修正或记录 |
| 在 API 服务器和 `catalog-figures.ts` 中注册物理（`pnpm nx run audit:figures`） | 测试账号完成每门课程的一节课 |
| 试点 | 依据正确方法被拒的频率设定 `quantity` 的容差（[设计 §15](physics-curriculum.zh-CN.md#15-风险与问题)） |

**闸门 PG1。** 三门课程能教授其力学，首批已注册，试点中正确方法被拒的比例低于 2%。

## 4. 后续阶段

阶段 2 到 5 按[设计 §14](physics-curriculum.zh-CN.md#14-工作顺序)进行。一门课程完成的标志是：其大纲中的每个 topic 都按教学标准写成，生成器通过抽样，审计找不到与大纲的差距，配图已画好。

阶段 2 已从八年级课程 `physics-middle-1` 开始：声现象（声音的产生与传播、回声、音调、响度、音色、超声波和次声波、噪声、声的利用；`sound.ts`）和光现象（光的直线传播、光速、光的反射、平面镜成像、光的折射、透镜及其成像、照相机和眼睛、光的色散与颜色、看不见的光；`light.ts`），平面镜、透镜和波形由 `libs/subject-physics/src/optics-figures.ts` 绘制。随后是物态变化（温度计、熔化和沸腾图像、液化、升华；`heat-middle.ts`）和质量与密度（天平、量筒、密度的测量和应用；`mass-and-density.ts`），温度计、天平和量筒由 `libs/subject-physics/src/lab-figures.ts` 绘制。八年级力学补全了这门课程：长度和时间的测量、运动和速度及其图像、力、弹簧测力计、重力、摩擦力、牛顿第一定律和二力平衡、固体、液体和大气的压强、流体压强与流速、浮力与物体的浮沉（`mechanics-middle.ts`），实验图中加入了停表和弹簧测力计。功、功率、机械能、杠杆、滑轮和机械效率结束了八年级（`machines-middle.ts`），杠杆、滑轮组、斜面和热机冲程由 `libs/subject-physics/src/machine-figures.ts` 绘制；九年级的 `physics-middle-2` 从分子热运动、内能、比热容、热机、热值、热机效率和能量守恒开始（`heat-energy-middle.ts`）。九年级接着是电学：电荷、电路、电流和电压及其电表、电阻、欧姆定律在电路中的应用、电阻的测量、电能和电功率、焦耳定律和生活用电（`electricity-middle.ts`），然后是磁现象、电生磁、电动机、磁生电、电磁波和能源（`magnetism-middle.ts`），电表表盘、电能表、螺线管和滑动变阻器由 `libs/subject-physics/src/electric-figures.ts` 绘制。

静电场已为 `physics` 和 `physics-hs-required` 写好：电荷、库仑定律、多个电荷的作用力、电场强度、电场线、电势、匀强电场、等势面、电容器和带电粒子的运动（`electrostatics.ts`），电场线、平行板、带电粒子的偏转和直线上的电荷由 `libs/subject-physics/src/field-figures.ts` 绘制。两门课程随后加入直流电路：电流、欧姆定律、电阻率、串联和并联电路及其组合、由电流计改装的电表、电功率和电热、电动机、电动势和内阻及其测量、动态电路（`circuits.ts`），电路图由 `libs/subject-physics/src/circuit-figures.ts` 绘制。随后是磁场：两门课程都有磁感线、磁感应强度和磁通量，`physics` 还有安培力、洛伦兹力、带电粒子在磁场中的圆周运动、有界磁场、速度选择器、质谱仪、回旋加速器和霍尔效应（`magnetism.ts`），轨迹在 `libs/subject-physics/src/magnet-figures.ts` 中按电荷的正负积分画出。`physics` 接着是电磁感应与交变电流：法拉第电磁感应定律和楞次定律、动生电动势与导轨上的导体棒、自感和互感、涡流、交变电流的产生和描述、变压器、远距离输电、LC 振荡与电磁波、传感器（`induction.ts`），磁铁与圆环、直导线旁的线框和变压器由 `libs/subject-physics/src/induction-figures.ts` 绘制。`physics` 在机械波之后是光：折射定律、折射率与光速、全反射、玻璃砖和棱镜中的光路、薄透镜成像公式和球面镜、双缝干涉与测量光的波长、薄膜干涉、衍射、偏振和激光（`optics.ts`），折射、玻璃砖、棱镜、双缝和条纹加进了 `libs/subject-physics/src/optics-figures.ts`。流体之后是热学：分子动理论、分子力、温度和内能、气体压强、气体实验定律、水银柱和活塞封闭的气体、固体和液体，以及热力学定律和 p–V 图上的过程（`thermal.ts`），气缸和水银管由 `libs/subject-physics/src/thermal-figures.ts` 绘制。近代物理是 `physics` 的最后一个单元：黑体辐射与能量子、光电效应及遏止电压和相关图像、光子的动量、物质波、原子模型、玻尔模型、放射性、衰变、半衰期、结合能、裂变和聚变（`modern.ts`），辐射曲线、能级图、射线在场中的径迹和比结合能曲线由 `libs/subject-physics/src/modern-figures.ts` 绘制。有了这些，两门课程用已写好的主题排成：`physics-hs-selective` 按教材顺序覆盖选择性必修模块，从动量到原子与原子核；`ap-physics-2` 按其课程与考试说明的七个单元，从热力学到近代物理。高中物理必修增加了狭义相对论的基本假设、时间延缓、长度收缩和牛顿力学的局限性，以及带计算的能量转化、耗散与能源（`relativity-and-energy.ts`）；运动学、阻力、变力做功、势能、质心、转动惯量、应力应变和冲量的微积分版本（`calculus-mechanics.ts`）留给大学物理 I。随后是电磁学的微积分版本：连续带电体的电场、高斯定理、导体、用积分求电势、电容与电介质、RC 电路、毕奥–萨伐尔定律和安培环路定理、用微积分表述的法拉第定律、电感、LC 和 RLC 电路、麦克斯韦方程组以及电磁波的能量和动量（`calculus-em.ts`），高斯面、带电体和指数曲线由 `libs/subject-physics/src/em-figures.ts` 绘制；有了它们，`ap-physics-c-em` 按其课程与考试说明的六个单元排成。随后是大学物理 I 的其余部分：点积与叉积、纯滚动、角动量矢量、由微分方程描述的振动、复摆和扭摆、阻尼振动与受迫振动、用微积分处理的万有引力、刚体平衡和波的功率（`university-mechanics.ts`），以及热膨胀、热传导、能量均分、绝热过程、熵和卡诺循环（`university-thermal.ts`）；有了它们，`ap-physics-c-mechanics` 按其七个单元排成，`university-physics-1` 按其十二个单元排成。

## 5. 贯穿所有阶段

- **测试。** 每个内容包的测试都要：无警告地编译本学科，检查它要求的每门课程都存在（与数学一起运行 `requirementIssues`），抽样每个生成器，保持价格最新，并守住教学标准。每次提交前在几个种子下读一读生成的题目。
- **价格和 id。** 改动文字或题目后运行 `pnpm nx run audit:prices`；新增 topic 后运行 `pnpm nx run audit:ids`。
- **什么会让计划停下。** 判定器过于频繁地拒绝正确答案，手机上无法画图，或审阅者发现首批内容教不会。
