// Uses the gallery's freezeable preview clock; no callbacks leave the sandbox.
(function(){
  'use strict';
  var interactive = new URLSearchParams(location.search).get('interactive') === '1';
  document.documentElement.dataset.interactive=String(interactive);
  var reduced=matchMedia('(prefers-reduced-motion: reduce)');
  var parentReduced=false;
  function staticMode(){document.documentElement.dataset.static=String(reduced.matches||parentReduced)}
  staticMode();reduced.addEventListener('change',staticMode);
  window.addEventListener('message',function(e){if(e.source===parent&&e.data&&e.data.type==='mp-lucian-play'){parentReduced=!!e.data.reducedMotion;staticMode()}});
  new MutationObserver(function(){
    if(document.documentElement.classList.contains('paused')||reduced.matches||parentReduced)document.getAnimations().forEach(function(a){if(a.playState==='running')a.pause()});
  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});
  document.addEventListener('click',function(e){var a=e.target.closest('a');if(a)e.preventDefault()});
  document.addEventListener('submit',function(e){e.preventDefault()});
  window.addEventListener('error',function(){document.documentElement.dataset.previewStatus='failed'});
  if(!interactive){
    var step=0;
    setInterval(function(){
      if(reduced.matches||parentReduced)return;
      var sample=document.body.dataset.sample;step++;
      if(sample==='text-reveal'){var scroll=document.querySelector('.reveal-scroll');if(scroll)scroll.scrollTop=step%2?scroll.scrollHeight:0}
      else if(sample==='tabs'){var tabs=document.querySelectorAll('[role=tab]');if(tabs.length)tabs[step%tabs.length].click()}
      else if(sample==='dropdown'){var trigger=document.querySelector('[aria-haspopup=menu]');if(trigger){trigger.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,button:0,pointerType:'mouse'}));trigger.click()}}
      else if(sample==='liquid-gooey'){var button=document.querySelector('.menu-toggle');if(button)button.click()}
      else if(sample==='animated-beam'){var reverse=document.querySelector('.connection-reverse');if(reverse)reverse.click()}
      else if(sample==='thinking-orbs'){var options=document.querySelectorAll('.orb-options button');if(options.length)options[step%options.length].click()}
      else if(sample==='voice-glow'){var level=document.querySelector('.voice-toggle');if(level)level.click()}
      else if(sample==='magnetic-button'){var b=document.querySelector('[data-slot=magnetic-button]');if(b){var r=b.getBoundingClientRect();b.dispatchEvent(new MouseEvent('mousemove',{bubbles:true,clientX:r.x+(step%2?.8:.2)*r.width,clientY:r.y+r.height*.4}))}}
    },2200);
  }
})();
