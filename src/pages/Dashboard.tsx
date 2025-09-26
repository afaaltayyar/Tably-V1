import { useEffect, useState } from 'react'
import { kpiAsOf } from '@/lib/rpc'
import KpiStrip from '@/components/KpiStrip'

const today = ()=> new Date().toISOString().slice(0,10)

export default function Dashboard(){
  const [asof] = useState(today())
  const [kpi, setKpi] = useState<any>(null)

  useEffect(()=>{ kpiAsOf({asof}).then(setKpi) },[asof])

  return (
    <div className="grid grid-2">
      <div className="card">
        <div style={{fontWeight:600, marginBottom:8}}>ملخص سريع</div>
        {kpi ? <KpiStrip data={kpi}/> : 'تحميل KPIs…'}
      </div>
    </div>
  )
}
