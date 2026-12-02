'use client';

import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import Lenis from 'lenis';

export function SmoothScrollProvider(){
  const pathname=usePathname();
  const instance=useRef<Lenis|null>(null);

  useEffect(()=>{
    const pointer=window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow=window.matchMedia('(max-width: 760px)');
    const iosVersion=/iP(?:hone|ad|od).*OS (\d+)[_.]/.exec(navigator.userAgent);
    const desktopIPad=navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
    const ipadSafariVersion=desktopIPad?/Version\/(\d+)/.exec(navigator.userAgent):null;
    const legacyIOS=(iosVersion!==null&&Number(iosVersion[1])<16)||(ipadSafariVersion!==null&&Number(ipadSafariVersion[1])<16);
    const sync=()=>{
      instance.current?.destroy();
      instance.current=null;
      if(reduced.matches||legacyIOS)return;
      const touchMode=!pointer.matches||narrow.matches;
      instance.current=new Lenis({
        autoRaf:true,
        anchors:true,
        lerp:.11,
        wheelMultiplier:.9,
        smoothWheel:true,
        syncTouch:touchMode,
        ...(touchMode?{syncTouchLerp:.09,touchInertiaExponent:1.8,touchMultiplier:1}:{}),
        stopInertiaOnNavigate:true,
      });
    };
    sync();
    pointer.addEventListener('change',sync);
    reduced.addEventListener('change',sync);
    narrow.addEventListener('change',sync);
    return()=>{
      pointer.removeEventListener('change',sync);
      reduced.removeEventListener('change',sync);
      narrow.removeEventListener('change',sync);
      instance.current?.destroy();
      instance.current=null;
    };
  },[]);

  useEffect(()=>{instance.current?.reset()},[pathname]);
  return null;
}
