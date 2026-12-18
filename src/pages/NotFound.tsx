export default function NotFound() {
  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:'24px',fontFamily:'Arial,sans-serif',background:'#f7f8f6',color:'#132d2b'}}><div><h1 style={{fontSize:'2rem'}}>Page not found / الصفحة غير موجودة</h1><p>The page may have moved. / قد تكون الصفحة انتقلت إلى مكان آخر.</p><a style={{color:'#126a5c',textDecoration:'underline'}} href={import.meta.env.BASE_URL}>Return to portfolio / العودة إلى الموقع</a></div></main>;
}
