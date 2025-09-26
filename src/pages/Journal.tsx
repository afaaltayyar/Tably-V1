import { useState } from 'react'
import { addJournal } from '@/lib/rpc'

type Line = { account:string; debit:number; credit:number; memo?:string }

const emptyLine = ():Line => ({ account:'1200', debit:0, credit:0, memo:'' })

export default function Journal(){
  const [date, setDate] = useState(()=> new Date().toISOString().slice(0,10))
  const [period, setPeriod] = useState(()=> date.slice(0,7))
  const [ref, setRef] = useState('')
  const [note, setNote] = useState('')
  const [lines, setLines] = useState<Line[]>([ emptyLine(), { account:'4000', debit:0, credit:0, memo:'' } ])
  const [msg, setMsg] = useState<string>('')
  const [busy, setBusy] = useState(false)

  const totalDebit = lines.reduce((s,l)=> s + Number(l.debit||0), 0)
  const totalCredit= lines.reduce((s,l)=> s + Number(l.credit||0), 0)
  const balanced = Math.abs(totalDebit - totalCredit) < 0.001

  const addLine = ()=> setLines(l=>[...l, emptyLine()])
  const removeLine = (i:number)=> setLines(l=> l.filter((_,idx)=> idx!==i))
  const updateLine = (i:number, patch:Partial<Line>)=> setLines(ls=> ls.map((l,idx)=> idx===i?{...l, ...patch}:l))

  const submit = async (e:React.FormEvent)=>{
    e.preventDefault()
    if (!balanced){ setMsg('القيد غير متوازن'); return }
    setBusy(True => true)
    try{
      await addJournal({ date, period, ref, note, lines })
      setMsg('✅ تم ترحيل القيد بنجاح')
      setRef(''); setNote(''); setLines([emptyLine(), { account:'4000', debit:0, credit:0, memo:'' }])
    } catch(err:any){
      setMsg('تعذر الحفظ: ' + (err?.message||err))
    } finally {
      setBusy(false)
      setTimeout(()=> setMsg(''), 2500)
    }
  }

  return (
    <div className="card">
      <h3 style={{marginTop:0}}>إضافة قيد</h3>
      <form onSubmit={submit}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4, minmax(0,1fr))',gap:12}}>
          <label>التاريخ<br/><input className="input" type="date" value={date} onChange={e=>{setDate(e.target.value); setPeriod(e.target.value.slice(0,7))}}/></label>
          <label>الفترة المحاسبية<br/><input className="input" type="month" value={period} onChange={e=>setPeriod(e.target.value)}/></label>
          <label>مرجع<br/><input className="input" value={ref} onChange={e=>setRef(e.target.value)} placeholder="#REF"/></label>
          <label>ملاحظة<br/><input className="input" value={note} onChange={e=>setNote(e.target.value)} placeholder="اختياري"/></label>
        </div>

        <div style={{marginTop:16}}>
          <table>
            <thead>
              <tr>
                <th>الحساب</th><th>مدين</th><th>دائن</th><th>البيان</th><th></th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i)=>(
                <tr key={i}>
                  <td>
                    <select className="input" value={l.account} onChange={e=> updateLine(i, {account:e.target.value})}>
                      <option value="1200">1200 — مدينون</option>
                      <option value="1300">1300 — بنك</option>
                      <option value="2100">2100 — دائنون</option>
                      <option value="4000">4000 — إيرادات</option>
                      <option value="5000">5000 — مصروفات</option>
                    </select>
                  </td>
                  <td><input className="input" type="number" value={l.debit} onChange={e=> updateLine(i, {debit:Number(e.target.value), credit:0})}/></td>
                  <td><input className="input" type="number" value={l.credit} onChange={e=> updateLine(i, {credit:Number(e.target.value), debit:0})}/></td>
                  <td><input className="input" value={l.memo||''} onChange={e=> updateLine(i, {memo:e.target.value})}/></td>
                  <td><button type="button" className="btn" onClick={()=> removeLine(i)}>حذف</button></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>الإجمالي</td>
                <td>{totalDebit.toLocaleString('ar-SA')}</td>
                <td>{totalCredit.toLocaleString('ar-SA')}</td>
                <td colSpan={2}>{balanced? 'متوازن ✅' : 'غير متوازن ❌'}</td>
              </tr>
            </tfoot>
          </table>
          <div style={{marginTop:8}}>
            <button type="button" className="btn" onClick={addLine}>+ سطر جديد</button>
          </div>
        </div>

        <div style={{marginTop:16, display:'flex', gap:8}}>
          <button className="btn" disabled={!balanced || busy} type="submit">حفظ وترحيل</button>
          {msg && <div style={{alignSelf:'center', color: msg.startsWith('✅') ? '#059669' : '#b91c1c'}}>{msg}</div>}
        </div>
      </form>
    </div>
  )
}
