import { useNavigate } from 'react-router-dom'
import { CircleDollarSign, Users, Handshake, LineChart } from 'lucide-react'

const Item = ({label, value, hint, onClick, icon}:{label:string; value:string; hint:string; onClick:()=>void; icon:JSX.Element})=>(
  <div className="card" style={{cursor:'pointer', display:'flex', gap:12, alignItems:'center'}} onClick={onClick}>
    <div>{icon}</div>
    <div>
      <div style={{color:'#475569', fontSize:12}}>{label}</div>
      <div style={{fontSize:18, fontWeight:700}}>{value}</div>
      <div style={{color:'#64748b', fontSize:12}}>{hint}</div>
    </div>
  </div>
)

const fmt = (n:number)=> n.toLocaleString('ar-SA', { maximumFractionDigits:0 }) + ' ر.س'

export default function KpiStrip({ data }:{data:any}){
  const nav = useNavigate()
  return (
    <div className="grid grid-4">
      <Item label="رصيد البنك" value={fmt(data.bank_balance)} hint="تغير YTD" onClick={()=> nav('/drilldown?codes=1300&lock=1')} icon={<CircleDollarSign size={18}/>}/>
      <Item label="المدينون" value={fmt(data.ar_balance)} hint="تغير YTD" onClick={()=> nav('/drilldown?codes=1200&lock=1')} icon={<Users size={18}/>}/>
      <Item label="الدائنون" value={fmt(data.ap_balance)} hint="تغير YTD" onClick={()=> nav('/drilldown?codes=2100&lock=1')} icon={<Handshake size={18}/>}/>
      <Item label="صافي الربح (YTD)" value={fmt(data.pnl_ytd)} hint="مقارنة شهرية" onClick={()=> nav('/dashboard')} icon={<LineChart size={18}/>}/>
    </div>
  )
}
