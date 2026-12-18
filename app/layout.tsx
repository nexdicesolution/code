import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Nexdice Solution | Technology, Growth & Operations',description:'Digital development, marketing, e-commerce and business support for ambitious companies.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
