import React,{useState} from 'react'
import {usePreviewMotion} from './mount'
export function art(color='#9b6b4c'){return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><rect width="320" height="240" fill="${color}"/><circle cx="100" cy="80" r="45" fill="#fff" opacity=".6"/><path d="M50 220L210 40L290 220Z" fill="#171714" opacity=".6"/></svg>`)}
export const arts=['#9b6b4c','#486e78','#77804f'].map(art)
export function FiftyShell({slug,children,result}:{slug:string,children:React.ReactNode,result?:React.ReactNode}){const {reduced}=usePreviewMotion();return <main data-fifty={slug} data-reduced={reduced}><section className="fifty-stage">{children}</section><output className="fifty-result">{result||'Local sample · no external service'}</output></main>}

export function useCanvasSupport(){const [available]=useState(()=>{try{return !!document.createElement("canvas").getContext("2d")}catch{return false}});return available}
