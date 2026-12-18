import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowUpRight, Boxes, Braces, CalendarDays, Check, ChevronRight, CircleCheck, Command, CreditCard, Database, FileCheck2, Files, Layers3, Mail, MessageSquare, Search, ShoppingCart, X} from 'lucide-react';
import {projects,sectors,type Language} from '@/lib/portfolio';

type Jump = {lang:Language; go:(id:string)=>void};
const featured=['smart-health','alkathiry','jospa','yqn','sami-care','glob-care','rnq','eazycare'].map(id=>projects.find(p=>p.id===id)!);

/** Selected-work continuous L→R marquee — no arrows, like the Smart Mind logo chain. */
export function Reel({lang,go}: Jump) {
  const ar=lang==='ar';
  const chain=[...featured,...featured];
  const viewLabel=ar?'عرض المشروع':'View project';
  const allLabel=ar?'عرض كل المشاريع':'View all projects';

  return <section className="showcase" aria-label={ar?'أعمال مختارة':'Selected work'}>
    <div className="showcase-shell site-shell">
      <div className="showcase-head">
        <div>
          <span className="chapter">{ar?'مختارات':'Featured'}</span>
          <h2>{ar?'أعمال مختارة':'Selected work'}</h2>
          <p>{ar?'سلسلة متحركة من المشاريع — مرّر للتوقّف أو انقر للتفاصيل.':'A continuous chain of projects — hover to pause, or click for details.'}</p>
        </div>
        <a className="showcase-all" href="#projects">{allLabel}<ArrowDown size={16}/></a>
      </div>
    </div>

    <div className="showcase-marquee" data-dir={ar?'rtl':'ltr'}
      onMouseEnter={e=>e.currentTarget.classList.add('is-paused')}
      onMouseLeave={e=>e.currentTarget.classList.remove('is-paused')}
      onFocusCapture={e=>e.currentTarget.classList.add('is-paused')}
      onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null)) e.currentTarget.classList.remove('is-paused')}}>
      <div className="showcase-track">
        {chain.map((item,i)=>{
          const cover=import.meta.env.BASE_URL+'projects/'+(item.cover ?? item.id+'.jpg');
          const dup=i>=featured.length;
          return <button type="button" key={item.id+'-'+i} className="showcase-tile" dir={ar?'rtl':'ltr'}
            tabIndex={dup?-1:0} aria-hidden={dup||undefined} onClick={()=>go(item.id)}
            aria-label={dup?undefined:`${item.name[lang]} — ${viewLabel}`}>
            <img src={cover} alt="" loading="lazy" decoding="async" draggable={false}/>
            <span>
              <small>{sectors[item.sector][lang]}</small>
              <b>{item.name[lang]}</b>
            </span>
          </button>;
        })}
      </div>
    </div>
  </section>;
}

