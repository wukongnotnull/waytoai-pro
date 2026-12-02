// Modified by Motion Prompt: demo copy/marks, local SVG assets, and required wordmark glyphs. Upstream 59f3e9b9e936ff2bce0e18446226d770a3f2f61f.
// motion-prompt 品牌件——demo 里出现 logo / 品牌名 / 宣传语时统一用这里：
// 标志 <ShotcraftMark>（「镜刻 / Frame Chisel」：开口取景框 + 琥珀斜切，与 assets/brand/logo-mark.svg 同一组路径）、
// 字标 <ShotcraftWordmark>、品牌色 BRAND、宣传文案库 PITCH。规范见 assets/brand/BRAND.md：
// 字标全小写（不做全大写科技字标）；标志不旋转斜切、不加发光/渐变/描边/投影，琥珀是唯一强调色。
// 纯 props 函数，只依赖 react；copy demo 时连同本文件一并带上并改 import 路径。
import React from 'react';

export const BRAND = {
  name: 'motion-prompt', // 正式名：全小写 + 连字符
  short: 'motion-prompt', // 句中简称 / 空间受限时
  repo: 'motion-prompt',
  amber: '#D3923C', // 标志里的斜切色 = 品牌强调色
  ink: '#171714', // 亮底上的取景框色
  paper: '#F5F3EE', // 暗底上的取景框色（反白版）/ 浅色背景
  slate: '#B5B0A5', // 次级文字（暗底）
  font: '"Avenir Next", Avenir, Inter, "Helvetica Neue", "PingFang SC", Arial, sans-serif', // 字标字体
} as const;

// 标志的两段路径（viewBox 0 0 128 128）：frame = 开口取景框，cut = 斜切。分开导出，方便分段做动画
// （框先画出 / 斜切后划入、斜切单独上光等）。
export const MARK_PATHS = {
  frame: 'M16 64L48 24V104Z',
  cut: 'M64 24L112 64L64 104Z',
} as const;

// 标志。tone='dark' 用于暗底（取景框反白），'light' 用于亮底；frameColor / cutColor 可覆盖。
// cutProgress 0→1：斜切沿自身方向从无到有划入（默认 1 = 完整）；frameProgress 同理按取景框描出比例裁切。
export const ShotcraftMark: React.FC<{
  size?: number; tone?: 'dark' | 'light'; frameColor?: string; cutColor?: string;
  frameProgress?: number; cutProgress?: number; style?: React.CSSProperties;
}> = ({ size = 96, tone = 'dark', frameColor, cutColor, frameProgress = 1, cutProgress = 1, style }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const fp = Math.max(0, Math.min(1, frameProgress));
  const cp = Math.max(0, Math.min(1, cutProgress));
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" style={{ display: 'block', overflow: 'visible', ...style }}>
      <defs>
        {/* 取景框：自左向右揭开 */}
        <clipPath id={`f${id}`}><rect x={16} y={0} width={96 * fp} height={128} /></clipPath>
        {/* 斜切：沿 45° 方向从左下划向右上 */}
        <clipPath id={`c${id}`}><polygon points={`56,84 ${56 + 36 * cp},${84 - 36 * cp} ${84 + 36 * cp},${84 - 36 * cp} 84,84`} /></clipPath>
      </defs>
      {fp > 0 && <path d={MARK_PATHS.frame} fill={frameColor ?? (tone === 'dark' ? BRAND.paper : BRAND.ink)} clipPath={fp < 1 ? `url(#f${id})` : undefined} />}
      {cp > 0 && <path d={MARK_PATHS.cut} fill={cutColor ?? BRAND.amber} clipPath={cp < 1 ? `url(#c${id})` : undefined} />}
    </svg>
  );
};

// 字标：标志 + motion-prompt 横排（logo-lockup.svg 的比例：标志高 ≈ 字号 2.1 倍，700 字重，+0.03em 字距）。
// size = 字号（px）；只要字不要标志时 mark={false}。
export const ShotcraftWordmark: React.FC<{
  size?: number; tone?: 'dark' | 'light'; color?: string; mark?: boolean;
  markScale?: number; gap?: number; weight?: number; fontFamily?: string; style?: React.CSSProperties;
}> = ({ size = 48, tone = 'dark', color, mark = true, markScale = 2.1, gap, weight, fontFamily, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: gap ?? size * 0.5, ...style }}>
    {mark && <ShotcraftMark size={size * markScale} tone={tone} />}
    <span style={{
      fontFamily: fontFamily ?? BRAND.font,
      fontSize: size, fontWeight: weight ?? 700, lineHeight: 1, letterSpacing: '0.03em', whiteSpace: 'nowrap',
      color: color ?? (tone === 'dark' ? BRAND.paper : BRAND.ink),
    }}>{BRAND.name}</span>
  </div>
);

// 宣传文案库——要写口号 / 标题 / 副标题 / 评价时从这里挑或照这个口径改写，别编与事实不符的数字
// （卡片数、star 数、用户数这类会变的数字不要写进画面）。
export const PITCH = {
  en: {
    motto: 'Explore motion, frame by frame.',
    taglines: ['Explore motion, frame by frame.', 'A study in timing and composition.', 'Follow the rhythm.', 'From layout to motion.', 'Observe. Pause. Replay.', 'Every frame tells a story.', 'A collection of motion studies.', 'Explore the next transition.'],
    features: ['Motion studies', 'Interface layouts', 'Camera movement', 'Rhythm', 'Transitions', 'Timeline', 'Frame controls', 'Reference code'],
    praise: ['A study in rhythm.', 'Watch the timing.', 'Follow the composition.', 'Replay the movement.', 'Explore the details.'],
    works: 'Interactive motion studies · motion-prompt',
  },
  zh: {
    motto: '逐帧探索动效。',
    taglines: ['逐帧探索动效。', '观察时序与构图。', '感受运动节奏。', '从布局到动态。', '观察、暂停、重播。', '探索下一次转场。'],
    features: ['动效示例', '界面布局', '镜头运动', '节奏', '转场', '时间轴', '帧控制', '参考代码'],
    praise: ['观察运动节奏。', '跟随构图变化。', '重播每一段运动。', '探索画面细节。'],
    works: '可控动效示例 · motion-prompt',
  },
} as const;
