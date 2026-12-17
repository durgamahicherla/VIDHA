
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const roles = [
  { name: 'Software Engineer', icon: '💻', description: 'Programming, DSA and OOP concepts' },
  { name: 'Data Scientist', icon: '📊', description: 'Data analysis and ML fundamentals' },
  { name: 'ML Engineer', icon: '🤖', description: 'Machine learning and deployment' },
  { name: 'Full Stack Developer', icon: '🌐', description: 'Frontend and backend development' },
]

const questions = {
  'Software Engineer': [
    'Tell me about yourself and your technical background.',
    'What is the difference between Stack and Queue? Give a real-world example.',
    'Explain OOP concepts with examples.',
    'What is your biggest technical achievement?',
    'Where do you see yourself in 5 years?',
  ],
  'Data Scientist': [
    'Tell me about yourself.',
    'Explain the difference between supervised and unsupervised learning.',
    'How do you handle missing data in a dataset?',
    'What is overfitting and how do you prevent it?',
    'Describe a data project you have worked on.',
  ],
  'ML Engineer': [
    'Tell me about yourself.',
    'Explain how a Neural Network works.',
    'What is the difference between batch and stochastic gradient descent?',
    'How do you deploy a machine learning model?',
    'What frameworks have you worked with?',
  ],
  'Full Stack Developer': [
    'Tell me about yourself.',
    'Explain the difference between REST and GraphQL.',
    'What is the Virtual DOM in React?',
    'How do you optimize a web application?',
    'Describe a full stack project you have built.',
  ],
}

