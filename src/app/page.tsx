import type { Metadata } from 'next';
import { DashboardScreen } from '@/components/dashboard/dashboard-screen';
export const metadata:Metadata={title:'Dashboard | WorkRadar'};
export default async function Page({searchParams}:{searchParams:Promise<{reviewState?:string}>}) { const params=await searchParams; const reviewState=process.env.NODE_ENV!=='production' && ['loading','empty','error'].includes(params.reviewState??'')?params.reviewState as 'loading'|'empty'|'error':'ready'; return <DashboardScreen reviewState={reviewState}/>; }
