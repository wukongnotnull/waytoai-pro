// Observe successful native writes, never replace them with a fake clipboard.
export async function observeClipboard(context){
 await context.addInitScript(()=>{if(window===top&&navigator.clipboard){
  const record=async(fn,value,text)=>{const active=navigator.userActivation.isActive;try{await fn(value);window.__writtenText=await text();window.__copyWrite={active};window.__copyError=null}catch(error){window.__copyError={message:String(error),focused:document.hasFocus(),active};throw error}}
  const writeText=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=text=>record(writeText,text,async()=>text)
  if(navigator.clipboard.write){const write=navigator.clipboard.write.bind(navigator.clipboard);navigator.clipboard.write=items=>record(write,items,async()=>(await items[0].getType('text/plain')).text())}
 }})
}
