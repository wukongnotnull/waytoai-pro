// Migrated artwork markup; labels are localized by the page builder.
export default `<div class="app" id="app">
  <div class="spider-header">
  <header class="masthead">
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span>{{Interactive 3D artwork}}</p>
    <div class="title-row">
    <h1>Spider Turret</h1>
    <ul class="chips">
      <li class="chip">{{State:}} <b class="hot" id="stateTxt">{{Idle}}</b></li>
      <li class="chip">{{Fired:}} <b id="firedTxt">0</b> {{rds}}</li>
      <li class="chip chip-quiet">{{19 active joints}}</li>
    </ul>
    </div>
  </header>

  <nav class="views" aria-label="{{Camera}}">
    <div class="group">
      <button class="pill" data-view="studio" aria-pressed="true">{{3/4 Studio}}</button>
      <button class="pill" data-view="front" aria-pressed="false">{{Front}}</button>
      <button class="pill" data-view="side" aria-pressed="false">{{Side}}</button>
      <button class="pill" data-view="rear" aria-pressed="false">{{Rear}}</button>
      <button class="pill" data-view="low" aria-pressed="false">{{Low}}</button>
    </div>
    <div class="group">
      <button class="pill solid" id="orbitBtn" aria-pressed="true">{{360° Orbit}}</button>
      <button class="pill solid" id="liveBtn" aria-pressed="false" title="{{Aim the head with the pointer, click the stage to fire}}">{{Live control}}</button>
    </div>
  </nav>
  </div>

  <section class="stage" id="stage" aria-label="{{3D model of the spider turret. Drag to orbit, scroll to zoom.}}">
    <svg class="reticle" viewBox="-500 -500 1000 1000" aria-hidden="true">
      <circle r="470"/>
      <circle r="380" class="dash"/>
      <circle r="250"/>
      <g id="ticks"></g>
      <path d="M-560 0H-440M440 0H560M0 -560V-440M0 440V560"/>
    </svg>
    <div class="heat" id="heat" aria-hidden="true"></div>
    <p class="bore" id="boreTxt">{{000° N · Turret bore axis}}</p>
  </section>

  <section class="panel kin" aria-labelledby="kinH">
    <div class="panel-head">
      <h2 class="label" id="kinH">{{Kinematics & rotor}}</h2>
      <span class="badge" id="gaitBadge">{{Standing}}</span>
    </div>
    <div class="diagrams">
      <figure class="diagram">
        <svg viewBox="-60 -60 120 120" aria-hidden="true">
          <circle r="50" class="svg-faint" stroke-dasharray="2 4"/>
          <path d="M0-56V-46M0 46V56M-56 0H-46M46 0H56" class="svg-faint"/>
          <path id="yawWedge" class="svg-wedge" d=""/>
          <line id="yawLine" class="svg-yaw" x1="0" y1="0" x2="0" y2="-46"/>
          <g id="gaitLegs"></g>
          <circle r="10" class="svg-paper"/>
          <circle r="3" class="svg-accent"/>
        </svg>
        <figcaption>{{4-limb gait & yaw}}</figcaption>
      </figure>
      <figure class="diagram">
        <svg viewBox="-50 -50 100 100" aria-hidden="true">
          <circle r="46" class="svg-faint" stroke-dasharray="2 4"/>
          <circle r="38" class="svg-ink"/>
          <g id="rotor"></g>
          <circle r="5" class="svg-accent"/>
        </svg>
        <figcaption>{{6×28mm bore rotor}}</figcaption>
      </figure>
    </div>
    <div class="tiles">
      <div class="tile"><strong id="rpmTxt">0 RPM</strong><span>{{Rotary cadence}}</span></div>
      <div class="tile is-hot" id="tempTile"><strong id="tempTxt">{{28°C Cold}}</strong><span>{{Barrel core}}</span></div>
      <div class="tile"><strong id="aimTxt">0° / 0°</strong><span>{{Gimbal aim}}</span></div>
      <div class="tile"><strong id="clearTxt">560 mm</strong><span>{{Clearance}}</span></div>
    </div>
  </section>

  <section class="dims" aria-label="{{Dimensions and quick views}}">
    <p class="fiction-note">{{Fictional design · all specifications are illustrative}}</p>
    <p class="measure">
      <span><b>1.97m</b><small>{{Height}}</small></span><i>×</i>
      <span><b>1.86m</b><small>{{Length}}</small></span><i>·</i>
      <span><b>420kg</b><small>{{148 parts}}</small></span>
    </p>
    <div class="thumbs">
      <button class="thumb" data-thumb="side" aria-pressed="false"><img alt="" width="56" height="56">{{Side}}</button>
      <button class="thumb" data-thumb="front" aria-pressed="false"><img alt="" width="56" height="56">{{Front}}</button>
      <button class="thumb" data-thumb="top" aria-pressed="false"><img alt="" width="56" height="56">{{Top}}</button>
      <button class="thumb" data-thumb="rear" aria-pressed="false"><img alt="" width="56" height="56">{{Rear}}</button>
    </div>
  </section>

  <aside class="panel bp" aria-labelledby="bpH">
    <div class="panel-head">
      <h2 id="bpH"><span class="tag">DWG-06</span>{{Sub-assembly CAD blueprints}}</h2>
      <span class="count">{{3 modules}}</span>
    </div>
    <div class="bp-list">
      <article class="bp-card">
        <header><span class="tag accent">01</span><h3>{{6-barrel gatling cannon}}</h3><span class="readout" id="bpRpm">0 RPM</span></header>
        <figure class="bp-fig">
          <svg viewBox="0 0 360 150" aria-label="{{Side elevation of the gatling cannon}}">
            <path class="fl" d="M118 42V24h56v18"/>
            <path class="ln" d="M126 42V32h40v10"/>
            <rect class="fl" x="26" y="50" width="18" height="62" rx="5"/>
            <rect class="fl" x="40" y="40" width="130" height="82" rx="16"/>
            <path class="ln" d="M70 40v82M106 40v82M140 40v82"/>
            <circle class="ln" cx="88" cy="81" r="20"/><circle class="ln" cx="88" cy="81" r="12"/><circle class="ln" cx="88" cy="81" r="4"/>
            <rect class="fl" x="170" y="48" width="12" height="66" rx="3"/>
            <rect class="fl" x="182" y="53" width="148" height="8"/>
            <rect class="fl" x="182" y="64" width="148" height="8"/>
            <rect class="fl" x="182" y="75" width="148" height="12"/>
            <rect class="fl" x="182" y="90" width="148" height="8"/>
            <rect class="fl" x="182" y="101" width="148" height="8"/>
            <rect class="fl" x="214" y="47" width="9" height="68" rx="2"/>
            <rect class="fl" x="296" y="49" width="8" height="64" rx="2"/>
            <rect class="fl" x="328" y="51" width="6" height="60" rx="1"/>
            <path class="dim" d="M26 134H334M26 130v8M334 130v8M182 128v10"/>
            <text x="94" y="146">520</text><text x="246" y="146">700</text>
          </svg>
        </figure>
        <dl class="specs"><div><dt>{{Caliber}}</dt><dd>6× 28mm</dd></div><div><dt>{{Breech}}</dt><dd>{{Rotary drum}}</dd></div><div><dt>{{Max feed}}</dt><dd>3,600 RPM</dd></div></dl>
      </article>

      <article class="bp-card">
        <header><span class="tag">02</span><h3>{{Spherical head & exhausts}}</h3><span class="readout" id="bpAim">0° / 0°</span></header>
        <figure class="bp-fig">
          <svg viewBox="0 0 360 150" aria-label="{{Elevation of the spherical head}}">
            <rect class="fl" x="150" y="8" width="64" height="18" rx="4"/>
            <path class="ln" d="M162 8V3h40v5"/>
            <rect class="fl" x="168" y="26" width="28" height="16"/>
            <path class="fl" d="M108 64l28-8v10l-28 8zM104 78l30-7v10l-30 7zM104 93l30-6v10l-30 6zM108 108l28-5v10l-28 5zM114 122l24-4v9l-24 4z"/>
            <circle class="fl" cx="182" cy="92" r="52"/>
            <path class="ln" d="M132 108c30 12 70 12 100 0"/>
            <circle class="ln" cx="190" cy="92" r="30"/><circle class="ln" cx="190" cy="92" r="18"/><circle class="ln" cx="190" cy="92" r="5"/>
            <rect class="fl" x="230" y="70" width="16" height="42" rx="3"/>
            <path class="ln" d="M230 84h16M230 98h16"/>
            <rect class="fl" x="160" y="140" width="44" height="8"/>
            <path class="dim" d="M120 146H116V38h4M260 40v104"/>
            <text x="264" y="95">840</text>
          </svg>
        </figure>
        <dl class="specs"><div><dt>{{Optics}}</dt><dd>{{T-visor + cam}}</dd></div><div><dt>{{Manifold}}</dt><dd>{{6× exhausts}}</dd></div><div><dt>{{Gimbal}}</dt><dd>360° / +45°</dd></div></dl>
      </article>

      <article class="bp-card">
        <header><span class="tag">03</span><h3>{{Articulated spider limb}}</h3><span class="readout" id="bpClear">560 mm</span></header>
        <figure class="bp-fig">
          <svg viewBox="0 0 360 150" aria-label="{{Elevation of one spider limb}}">
            <g transform="rotate(-6 210 64)">
              <rect class="fl" x="150" y="54" width="114" height="20" rx="2"/>
              <path class="ln" d="M154 59H260M154 69H260"/>
              <path class="ln" d="M170 50h70" stroke-dasharray="3 3"/>
            </g>
            <circle class="fl" cx="268" cy="58" r="14"/><circle class="ln" cx="268" cy="58" r="6"/>
            <path class="fl" d="M140 72C126 98 116 120 126 146C136 126 152 102 162 78Z"/>
            <path class="ln" d="M138 92c-6 14-9 28-8 42"/>
            <circle class="fl" cx="150" cy="70" r="12"/><circle class="ln" cx="150" cy="70" r="4"/>
            <path class="dim" d="M150 36H268M150 32v8M268 32v8M104 70v76M100 70h8M100 146h8"/>
            <text x="196" y="31">310</text><text x="66" y="112">355</text>
          </svg>
        </figure>
        <dl class="specs"><div><dt>{{Femur L1}}</dt><dd>{{310mm I-beam}}</dd></div><div><dt>{{Tibia L2}}</dt><dd>{{355mm shin}}</dd></div><div><dt>{{Anchor}}</dt><dd>{{2-pad pincer}}</dd></div></dl>
      </article>
    </div>
  </aside>

  <div class="dock" role="toolbar" aria-label="{{Turret controls}}">
    <div class="group" role="group" aria-label="{{Gait}}">
      <button class="act" data-gait="stand" aria-pressed="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/></svg>{{Stand}}</button>
      <button class="act" data-gait="walk" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M5 6l6 6-6 6M12 6l6 6-6 6"/></svg>{{Walk}}</button>
      <button class="act" data-gait="sprint" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 6l7 6-7 6zM12 6l7 6-7 6z"/></svg>{{Sprint}}</button>
      <button class="act" data-gait="turn" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5"/></svg>{{Turn}}</button>
      <button class="act" data-gait="sit" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>{{Sit}}</button>
    </div>
    <div class="dial-wrap">
      <svg class="dial" id="dial" viewBox="-25 -25 50 50" tabindex="0" role="slider" aria-label="{{Head yaw}}" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0">
        <circle r="23" fill="var(--card)" stroke="var(--ink)" stroke-width="1.6"/>
        <path d="M0-23v5M0 18v5M-23 0h5M18 0h5" stroke="var(--ring)" stroke-width="1.2"/>
        <g id="dialHand"><line y2="-14" stroke="var(--ink)" stroke-width="1.4"/><circle cy="-14" r="4" fill="var(--accent)"/></g>
        <circle r="2.2" fill="var(--ink)"/>
      </svg>
      <div class="dial-read"><span>{{Head 360°}}</span><b id="dialTxt">0° / 0°</b></div>
    </div>
    <button class="fire" id="fireBtn"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg><span id="fireLbl">{{Fire gatling}}</span></button>
    <div class="group" role="group" aria-label="{{Audio}}">
      <button class="act soft icon-only" id="sfxBtn" aria-pressed="false" aria-label="{{Sound effects}}" title="{{Sound effects}}"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="on-only" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="off-only" d="M17 9l5 6M22 9l-5 6"/></svg></button>
      <button class="act soft icon-only" id="musicBtn" aria-pressed="false" aria-label="{{Music}}" title="{{Music}}"><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path class="off-only" d="M3 3l18 18"/></svg></button>
    </div>
    <div class="group" role="group" aria-label="{{Display}}">
      <button class="act" id="wireBtn" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>{{Wireframe}}</button>
      <button class="act hot" id="explodeBtn" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5"/></svg>{{Explode}}</button>
      <button class="act icon-only" id="resetBtn" aria-label="{{Reset turret}}"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5"/></svg></button>
    </div>
  </div>
</div>

`
