import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

// WayToAI reduced-motion adaptation: subscribe to current preference, preserve state.
import {Children,cloneElement,createElement,isValidElement,useSyncExternalStore} from 'react'
import {AnimatePresence as MotionPresence} from 'motion/react'
export function isReducedMotion(){return typeof window!=='undefined'&&(window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.static==='true')}
const subscribeReduced=(notify:()=>void)=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');media.addEventListener('change',notify);return()=>media.removeEventListener('change',notify)}
export function useReducedMotion(){return useSyncExternalStore(subscribeReduced,isReducedMotion,()=>false)}
export function reducedInitial(value:any){return isReducedMotion()?false:value}
export function reducedTransition(value:any){return isReducedMotion()?{duration:0,delay:0,type:false}:value}
export function PreviewPresence({children,...props}:any){
 const reduced=useReducedMotion()
 const content=Children.map(children,child=>reduced&&isValidElement(child)?cloneElement(child as any,{initial:false,exit:undefined,transition:{duration:0,delay:0,type:false}}):child)
 return createElement(MotionPresence,{...props,initial:reduced?false:props.initial,mode:reduced?'sync':props.mode},content)
}