function MockInterview() {
  const navigate = useNavigate()

  const [stage, setStage] = useState('setup')
  const [role, setRole] = useState('Software Engineer')
  const [currentQ, setCurrentQ] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])

  const qs = questions[role]

  const avgScore = answers.length > 0
    ? Math.round(score / answers.length)
    : 0

  // Temporary demonstration feedback.
  // Real AI evaluation will be connected through Spring Boot later.
  const getFeedback = async (question, userAnswer) => {
    if (loading || userAnswer.trim().length < 20) return

    setLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1200))

      const demoFeedback = {
        score: 75,
        comment: 'This is demonstration feedback. Your answer has been recorded, but it has not been evaluated by an AI model yet.',
        tip: 'Try explaining your answer with a definition, a practical example and a clear conclusion.',
      }

      setFeedback(demoFeedback)
      setScore(prev => prev + demoFeedback.score)
      setAnswers(prev => [
        ...prev,
        { question, answer: userAnswer, feedback: demoFeedback },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleNext = () => {
    if (currentQ + 1 < qs.length) {
      setCurrentQ(prev => prev + 1)
      setAnswer('')
      setFeedback(null)
    } else {
      setStage('result')
    }
  }

  const resetInterview = () => {
    setStage('setup')
    setCurrentQ(0)
    setAnswer('')
    setFeedback(null)
    setScore(0)
    setAnswers([])
    setLoading(false)
  }

  const startInterview = () => {
    setCurrentQ(0)
    setAnswer('')
    setFeedback(null)
    setScore(0)
    setAnswers([])
    setStage('interview')
  }

  const progress = ((currentQ + (feedback ? 1 : 0)) / qs.length) * 100

  // SETUP SCREEN
  if (stage === 'setup') {
    return (
      <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-6 sm:px-6 relative overflow-hidden">

        <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-700/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="fixed bottom-0 right-0 w-96 h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">

          <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
            <div>
              <p className="text-[#C59AEF] text-sm font-semibold mb-2 tracking-[0.2em]">
                CAREER DEVELOPMENT
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Mock Interview <span className="text-[#C59AEF]">🎤</span>
              </h1>

              <p className="text-[#A99BB9] mt-2 text-sm">
                Practice interviews and build your confidence.
              </p>
            </div>

            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-3 rounded-xl bg-[#1D1729] border border-[#49345F] text-[#E8D5FA] hover:bg-[#35204F] hover:border-[#8B45C6] transition-all"
            >
              ← Dashboard
            </button>
          </header>

          <div className="grid lg:grid-cols-5 gap-6">

            {/* Role Selection */}
            <section className="lg:col-span-3 bg-[#171323] border border-[#382849] rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.2)]">

              <p className="text-[#C59AEF] text-sm font-semibold tracking-wider">
                STEP 01 · SELECT YOUR ROLE
              </p>

              <h2 className="text-2xl font-bold mt-2">
                What's your target role?
              </h2>

              <p className="text-[#A99BB9] text-sm mt-2 mb-7">
                Choose the role you want to prepare for.
              </p>

              <div className="space-y-3">
                {roles.map(item => (
                  <button
                    key={item.name}
                    onClick={() => setRole(item.name)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-300 ${
                      role === item.name
                        ? 'bg-[#35204F]/70 border-[#A66BD6] shadow-lg shadow-purple-950/30'
                        : 'bg-[#211831] border-[#49345F] hover:border-[#8B45C6]/70'
                    }`}
                  >
                    <span className="text-3xl">{item.icon}</span>

                    <span className="flex-1 min-w-0">
                      <span className="block font-bold">
                        {item.name}
                      </span>

                      <span className="block text-xs text-[#A99BB9] mt-1">
                        {item.description}
                      </span>
                    </span>

                    <span className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      role === item.name
                        ? 'border-[#C59AEF] bg-[#8B45C6]'
                        : 'border-[#705C83]'
                    }`}>
                      {role === item.name && (
                        <span className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={startInterview}
                className="w-full mt-7 py-4 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 font-bold shadow-lg shadow-purple-950/30 transition-all"
              >
                Start Interview <span className="ml-2">→</span>
              </button>
            </section>

            {/* Interview Info */}
            <aside className="lg:col-span-2 space-y-5">

              <div className="rounded-3xl p-6 border border-[#70469A]/40 bg-gradient-to-br from-[#35204F] to-[#171323]">
                <span className="text-4xl">🎯</span>

                <h3 className="text-xl font-bold mt-4">
                  Your Interview Journey
                </h3>

                <p className="text-sm text-[#D3C2E3]/75 mt-2 leading-6">
                  Prepare for placement interviews through structured
                  questions and practice sessions.
                </p>
              </div>

              <div className="bg-[#171323] border border-[#382849] rounded-3xl p-6">
                <h3 className="font-bold mb-5">Interview Format</h3>

                {[
                  ['📝', '5 Questions', 'Role-specific questions'],
                  ['✍️', 'Written Answers', 'Explain your thinking'],
                  ['📈', 'Performance Score', 'Review your session'],
                ].map(([icon, title, desc]) => (
                  <div key={title} className="flex gap-3 mb-5 last:mb-0">
                    <span className="text-xl">{icon}</span>

                    <div>
                      <p className="font-semibold text-sm">{title}</p>
                      <p className="text-xs text-[#A99BB9] mt-1">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#211831] border border-[#70469A]/40 p-4">
                <p className="text-[#D8B8FF] text-sm font-bold">
                  Demo Mode
                </p>

                <p className="text-xs text-[#B9A9C8] mt-2 leading-5">
                  Current scores are placeholders, not real AI evaluations.
                  AI-powered assessment will be connected through the backend.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    )
  }

  // RESULT SCREEN
  if (stage === 'result') {
    return (
      <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-8 relative overflow-hidden">

        <div className="fixed top-0 right-0 w-96 h-96 bg-purple-700/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#171323] border border-[#49345F] rounded-3xl p-7 sm:p-10 text-center shadow-[0_15px_50px_rgba(91,33,145,0.15)]"
          >
            <div className="text-5xl mb-4">🎉</div>

            <p className="text-[#C59AEF] text-sm font-bold tracking-wider">
              INTERVIEW SESSION COMPLETED
            </p>

            <h1 className="text-3xl font-bold mt-2">
              Great effort!
            </h1>

            <p className="text-[#A99BB9] mt-2">{role}</p>

            <div className="w-40 h-40 mx-auto my-8 rounded-full border-[10px] border-[#49345F] flex flex-col items-center justify-center relative shadow-[0_0_35px_rgba(139,69,198,0.15)]">
              <span className="text-4xl font-bold text-[#D8B8FF]">
                {avgScore}%
              </span>

              <span className="text-xs text-[#A99BB9] mt-1">
                Demo score
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-7">
              <div className="bg-[#211831] border border-[#49345F] rounded-2xl p-4">
                <p className="text-2xl font-bold">{answers.length}/5</p>
                <p className="text-xs text-[#A99BB9] mt-1">Answered</p>
              </div>

              <div className="bg-[#211831] border border-[#49345F] rounded-2xl p-4">
                <p className="text-lg sm:text-xl font-bold text-[#D8B8FF]">
                  {role}
                </p>
                <p className="text-xs text-[#A99BB9] mt-1">Selected role</p>
              </div>
            </div>

            <p className="text-sm text-[#D8B8FF]">
              This is a demonstration score, not an AI-generated evaluation.
            </p>
          </motion.div>

          {/* Answer Review */}
          <div className="mt-7">
            <h2 className="text-xl font-bold mb-4">Your Answer Review</h2>

            <div className="space-y-3">
              {answers.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#171323] border border-[#382849] rounded-2xl p-5"
                >
                  <p className="text-[#C59AEF] text-xs font-bold mb-2">
                    QUESTION {index + 1}
                  </p>

                  <p className="font-semibold">{item.question}</p>

                  <p className="text-sm text-[#C6B8D5] mt-3 whitespace-pre-wrap leading-6">
                    {item.answer}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#382849]">
                    <p className="text-xs text-[#D8B8FF] font-semibold">
                      Demonstration feedback
                    </p>

                    <p className="text-sm text-[#A99BB9] mt-2">
                      {item.feedback.comment}
                    </p>

                    <p className="text-sm text-[#D8B8FF] mt-2">
                      💡 {item.feedback.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={resetInterview}
            className="w-full mt-7 py-4 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 font-bold transition-all"
          >
            Try Again ↻
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full mt-3 py-4 rounded-xl bg-[#211831] hover:bg-[#35204F] border border-[#49345F] font-bold transition-all"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // INTERVIEW SCREEN
  return (
    <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-6 sm:px-6 relative overflow-hidden">

      <div className="fixed top-0 left-1/3 w-96 h-96 bg-purple-700/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">

        <header className="flex items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[#C59AEF] text-xs font-bold tracking-wider">
              LIVE PRACTICE SESSION
            </p>

            <h1 className="text-2xl font-bold mt-1">
              Mock Interview 🎤
            </h1>

            <p className="text-sm text-[#A99BB9] mt-1">{role}</p>
          </div>

          <button
            onClick={() => {
              setStage('setup')
              setFeedback(null)
            }}
            className="text-sm text-[#A99BB9] hover:text-[#D8B8FF] transition"
          >
            Exit interview
          </button>
        </header>

        {/* Progress */}
        <section className="bg-[#171323] border border-[#382849] rounded-2xl p-5 mb-6">
          <div className="flex justify-between text-sm mb-3">
            <span className="font-semibold">Interview progress</span>

            <span className="text-[#D8B8FF]">
              Question {currentQ + 1} of {qs.length}
            </span>
          </div>

          <div className="h-2 bg-[#30243D] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#7137A5] to-[#D8B8FF] rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <div className="flex justify-between mt-3 text-xs text-[#8F809E]">
            <span>{answers.length} answered</span>
            <span>{qs.length - answers.length} remaining</span>
          </div>
        </section>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.section
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-gradient-to-br from-[#35204F] to-[#171323] border border-[#70469A]/40 rounded-3xl p-6 sm:p-8 mb-6 shadow-[0_12px_40px_rgba(0,0,0,0.2)]"
          >
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-[#49345F] text-[#E8D5FA] border border-[#70469A]">
              QUESTION {currentQ + 1}
            </span>

            <h2 className="text-xl sm:text-2xl font-bold leading-relaxed mt-5">
              {qs[currentQ]}
            </h2>

            <p className="text-sm text-[#C1B0D1] mt-4">
              Take your time. Structure your answer clearly.
            </p>
          </motion.section>
        </AnimatePresence>

        {/* Answer Input */}
        {!feedback && (
          <section className="bg-[#171323] border border-[#382849] rounded-3xl p-5 sm:p-7">

            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Your Answer</h3>

              <span className="text-xs text-[#8F809E]">
                {answer.trim() ? answer.trim().split(/\s+/).length : 0} words
              </span>
            </div>

            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              placeholder="Write your answer here. Explain your approach and include examples..."
              rows={7}
              className="w-full bg-[#0D0B16] border border-[#49345F] text-white rounded-2xl p-4 outline-none focus:border-[#A66BD6] focus:ring-2 focus:ring-purple-500/10 resize-y placeholder:text-[#82738F] leading-7 transition-all"
            />

            <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
              <p className="text-xs text-[#8F809E]">
                Minimum 20 characters required
              </p>

              <button
                onClick={() => getFeedback(qs[currentQ], answer)}
                disabled={answer.trim().length < 20 || loading}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 disabled:bg-[#30243D] disabled:text-[#82738F] font-bold transition-all shadow-lg shadow-purple-950/30"
              >
                {loading ? 'Processing...' : 'Submit Answer →'}
              </button>
            </div>
          </section>
        )}

        {/* Feedback */}
        {feedback && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#171323] border border-[#49345F] rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">💡</span>

              <div>
                <h3 className="font-bold text-lg">Practice Feedback</h3>
                <p className="text-xs text-[#D8B8FF]">
                  Demonstration feedback · Not AI evaluated
                </p>
              </div>
            </div>

            <p className="text-[#D0C3DF] leading-7">
              {feedback.comment}
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-[#211831] border border-[#49345F]">
              <p className="text-sm text-[#D8B8FF] font-semibold">
                💡 Improvement tip
              </p>

              <p className="text-sm text-[#C6B8D5] mt-2">
                {feedback.tip}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 font-bold transition-all"
            >
              {currentQ + 1 < qs.length
                ? 'Next Question →'
                : 'Complete Interview 🏆'}
            </button>
          </motion.section>
        )}

      </div>
    </div>
  )
}

export default MockInterview
