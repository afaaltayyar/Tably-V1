const fmt=(n:number)=> n.toLocaleString('ar-SA')
export default function DrilldownTable({ rows }:{ rows: Array<{date:string;ref:string;memo:string;account:string;debit:number;credit:number;balance:number}> }){
  if (!rows?.length) return <div>لا توجد حركات.</div>
  return (
    <div style={{overflowX:'auto'}}>
      <table>
        <thead>
          <tr>
            <th>التاريخ</th><th>المرجع</th><th>الحساب</th><th>مدين</th><th>دائن</th><th>الرصيد</th><th>مذكرة</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.ref||'-'}</td>
              <td>{r.account}</td>
              <td>{fmt(r.debit||0)}</td>
              <td>{fmt(r.credit||0)}</td>
              <td>{fmt(r.balance||0)}</td>
              <td>{r.memo||''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
