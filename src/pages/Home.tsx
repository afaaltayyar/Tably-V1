import { useEffect } from 'react'
import { seedHeavy } from '@/lib/rpc'

export default function Home(){
  useEffect(()=>{ seedHeavy(6, 60) },[])
  return (
    <div className="card">
      <h3>مرحبًا 👋</h3>
      <p>تم توليد بيانات وهمية كثيفة (6 أشهر × 60 قيد/شهر) لزيادة حركة الإيرادات والمصروفات والمدينين والدائنين.</p>
      <p>استخدم الشريط العلوي للتنقل.</p>
    </div>
  )
}
