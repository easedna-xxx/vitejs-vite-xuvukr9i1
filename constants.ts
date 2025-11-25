
import { ObjectiveSpec, SubjectiveSpec } from './types';

export const INITIAL_OBJECTIVE_SPECS: ObjectiveSpec[] = [
  // 1. 光学几何 (Optical Geometry)
  {
    id: '1',
    category: '1. 光学几何 (Optical Geometry)',
    item: 'Eyebox 尺寸 (眼盒)',
    definition: '驾驶员能看清图像的有效眼点范围',
    value: '≥130x150mm',
    target: '130x150mm',
    remark: '3D容差设计，不需眼球追踪即可看清',
  },
  {
    id: '2',
    category: '1. 光学几何 (Optical Geometry)',
    item: 'FOV (视场角)',
    definition: '水平 x 垂直 角度',
    value: '13° x 4°',
    target: '≥12° x 4°',
    remark: 'H: 10°-15°, V: 4°-8°',
  },
  {
    id: '3',
    category: '1. 光学几何 (Optical Geometry)',
    item: 'VID (虚像距离)',
    definition: '人眼到虚像平面的感知距离',
    value: '2.5m - 100m (连续变焦)',
    target: '2.5m - 无穷远',
    remark: '设计值 ≥1.1m (物理光路)',
  },
  {
    id: '4',
    category: '1. 光学几何 (Optical Geometry)',
    item: '下视角 (Look Down)',
    definition: '显示内容中心视角',
    value: '-4° (-4.5° ~ -3.5°)',
    target: '-4° ± 0.5°',
    remark: '常显区与AR区需光路分离',
  },
  {
    id: '20',
    category: '1. 光学几何 (Optical Geometry)',
    item: '画面俯仰角/偏航角',
    definition: 'Image Rotation / Tilt',
    value: '0°',
    target: 'TBD',
    remark: '需软件校正或光机物理调节',
  },
  {
    id: '21',
    category: '1. 光学几何 (Optical Geometry)',
    item: '畸变 (Distortion)',
    definition: '静态畸变与动态畸变',
    value: '< 2%',
    target: '< 1.5%',
    remark: 'AR显示: -1° ~ -2.5°',
  },

  // 2. 画质显示 (Image Quality)
  {
    id: '5',
    category: '2. 画质显示 (Image Quality)',
    item: '入眼亮度 (Max)',
    definition: '白场最大亮度',
    value: '13,000 nits',
    target: '≥14,000 nits',
    remark: '满足亮室环境可见性',
  },
  {
    id: '22',
    category: '2. 画质显示 (Image Quality)',
    item: '入眼亮度 (Min)',
    definition: '暗室最低亮度',
    value: '1 nit (LD方案)',
    target: '0.1 nit',
    remark: '避免夜间背景发光',
  },
  {
    id: '6',
    category: '2. 画质显示 (Image Quality)',
    item: '对比度 (Contrast)',
    definition: '棋盘格对比度',
    value: '100,000:1 (LD开启)',
    target: '100,000:1',
    remark: 'Local Dimming 分区需 ≥150',
  },
  {
    id: '7',
    category: '2. 画质显示 (Image Quality)',
    item: '分辨率 (PPD)',
    definition: 'Pixels Per Degree',
    value: '≥80 PPD',
    target: '≥80 PPD',
    remark: '含3D部分，清晰度关键指标',
  },
  {
    id: '23',
    category: '2. 画质显示 (Image Quality)',
    item: 'MTF',
    definition: '调制传递函数 @6lp/mm',
    value: '2D > 0.5',
    target: '3D > TBD',
    remark: '衡量光学系统的锐度',
  },
  {
    id: '24',
    category: '2. 画质显示 (Image Quality)',
    item: '色彩均匀性',
    definition: '全屏色彩偏差',
    value: '无明显色偏/彩虹纹',
    target: 'Δu\'v\' < 0.02',
    remark: '特别是边缘区域',
  },

  // 3. 3D特性 (3D Performance)
  {
    id: '10',
    category: '3. 3D特性 (3D Performance)',
    item: '3D 串扰 (Crosstalk)',
    definition: '左右眼图像干扰',
    value: '≤ 1%',
    target: '≤ 1%',
    remark: '重影要求的核心',
  },
  {
    id: '25',
    category: '3. 3D特性 (3D Performance)',
    item: '重影 (Ghosting)',
    definition: '双眼视差',
    value: '< 0.6 mrad',
    target: '< 0.6 mrad',
    remark: '需根据挡风玻璃参数定制楔形角',
  },

  // 4. 结构与电子 (Mech & EE)
  {
    id: '13',
    category: '4. 结构与电子 (Mech & EE)',
    item: '整机体积',
    definition: 'Envelope Volume',
    value: '5L',
    target: '≤ 5L',
    remark: 'Z方向厚度控制在50mm以内',
  },
  {
    id: '14',
    category: '4. 结构与电子 (Mech & EE)',
    item: 'Sunload (耐阳光)',
    definition: '抗阳光倒灌能力',
    value: '≥ 1400 nit (镜片耐温)',
    target: '无聚焦烧损',
    remark: '关键可靠性指标',
  },
  {
    id: '16',
    category: '4. 结构与电子 (Mech & EE)',
    item: '功耗',
    definition: 'Power Consumption',
    value: '200W (LD@100% OZR)',
    target: '≤ 150W',
    remark: '150W (NLD模式)',
  },
  {
    id: '17',
    category: '4. 结构与电子 (Mech & EE)',
    item: '接口 (Interface)',
    definition: 'Video Input',
    value: 'LVDS',
    target: 'LVDS / GMSL',
    remark: '支持双通道视频输入',
  }
];

