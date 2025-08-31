import React,{useState,useEffect} from 'react'
import { useLocation } from 'react-router-dom'
export default function IntakeForm(){
  const [done,setDone]=useState(false)
  const [entity,setEntity]=useState('LLC')
  const [stateVal,setStateVal]=useState('New York')
  const location=useLocation()
  useEffect(()=>{ const p=new URLSearchParams(location.search); const e=p.get('entity'); const s=p.get('state'); if(e && ['LLC','C‑Corp','S‑Corp','DBA'].includes(e)) setEntity(e); if(s) setStateVal(s); },[location.search])
  const [lastEntity,setLastEntity]=useState(null)
  async function submit(e){
    e.preventDefault()
    const form=new FormData(e.target)
    await fetch('/api/send-intake',{method:'POST',body:form})
    setLastEntity(form.get('entity'))
    setDone(true)
  }
  if(done){
    return <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Thanks!</h1>
      <p className="mt-2">We received your intake. You can proceed to <a href="/ein" className="text-blue-600 underline">request your free EIN</a>.</p>
      {lastEntity==='DBA' && (<div className="mt-4 p-3 bg-yellow-50 border rounded text-sm">
        <strong>DBA notice:</strong> Our DBA service fee is $50. County fees are separate and will be charged at the time of filing (estimated between $25–$50, varies by county).
      </div>)}
    </div>
  }
  return <div className="max-w-xl mx-auto px-6 py-12">
    <h1 className="text-2xl font-bold">Business Intake</h1>
    <form onSubmit={submit} className="mt-6 grid gap-3">
      <label className="block"><span className="text-sm">Preferred Business Name</span><input required name="name1" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Alternate Business Name</span><input required name="name2" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Entity Type</span>
        <select name="entity" className="w-full border rounded p-2" value={entity} onChange={e=>setEntity(e.target.value)}>
          <option>LLC</option><option>C‑Corp</option><option>S‑Corp</option><option>DBA</option>
        </select></label>
      <label className="block"><span className="text-sm">State</span><input required name="state" className="w-full border rounded p-2" value={stateVal} onChange={e=>setStateVal(e.target.value)}/></label>
      <label className="block"><span className="text-sm">Contact Email</span><input required type="email" name="email" className="w-full border rounded p-2"/></label>
      <button className="bg-brand-teal text-brand-navy font-semibold px-6 py-3 rounded-xl">Submit Intake</button>
    </form>
  </div>
}