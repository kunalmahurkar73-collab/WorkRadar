'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { PERSONAS, PERSONA_ROLES, type Persona } from '@/domain/work-items/canonical';
import { routes } from '@/lib/routes';
import { Avatar, Button, Icon } from '@/components/ui/primitives';
import { SearchPalette } from '@/components/search/search-palette';
import { EMPTY_SEARCH_FILTERS, type SearchFilters } from '@/application/work-search';
import { DemoActionProvider, useDemoActions } from '@/components/demo-action-provider';
import { FeedbackButton } from '@/components/feedback/feedback-dialog';
import { AddWorkItem } from '@/components/add-work-item';
import { AskRadar } from '@/components/assistant/ask-radar';
import { MotionEffects } from '@/components/ui/motion-effects';

export type QuickView='all'|'focus'|'attention'|'possible'|'blocked';
interface DemoContext { quickView:QuickView;setQuickView:(view:QuickView)=>void; actor:Persona; setActor:(actor:Persona)=>void; theme:'light'|'dark'; toggleTheme:()=>void; searchQuery:string;setSearchQuery:(value:string)=>void;searchFilters:SearchFilters;setSearchFilters:(value:SearchFilters)=>void }
const Context=createContext<DemoContext|null>(null);
export function useDemoView():DemoContext { const value=useContext(Context); if(!value) throw new Error('Demo view provider missing'); return value; }
export function DemoProvider({children}:{children:ReactNode}) {
  const [actor,setActor]=useState<Persona>('Jordan Taylor');
  const [theme,setTheme]=useState<'light'|'dark'>('light');
  const [quickView,setQuickView]=useState<QuickView>('all');
  const [searchQuery,setSearchQuery]=useState('');
  const [searchFilters,setSearchFilters]=useState<SearchFilters>(EMPTY_SEARCH_FILTERS);
  useEffect(()=>{document.documentElement.dataset.theme=theme;},[theme]);
  const selectActor=(next:Persona)=>{setActor(next);setQuickView('all');setSearchQuery('');setSearchFilters(EMPTY_SEARCH_FILTERS);};
  return <Context.Provider value={{quickView,setQuickView,actor,setActor:selectActor,theme,toggleTheme:()=>setTheme(current=>current==='light'?'dark':'light'),searchQuery,setSearchQuery,searchFilters,setSearchFilters}}><DemoActionProvider>{children}</DemoActionProvider></Context.Provider>;
}
function PersonaMenu({actor,onPick}:{actor:Persona;onPick:(person:Persona)=>void}){
  const [open,setOpen]=useState(false);const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(!open)return;const down=(event:MouseEvent)=>{if(ref.current&&!ref.current.contains(event.target as Node))setOpen(false);};const key=(event:globalThis.KeyboardEvent)=>{if(event.key==='Escape')setOpen(false);};document.addEventListener('mousedown',down);document.addEventListener('keydown',key);return()=>{document.removeEventListener('mousedown',down);document.removeEventListener('keydown',key);};},[open]);
  // Mouse/touch users get this menu; keyboard and screen-reader users use the native select next to it (same value).
  return <div className="persona-menu" ref={ref}>
    <button type="button" className="persona-pill" tabIndex={-1} aria-hidden="true" aria-expanded={open} onClick={()=>setOpen(value=>!value)}><Avatar name={actor}/><span className="persona-text"><strong>{actor}</strong><small>{PERSONA_ROLES[actor].title}</small></span><span className="persona-chev" data-open={open}>▾</span></button>
    {open&&<div className="persona-list" aria-hidden="true"><p className="persona-list-title">Switch demo view</p>{PERSONAS.map(person=><button type="button" tabIndex={-1} key={person} className="persona-option" data-current={person===actor} onClick={()=>{onPick(person);setOpen(false);}}><Avatar name={person}/><span className="persona-text"><strong>{person}</strong><small>{PERSONA_ROLES[person].title}</small><em>{PERSONA_ROLES[person].focus}</em></span><span className="persona-check">{person===actor?'✓':person==='Jordan Taylor'?'Manager':''}</span></button>)}</div>}
  </div>;
}
export function AppShell({children}:{children:ReactNode}) {
  const path=usePathname(); const {actor,setActor,theme,toggleTheme}=useDemoView(); const actions=useDemoActions();
  const [paletteOpen,setPaletteOpen]=useState(false);
  useEffect(()=>{const key=(event:globalThis.KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();setPaletteOpen(true);}};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);},[]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="app-header"><div className="app-header-inner"><div className="brand"><span className="brand-icon" aria-hidden="true"><Icon name="spark" size={24}/></span><span>WorkRadar</span></div><nav className="app-nav" aria-label="Main navigation"><Link href={routes.dashboard} aria-current={path==='/'?'page':undefined}>Dashboard</Link><Link href={routes.priority} aria-current={path==='/priority'?'page':undefined}>Priority Feed</Link><Link href={routes.search} aria-current={path==='/search'?'page':undefined}>Search</Link></nav><div className="app-controls"><Button onClick={()=>setPaletteOpen(true)} aria-label="Open global search">Search <Icon name="search" size={18}/></Button><div className="demo-select persona-switch"><span className="demo-select-label" aria-hidden="true">Demo view</span><PersonaMenu actor={actor} onPick={person=>{setActor(person);setPaletteOpen(false);}}/><select aria-label="Demo view" value={actor} onChange={event=>{setActor(event.target.value as Persona);setPaletteOpen(false);}}>{PERSONAS.map(person=><option key={person} value={person}>{person} — {PERSONA_ROLES[person].title}</option>)}</select></div><Button onClick={toggleTheme} aria-label={`Switch to ${theme==='light'?'dark':'light'} theme`}>{theme==='light'?'Dark':'Light'} theme</Button><Button disabled={!actions.ready||actions.error} onClick={()=>void actions.reset()}>Reset Demo</Button></div></div><p className="demo-disclaimer">Synthetic demo · Presentation-only demonstration. Not authentication or enterprise authorization.</p></header>{actions.error&&<div className="storage-banner" role="status"><strong>Saving is unavailable right now.</strong> You can still look around, but actions and new items will not be saved. WorkRadar retries automatically every 30 seconds.</div>}<main id="main-content" key={path} className="app-main route-enter">{children}<footer className="app-footer"><span>WorkRadar · synthetic demo · simulated AI</span><FeedbackButton/></footer></main><nav className="mobile-nav" aria-label="Mobile navigation"><Link href={routes.dashboard} aria-current={path==='/'?'page':undefined}>Dashboard</Link><Link href={routes.priority} aria-current={path==='/priority'?'page':undefined}>Priority Feed</Link><Link href={routes.search} aria-current={path==='/search'?'page':undefined}>Search</Link></nav><SearchPalette open={paletteOpen} onClose={()=>setPaletteOpen(false)}/><AddWorkItem/><AskRadar/><MotionEffects/></>;
}

