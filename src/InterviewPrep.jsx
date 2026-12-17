
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const categories = [
  { name: 'DSA', icon: '💻', description: 'Data Structures & Algorithms' },
  { name: 'ML', icon: '🤖', description: 'Machine Learning' },
  { name: 'DBMS', icon: '🗄️', description: 'Database Management' },
  { name: 'OS', icon: '⚙️', description: 'Operating Systems' },
  { name: 'HR', icon: '🎯', description: 'HR & Behavioural' },
]

const questions = {
  DSA: [
    { q: 'What is Time Complexity?', a: 'Time complexity measures how an algorithm’s runtime grows with input size. Common examples: O(1) constant, O(log n) logarithmic, O(n) linear, O(n²) quadratic.' },
    { q: 'Difference between Array and LinkedList?', a: 'An array stores elements in contiguous memory and supports O(1) index access. A linked list stores nodes connected by pointers and supports O(n) sequential access. Insertion and deletion can be efficient when the node position is known.' },
    { q: 'What is Binary Search?', a: 'Binary search finds an element in sorted data by repeatedly dividing the search range in half. Its time complexity is O(log n).' },
  ],
  ML: [
    { q: 'What is Overfitting?', a: 'Overfitting happens when a model learns training data too closely, including noise, and performs poorly on unseen data. Solutions include regularization, cross-validation, more training data and dropout where appropriate.' },
    { q: 'Difference between Supervised and Unsupervised Learning?', a: 'Supervised learning uses labelled data for classification and regression. Unsupervised learning uses unlabelled data to discover patterns, such as clustering.' },
    { q: 'What is a Neural Network?', a: 'A neural network is a machine learning model made of connected computational units arranged in layers. It learns patterns by adjusting weights during training using methods such as backpropagation.' },
  ],
  DBMS: [
    { q: 'What are ACID properties?', a: 'Atomicity: a transaction succeeds completely or not at all. Consistency: data remains valid. Isolation: concurrent transactions do not interfere incorrectly. Durability: committed changes persist.' },
    { q: 'Difference between SQL and NoSQL?', a: 'SQL databases use relational tables and structured schemas. NoSQL databases support models such as documents, key-value pairs and wide-column storage, often with flexible schemas.' },
    { q: 'What is Normalization?', a: 'Normalization organizes relational tables to reduce redundancy and update anomalies. Common normal forms include 1NF, 2NF and 3NF.' },
  ],
  OS: [
    { q: 'What is Deadlock?', a: 'A deadlock occurs when processes wait indefinitely for resources held by one another. The four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.' },
    { q: 'Difference between Process and Thread?', a: 'A process is an executing program with its own address space and resources. A thread is an execution unit within a process; threads in the same process share memory.' },
    { q: 'What is Virtual Memory?', a: 'Virtual memory gives each process a logical address space and allows the operating system to use secondary storage as backing for memory pages. It helps run programs without requiring all their pages in RAM at once.' },
  ],
  HR: [
    { q: 'Tell me about yourself?', a: 'I am a B.Tech Computer Science student specializing in AI and Machine Learning. I am developing my skills in Java, Angular, Spring Boot and MySQL. I enjoy building practical projects, learning new technologies and solving problems. My goal is to start my career as a full-stack developer and grow in AI-driven application development.' },
    { q: 'Why should we hire you?', a: 'I have a strong willingness to learn and apply my knowledge through practical projects. I am building my skills in full-stack development and problem-solving, and I am comfortable taking feedback and improving. I would bring curiosity, consistency and commitment to the team.' },
    { q: 'Where do you see yourself in 5 years?', a: 'I see myself as a capable software engineer who can independently design, develop and maintain reliable applications. I want to deepen my full-stack and AI skills, take ownership of projects and contribute meaningfully to my team.' },
  ],
}

const createInitialProgress = () =>
  Object.fromEntries(
    Object.keys(questions).map((category) => [
      category,
      { revealed: [], known: [], practice: [] },
    ])
  )

