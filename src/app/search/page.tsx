import type { Metadata } from 'next';
import { SearchScreen } from '@/components/search/search-screen';
export const metadata:Metadata={title:'Search | WorkRadar'};
export default async function Page({searchParams}:{searchParams:Promise<{reviewState?:string}>}){const params=await searchParams;const state=process.env.NODE_ENV!=='production'&&['loading','error'].includes(params.reviewState??'')?params.reviewState as 'loading'|'error':'ready';return <SearchScreen reviewState={state}/>;}