export const INITIAL_SUBJECTIVE_SPECS: SubjectiveSpec[] = [
  // --- 1. 3D感知与深度质量 (3D Perception) ---
  {
    id: 's2',
    category: '1. 3D感知与深度质量',
    dimension: '3D 串扰 (Crosstalk)',
    criteria: '左眼是否看到右眼图像，导致画面不清或眩晕',
    method: '暗室/亮室，显示高对比度网格，单眼交替闭合观察',
    acceptanceLevel: '主要信息无重影，无明显视觉疲劳',
    envState: ['暗室', '亮室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's11',
    category: '1. 3D感知与深度质量',
    dimension: '虚像距离一致性',
    criteria: '整个视场内（中心到边缘）的虚像距离感是否统一',
    method: '使用长焦相机对焦中心与边缘，检查清晰度平面一致性',
    acceptanceLevel: '中心边缘对焦平面差异不可察觉',
    envState: ['暗室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's5',
    category: '1. 3D感知与深度质量',
    dimension: '头动畸变 (Swim)',
    criteria: '头部移动时，3D物体是否存在几何形变或空间位置漂移',
    method: '亮室，头部在Eyebox内上下左右移动(±5cm)',
    acceptanceLevel: '物体形状稳定，无“果冻效应”',
    envState: ['亮室', '暗室'],
    userState: ['动态'],
    productState: ['静态'],
    sceneState: ['静态']
  },

  // --- 2. 光学画质 (Optical Quality) ---
  {
    id: 's1',
    category: '2. 光学画质',
    dimension: '暗场背景 (Black Level)',
    criteria: '全黑背景下，是否存在可见的光斑或矩形亮框',
    method: '暗室(0 lux)，输入全黑信号，观察FOV区域',
    acceptanceLevel: '无可见背景亮框，Local Dimming生效',
    envState: ['暗室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's10',
    category: '2. 光学画质',
    dimension: '全景畸变 (Distortion)',
    criteria: '网格线是否弯曲，四角是否拉伸变形',
    method: '显示标准棋盘格(Checkerboard)，拍摄并叠加标准网格比对',
    acceptanceLevel: '畸变 < 2%，无明显枕形/桶形畸变',
    envState: ['暗室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's6',
    category: '2. 光学画质',
    dimension: '边缘色彩均一性',
    criteria: '不同视角下，全白画面的色彩一致性',
    method: '暗室，头部移动至Eyebox边缘，观察白场颜色变化',
    acceptanceLevel: '无明显偏色 (Color Shift)',
    envState: ['暗室'],
    userState: ['动态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's12',
    category: '2. 光学画质',
    dimension: '散斑噪声 (Speckle)',
    criteria: '纯色块（尤其是绿色）表面是否有颗粒状闪烁',
    method: '显示纯绿/纯白画面，观察表面质感',
    acceptanceLevel: '无明显磨砂感',
    envState: ['暗室', '亮室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's13',
    category: '2. 光学画质',
    dimension: '彩虹纹 (Rainbow Effect)',
    criteria: '快速扫视时，高亮边缘是否出现红绿蓝分离',
    method: '暗室，显示高对比白线条，头部快速左右摆动',
    acceptanceLevel: '无可见彩虹边缘',
    envState: ['暗室'],
    userState: ['动态'],
    productState: ['静态'],
    sceneState: ['静态']
  },

  // --- 3. 动态响应与延迟 (Dynamic Response) ---
  {
    id: 's7',
    category: '3. 动态响应与延迟',
    dimension: 'AR 渲染流畅度',
    criteria: '高帧率动画是否存在卡顿或撕裂',
    method: '播放60fps导航指引动画 (S turn)',
    acceptanceLevel: '动画流畅，无丢帧卡顿',
    envState: ['暗室', '亮室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['动态']
  },
  {
    id: 's8',
    category: '3. 动态响应与延迟',
    dimension: '系统显示延迟 (Latency)',
    criteria: '输入信号变更到光机显示的延迟',
    method: '使用高速相机(240fps)拍摄输入源与屏幕刷新',
    acceptanceLevel: '延迟 < 50ms',
    envState: ['暗室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['动态']
  },
  {
    id: 's14',
    category: '3. 动态响应与延迟',
    dimension: '动态拖影 (Motion Blur)',
    criteria: '快速移动的物体后方是否有残影',
    method: '显示高速移动的白色方块，拍摄轨迹',
    acceptanceLevel: '边缘锐利，拖影长度 < 2 pixels',
    envState: ['暗室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['动态']
  },
  
  // --- 4. 极端环境稳定性 (Stability) ---
  {
    id: 's3',
    category: '4. 极端环境稳定性',
    dimension: '高亮可读性',
    criteria: '模拟强阳光背景下，信息是否清晰可读',
    method: '亮室，使用高亮灯箱(10,000 nits)作为背景',
    acceptanceLevel: '对比度足够，文字轮廓清晰',
    envState: ['亮室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's4',
    category: '4. 极端环境稳定性',
    dimension: '周边视野闪烁 (Flicker)',
    criteria: '人眼余光对高频闪烁的敏感度',
    method: '亮室，直视前方，用余光感受高亮白色色块',
    acceptanceLevel: '无感知闪烁',
    envState: ['亮室'],
    userState: ['静态'],
    productState: ['静态'],
    sceneState: ['静态']
  },
  {
    id: 's9',
    category: '4. 极端环境稳定性',
    dimension: '震动清晰度',
    criteria: '模拟车辆怠速或颠簸时，图像是否模糊',
    method: '将HUD置于震动台(随机波谱)，显示细小文字',
    acceptanceLevel: '文字无模糊，光路稳定',
    envState: ['亮室', '暗室'],
    userState: ['静态'],
    productState: ['动态'],
    sceneState: ['静态']
  }
];
