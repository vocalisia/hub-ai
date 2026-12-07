import { NextRequest, NextResponse } from 'next/server'

const attempts = new Map<string, { since: number; count: number }>()

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  const allowed = ['https://ai-due.com', 'https://www.ai-due.com']
  if (process.env.VERCEL_URL) allowed.push(`https://${process.env.VERCEL_URL}`)
  if (process.env.NODE_ENV === 'development') allowed.push('http://localhost:3000')
  if (!origin || !allowed.includes(origin)) return NextResponse.json({ success: false, error: 'Origine refusée' }, { status: 403 })

  let body: Record<string, unknown>
  try {
    const text = await req.text()
    if (text.length > 24000) return NextResponse.json({ success: false, error: 'Demande trop volumineuse' }, { status: 413 })
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid body')
    body = parsed
  } catch {
    return NextResponse.json({ success: false, error: 'Demande invalide' }, { status: 400 })
  }

  const { name, email, phone, message, subject = '' } = body
  if (typeof name !== 'string' || !name.trim() || name.length > 120 ||
      typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' || !message.trim() || message.length > 5000 ||
      typeof subject !== 'string' || subject.length > 120) {
    return NextResponse.json({ success: false, error: 'Vérifiez les champs du formulaire' }, { status: 400 })
  }
  if (typeof phone !== 'string' || phone.length > 32 || !/^[+()\d .-]+$/.test(phone.trim()) || phone.replace(/\D/g, '').length < 8 || phone.replace(/\D/g, '').length > 15) {
    return NextResponse.json({ success: false, error: 'Indiquez un numéro de téléphone valide' }, { status: 400 })
  }

  const now = Date.now(), ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  attempts.forEach((value, key) => { if (now - value.since > 60000) attempts.delete(key) })
  const current = attempts.get(ip)
  if ((current?.count || 0) >= 20 || (!current && attempts.size >= 5000)) {
    return NextResponse.json({ success: false, error: 'Veuillez patienter avant de réessayer' }, { status: 429 })
  }
  attempts.set(ip, { since: current?.since || now, count: (current?.count || 0) + 1 })

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: '0ab0bb41-b3fc-46cd-9498-7007bb919de5',
        subject: `ai-due.com - Nouveau message de ${name.trim()}`,
        from_site: 'ai-due.com', name: name.trim(), email: email.trim(),
        phone: phone.trim(), subject_choice: subject.trim(), message: message.trim(),
      }),
      signal: AbortSignal.timeout(15000),
    })
    const data = await response.json()
    if (!response.ok || data.success !== true) return NextResponse.json({ success: false, error: 'L’envoi a échoué. Veuillez réessayer.' }, { status: 502 })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false, error: 'L’envoi a échoué. Veuillez réessayer.' }, { status: 502 })
  }
}
