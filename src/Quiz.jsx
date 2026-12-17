
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from './services/api'

function Quiz() {
  const navigate = useNavigate()

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [wrongTopics, setWrongTopics] = useState([])
  const [saveStatus, setSaveStatus] = useState('idle')

  const questions = [
    {
      question: 'What is Supervised Learning?',
      topic: 'Machine Learning',
      options: [
        'Learning with labeled data',
        'Learning without data',
        'Learning with rewards',
        'None of these'
      ],
      answer: 0,
      explanation: 'Supervised Learning uses labeled input-output pairs to train a model. Example: spam email detection.'
    },
    {
      question: 'What does CNN stand for?',
      topic: 'Deep Learning',
      options: [
        'Central Neural Network',
        'Convolutional Neural Network',
        'Connected Node Network',
        'Core Net Node'
      ],
      answer: 1,
      explanation: 'CNN means Convolutional Neural Network. It is commonly used for image recognition tasks.'
    },
    {
      question: 'Which algorithm is used for classification?',
      topic: 'Machine Learning',
      options: [
        'Linear Regression',
        'K-Means',
        'Decision Tree',
        'PCA'
      ],
      answer: 2,
      explanation: 'Decision Tree is used for classification. It splits data based on feature values.'
    }
  ]

  const q = questions[current]
  const progress = ((current + (selected !== null ? 1 : 0)) / questions.length) * 100

  const handleAnswer = (index) => {
    if (selected !== null) return

    setSelected(index)

    if (index === q.answer) {
      setScore(prev => prev + 1)
    } else {
      setWrongTopics(prev => [...prev, q.topic])
    }
  }

  const handleNext = async () => {
  if (current + 1 < questions.length) {
    setCurrent(prev => prev + 1)
    setSelected(null)
  } else {
    setShowResult(true)
    setSaveStatus('saving')

    try {
      await apiFetch('/api/quiz/results', {
        method: 'POST',
        body: JSON.stringify({
          score: score,
          totalQuestions: questions.length
        })
      })

      setSaveStatus('saved')
    } catch (error) {
      console.error('Quiz result saving failed:', error)
      setSaveStatus('error')
    }
  }
}

  const restartQuiz = () => {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setShowResult(false)
    setWrongTopics([])
  }

  const percentage = Math.round((score / questions.length) * 100)

  const cardStyle = {
    background: 'linear-gradient(145deg, #1D1729, #171323)',
    border: '1px solid rgba(180,130,230,0.14)'
  }

  const primaryButton = {
    background: 'linear-gradient(100deg, #7137A5, #9B55D0)',
    boxShadow: '0 8px 25px rgba(139,69,198,0.2)'
  }

  // RESULTS SCREEN
  if (showResult) {
    return (
      <div
        className="min-h-screen px-4 py-8 flex items-center justify-center relative overflow-hidden"
        style={{ background: '#0D0B16' }}
      >
        <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-purple-700/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="w-full max-w-2xl relative z-10">

          <button
            onClick={() => navigate('/dashboard')}
            className="text-sm text-purple-200/60 hover:text-white mb-6 transition"
          >
            ← Back to Dashboard
          </button>

          <div
            className="rounded-3xl p-7 md:p-10 text-center relative overflow-hidden"
            style={{
              ...cardStyle,
              boxShadow: '0 25px 80px rgba(0,0,0,0.3)'
            }}
          >
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-purple-500/10 blur-[100px]" />

            <div className="relative z-10">
              <div className="text-6xl mb-6">
                {percentage >= 70 ? '🏆' : percentage >= 40 ? '🌟' : '💪'}
              </div>

              <p className="text-purple-300 text-xs font-bold tracking-[0.2em] mb-3">
                VIDHA 2.0 / QUIZ COMPLETED
              </p>
              {saveStatus === 'saving' && (
  <p className="text-sm text-purple-200 mt-3">
    Saving your result...
  </p>
)}

{saveStatus === 'saved' && (
  <p className="text-sm text-green-400 mt-3">
    ✓ Your quiz result has been saved successfully!
  </p>
)}

{saveStatus === 'error' && (
  <p className="text-sm text-rose-400 mt-3">
    Unable to save your result. Please try again.
  </p>
)}

              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {percentage >= 70
                  ? 'Excellent Work!'
                  : percentage >= 40
                    ? 'Good Effort!'
                    : 'Keep Practicing!'}
              </h1>

              <p className="text-sm mt-3 text-purple-100/45">
                Every attempt is a step towards improvement.
              </p>

              {/* Score circle */}
              <div
                className="w-40 h-40 mx-auto my-9 rounded-full flex items-center justify-center"
                style={{
                  background: `conic-gradient(#9B55D0 ${percentage}%, #30243B ${percentage}% 100%)`,
                  boxShadow: '0 0 35px rgba(139,69,198,0.15)'
                }}
              >
                <div
                  className="w-32 h-32 rounded-full flex flex-col items-center justify-center"
                  style={{ background: '#171323' }}
                >
                  <span className="text-3xl font-bold text-purple-200">
                    {percentage}%
                  </span>
                  <span className="text-xs text-purple-100/40">
                    Your Score
                  </span>
                </div>
              </div>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  ['Correct', score, '#C4B5FD'],
                  ['Incorrect', questions.length - score, '#FDA4AF'],
                  ['Total', questions.length, '#D8B8FF']
                ].map(([label, value, color]) => (
                  <div
                    key={label}
                    className="rounded-2xl p-4"
                    style={{
                      background: '#211831',
                      border: '1px solid rgba(180,130,230,0.12)'
                    }}
                  >
                    <p className="text-2xl font-bold" style={{ color }}>
                      {value}
                    </p>
                    <p className="text-xs text-purple-100/40 mt-2">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Revision topics */}
              {wrongTopics.length > 0 ? (
                <div
                  className="rounded-2xl p-5 text-left mb-7"
                  style={{
                    background: '#211831',
                    border: '1px solid rgba(196,181,253,0.2)'
                  }}
                >
                  <h3 className="font-bold text-purple-200 mb-3">
                    📌 Topics to Revise
                  </h3>

                  {[...new Set(wrongTopics)].map(topic => (
                    <p key={topic} className="text-sm text-purple-100/70 mb-2">
                      • {topic}
                    </p>
                  ))}

                  <p className="text-xs text-purple-100/40 mt-3">
                    Review these topics and try the quiz again.
                  </p>
                </div>
              ) : (
                <div
                  className="rounded-2xl p-4 mb-7"
                  style={{
                    background: '#211831',
                    border: '1px solid rgba(196,181,253,0.2)'
                  }}
                >
                  <p className="text-purple-200 text-sm font-semibold">
                    🎉 Perfect! You answered every question correctly.
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={restartQuiz}
                  className="flex-1 py-3.5 rounded-xl font-bold text-white transition hover:scale-[1.01]"
                  style={primaryButton}
                >
                  ↻ Try Again
                </button>

                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 py-3.5 rounded-xl font-bold text-purple-100 transition hover:bg-purple-400/10"
                  style={{
                    background: '#211831',
                    border: '1px solid rgba(180,130,230,0.18)'
                  }}
                >
                  Dashboard →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // QUIZ SCREEN
  return (
    <div
      className="min-h-screen px-4 py-6 md:px-8 md:py-8 relative overflow-hidden"
      style={{ background: '#0D0B16' }}
    >
      <div className="fixed top-0 left-1/4 w-80 h-80 rounded-full bg-purple-700/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-8 relative z-10">
        <div>
          <p className="text-purple-300 text-xs font-bold tracking-[0.2em] mb-3">
            VIDHA 2.0 / LEARNING
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Knowledge Quiz <span className="text-purple-300">✦</span>
          </h1>

          <p className="text-sm mt-2 text-purple-100/45">
            Test your understanding and grow your knowledge.
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2.5 rounded-xl text-sm text-purple-100/75 hover:text-white transition"
          style={{
            background: '#1D1729',
            border: '1px solid rgba(180,130,230,0.18)'
          }}
        >
          ← Dashboard
        </button>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-4">

          <div className="rounded-2xl p-5" style={cardStyle}>
            <p className="text-xs text-purple-100/40 font-semibold tracking-wider">
              YOUR PROGRESS
            </p>

            <p className="text-3xl font-bold text-purple-200 mt-3">
              {current + 1}
              <span className="text-purple-100/30 text-lg">
                /{questions.length}
              </span>
            </p>

            <div className="h-2 rounded-full mt-5 overflow-hidden bg-purple-950/60">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg,#7137A5,#D8B8FF)'
                }}
              />
            </div>

            <p className="text-xs text-purple-100/40 mt-3">
              {Math.round(progress)}% completed
            </p>
          </div>

          <div className="rounded-2xl p-5" style={cardStyle}>
            <p className="text-xs text-purple-100/40 font-semibold tracking-wider">
              CURRENT SCORE
            </p>

            <p className="text-3xl font-bold text-purple-200 mt-3">
              {score}
            </p>

            <p className="text-xs text-purple-100/40 mt-1">
              Correct answers
            </p>
          </div>

          <div
            className="rounded-2xl p-5"
            style={{
              background: 'linear-gradient(145deg,#35204F,#21152F)',
              border: '1px solid rgba(216,184,255,0.18)'
            }}
          >
            <p className="text-purple-200 font-bold text-sm mb-3">
              💡 Quiz Tip
            </p>

            <p className="text-xs text-purple-100/65 leading-6">
              Read every option carefully. Understand the explanation after
              answering to strengthen your concepts.
            </p>
          </div>
        </aside>

        {/* Question card */}
        <section
          className="lg:col-span-3 rounded-3xl p-5 md:p-8"
          style={{
            ...cardStyle,
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <span
              className="text-xs px-4 py-2 rounded-full text-purple-200"
              style={{
                background: '#35204F',
                border: '1px solid rgba(216,184,255,0.2)'
              }}
            >
              {q.topic}
            </span>

            <span className="text-xs text-purple-100/40">
              Question {current + 1} of {questions.length}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed mb-8">
            {q.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-7">
            {q.options.map((option, index) => {
              const isCorrect = index === q.answer
              const isSelected = selected === index

              let optionStyle = {
                background: '#211831',
                border: '1px solid rgba(180,130,230,0.14)',
                color: '#E9DDF5'
              }

              if (selected !== null && isCorrect) {
                optionStyle = {
                  background: 'rgba(74, 45, 100, 0.55)',
                  border: '1px solid #B99AE0',
                  color: '#E9D5FF'
                }
              } else if (isSelected && !isCorrect) {
                optionStyle = {
                  background: 'rgba(112, 39, 70, 0.25)',
                  border: '1px solid #FB7185',
                  color: '#FDA4AF'
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selected !== null}
                  className="w-full flex items-center gap-4 text-left p-4 rounded-2xl transition-all duration-200 hover:border-purple-300/40 disabled:cursor-default"
                  style={optionStyle}
                >
                  <span
                    className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{
                      background: 'rgba(216,184,255,0.12)',
                      color: '#D8B8FF'
                    }}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="flex-1 text-sm md:text-base">
                    {option}
                  </span>

                  {selected !== null && isCorrect && (
                    <span className="text-purple-200 font-bold">✓</span>
                  )}

                  {isSelected && !isCorrect && (
                    <span className="text-rose-300 font-bold">✕</span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Explanation */}
          {selected !== null && (
            <div
              className="rounded-2xl p-5 mb-6"
              style={{
                background: '#211831',
                border: `1px solid ${selected === q.answer ? 'rgba(196,181,253,0.4)' : 'rgba(251,113,133,0.3)'}`
              }}
            >
              <p className="font-bold text-sm mb-3 text-purple-200">
                {selected === q.answer
                  ? '✓ Correct Answer!'
                  : '💡 Learn the Concept'}
              </p>

              <p className="text-sm text-purple-100/70 leading-7">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Next */}
          {selected !== null && (
            <button
              onClick={handleNext}
              className="w-full py-4 rounded-xl font-bold text-white transition hover:scale-[1.01]"
              style={primaryButton}
            >
              {current + 1 < questions.length
                ? 'Next Question →'
                : 'View My Results 🎉'}
            </button>
          )}

          {selected === null && (
            <p className="text-center text-xs text-purple-100/30">
              Select an answer to continue.
            </p>
          )}
        </section>
      </main>
    </div>
  )
}

export default Quiz
