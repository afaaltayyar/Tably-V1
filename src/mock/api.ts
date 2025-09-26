import { chart, list as listAll, add as addOne, seedHeavy, trialBalance } from './store'
import type { Journal, Line } from '@/lib/rpc'

export { chart, seedHeavy }

export async function listJournal(){ return listAll() }

export async function addJournal(payload: { date:string; period?:string; ref?:string; note?:string; lines: Line[] }){
  const rec = addOne({ date: payload.date, period: payload.period ?? payload.date.slice(0,7), ref: payload.ref, note: payload.note, lines: payload.lines })
  return rec
}

export async function kpiAsOf({ asof }:{asof:string}){
  const tb = trialBalance(asof)
  const bal = (code:string)=> tb.find(r=>r.code===code)?.balance ?? 0
  const rev = tb.filter(r=>r.type==='revenue').reduce((s,r)=>s+r.balance,0)
  const exp = tb.filter(r=>r.type==='expense').reduce((s,r)=>s+r.balance,0)
  return { bank_balance: bal('1300'), ar_balance: bal('1200'), ap_balance: bal('2100'), pnl_ytd: rev-exp, mom:{bank:0,ar:0,ap:0,pnl:0} }
}

export async function ledgerByCodesAsOf({ asof, codes }:{asof:string; codes:string[]}){
  const end = new Date(asof)
  const out:any[] = []
  let running = 0
  for(const j of listAll()){
    if(new Date(j.date) > end) continue
    for(const l of j.lines){
      if (!codes.includes(l.account)) continue
      running += (l.debit||0)-(l.credit||0)
      out.push({ date:j.date, ref:j.ref||'', memo:l.memo||'', account:l.account, debit:l.debit, credit:l.credit, balance: running })
    }
  }
  return out
}

export async function ledgerByCodesRange({ from, to, codes }:{from:string; to:string; codes:string[]}){
  const s = new Date(from), e = new Date(to)
  const out:any[] = []; let running = 0
  for(const j of listAll()){
    const d = new Date(j.date)
    if(d < s || d > e) continue
    for(const l of j.lines){
      if (!codes.includes(l.account)) continue
      running += (l.debit||0)-(l.credit||0)
      out.push({ date:j.date, ref:j.ref||'', memo:l.memo||'', account:l.account, debit:l.debit, credit:l.credit, balance: running })
    }
  }
  return out
}
