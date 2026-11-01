import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {expect,it,vi} from 'vitest';
const layout=readFileSync(new URL('../layouts/HomeLayout.astro',import.meta.url),'utf8');
function load({type='reload',hash='',restoration='auto'}={}){
 const events={};
 const window={location:{hash},history:{scrollRestoration:restoration},performance:{getEntriesByType:()=>[{type}]},scrollTo:vi.fn(),addEventListener:(name,fn)=>events[name]=fn};
 const script=layout.match(/<script is:inline slot="head">([\s\S]*?)<\/script>/)?.[1];
 expect(script,'home reload reset should run early in the head').toBeTruthy();
 runInNewContext(script,{window});
 return {window,events};
}
it.each(['','#','#home'])('resets a reloaded home to the top for %s and releases restoration when leaving',hash=>{
 const {window,events}=load({hash});
 expect(window.history.scrollRestoration).toBe('manual');
 expect(window.scrollTo).toHaveBeenCalledWith({left:0,top:0,behavior:'instant'});
 window.scrollTo.mockClear();events.pageshow({persisted:false});
 expect(window.scrollTo).toHaveBeenCalledOnce();
 expect(window.history.scrollRestoration).toBe('manual');
 events.pagehide();expect(window.history.scrollRestoration).toBe('auto');
});
it.each([{type:'navigate'},{type:'back_forward'},{hash:'#work'},{hash:'#contact'}])('preserves intentional navigation: %j',options=>{
 const {window,events}=load(options);
 expect(window.scrollTo).not.toHaveBeenCalled();expect(events.pageshow).toBeUndefined();
 expect(window.history.scrollRestoration).toBe('auto');
});
it('does not pull the user away from a section selected while loading',()=>{
 const {window,events}=load();window.scrollTo.mockClear();window.location.hash='#work';events.pageshow({persisted:false});
 expect(window.scrollTo).not.toHaveBeenCalled();events.pagehide();expect(window.history.scrollRestoration).toBe('auto');
});
it('preserves an existing manual restoration preference and skips bfcache resets',()=>{
 const {window,events}=load({restoration:'manual'});window.scrollTo.mockClear();events.pageshow({persisted:true});
 expect(window.scrollTo).not.toHaveBeenCalled();expect(window.history.scrollRestoration).toBe('manual');
});
