'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PERSONAS, PERSONA_ROLES, type Persona } from '@/domain/work-items/canonical';
import { routes } from '@/lib/routes';
import { Avatar, Button, Icon } from '@/components/ui/primitives';
import { SearchPalette } from '@/components/search/search-palette';
import { EMPTY_SEARCH_FILTERS, type SearchFilters } from '@/application/work-search';
import { DemoActionProvider, useDemoActions } from '@/components/demo-action-provider';
import { AddWorkItem } from '@/components/add-work-item';
import { AskRadar } from '@/components/assistant/ask-radar';
import { MotionEffects } from '@/components/ui/motion-effects';

interface DemoContext { actor:Persona; setActor:(actor:Persona)=>void; theme:'light'|'dark'; toggleTheme:()=>void; searchQuery:string;setSearchQuery:(value:string)=>void;searchFilters:SearchFilters;setSearchFilters:(value:SearchFilters)=>void }
const Context=createContext<DemoContext|null>(null);
export function useDemoView():DemoContext { const value=useContext(Context); if(!value) throw new Error('Demo view provider missing'); return value; }
export function DemoProvider({children}:{children:ReactNode}) {
  const [actor,setActor]=useState<Persona>('Jordan Taylor');
  const [theme,setTheme]=useState<'light'|'dark'>('light');
  const [searchQuery,setSearchQuery]=useState('');
  const [searchFilters,setSearchFilters]=useState<SearchFilters>(EMPTY_SEARCH_FILTERS);
  useEffect(()=>{document.documentElement.dataset.theme=theme;},[theme]);
  const selectActor=(next:Persona)=>{setActor(next);setSearchQuery('');setSearchFilters(EMPTY_SEARCH_FILTERS);};
  return <Context.Provider value={{actor,setActor:selectActor,theme,toggleTheme:()=>setTheme(current=>current==='light'?'dark':'light'),searchQuery,setSearchQuery,searchFilters,setSearchFilters}}><DemoActionProvider>{children}</DemoActionProvider></Context.Provider>;
}
export function AppShell({children}:{children:ReactNode}) {
  const path=usePathname(); const {actor,setActor,theme,toggleTheme}=useDemoView(); const actions=useDemoActions();
  const [paletteOpen,setPaletteOpen]=useState(false);
  useEffect(()=>{const key=(event:globalThis.KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();setPaletteOpen(true);}};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);},[]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="app-header"><div className="app-header-inner"><div className="brand"><span className="brand-icon" aria-hidden="true"><Icon name="spark" size={24}/></span><span>WorkRadar</span></div><nav className="app-nav" aria-label="Main navigation"><Link href={routes.dashboard} aria-current={path==='/'?'page':undefined}>Dashboard</Link><Link href={routes.priority} aria-current={path==='/priority'?'page':undefined}>Priority Feed</Link><Link href={routes.search} aria-current={path==='/search'?'page':undefined}>Search</Link></nav><div className="app-controls"><Button onClick={()=>setPaletteOpen(true)} aria-label="Open global search">Search <Icon name="search" size={18}/></Button><label className="demo-select persona-switch"><span className="demo-select-label">Demo view</span><span className="persona-pill" aria-hidden="true"><Avatar name={actor}/><span className="persona-text"><strong>{actor}</strong><small>{PERSONA_ROLES[actor].title}</small></span><span className="persona-chev">▾</span></span><select value={actor} onChange={event=>{setActor(event.target.value as Persona);setPaletteOpen(false);}}>{PERSONAS.map(person=><option key={person} value={person}>{person} — {PERSONA_ROLES[person].title}</option>)}</select></label><Button onClick={toggleTheme} aria-label={`Switch to ${theme==='light'?'dark':'light'} theme`}>{theme==='light'?'Dark':'Light'} theme</Button><Button disabled={!actions.ready||actions.error} onClick={()=>void actions.reset()}>Reset Demo</Button></div></div><p className="demo-disclaimer">Synthetic demo · Presentation-only demonstration. Not authentication or enterprise authorization.</p></header><main id="main-content" key={path} className="app-main route-enter">{children}</main><nav className="mobile-nav" aria-label="Mobile navigation"><Link href={routes.dashboard} aria-current={path==='/'?'page':undefined}>Dashboard</Link><Link href={routes.priority} aria-current={path==='/priority'?'page':undefined}>Priority Feed</Link><Link href={routes.search} aria-current={path==='/search'?'page':undefined}>Search</Link></nav><SearchPalette open={paletteOpen} onClose={()=>setPaletteOpen(false)}/><AddWorkItem/><AskRadar/><MotionEffects/></>;
}

