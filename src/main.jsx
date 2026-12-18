import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { rentalTotal } from './price.js'

function App() {
  const [days, setDays] = useState(2)
  return <main style={{maxWidth:550,margin:'30px auto',padding:'28px 40px',background:'white',borderRadius:24}}>
    <strong style={{color:'#1657bf'}}>가까이　/　물품 대여</strong>
    <h1>접이식 캠핑 의자</h1>
    <p>하루 대여료　5,000원</p>
    <label>대여 기간　<select value={days} onChange={e=>setDays(Number(e.target.value))} style={{fontSize:18,padding:6}}>
      {[1,2,3].map(n=><option key={n} value={n}>{n}일</option>)}</select></label>
    <h2 style={{background:'#e9f6f3',padding:20,borderRadius:12,color:'#00655f'}}>예상 금액　{rentalTotal(5000,days).toLocaleString('ko-KR')}원</h2>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>)
