import type { Metadata } from 'next';
import { ItemDetailsScreen } from '@/components/item-details/item-details-screen';
export const metadata:Metadata={title:'Work Item Details | WorkRadar'};
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <ItemDetailsScreen id={id}/>;}
