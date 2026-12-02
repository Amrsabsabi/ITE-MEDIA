'use client';

import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';

export function PageTransition({children}:{children:React.ReactNode}){
  const pathname=usePathname();
  const previous=useRef(pathname);
  const navigated=previous.current!==pathname;
  useEffect(()=>{previous.current=pathname},[pathname]);
  return <div key={pathname} className={navigated?'route-enter':undefined}>{children}</div>;
}
