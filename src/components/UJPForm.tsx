import { useState } from 'react'

interface FormData {
  fullName: string
  age: string
  phone: string
  district: string
  aadhaar: string
  reason: string
}

const districts = [
  'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Bolangir',
  'Boudh', 'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam',
  'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal',
  'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri',
  'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri',
  'Rayagada', 'Sambalpur', 'Sonepur', 'Sundargarh'
]

function generateMemberId() {
  const num = Math.floor(1000 + Math.random() * 9000)
  return `UJP2026${num}`
}

export default function UJPForm() {
  const [form, setForm] = useState<FormData>({
    fullName: '', age: '', phone: '', district: '', aadhaar: '', reason: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [memberId] = useState(generateMemberId)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name === 'aadhaar' && !/^\d*$/.test(value)) return
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const body = new URLSearchParams({
        'form-name': 'ujp-membership',
        fullName: form.fullName,
        age: form.age,
        phone: form.phone,
        district: form.district,
        aadhaar: form.aadhaar,
        reason: form.reason,
        memberId,
      })
      const res = await fetch('/form-ujp.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError('Submission failed. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #ff6b00, #ffb347)' }}>
        <div className="w-full max-w-md">
          <div className="bg-black/70 rounded-2xl p-8 text-white text-center mb-6">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-2">Welcome to UJP!</h2>
            <p className="text-gray-300 mb-6">Your membership has been submitted successfully.</p>
          </div>

          <div className="bg-white text-gray-900 rounded-2xl p-6 text-center shadow-xl">
            <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-black text-2xl">UJP</span>
            </div>
            <h3 className="font-black text-lg text-orange-600 mb-1">UTKAL JANATA PARTY</h3>
            <p className="text-xs text-gray-500 mb-4">Digital Identity Card</p>
            <div className="border-t border-b border-gray-200 py-4 space-y-2 text-sm text-left">
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Member Name</span>
                <span className="font-semibold">{form.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Member ID</span>
                <span className="font-semibold text-orange-600">{memberId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">District</span>
                <span className="font-semibold">{form.district}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Status</span>
                <span className="font-semibold text-green-600">✓ Verified Member</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4 italic">Authorized — Founder, Utkal Janata Party</p>
          </div>

          <p className="text-center text-white/80 text-sm mt-6">
            Youth • Education • Employment • Change
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #ff6b00, #ffb347)' }}>
      <div className="w-full max-w-md">
        <div className="bg-black/70 rounded-2xl p-8 text-white shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-black text-xl">UJP</span>
            </div>
            <h1 className="text-3xl font-black">Join UJP</h1>
            <p className="text-gray-300 mt-1 text-sm">Be the voice of Odisha's youth. Join Utkal Janata Party today.</p>
          </div>

          <form
            name="ujp-membership"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input type="hidden" name="form-name" value="ujp-membership" />
            <p style={{ display: 'none' }}>
              <label>Don't fill: <input name="bot-field" /></label>
            </p>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="fullName">
                Full Name <span className="text-orange-400">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="age">
                  Age <span className="text-orange-400">*</span>
                </label>
                <input
                  id="age"
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                  min={18}
                  max={100}
                  placeholder="Age"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="phone">
                  Phone <span className="text-orange-400">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 XXXXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="district">
                District <span className="text-orange-400">*</span>
              </label>
              <select
                id="district"
                name="district"
                value={form.district}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-orange-400 focus:bg-white/15 transition"
              >
                <option value="" className="text-gray-900">Select your district</option>
                {districts.map(d => (
                  <option key={d} value={d} className="text-gray-900">{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="aadhaar">
                Aadhaar Card Number <span className="text-orange-400">*</span>
              </label>
              <input
                id="aadhaar"
                type="text"
                name="aadhaar"
                value={form.aadhaar}
                onChange={handleChange}
                required
                maxLength={12}
                minLength={12}
                placeholder="12-digit Aadhaar number"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition"
              />
              <p className="text-xs text-gray-400 mt-1">Your Aadhaar details are kept confidential and secure.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="reason">
                Why do you want to join UJP?
              </label>
              <textarea
                id="reason"
                name="reason"
                value={form.reason}
                onChange={handleChange}
                rows={4}
                placeholder="Share your motivation and how you'd like to contribute..."
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-orange-500 hover:bg-orange-400 disabled:bg-orange-700 text-white font-bold text-lg rounded-xl transition-colors"
            >
              {submitting ? 'Submitting...' : 'Join Now →'}
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-6">
            Utkal Janata Party (UJP) • Youth • Education • Employment • Change
          </p>
        </div>
      </div>
    </div>
  )
}
