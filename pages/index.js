import Head from 'next/head'
import {useState,useRef} from 'react'
import {Soup,MapPin,Clock,Phone,Mail,Languages,Store,Menu,X,BookOpen,Copy,Check} from 'lucide-react'
import s from '../store.json'

function Product({item,l,onAsk}){
 const [i,set]=useState(0)
 return <article>
  <img src={item.image} alt={item.name[l]}/>
  <div className="body">
   <h3>{item.name[l]}</h3>
   <div className="line">
    <strong>₹{item.prices[i]}</strong>
    <select aria-label={item.name[l]} value={i} onChange={e=>set(+e.target.value)}>
     {s.weights.map((v,j)=><option key={v} value={j}>{v}</option>)}
    </select>
   </div>
   <button onClick={()=>onAsk(item,i)}><Mail size={16}/>{l?'पूछताछ करें':'Enquire'}</button>
  </div>
 </article>
}

export default function Home(){
 const [l,language]=useState(0),[open,toggle]=useState(false)
 const [message,write]=useState(''),[copied,mark]=useState(false)
 const modal=useRef(null)
 const t=(a,b)=>l?b:a
 function ask(p,i){
  mark(false)
  write(t('Namaste! Is '+s.weights[i]+' of '+p.name[0]+' available for ₹'+p.prices[i]+'? When can I pick it up?',
  'नमस्ते! क्या '+s.weights[i]+' '+p.name[1]+' ₹'+p.prices[i]+' में मिल सकता है? मैं कब लेने आऊँ?'))
  modal.current.showModal()
 }
 return <main lang={l?'hi':'en'} id="home">
 <Head><title>{s.name}</title><meta name="viewport" content="width=device-width, initial-scale=1"/>
 {s.demo&&<meta name="robots" content="noindex"/>}<meta property="og:title" content={s.name}/><meta property="og:image" content={s.hero}/></Head>
 <header><div className="wrap bar">
  <a className="brand" href="#home" onClick={()=>toggle(false)}><span><Soup size={31}/></span><div>Niraja<small>BHUJA STORE</small></div></a>
  <nav className={open?'show':''} onClick={()=>toggle(false)}>
   <a href="#home">{t('Home','होम')}</a><a href="#snacks">{t('Our snacks','नमकीन')}</a><a href="#store">{t('Our shop','हमारी दुकान')}</a>
  </nav>
  <button className="lang" onClick={()=>language(1-l)}><Languages size={19}/>{t('हिन्दी','English')}</button>
  <a href="#contact" className="contact"><Phone size={17}/>{t('Contact us','संपर्क करें')}</a>
  <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>
 <section className="hero">
  <img src={s.hero} alt={t('Masala bhuja with a glass of chai','मसाला भूजा और चाय')}/>
  <div className="wrap intro">
   <b>✦　{t('BIHAR’S TEA-TIME FAVOURITE','बिहार की चाय का साथी')}</b>
   <h1>{t('A taste of','हर कौर में')}<br/><em>{t('Bihar.','बिहार।')}</em></h1>
   <p>{t('Roasted chana, golden sev and a squeeze of lemon. Bhuja the way we love it in Patna.','भुना चना, कुरकुरी सेव और नींबू का रस। पटना के अंदाज़ में चटपटा भूजा।')}</p>
   <div className="actions"><a href="#snacks"><BookOpen size={19}/>{t('View menu','मेन्यू देखें')}</a><a href="#store"><Store size={19}/>{t('Visit shop','दुकान देखें')}</a></div>
  </div>
 </section>
 <section className="wrap list" id="snacks">
  <b>✦　{t('FROM OUR COUNTER','हमारी दुकान से')}　✦</b>
  <h2>{t('Our snacks','हमारी नमकीन')}</h2>
  <div className="grid">{s.products.map(p=><Product key={p.image} item={p} l={l} onAsk={ask}/>)}</div>
  {s.demo&&<p className="note">{t('Sample menu • Prices are illustrative. Orders are closed.','नमूना मेन्यू • दाम उदाहरण के लिए हैं। अभी ऑर्डर बंद हैं।')}</p>}
 </section>
 <section id="store"><div className="wrap shop">
  <img loading="lazy" src={s.shop} alt={s.name}/>
  <div id="contact"><b>✦　{t('OUR SHOP','हमारी दुकान')}</b>
   <h2>{s.name}</h2>
   {s.demo&&<p>{t('Demo shop with fictional photos and contact details.','यह एक नमूना है। तस्वीरें व संपर्क विवरण काल्पनिक हैं।')}</p>}
   <p><MapPin/>{s.address[l]}</p><p><Clock/>{s.hours[l]}</p>
   <p><Phone/>{s.demo?s.phone:<a href={'tel:'+s.phone}>{s.phone}</a>}</p>
   <p><Mail/>{s.demo?s.email:<a href={'mailto:'+s.email}>{s.email}</a>}</p>
  </div>
 </div></section>
 <footer>{s.name}　✦　<a href="#home">{t('Back to top','ऊपर जाएँ')}</a></footer>
 <dialog ref={modal} aria-labelledby="title">
  <button className="close" aria-label="Close" onClick={()=>modal.current.close()}><X/></button>
  <h3 id="title">{t('Product enquiry','उत्पाद की जानकारी')}</h3>
  <p>{message}</p>
  {s.demo?<small>{t('Preview only. No message will be sent.','यह केवल नमूना है। संदेश नहीं भेजा जाएगा।')}</small>:<a className="contact" href={'mailto:'+s.email+'?subject=Enquiry&body='+encodeURIComponent(message)}>{t('Open email','ईमेल खोलें')}</a>}
  <button className="copy" onClick={async()=>{try{await navigator.clipboard.writeText(message);mark(true)}catch{window.prompt('Copy',message)}}}>{copied?<Check/>:<Copy/>}{copied?t('Copied','कॉपी हुआ'):t('Copy message','संदेश कॉपी करें')}</button>
 </dialog>
 </main>
}
