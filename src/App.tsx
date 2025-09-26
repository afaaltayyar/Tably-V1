import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Home from '@/pages/Home'
import Dashboard from '@/pages/Dashboard'
import Journal from '@/pages/Journal'
import Drilldown from '@/pages/Drilldown'

export default function App(){
  return (
    <BrowserRouter>
      <header>
        <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',height:56}}>
          <div style={{fontWeight:700}}>Tably</div>
          <nav style={{display:'flex',gap:8}}>
            <NavLink to="/" end className={({isActive})=>isActive?'active':''}>الرئيسية</NavLink>
            <NavLink to="/dashboard" className={({isActive})=>isActive?'active':''}>لوحة التحكم</NavLink>
            <NavLink to="/journal" className={({isActive})=>isActive?'active':''}>إضافة قيد</NavLink>
            <NavLink to="/drilldown" className={({isActive})=>isActive?'active':''}>تفاصيل الحركات</NavLink>
          </nav>
        </div>
      </header>
      <main className="container" style={{paddingBlock:16}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/journal" element={<Journal/>}/>
          <Route path="/drilldown" element={<Drilldown/>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  )
}
