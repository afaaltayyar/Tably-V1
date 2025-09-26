import type { Journal, Line } from '@/lib/rpc'

export const chart = [
  { code:'1000', name:'أصول متداولة', type:'asset' },
  { code:'1100', name:'صندوق', type:'asset' },
  { code:'1200', name:'مدينون', type:'asset' },
  { code:'1300', name:'بنك', type:'asset' },
  { code:'2000', name:'خصوم متداولة', type:'liability' },
  { code:'2100', name:'دائنون', type:'liability' },
  { code:'3000', name:'حقوق ملكية', type:'equity' },
  { code:'4000', name:'إيرادات', type:'revenue' },
  { code:'5000', name:'مصروفات', type:'expense' },
] as const

let seq = 1
const db: Journal[] = []

export function clear(){ db.length = 0; seq = 1 }
export function list(){ return [...db].sort((a,b)=> a.date.localeCompare(b.date)) }
export function add(j: Omit<Journal,'id'>){ const rec={...j, id:String(seq++)}; db.push(rec); return rec }

function entry(date:string, note:string, lines:Line[], period?:string, ref?:string){
  const totalDebit = lines.reduce((s,l)=> s + (l.debit||0), 0)
  const totalCredit = lines.reduce((s,l)=> s + (l.credit||0), 0)
  if (Math.abs(totalDebit - totalCredit) > 0.001) throw new Error('Unbalanced entry')
  return add({ date, period: period ?? date.slice(0,7), ref, note, lines })
}

// Heavy seeding with focus on revenue/expenses/AP/AR
export function seedHeavy(months=6, perMonth=60){
  clear()
  const today = new Date()
  for (let m=months-1; m>=0; m--){
    const base = new Date(today.getFullYear(), today.getMonth()-m, 1)
    for (let i=0; i<perMonth; i++){
      const d = new Date(base.getFullYear(), base.getMonth(), 1 + Math.floor(Math.random()*28))
      const date = d.toISOString().slice(0,10)
      const type = Math.random()
      if (type < 0.35){
        const amt = 5000 + Math.floor(Math.random()*15000)
        entry(date, 'فاتورة عميل', [
          { account:'1200', debit: amt, credit:0, memo:'مدينون' },
          { account:'4000', debit: 0, credit:amt, memo:'إيراد مبيعات' },
        ])
      } else if (type < 0.65){
        const amt = 1000 + Math.floor(Math.random()*8000)
        entry(date, 'مصروف تشغيلي', [
          { account:'5000', debit: amt, credit:0, memo:'مصروف' },
          { account:'1300', debit: 0, credit:amt, memo:'صرف بنك' },
        ])
      } else if (type < 0.85){
        const amt = 4000 + Math.floor(Math.random()*12000)
        entry(date, 'شراء مورد', [
          { account:'1000', debit: amt, credit:0, memo:'أصل متداول' },
          { account:'2100', debit: 0, credit:amt, memo:'دائنون' },
        ])
      } else {
        const amt = 2000 + Math.floor(Math.random()*12000)
        entry(date, 'تحصيل عميل', [
          { account:'1300', debit: amt, credit:0, memo:'إيداع بنك' },
          { account:'1200', debit: 0, credit:amt, memo:'تخفيض مدينون' },
        ])
      }
    }
  }
  return list()
}

export function trialBalance(asof:string){
  const end = new Date(asof)
  const accs = new Map(chart.map(a=>[a.code,{...a, debit:0, credit:0, balance:0} as any]))
  for(const j of list()){
    if (new Date(j.date) > end) continue
    for(const l of j.lines){
      const a = accs.get(l.account); if(!a) continue
      a.debit += l.debit||0; a.credit += l.credit||0; a.balance += (l.debit||0) - (l.credit||0)
    }
  }
  return Array.from(accs.values())
}
