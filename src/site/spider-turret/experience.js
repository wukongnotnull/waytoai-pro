// Migrated artwork markup; labels are localized by the page builder.
export default `<div class="app" id="app">
  <div class="spider-header">
  <header class="masthead">
    <h1 class="spider-page-title">Spider Turret</h1>
    <ul class="chips">
      <li class="chip"><b class="hot" id="stateTxt">{{Idle}}</b><span>{{State}}</span></li>
      <li class="chip"><b><span id="firedTxt">0</span> {{rds}}</b><span>{{Fired}}</span></li>
      <li class="chip"><b>19</b><span>{{Active joints}}</span></li>
    </ul>
  </header>

  <section class="panel kin" aria-labelledby="kinH">
    <h2 class="spider-page-title" id="kinH">{{Kinematics & rotor}}</h2>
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

  <nav class="views" aria-label="{{Camera}}">
    <div class="group">
      <button class="pill" data-view="studio" aria-pressed="true">{{3/4 Studio}}</button>
      <button class="pill" data-view="front" aria-pressed="false">{{Front}}</button>
      <button class="pill" data-view="side" aria-pressed="false">{{Side}}</button>
      <button class="pill" data-view="rear" aria-pressed="false">{{Rear}}</button>
      <button class="pill" data-view="top" aria-pressed="false">{{Top}}</button>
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
    <button class="act" id="manualBtn" aria-haspopup="dialog" aria-controls="spiderManual" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zM12 5v15"/></svg>{{User manual}}</button>
  </div>
</div>
<div class="spider-manual-layer" id="spiderManualLayer" hidden>
<section class="spider-manual" id="spiderManual" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="manualTitle" aria-describedby="manualIntro">
  <header class="manual-head"><h2 id="manualTitle">{{User manual}}</h2><div><button type="button" class="manual-close" data-manual-close>{{Close}}</button></div></header>
  <div class="manual-body">
    <p class="manual-intro" id="manualIntro">{{Explore the model, combine motions and views, and watch the live instruments respond.}}</p>
    <div class="manual-sections"><section><h3>{{Views and zoom}}</h3><p>{{Drag the scene to rotate the camera; scroll or pinch to zoom. Choose a fixed view at the top. Turn off 360° Orbit to hold the camera still.}}</p></section>
<section><h3>{{Motions}}</h3><p>{{Use Stand, Walk, Sprint, Turn or Sit in the bottom bar. Watch the gait diagram and clearance change. Motions can be combined with camera and display modes.}}</p></section>
<section><h3>{{Aim and fire}}</h3><p>{{Enable Live control, move the pointer over the scene to aim, and click the scene to fire. This mode turns off orbit and camera dragging; switch it off to rotate the camera again. Hold Fire gatling for continuous fire, or focus the button and press Enter or Space for a burst.}}</p></section>
<section><h3>{{Precise aiming}}</h3><p>{{Drag the round Head dial to change yaw. Focus the dial with Tab: Left and Right adjust yaw, Up and Down adjust pitch. Hold Shift with Left or Right for larger turns.}}</p></section>
<section><h3>{{Wireframe and exploded view}}</h3><p>{{Wireframe reveals the mesh. Explode separates the components. Both can be enabled together, including while the robot moves. Click either button again to turn that mode off.}}</p></section>
<section><h3>{{Sound and reset}}</h3><p>{{Sound effects and Music start off on every visit and can be switched independently. Reset returns to Stand and the studio view, clears the shot count, and turns off Live control, Wireframe and Explode. Reset keeps your audio choices for this visit only.}}</p></section></div>
    <section class="manual-play"><h3>{{Try these combinations}}</h3><ul><li>{{Sprint + Low view + 360° Orbit: watch the gait from every angle.}}</li><li>{{Stand + Live control + Fire: practice aiming with the pointer.}}</li><li>{{Side view + Wireframe + Explode: inspect the joints and rotor.}}</li></ul></section>
    <div class="manual-end"><button type="button" class="manual-close" data-manual-close>{{Start exploring}}</button></div>
  </div>
</section>
</div>

`
