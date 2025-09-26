import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ledgerByCodesAsOf } from '@/lib/rpc'
import DrilldownTable from '@/components/DrilldownTable'

const today = ()=> new Date().toISOString().slice(0,10)

export default function Drilldown(){
  const loc = useLocation()
  const params = new URLSearchParams(loc.search)
  const [asof, setAsof] = useState(params.get('asof') || today())
  const codes = (params.get('codes') || '1300').split(',').filter(Boolean)

  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    setLoading(true)
    ledgerByCodesAsOf({ asof, codes }).then(setRows).finally(()=> setLoading(false))
  },[asof, codes.join('|')])

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:600}}>تفاصيل الحركة</div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <span>حتى تاريخ</span>
          <input className="input" type="date" value={asof} onChange={(e)=> setAsof(e.target.value)}/>
        </div>
      </div>
      {loading? 'تحميل…' : <DrilldownTable rows={rows}/>}
    </div>
  )
}
