import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:{default:'ITE Media — Crafting Digital Experiences',template:'%s | ITE Media'},description:'ITE Media creative studio. Design, social media, video production, branding, photography, and content creation.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('ite-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){document.documentElement.dataset.theme='dark'}"}}/></head><body>{children}</body></html>}