export function Finder({lang,go,nav}: Jump & {nav:string[][]}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const [text,setText]=useState('');
  const [active,setActive]=useState(0);
  const ar=lang==='ar';
  const title=ar?'بحث في الموقع':'Search site';
  const matches=[...nav.map(([id,label])=>({id,label,query:id+' '+label,kind:'section'})),
    ...projects.map(p=>({id:p.id,label:p.name[lang],query:[p.id,p.name.en,p.name.ar,p.type.ar,p.type.en].join(' '),kind:'project'}))]
    .filter(x=>x.query.toLowerCase().includes(text.trim().toLowerCase()));
  function show(){
    setText('');setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(()=>{
    const open=(e:KeyboardEvent)=>{
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show()}
    };
    window.addEventListener('keydown',open);
    return ()=>window.removeEventListener('keydown',open);
  },[]);
  const choose=(i:number)=>{
    const item=matches[i];
    if(!item)return;
    dialog.current?.close();
    go(item.id);
  };
  return <>
    <button className="find-toggle" title={title+' (Ctrl K)'} aria-label={title} aria-haspopup="dialog" type="button" onClick={show}><Search size={16}/><kbd dir="ltr">Ctrl K</kbd></button>
    <dialog ref={dialog} className="finder" aria-label={title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="find-input">
        <Search size={20}/>
        <input ref={input} role="combobox" aria-controls="jump-list" aria-expanded="true" aria-activedescendant={matches.length?'match-'+active:undefined} value={text} aria-label={title} placeholder={ar?'ابحث عن مشروع أو قسم…':'Find a project or section…'} onChange={e=>{setText(e.target.value);setActive(0)}}
          onKeyDown={e=>{
            if(e.key==='Enter'){e.preventDefault();choose(active)}
            if(!matches.length||!['ArrowDown','ArrowUp'].includes(e.key))return;
            e.preventDefault();
            const next=(active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length;
            setActive(next);
            document.getElementById('match-'+next)?.scrollIntoView({block:'nearest'});
          }}/>
        <button onClick={()=>dialog.current?.close()} aria-label={ar?'إغلاق':'Close'}><X size={20}/></button>
      </div>
      <div className="find-list" role="listbox" id="jump-list" aria-label={title}>
        {matches.map((m,i)=><button type="button" role="option" aria-selected={i===active} id={'match-'+i} key={m.id}
          onClick={()=>choose(i)}>{m.kind==='section'?<Command/>:<Layers3/>}{m.label}<ArrowUpRight/></button>)}
        {!matches.length && <p role="status">{ar?'لم نجد نتائج. جرّب كلمة أخرى.':'No results. Try another term.'}</p>}
      </div>
    </dialog>
  </>;
}

export function Services({lang}:{lang:Language}){
  const ar=lang==='ar';
  const [index,setIndex]=useState(0);
  const [step,setStep]=useState(0);
  const [inView,setInView]=useState(false);
  const panel=useRef<HTMLDivElement>(null);
  const flows=[
    {title:ar?'تطوير أنظمة Odoo':'Odoo development',copy:ar?'اربط طلبات البيع بالمخزون والفوترة، وحدّد صلاحيات كل فريق.':'Connect sales, inventory and billing with permissions for each team.',
    icons:[ShoppingCart,Boxes,FileCheck2],name:ar?'من الطلب إلى الفاتورة':'Order to invoice',
    nodes:ar?['طلب البيع','المخزون','الفاتورة']:['Sales order','Stock','Invoice'],
    updates:ar?['تأكيد طلب البيع','حجز الكمية المطلوبة','إصدار الفاتورة']:['Confirm sales order','Reserve stock','Issue invoice']},
    {title:ar?'تطبيقات الأعمال':'Business applications',copy:ar?'رتّب الحجوزات حسب التوافر وأرسل تأكيد الموعد للعميل.':'Coordinate bookings with team availability and send confirmations.',
    icons:[CalendarDays,CircleCheck,MessageSquare],name:ar?'حجز موعد':'Appointment booking',
    nodes:ar?['المواعيد','الحجز','التنبيه']:['Calendar','Booking','Notice'],
    updates:ar?['اختيار موعد متاح','تسجيل الحجز','إرسال رسالة التأكيد']:['Choose an open slot','Record booking','Send confirmation']},
    {title:ar?'تكامل الأنظمة والبيانات':'APIs & integration',copy:ar?'زامن المدفوعات مع نظام المحاسبة وتحقّق من كل عملية قبل تسجيلها.':'Sync payments with accounting and validate each transaction.',
    icons:[CreditCard,Braces,Database],name:ar?'مزامنة المدفوعات':'Payment sync',
    nodes:ar?['الدفع','الربط','الحسابات']:['Payment','API','Ledger'],
    updates:ar?['استقبال إشعار الدفع','التحقق من مرجع العملية','تسجيل القيد المحاسبي']:['Receive payment event','Verify transaction ID','Post ledger entry']},
  ];
  const flow=flows[index];
  const reduce=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(()=>{
    const el=panel.current; if(!el)return;
    const io=new IntersectionObserver(([e])=>setInView(e.isIntersecting),{threshold:.35});
    io.observe(el);
    return ()=>io.disconnect();
  },[]);

  useEffect(()=>{ setStep(0); },[index]);

  useEffect(()=>{
    if(reduce){ setStep(4); return; }
    if(!inView){ setStep(0); return; }
    if(step===0){
      const start=setTimeout(()=>setStep(1),450);
      return ()=>clearTimeout(start);
    }
    if(step>0&&step<4){
      const next=setTimeout(()=>setStep(step+1),950);
      return ()=>clearTimeout(next);
    }
    // brief pause on complete, then loop
    const loop=setTimeout(()=>setStep(0),1600);
    return ()=>clearTimeout(loop);
  },[step,inView,reduce,index]);

  return <div className="workflow" ref={panel}>
    <div className="flow-select">
      {flows.map((item,i)=><button key={i} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>
        <span dir="ltr">0{i+1}</span><b>{item.title}</b><ChevronRight size={19}/><small>{item.copy}</small>
      </button>)}
      <a href="#contact">{ar?'ناقش مشروعك':'Discuss your project'}<ArrowUpRight size={18}/></a>
    </div>
    <div className={'sim sim-'+index+' is-auto'} key={index} aria-label={ar?'محاكاة تلقائية':'Automatic simulation'}>
      <div className="sim-title">
        <b>{flow.name}</b>
        <small className="sim-live">{ar?'تلقائي':'Auto'}</small>
      </div>
      <div className="sim-map">{flow.icons.map((Icon,i)=>
        <div key={i} className={step>i+1?'done':step===i+1?'running':''}>
          <div className="node"><Icon strokeWidth={1.45}/>{step>i+1&&<Check size={14}/>}</div>
          <b>{flow.nodes[i]}</b>
        </div>)}
      </div>
      <div className="sim-steps" aria-live="polite">
        {flow.updates.map((message,i)=><div key={i} className={step>i+1?'done':step===i+1?'running':''}>
          <i>{step>i+1?<Check size={14}/>:i+1}</i>{message}
        </div>)}
      </div>
    </div>
  </div>
}


/** Light interstitial between major chapters — ambient glow/dots/curve, not a full section. */
export function Bridge({tone='glow',label}:{tone?:'glow'|'wash'|'process';label?:string}){
  return <div className={`bridge bridge-${tone}${label?' has-label':''}`} aria-hidden={label?undefined:true}>
    <div className="bridge-glow" aria-hidden="true"/>
    <div className="bridge-dots" aria-hidden="true"/>
    <svg className="bridge-curve" viewBox="0 0 1200 72" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 48 C220 8 420 64 600 28 S980 8 1200 44" fill="none" stroke="currentColor" strokeWidth="1.15" vectorEffect="non-scaling-stroke"/>
    </svg>
    {label?<p className="bridge-label site-shell"><span>{label}</span></p>:null}
  </div>
}

export function Diagram({index}:{index:number}){
  const paths=[
    <g key="layers">{[0,1,2,3].map(i=><g key={i} style={{'--n':i} as React.CSSProperties} className="plane">
      <path d={`M60 ${110-i*20}l90 -38 90 38 -90 38Z`} fill="var(--panel)" stroke="currentColor"/>
      <path d={`M80 ${110-i*20}l70 -29 70 29 -70 29Z`} stroke="currentColor" opacity=".5" strokeDasharray="3 5"/>
    </g>)}</g>,
    <g key="routes">{[-2,-1,0,1,2].map(n=><g key={n}>
      <path d={`M10 ${80+n*29} C109 ${80+n*29} 83 80 150 80 S200 ${80-n*29} 290 ${80-n*29}`} stroke="currentColor" opacity=".4"/>
      <path d={`M10 ${80+n*29} C109 ${80+n*29} 83 80 150 80 S200 ${80-n*29} 290 ${80-n*29}`} stroke="currentColor" strokeWidth="3" strokeDasharray="12 300" className="data-flow" style={{animationDelay:n*.18+'s'}}/>
    </g>)}<rect x="122" y="52" width="56" height="56" fill="var(--panel)" stroke="currentColor" rx="14"/><Braces x="135" y="65" width="30" height="30"/></g>,
    <g key="database">{[0,1,2,3,4,5].map(i=><g key={i} className="plane" style={{'--n':i} as React.CSSProperties}>
      <ellipse cx="150" cy={120-i*16} rx="73" ry="24" fill="var(--panel)" stroke="currentColor"/>
      <ellipse cx="150" cy={120-i*16} rx="58" ry="17" stroke="currentColor" opacity=".5" strokeDasharray="2 5"/>
    </g>)}</g>,
    <g key="net">{Array.from({length:20},(_,i)=><path key={i} className="mesh-line" d={`M-8 ${86+i*3} Q67 ${-45+i*9} 150 80 T310 ${20+i*4}`} stroke="currentColor" opacity={.32+i*.032} style={{animationDelay:-i*.12+'s'}}/>)}</g>
  ];
  return <svg className="skill-diagram" aria-hidden="true" viewBox="0 0 300 160" fill="none" strokeWidth="1.25">{paths[index]}</svg>
}

export function ResearchArt(){
  const fingers=[
    'M124 138 L99 120 79 105 64 87 49 78',
    'M124 138 L110 79 103 55 96 37 89 21',
    'M124 138 L135 72 136 42 137 22 137 7',
    'M124 138 L159 79 166 53 171 36 175 20',
    'M124 138 L180 92 195 76 206 63 213 52',
    'M110 79 L135 72 159 79 180 92'
  ];
  return <svg aria-hidden="true" className="hand-art" viewBox="0 0 420 150" fill="none">
    <defs><g id="landmarks">{fingers.map((path,i)=><g key={i}>
      <path d={path} stroke="currentColor" strokeWidth="1.3"/>
      {i<5&&path.replace(/[ML]/g,'').split(' ').reduce<React.ReactNode[]>((result,v,j,a)=>{
        if(j%2===0)result.push(<circle key={j} cx={v} cy={a[j+1]} r={j===8?3.7:2.6} fill="currentColor"/>);
        return result;
      },[])}
    </g>)}</g></defs>
    {[0,1,2,3].map(i=><use href="#landmarks" key={i} opacity={Math.pow(.52,3-i)}
      transform={`translate(${i*57+10} 2) rotate(${(i-2)*9} 124 138)`}/>)}
  </svg>
}

export function Waves(){
  return <svg className="waves" aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none" fill="none">
    {Array.from({length:36},(_,i)=><path key={i} stroke="currentColor" opacity={.16+i*.011}
      d={`M-40 ${300+i*5} C250 ${50+i*15} 410 ${580-i*3} 720 ${325+i*6} S1140 ${-60+i*15} 1490 ${260+i*4}`}/>)}
  </svg>
}
