
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Invalid email or password.')
        return
      }

      // Store JWT token securely for API requests.
// Never store the password.
if (!data.token) {
  setError('Login succeeded, but authentication token was not received.')
  return
}

localStorage.setItem('vidhaToken', data.token)

localStorage.setItem('vidhaUser', JSON.stringify({
  id: data.id,
  fullName: data.fullName,
  email: data.email,
  preferredLanguage: data.preferredLanguage,
}))

navigate('/dashboard')

    } catch (err) {
      setError('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-700/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-violet-600/15 rounded-full blur-[120px]" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 bg-[#171323] border border-[#38264D] rounded-3xl overflow-hidden shadow-[0_25px_100px_rgba(91,33,135,0.18)]">

        <motion.section
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#3A2055] via-[#241632] to-[#110E1B] relative overflow-hidden"
        >
          <div className="absolute -right-24 top-20 w-72 h-72 rounded-full border border-purple-200/10" />
          <div className="absolute -right-12 top-32 w-48 h-48 rounded-full border border-purple-200/10" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-[90px]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl shadow-lg">
                🚀
              </div>
              <span className="text-2xl font-black tracking-wide">
                VIDHA
                <span className="text-[#D8B8FF]">.</span>
              </span>
            </div>

            <div className="mt-24">
              <p className="text-[#D8B8FF] text-sm font-bold tracking-[0.2em]">
                YOUR PERSONAL LEARNING COMPANION
              </p>

              <h1 className="text-5xl font-bold leading-tight mt-5">
                Learn smarter.
                <br />
                Grow faster.
                <br />
                <span className="text-[#D8B8FF]">
                  Achieve more.
                </span>
              </h1>

              <p className="text-purple-100/65 mt-6 leading-7 max-w-md">
                A smarter way to learn, practice, track your progress
                and prepare for your future.
              </p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 mt-16">
            {[
              ['🤖', 'AI Learning'],
              ['📚', 'Smart Plans'],
              ['🎯', 'Career Prep'],
            ].map(([icon, label]) => (
              <div
                key={label}
                className="bg-white/[0.07] border border-purple-200/10 rounded-2xl p-4 text-center backdrop-blur-md hover:bg-white/10 transition-all"
              >
                <p className="text-2xl">{icon}</p>
                <p className="text-xs text-purple-100 mt-2 font-semibold">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="relative z-10 text-xs text-purple-200/50 mt-10">
            VIDHA 2.0 · Learn. Adapt. Grow.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center"
        >
          <div className="lg:hidden text-center mb-9">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-500/15 border border-purple-400/20 text-3xl mb-3">
              🚀
            </div>
            <h1 className="text-3xl font-black">
              VIDHA<span className="text-[#D8B8FF]">.</span>
            </h1>
            <p className="text-[#B98CE8] text-sm mt-1">
              Learn. Adapt. Grow.
            </p>
          </div>

          <div className="max-w-md w-full mx-auto">
            <div className="mb-8">
              <p className="text-[#B98CE8] text-sm font-bold tracking-[0.18em]">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Sign in to VIDHA
              </h2>

              <p className="text-[#A49AB5] text-sm mt-2">
                Continue your learning journey.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#D7CDE5] mb-2"
                >
                  Email address
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18BB8]">
                    ✉
                  </span>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl pl-11 pr-4 py-3.5 text-white placeholder:text-[#766783] outline-none focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-[#D7CDE5]"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18BB8]">
                    🔒
                  </span>

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full bg-[#0F0C18] border border-[#3B2A4D] rounded-xl pl-11 pr-20 py-3.5 text-white placeholder:text-[#766783] outline-none focus:border-[#B98CE8] focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#CBA8EF] hover:text-white transition-colors"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/20 rounded-xl p-3"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:from-[#8245B8] hover:to-[#AC68DF] text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-950/40 transition-all duration-200 hover:shadow-purple-700/20 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing In...' : 'Sign In →'}
              </button>
            </form>

            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-[#3B2A4D]" />
              <span className="text-xs text-[#9585A6] tracking-wider">
                NEW TO VIDHA?
              </span>
              <div className="flex-1 h-px bg-[#3B2A4D]" />
            </div>

            <p className="text-center text-sm text-[#A49AB5]">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-[#CBA8EF] font-bold hover:text-white transition-colors"
              >
                Create account
              </Link>
            </p>

            <p className="text-center text-xs text-[#766783] mt-10">
              © 2026 VIDHA 2.0 · Learn. Adapt. Grow.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default Login
