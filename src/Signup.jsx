
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Signup() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [language, setLanguage] = useState('english')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          password: password,
          preferredLanguage: language,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Signup failed. Please try again.')
        return
      }


      // Check whether the backend returned a JWT token.
      if (!data.token) {
        setError('Account created, but authentication token was not received.')
        return
      }

      // Store JWT token for authenticated API requests.
      localStorage.setItem('vidhaToken', data.token)

      // Store user profile, never store the password.
      localStorage.setItem('vidhaUser', JSON.stringify({
        id: data.id,
        fullName: data.fullName,
        email: data.email,
        preferredLanguage: data.preferredLanguage,
      }))

      navigate('/mood')


    } catch (err) {
      setError('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">

      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-purple-700/20 rounded-full blur-[110px]" />
      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-violet-600/15 rounded-full blur-[110px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-[#171323]/95 border border-[#38264D] rounded-3xl p-7 sm:p-9 shadow-[0_25px_90px_rgba(91,33,135,0.2)]">

          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#7137A5] to-[#9B55D0] flex items-center justify-center text-3xl font-bold shadow-lg shadow-purple-950/40 border border-purple-300/20">
              V
            </div>

            <h1 className="text-3xl font-bold mt-4 tracking-wide">
              VIDHA<span className="text-[#D8B8FF]">.</span>
            </h1>

            <p className="text-[#A49AB5] text-sm mt-2">
              Start your journey towards smarter learning
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Create Account
            </h2>

            <p className="text-[#A49AB5] text-sm mt-1">
              Join VIDHA and make every study session count.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">

            <div>
              <label className="block text-sm text-[#D7CDE5] font-medium mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl px-4 py-3 text-white placeholder-[#766783] outline-none transition focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label className="block text-sm text-[#D7CDE5] font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl px-4 py-3 text-white placeholder-[#766783] outline-none transition focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label className="block text-sm text-[#D7CDE5] font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl px-4 py-3 pr-20 text-white placeholder-[#766783] outline-none transition focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#CBA8EF] hover:text-white transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#D7CDE5] font-medium mb-2">
                Preferred Language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl px-4 py-3 text-white outline-none transition focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="english" className="bg-[#171323]">
                  English
                </option>
                <option value="telugu" className="bg-[#171323]">
                  Telugu
                </option>
              </select>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="bg-rose-500/10 border border-rose-400/20 text-rose-300 text-sm rounded-xl px-4 py-3"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:from-[#8245B8] hover:to-[#AC68DF] text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-purple-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-purple-700/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <span className="ml-2">→</span>}
            </button>
          </form>

          <p className="text-center text-sm text-[#A49AB5] mt-7">
            Already have an account?{' '}
            <Link
              to="/"
              className="text-[#CBA8EF] font-semibold hover:text-white transition-colors"
            >
              Login
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-[#766783] mt-6">
          © 2026 VIDHA 2.0 · Learn. Adapt. Grow.
        </p>
      </motion.div>
    </div>
  )
}

export default Signup
