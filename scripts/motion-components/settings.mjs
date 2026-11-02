// These exact props are shared by the demos and copied prompts.
export const settings = {
  'file-drop': { multiple:true },
  'magnetic-button': { strength:14 },
  'text-reveal': { text:'Make every interaction feel considered.', stagger:0.09, delay:0, once:false, as:'p' },
  'aurora-background': { intensity:'vivid' },
  tabs: { idPrefix:'sample-tabs' },
  dropdown: { side:'bottom',align:'center',sideOffset:8 },
  slider: { min:0,max:100,step:10,showSteps:true,showValue:true,size:'compact',label:'Volume',valuePosition:'bottom' },
  'border-beam': { size:'md',colorVariant:'colorful',strength:0.7,theme:'light' },
  'liquid-gooey': { blur:6,contrast:18,fill:'#171717',shadow:'0 2px 6px rgba(0,0,0,.08)' },
  'metal-fx': { variant:'button',preset:'chromatic',theme:'light',strength:1,disableGlow:true },
  'animated-beam': { curvature:24,duration:3,pathWidth:3,gradientStartColor:'#8b5cf6',gradientStopColor:'#22d3ee' },
  'carousel-dots': { count:4,autoplay:{duration:3200,loop:true} },
  'thinking-indicator': { showIcon:true,size:'default' },
  'thinking-orbs': { state:'working',size:64,theme:'light',speed:1 },
  'voice-glow': { level:0.45,theme:'light',colorVariant:'colorful',sensitivity:1,idle:0.1,reach:1.4 },
}
