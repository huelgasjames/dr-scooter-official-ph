'use client'
import { useState } from 'react'

export default function OrderPage() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending...')
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (res.ok) setStatus('sent ✅')
    else setStatus('error')
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Order / Inquiry</h1>
      <form onSubmit={submit} className="space-y-3">
        <input required placeholder="Name" value={form.name}
               onChange={e=>setForm({...form, name:e.target.value})}
               className="w-full p-2 border rounded" />
        <input required placeholder="Email" value={form.email}
               onChange={e=>setForm({...form, email:e.target.value})}
               className="w-full p-2 border rounded" />
        <input placeholder="Service" value={form.service}
               onChange={e=>setForm({...form, service:e.target.value})}
               className="w-full p-2 border rounded" />
        <textarea placeholder="Message" value={form.message}
                  onChange={e=>setForm({...form, message:e.target.value})}
                  className="w-full p-2 border rounded" />
        <div className="flex items-center justify-between">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
          <span>{status}</span>
        </div>
      </form>
    </div>
  )
}
