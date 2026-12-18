import type { Metadata } from 'next';
import { PriorityFeedScreen } from '@/components/priority-feed/priority-feed-screen';
export const metadata:Metadata={title:'Priority Feed | WorkRadar'};
export default async function Page({searchParams}:{searchParams:Promise<{reviewState?:string}>}) { const params=await searchParams; const reviewState=process.env.NODE_ENV!=='production' && ['loading','empty','error'].includes(params.reviewState??'')?params.reviewState as 'loading'|'empty'|'error':'ready'; return <PriorityFeedScreen reviewState={reviewState}/>; }
