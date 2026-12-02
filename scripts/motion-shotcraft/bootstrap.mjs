// Runs before the runtime bundle: cold-load parent state and a useful failure
// state must exist even when the bundle itself cannot be downloaded.
export function bootstrap() {
  window.mpShotcraftState={playing:parent===window,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}
  addEventListener('message',event=>{
    if(event.source===parent&&event.data?.type==='mp-lucian-play')window.mpShotcraftState={playing:event.data.playing===true,reduced:event.data.reducedMotion===true}
  })
  addEventListener('error',()=>{
    window.mpShotcraftFailed=true
    document.documentElement.dataset.previewStatus='failed'
    let label='Preview unavailable. Open the reference code.'
    try {const p=new URL(document.referrer).pathname;if(!p.startsWith('/en/'))label=p.startsWith('/zh-TW/')?'預覽無法載入，請查看參考程式碼。':'预览无法加载，请查看参考代码。'}catch{}
    const root=document.getElementById('root')
    if(root){root.replaceChildren();const message=document.createElement('p');message.setAttribute('role','alert');message.textContent=label;root.append(message)}
    if(parent!==window)parent.postMessage({type:'mp-preview-status',status:'failed'},'*')
  },true)
}