function InterviewPrep() {
  const navigate = useNavigate()

  const [activeCategory, setActiveCategory] = useState('DSA')
  const [progress, setProgress] = useState(createInitialProgress)
  const [search, setSearch] = useState('')
  const [practiceMode, setPracticeMode] = useState(false)
  const [practiceQueue, setPracticeQueue] = useState([])
  const [practiceIndex, setPracticeIndex] = useState(0)

  const currentQuestions = questions[activeCategory]
  const currentProgress = progress[activeCategory]

  const filteredQuestions = useMemo(
    () =>
      currentQuestions
        .map((item, index) => ({ ...item, originalIndex: index }))
        .filter((item) =>
          item.q.toLowerCase().includes(search.toLowerCase())
        ),
    [activeCategory, search]
  )

  const revealedCount = currentProgress.revealed.length
  const knownCount = currentProgress.known.length
  const practiceCount = currentProgress.practice.length

  const totalQuestions = Object.values(questions).reduce(
    (total, list) => total + list.length,
    0
  )

  const totalMastered = Object.values(progress).reduce(
    (total, item) => total + item.known.length,
    0
  )

  const updateProgress = (index, field, value) => {
    setProgress((previous) => {
      const categoryProgress = previous[activeCategory]
      const currentList = categoryProgress[field]

      const updatedList = value
        ? [...new Set([...currentList, index])]
        : currentList.filter((item) => item !== index)

      return {
        ...previous,
        [activeCategory]: {
          ...categoryProgress,
          [field]: updatedList,
        },
      }
    })
  }

  const toggleReveal = (index) => {
    const isRevealed = currentProgress.revealed.includes(index)
    updateProgress(index, 'revealed', !isRevealed)
  }

  const markAnswer = (index, isKnown) => {
    setProgress((previous) => {
      const categoryProgress = previous[activeCategory]

      return {
        ...previous,
        [activeCategory]: {
          revealed: [...new Set([...categoryProgress.revealed, index])],
          known: isKnown
            ? [...new Set([...categoryProgress.known, index])]
            : categoryProgress.known.filter((item) => item !== index),
          practice: isKnown
            ? categoryProgress.practice.filter((item) => item !== index)
            : [...new Set([...categoryProgress.practice, index])],
        },
      }
    })
  }

  const changeCategory = (category) => {
    setActiveCategory(category)
    setSearch('')
    setPracticeMode(false)
    setPracticeQueue([])
    setPracticeIndex(0)
  }

  const startPractice = () => {
    const unmastered = currentQuestions
      .map((item, index) => index)
      .filter((index) => !currentProgress.known.includes(index))

    if (unmastered.length === 0) {
      setPracticeMode(false)
      return
    }

    setPracticeQueue(unmastered)
    setPracticeIndex(0)
    setPracticeMode(true)
  }

  const activePracticeIndex = practiceQueue[practiceIndex]
  const activePracticeQuestion = currentQuestions[activePracticeIndex]

  const resetCategory = () => {
    setProgress((previous) => ({
      ...previous,
      [activeCategory]: {
        revealed: [],
        known: [],
        practice: [],
      },
    }))
    setPracticeMode(false)
    setPracticeQueue([])
    setPracticeIndex(0)
  }

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-6 sm:px-6 lg:px-8 relative overflow-hidden">

      {/* Background glow */}
      <div className="fixed -top-32 left-1/4 w-96 h-96 bg-purple-700/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-[#C59AEF] font-semibold mb-2 tracking-[0.2em]">
              CAREER DEVELOPMENT
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Interview Prep <span className="text-[#C59AEF]">🎯</span>
            </h1>

            <p className="text-[#A99BB9] mt-2 text-sm">
              Build confidence, one question at a time.
            </p>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-3 rounded-xl bg-[#1D1729] border border-[#49345F] text-[#E8D5FA] hover:bg-[#35204F] hover:border-[#8B45C6] transition-all duration-300"
          >
            ← Dashboard
          </button>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mb-8 border border-[#70469A]/40 bg-gradient-to-br from-[#35204F] via-[#241832] to-[#171323] shadow-[0_15px_50px_rgba(91,33,145,0.16)]">

          <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-[#D8B8FF] text-sm font-semibold tracking-wider">
                YOUR PLACEMENT PREPARATION
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                Learn. Recall. Succeed.
              </h2>

              <p className="text-[#D3C2E3]/75 mt-2 max-w-xl text-sm leading-6">
                Practice important interview concepts, track your understanding
                and revisit topics that need more attention.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-black/20 border border-white/10 rounded-2xl p-4 min-w-24">
                <p className="text-xs text-[#CDA7F3]">Questions</p>
                <p className="text-3xl font-bold mt-1">{totalQuestions}</p>
              </div>

              <div className="bg-black/20 border border-white/10 rounded-2xl p-4 min-w-24">
                <p className="text-xs text-[#CDA7F3]">Mastered</p>
                <p className="text-3xl font-bold mt-1">{totalMastered}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold">Choose a category</h2>
            <p className="text-sm text-[#A99BB9] mt-1">
              Select a subject to explore its interview questions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {categories.map((category) => {
              const categoryProgress = progress[category.name]

              return (
                <button
                  key={category.name}
                  onClick={() => changeCategory(category.name)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                    activeCategory === category.name
                      ? 'bg-[#35204F]/70 border-[#A66BD6] shadow-lg shadow-purple-950/30'
                      : 'bg-[#171323] border-[#382849] hover:border-[#8B45C6]/70 hover:bg-[#211831]'
                  }`}
                >
                  <span className="text-2xl">{category.icon}</span>

                  <p className="font-bold mt-3">{category.name}</p>

                  <p className="text-xs text-[#A99BB9] mt-1">
                    {category.description}
                  </p>

                  <p className="text-xs text-[#D8B8FF] mt-3">
                    {categoryProgress.known.length}/3 mastered
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        {/* Progress */}
        <section className="bg-[#171323] border border-[#382849] rounded-2xl p-5 mb-6">
          <div className="flex flex-wrap justify-between gap-3 mb-4">
            <div>
              <h2 className="font-bold">{activeCategory} Flashcards</h2>
              <p className="text-xs text-[#A99BB9] mt-1">
                {revealedCount} of {currentQuestions.length} answers revealed
              </p>
            </div>

            <div className="flex gap-3 text-xs font-semibold">
              <span className="text-[#D8B8FF]">✓ {knownCount} mastered</span>
              <span className="text-[#B98BDF]">↻ {practiceCount} revision</span>
            </div>
          </div>

          <div className="h-2 bg-[#30243D] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#7137A5] to-[#D8B8FF] rounded-full"
              animate={{
                width: `${(revealedCount / currentQuestions.length) * 100}%`,
              }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </section>

        {/* Search and actions */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search interview questions..."
            className="flex-1 bg-[#171323] border border-[#49345F] rounded-xl px-4 py-3 text-sm text-white placeholder-[#8F809E] outline-none focus:border-[#A66BD6] focus:ring-2 focus:ring-purple-500/10 transition-all"
          />

          <button
            onClick={startPractice}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 font-semibold text-sm transition-all shadow-lg shadow-purple-950/30"
          >
            ↻ Practice unmastered
          </button>

          <button
            onClick={resetCategory}
            className="px-5 py-3 rounded-xl bg-[#211831] border border-[#49345F] hover:border-[#A66BD6] text-[#D8C6E8] text-sm transition-all"
          >
            Reset progress
          </button>
        </div>

        {/* Practice mode */}
        {practiceMode ? (
          <section className="rounded-3xl bg-[#171323] border border-[#70469A]/50 p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.2)]">

            {activePracticeQuestion ? (
              <>
                <div className="flex justify-between items-center gap-3 mb-6">
                  <span className="text-xs font-bold text-[#D8B8FF] tracking-wider">
                    PRACTICE MODE
                  </span>

                  <span className="text-xs text-[#A99BB9]">
                    {practiceIndex + 1} / {practiceQueue.length}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold leading-relaxed">
                  {activePracticeQuestion.q}
                </h2>

                <p className="text-sm text-[#A99BB9] mt-4">
                  Try answering out loud before revealing the explanation.
                </p>

                <button
                  onClick={() => toggleReveal(activePracticeIndex)}
                  className="mt-6 px-5 py-3 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 font-semibold text-sm transition-all"
                >
                  {currentProgress.revealed.includes(activePracticeIndex)
                    ? 'Hide answer'
                    : 'Reveal answer'}
                </button>

                {currentProgress.revealed.includes(activePracticeIndex) && (
                  <div className="mt-5 p-5 rounded-2xl bg-[#211831] border border-[#49345F]">
                    <p className="text-sm leading-7 text-[#DED2EA]">
                      {activePracticeQuestion.a}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      <button
                        onClick={() => markAnswer(activePracticeIndex, false)}
                        className="px-4 py-2 rounded-lg bg-[#35204F] border border-[#70469A] text-[#D8B8FF] text-sm hover:bg-[#43265F] transition"
                      >
                        Need practice
                      </button>

                      <button
                        onClick={() => markAnswer(activePracticeIndex, true)}
                        className="px-4 py-2 rounded-lg bg-[#49345F] border border-[#A66BD6] text-[#F0DFFF] text-sm hover:bg-[#5B3D75] transition"
                      >
                        Got it ✓
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 mt-7">
                  <button
                    disabled={practiceIndex === 0}
                    onClick={() => setPracticeIndex((value) => value - 1)}
                    className="px-5 py-3 rounded-xl bg-[#211831] border border-[#49345F] disabled:opacity-40 text-sm transition"
                  >
                    ← Previous
                  </button>

                  <button
                    disabled={practiceIndex >= practiceQueue.length - 1}
                    onClick={() => setPracticeIndex((value) => value + 1)}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] disabled:opacity-40 text-sm font-semibold transition"
                  >
                    Next →
                  </button>

                  <button
                    onClick={() => setPracticeMode(false)}
                    className="px-5 py-3 rounded-xl border border-[#49345F] text-[#D8C6E8] hover:bg-[#211831] text-sm transition"
                  >
                    Exit practice
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-3xl mb-3">🎉</p>
                <h3 className="text-xl font-bold">All questions mastered!</h3>
                <p className="text-sm text-[#A99BB9] mt-2">
                  You have marked every question in this category as Got it.
                </p>

                <button
                  onClick={() => setPracticeMode(false)}
                  className="mt-5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-sm font-semibold"
                >
                  Back to flashcards
                </button>
              </div>
            )}
          </section>
        ) : (
          /* Flashcards */
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {filteredQuestions.length === 0 ? (
                  <div className="text-center py-12 rounded-2xl bg-[#171323] border border-[#382849]">
                    <p className="text-3xl mb-3">🔍</p>
                    <p className="font-semibold">No questions found</p>
                    <p className="text-sm text-[#A99BB9] mt-2">
                      Try a different search.
                    </p>
                  </div>
                ) : (
                  filteredQuestions.map((item) => {
                    const index = item.originalIndex
                    const isRevealed = currentProgress.revealed.includes(index)
                    const isKnown = currentProgress.known.includes(index)
                    const needsPractice = currentProgress.practice.includes(index)

                    return (
                      <motion.article
                        key={`${activeCategory}-${index}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-2xl border overflow-hidden transition-all ${
                          isRevealed
                            ? 'bg-[#211831] border-[#70469A]/70'
                            : 'bg-[#171323] border-[#382849] hover:border-[#8B45C6]/60'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleReveal(index)}
                          aria-expanded={isRevealed}
                          className="w-full text-left p-5 sm:p-6"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <p className={`text-xs font-bold mb-3 ${
                                isKnown || needsPractice
                                  ? 'text-[#D8B8FF]'
                                  : 'text-[#B98BDF]'
                              }`}>
                                {isKnown
                                  ? '✓ MASTERED'
                                  : needsPractice
                                    ? '↻ NEEDS REVISION'
                                    : `QUESTION ${String(index + 1).padStart(2, '0')}`}
                              </p>

                              <h3 className="text-base sm:text-lg font-bold leading-relaxed">
                                {item.q}
                              </h3>

                              {isRevealed ? (
                                <p className="text-sm sm:text-base text-[#D0C3DF] leading-7 mt-4">
                                  {item.a}
                                </p>
                              ) : (
                                <p className="text-xs text-[#8F809E] mt-3">
                                  Think about your answer, then tap to reveal.
                                </p>
                              )}
                            </div>

                            <span className="shrink-0 w-9 h-9 rounded-xl bg-[#35204F] border border-[#49345F] flex items-center justify-center text-lg text-[#D8B8FF]">
                              {isRevealed ? '−' : '＋'}
                            </span>
                          </div>
                        </button>

                        {isRevealed && (
                          <div className="px-5 sm:px-6 pb-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#49345F] pt-4">
                            <p className="text-xs text-[#A99BB9]">
                              How well did you understand?
                            </p>

                            <div className="flex gap-2">
                              <button
                                onClick={() => markAnswer(index, false)}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                                  needsPractice
                                    ? 'bg-[#49345F] border-[#A66BD6] text-[#E8D5FA]'
                                    : 'border-[#49345F] text-[#C2B2D2] hover:border-[#A66BD6]'
                                }`}
                              >
                                Need practice
                              </button>

                              <button
                                onClick={() => markAnswer(index, true)}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                                  isKnown
                                    ? 'bg-[#49345F] border-[#A66BD6] text-[#E8D5FA]'
                                    : 'border-[#49345F] text-[#C2B2D2] hover:border-[#A66BD6]'
                                }`}
                              >
                                Got it ✓
                              </button>
                            </div>
                          </div>
                        )}
                      </motion.article>
                    )
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Interview tip */}
        <section className="mt-8 rounded-2xl border border-[#70469A]/40 bg-gradient-to-r from-[#241832] to-[#171323] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>

            <div>
              <h3 className="font-bold text-[#D8B8FF]">Interview Tip</h3>
              <p className="text-sm text-[#C6B8D5] mt-2 leading-6">
                Practice answering out loud instead of only reading. Explain
                concepts in your own words, give a simple example, and keep
                your answer structured.
              </p>
            </div>
          </div>
        </section>

        <p className="text-center text-xs text-[#82738F] mt-6">
          VIDHA 2.0 · Prepare with purpose. Perform with confidence.
        </p>
      </div>
    </div>
  )
}

export default InterviewPrep
