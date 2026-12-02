// Classify the delivered scene, not the upstream repository section or its
// incidental motion technique. These are timed studies, not working form inputs.
const mapping={}
const assign=(path,slugs)=>slugs.split(' ').forEach(slug=>mapping[slug]=path)
assign(['pages','structure'],'assemble-then-type-flyin scanline-assemble-flyin wireframe-draw-on page-waterfall-wall ui-strip-away-outro')
assign(['media','transitions'],'brand-frame-snap')
assign(['media','images'],'reticle-lock-on scan-bracket-sweep scanline-annotate-focus before-after-slider-scrub paparazzi-flash')
assign(['graphics','shapes'],'flyline-arc orb-flyline-relay draw-svg-trace stroke-segment-build')
assign(['layout','cards'],'attention-bounce card-stack carousel-3d cloner-depth-echo deck-deal-flyin contact-shadow-lift product-card-progressive-assemble research-card-stack-scroll')
assign(['data','metrics'],'hit-counter score-slam needle-sweep-selftest tape-scroll-fixed-pointer value-stagger-gradient')
assign(['media','products'],'radial-ripple-phone-chips picker-carousel-feature-cycle')
assign(['text','headlines'],'kanada-perspective-snap brand-ink-open letterspace-materialize text-as-mask logo-shrink-wordmark-lockup')
assign(['text','captions'],'neon-triple-marquee')
assign(['overlays','panels'],'glow-wake-sleep-panel slide-spotlight-pan corner-spotlight-reveal')
assign(['layout','arrangement'],'autolayout-gap-dial panel-to-canvas doc-park-left-pill-deal list-reveal list-stack-press row-embed radial-wave bento-light-up')
assign(['data','charts'],'diagram-cascade integration-hub-map dataviz-landscape-open')
assign(['graphics','cursors'],'cast-ensemble cursor-flyover')
assign(['text','reading'],'glass-pill-dictation-typing hashtag-to-pill-materialize')
assign(['media','playback'],'voice-waveform-live')
assign(['pages','apps'],'chip-grid-single-select-blackout segmented-thumb-hero theme-sweep-toggle palette-theme-ripple type-and-filter terminal-3d changelog-scroll-brake brake-reticle-lock timeline-travel')
assign(['graphics','icons'],'icon-flip-bloom input-morph-assemble icon-field-colorize')
export function classify(slug,fallback){return mapping[slug]||fallback}
