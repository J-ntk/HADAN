// Project root demo/studio. Configure an HTTPS webhook accepting {email}.
module.exports = async function handler(req,res) {
  if(req.method!=='POST') return res.status(405).end()
  const url=process.env.WAITLIST_WEBHOOK_URL
  if(!url?.startsWith('https://')) return res.status(503).end()
  if(!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end()
  const email=req.body?.email
  if(typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).end()
  try {
    const response=await fetch(url,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({email}),signal:AbortSignal.timeout(6000)})
    if(!response.ok) return res.status(502).end()
    return res.status(200).json({accepted:true})
  } catch {return res.status(502).end()}
}