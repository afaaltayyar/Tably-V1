export type Line = { account: string; debit: number; credit: number; memo?: string }
export type Journal = { id: string; date: string; period?: string; ref?: string; note?: string; lines: Line[] }
export type KPI = { bank_balance:number; ar_balance:number; ap_balance:number; pnl_ytd:number; mom?:{bank?:number;ar?:number;ap?:number;pnl?:number} }

export {
  seedHeavy, listJournal, addJournal,
  kpiAsOf, ledgerByCodesAsOf, ledgerByCodesRange, chart
} from '@/mock/api'
