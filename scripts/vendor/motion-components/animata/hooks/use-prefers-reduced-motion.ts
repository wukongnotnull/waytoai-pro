"use client";

import { useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  }

  const legacyMq = mq as MediaQueryList & {
    addListener: (listener: () => void) => void;
    removeListener: (listener: () => void) => void;
  };
  legacyMq.addListener(callback);
  return () => legacyMq.removeListener(callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.static === "true";
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}
// WayToAI isolated preview: finish static Presence children without dropping component state.
import {Children,cloneElement,createElement,isValidElement} from 'react';
import {AnimatePresence as MotionPresence} from 'motion/react';
export function PreviewPresence({children,...props}:any){const reduced=usePrefersReducedMotion();const content=Children.map(children,child=>reduced&&isValidElement(child)&&typeof child.type!=="string"?cloneElement(child as any,{initial:false,exit:undefined,transition:{duration:0,delay:0,type:false},layout:false}):child);return createElement(MotionPresence,{...props,initial:reduced?false:props.initial,mode:reduced?'sync':props.mode},content)}

