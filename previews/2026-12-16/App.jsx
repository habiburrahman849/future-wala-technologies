'use client'
import React,{useState,useEffect,useRef} from 'react'
import {motion,AnimatePresence,MotionConfig} from 'motion/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import parcel from './parcel.png'
import office from './office.webp'
import './style.css'

const groups=['E-commerce','Software','AI & Automation']
const data=[
['Shopify store setup','Launch a storefront that takes orders on mobile and desktop.',0,null,'5 products|30 products|100 products','Theme styling|Checkout testing|Shipping setup|Store handover'],
['Custom web applications','Replace manual spreadsheets with a shared workspace.',1,null,'1 workflow|3 workflows|6 workflows','Responsive screens|User roles|Data export|Team training'],
['AI assistants','Answer customer questions using your approved business information.',2,null,'10 FAQs|40 FAQs|100 FAQs','Custom responses|Fallback messages|Human handoff|Conversation reports'],
['Daraz seller setup','Prepare your seller profile and first product listings.',0,null,'3 listings|12 listings|30 listings','Store profile|Listing review|Keyword research|Seller training'],
['School management','Organize student records, fees and class attendance.',1,null,'1 module|3 modules|5 modules','Local setup|Staff access|Data import|Training session'],
['Workflow automation','Connect everyday tasks across the apps you already use.',2,null,'1 automation|3 automations|5 automations','Process mapping|Test runs|Error alerts|Training session']]
const tiers=['Basic','Standard','Premium']
const price=()=> 'Quote required'
const route=()=>location.hash.slice(1)||'home'
function Visual({g}){
return <div className={'scene g'+g} aria-hidden="true"><div className="orbit"/><div className="orbit inner"/>
{g===0?<img className="box" src={parcel} alt=""/>:g===1?<div className="panel">Orders this week<div className="bars">{[36,68,43,81,65,95,88].map((v,i)=><motion.i key={i} initial={{height:0}} animate={{height:v+'%'}} transition={{delay:i*.06}}/>)}</div></div>:<div className="panel">✦ &nbsp; Store assistant<p>Where is my parcel?</p><strong>It’s out for delivery today.</strong></div>}
<div className="tag first">{['↗  New order','↗  Weekly overview','✦  Instant reply'][g]}</div><div className="tag last"><em>✓</em> {['Ready to ship','Report ready','Question answered'][g]}</div></div>}
function Hero({g,set}){
const ref=useRef(null)
useEffect(()=>{gsap.registerPlugin(ScrollTrigger)
const mm=gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)',()=>{
const root=ref.current
gsap.from(root.querySelectorAll('.intro>*'),{opacity:0,y:22,duration:.58,stagger:.075,ease:'power3.out'})
gsap.from(root.querySelector('.stage'),{opacity:0,scale:.85,rotate:-6,duration:.75,ease:'back.out(1.4)'})
gsap.to(root.querySelector('.art'),{y:52,rotation:5,scrollTrigger:{trigger:root,start:'top top',end:'bottom top',scrub:.55}})
document.querySelectorAll('.reveal').forEach(el=>gsap.from(el,{opacity:0,y:27,duration:.62,scrollTrigger:{trigger:el,start:'top 96%',once:true}}))
});return()=>mm.revert()},[])
return <section className="hero" ref={ref}><div className="wrap split"><div className="intro"><small>FUTURE WALA TECHNOLOGIES</small>
<h1>{['Bring your shop','Turn daily tasks','Give customers'][g]}<br/><span>{['online.','into one app.','faster answers.'][g]}</span></h1>
<p>{['From your first product listing to the parcel at your customer’s door, we help you sell online.','Manage inventory, fees or orders in software designed around how your team works.','We build AI assistants that answer routine questions and send complex requests to your team.'][g]}</p>
<div className="actions"><a className="btn" href={'#detail/'+g}>See packages ↗</a><a href="#services">All services →</a></div></div>
<div className="stage"><div className="art"><AnimatePresence mode="wait"><motion.div key={g} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.2}}><Visual g={g}/></motion.div></AnimatePresence></div></div></div>
<div className="wrap choose">{['Sell online','Build software','Automate tasks'].map((v,i)=><button key={v} aria-pressed={g===i} onClick={()=>set(i)}>{g===i&&<motion.div layoutId="focus" className="selected" transition={{type:'spring',bounce:.12}}/>}<b>0{i+1}</b>{v}</button>)}</div></section>}
function Cards({home,g}){
const [filter,F]=useState(-1),[q,Q]=useState('')
const results=data.map((s,i)=>i).filter(i=>(filter===-1||data[i][2]===filter)&&data[i][0].toLowerCase().includes(q.trim().toLowerCase()))
return <section className="wrap pad reveal"><small>{home?'WHAT WE DO':'SERVICE CATALOGUE'}</small><h2>{home?'Pick your next step':'Find your service'}</h2>
{!home&&<div className="tabs"><input aria-label="Search services" placeholder="Search services" value={q} onChange={e=>Q(e.target.value)}/>{['All',...groups].map((x,i)=><button key={x} aria-pressed={filter===i-1} onClick={()=>F(i-1)}>{x}</button>)}</div>}
<div className="grid">{(home?[g,(g+1)%3,(g+2)%3]:results).map(i=>{const s=data[i];return <motion.a layout key={i} className="card" href={'#detail/'+i} whileHover={{y:-6}}><div className="thumb"><Visual g={s[2]}/></div><article><small>{groups[s[2]]}</small><h3>{s[0]}</h3><p>{s[1]}</p><strong>{price(s,0)} ↗</strong></article></motion.a>})}</div>{!results.length&&<p>No matches. <button onClick={()=>{Q('');F(-1)}}>Reset filters</button></p>}<p className="note">Example packages only. Final pricing and scope are subject to confirmation.</p></section>}
function Detail({id}){
const s=data[id], [i,I]=useState(0)
return <section className="wrap pad"><a href="#services">← All services</a><h1>{s[0]}</h1><div className="split detail"><div><div className="display"><Visual g={s[2]}/></div><p>{s[1]}</p><h3>How we work</h3><p>Compare package scopes or draft a custom enquiry. No live checkout or payment is enabled.</p></div>
<aside><div className="tabs">{tiers.map((x,j)=><button key={x} aria-pressed={j===i} onClick={()=>I(j)}>{x}</button>)}</div><motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} aria-live="polite"><h2>{price(s,i)}</h2><small>PACKAGE PREVIEW</small><h3>{s[4].split('|')[i]}</h3><p>{[5,10,20][i]} days · {i+1} revision{i?'s':''}</p>{s[5].split('|').slice(0,i+2).map(x=><p key={x}>✓ &nbsp;{x}</p>)}</motion.div><a className="btn" href={'#brief/'+id+'/'+i}>Review {tiers[i]} package →</a><a href={'#brief/'+id+'/custom'}>Request custom pricing ↗</a></aside></div>
<h2>Compare packages</h2><table><thead><tr><th>Plan</th><th>Scope</th><th>Pricing</th></tr></thead><tbody>{tiers.map((t,j)=><tr key={t}><td>{t}</td><td>{s[4].split('|')[j]}</td><td>{price(s,j)}</td></tr>)}</tbody></table></section>}
export default function App(){
const [hash,H]=useState(route),[g,G]=useState(0)
useEffect(()=>{const change=()=>{H(route());window.scrollTo(0,0)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
const [page,id,t]=hash.split('/')
const serviceId=/^[0-9]+$/.test(id??'')&&Number(id)<data.length?Number(id):null
const tierId=serviceId!==null&&/^[0-2]$/.test(t??'')?Number(t):null
return <MotionConfig reducedMotion="user"><header className="wrap"><a className="brand" href="#home">Future Wala<small>TECHNOLOGIES</small></a><nav><a href="#services">Services</a><a href="#free-tools">Free Tools for You</a></nav><a className="talk" href="#brief">Let’s talk ↗</a></header>
<main key={hash}>{page==='services'?<Cards/>:page==='detail'&&serviceId!==null?<Detail id={serviceId}/>:page==='free-tools'?<section className="hero pad center"><small>COMING SOON</small><h1>Free Tools for You</h1><p>We’re building practical tools for online sellers and small businesses.</p><a href="#services" className="btn">Explore services →</a></section>:page==='brief'?<Brief id={serviceId} t={tierId}/>:<><Hero g={g} set={G}/><Cards home g={g}/><section className="founder reveal"><div className="wrap split"><img src={office} alt="Habib ur Rahman"/><div><small>MEET THE FOUNDER</small><h2>Habib ur Rahman</h2><p>I help business owners in Pakistan and beyond move from manual work to online sales and simpler operations.</p><a className="btn" href="#brief">Plan your project ↗</a></div></div></section></>}</main><footer><div className="wrap">Future Wala Technologies <a href="#free-tools">Free Tools for You ↗</a></div></footer></MotionConfig>}
function Brief({id,t}){
const [v,V]=useState('Hi Future Wala, I would like to discuss '+(data[id]?.[0]||'my project')+' — '+(tiers[t]||'custom quote')+'. ')
return <section className="wrap pad"><small>LOCAL PREVIEW</small><h2>{data[id]?.[0]||'Plan your project'}</h2><p>{tiers[t]?tiers[t]+' · '+price(data[id],t):'Custom quote'}</p><textarea aria-label="Brief" value={v} onChange={e=>V(e.target.value)}/><p>Copy this draft for your enquiry. No message or payment is sent.</p><a href="#services">← Services</a></section>}
