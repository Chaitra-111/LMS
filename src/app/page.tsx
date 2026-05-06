"use client";

import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Eye,
  GraduationCap,
  Laptop,
  ListChecks,
  LockKeyhole,
  LogOut,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  UserRound,
  XCircle,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

type Test = {
  id: string;
  title: string;
  subject: string;
  level: string;
  duration: string;
  accent: string;
  description: string;
  questions: Question[];
};

const tests: Test[] = [
  {
    id: "python",
    title: "Total Python Fundamentals",
    subject: "Python",
    level: "Beginner",
    duration: "25 min",
    accent: "bg-lagoon",
    description: "Syntax, variables, functions, collections, control flow, and core Python behavior.",
    questions: [
      {
        prompt: "Which Python data type stores key-value pairs?",
        options: ["List", "Tuple", "Dictionary", "Set"],
        answer: "Dictionary",
        explanation: "A dictionary maps unique keys to values and is written with curly braces.",
      },
      {
        prompt: "What does len([10, 20, 30]) return?",
        options: ["2", "3", "30", "Error"],
        answer: "3",
        explanation: "len returns the number of items in a collection.",
      },
      {
        prompt: "Which keyword defines a function in Python?",
        options: ["func", "define", "def", "lambda"],
        answer: "def",
        explanation: "Named Python functions are introduced with the def keyword.",
      },
      {
        prompt: "What is the output of bool(\"\")?",
        options: ["True", "False", "None", "TypeError"],
        answer: "False",
        explanation: "Empty strings are falsy in Python.",
      },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning Essentials",
    subject: "ML",
    level: "Intermediate",
    duration: "30 min",
    accent: "bg-coral",
    description: "Models, supervised learning, evaluation metrics, overfitting, and training workflows.",
    questions: [
      {
        prompt: "Which task is an example of supervised learning?",
        options: ["Clustering customers", "Predicting house prices from labeled data", "Reducing dimensions", "Finding association rules"],
        answer: "Predicting house prices from labeled data",
        explanation: "Supervised learning uses labeled examples to learn predictions.",
      },
      {
        prompt: "What does overfitting usually mean?",
        options: ["The model is too simple", "The model performs well on training data but poorly on new data", "The data has no labels", "The model has no parameters"],
        answer: "The model performs well on training data but poorly on new data",
        explanation: "Overfit models memorize training patterns that do not generalize.",
      },
      {
        prompt: "Which metric is commonly used for classification accuracy?",
        options: ["Mean absolute error", "R-squared only", "Correct predictions divided by total predictions", "Learning rate"],
        answer: "Correct predictions divided by total predictions",
        explanation: "Accuracy is the fraction of predictions the classifier gets right.",
      },
      {
        prompt: "Why split data into train and test sets?",
        options: ["To make files smaller", "To evaluate generalization on unseen data", "To remove all outliers", "To avoid writing code"],
        answer: "To evaluate generalization on unseen data",
        explanation: "A test set gives a more honest estimate of future performance.",
      },
    ],
  },
  {
    id: "numpy",
    title: "NumPy Foundations",
    subject: "NumPy",
    level: "Beginner",
    duration: "20 min",
    accent: "bg-maize",
    description: "Arrays, vectorization, shapes, indexing, broadcasting, and numerical operations.",
    questions: [
      {
        prompt: "What is the central data structure in NumPy?",
        options: ["DataFrame", "ndarray", "Series", "Model"],
        answer: "ndarray",
        explanation: "NumPy's ndarray stores typed, multidimensional arrays.",
      },
      {
        prompt: "What does array.shape describe?",
        options: ["The array color", "The number of dimensions and size of each dimension", "The data source", "The plotting style"],
        answer: "The number of dimensions and size of each dimension",
        explanation: "shape returns a tuple such as (rows, columns).",
      },
      {
        prompt: "Why is vectorization useful?",
        options: ["It avoids numerical work", "It makes operations faster and clearer than many Python loops", "It turns arrays into strings", "It creates charts automatically"],
        answer: "It makes operations faster and clearer than many Python loops",
        explanation: "Vectorized operations run optimized array code internally.",
      },
      {
        prompt: "Which function creates an array of zeros?",
        options: ["np.blank()", "np.zeros()", "np.empty_text()", "np.make_zero()"],
        answer: "np.zeros()",
        explanation: "np.zeros returns a new array filled with zeros.",
      },
    ],
  },
  {
    id: "pandas",
    title: "Pandas Data Analysis",
    subject: "Pandas",
    level: "Intermediate",
    duration: "25 min",
    accent: "bg-ink",
    description: "DataFrames, Series, filtering, grouping, cleaning, and tabular analysis.",
    questions: [
      {
        prompt: "What is a Pandas DataFrame?",
        options: ["A 3D rendering tool", "A two-dimensional labeled data table", "A neural network layer", "A Python package manager"],
        answer: "A two-dimensional labeled data table",
        explanation: "DataFrames organize data in rows and columns with labels.",
      },
      {
        prompt: "Which method previews the first rows?",
        options: ["df.top()", "df.head()", "df.peek()", "df.first_rows()"],
        answer: "df.head()",
        explanation: "df.head() displays the first rows of a DataFrame.",
      },
      {
        prompt: "What does groupby help you do?",
        options: ["Create passwords", "Split data into groups and aggregate values", "Install packages", "Train images"],
        answer: "Split data into groups and aggregate values",
        explanation: "groupby is used for grouped summaries such as totals and averages.",
      },
      {
        prompt: "Which value commonly represents missing data in Pandas?",
        options: ["NaN", "MAX", "AUTO", "STOP"],
        answer: "NaN",
        explanation: "NaN is commonly used to represent missing numeric or table values.",
      },
    ],
  },
  {
    id: "matplotlib",
    title: "Matplotlib Visualization",
    subject: "Matplotlib",
    level: "Beginner",
    duration: "20 min",
    accent: "bg-sky-700",
    description: "Figures, axes, line charts, bar charts, labels, legends, and visual storytelling basics.",
    questions: [
      {
        prompt: "Which Matplotlib function commonly displays a chart?",
        options: ["plt.show()", "plt.open()", "plt.render_now()", "plt.display_chart()"],
        answer: "plt.show()",
        explanation: "plt.show() opens or renders the current figure depending on the environment.",
      },
      {
        prompt: "What does plt.plot(x, y) usually create?",
        options: ["A line plot", "A database", "A PDF parser", "A machine learning model"],
        answer: "A line plot",
        explanation: "plt.plot is most often used for line charts.",
      },
      {
        prompt: "Why add labels and legends?",
        options: ["To slow down charts", "To make charts easier to interpret", "To delete axes", "To convert images to arrays"],
        answer: "To make charts easier to interpret",
        explanation: "Labels and legends clarify what the plotted data represents.",
      },
      {
        prompt: "Which object often represents a plotting area?",
        options: ["Axis/Axes", "Compiler", "Router", "Tokenizer"],
        answer: "Axis/Axes",
        explanation: "Matplotlib uses figure and axes objects to organize plots.",
      },
    ],
  },
];

const scoreMessage = (score: number) => {
  if (score >= 90) return "Excellent mastery";
  if (score >= 70) return "Strong progress";
  if (score >= 50) return "Good start";
  return "Needs revision";
};

export default function Home() {
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [readQuestions, setReadQuestions] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeTest = tests.find((test) => test.id === activeTestId) ?? null;
  const activeQuestion = activeTest?.questions[currentQuestionIndex] ?? null;
  const completedAnswers = Object.keys(answers).length;
  const readCount = Object.keys(readQuestions).length;
  const isLastQuestion = activeTest ? currentQuestionIndex === activeTest.questions.length - 1 : false;
  const score = useMemo(() => {
    if (!activeTest) return 0;
    const correct = activeTest.questions.filter((question, index) => answers[index] === question.answer).length;
    return Math.round((correct / activeTest.questions.length) * 100);
  }, [activeTest, answers]);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (studentName.trim() && email.trim()) {
      setIsLoggedIn(true);
    }
  }

  function startTest(testId: string) {
    setActiveTestId(testId);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setReadQuestions({});
    setSubmitted(false);
  }

  function closeTest() {
    setActiveTestId(null);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setReadQuestions({});
    setSubmitted(false);
  }

  function markCurrentQuestionAsRead() {
    setReadQuestions((current) => ({ ...current, [currentQuestionIndex]: true }));
  }

  function goToNextQuestion() {
    if (!activeTest) return;
    markCurrentQuestionAsRead();
    setCurrentQuestionIndex((current) => Math.min(current + 1, activeTest.questions.length - 1));
  }

  function resetAttempt() {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setReadQuestions({});
    setSubmitted(false);
  }

  function logout() {
    closeTest();
    setIsLoggedIn(false);
    setStudentName("");
    setEmail("");
  }

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen px-4 py-6 text-ink sm:px-6 lg:px-8">
        <section className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm font-semibold shadow-sm">
              <GraduationCap size={18} className="text-lagoon" />
              TechSkill LMS
            </div>
            <div className="max-w-2xl space-y-5">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Practice technology tests with clear scores and instant feedback.
              </h1>
              <p className="text-lg leading-8 text-ink/70">
                Students can sign in, choose Python, ML, NumPy, Pandas, or Matplotlib tests,
                answer focused questions, and review explanations after submission.
              </p>
            </div>
            <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
              {["5 test tracks", "20 questions", "Instant review"].map((item) => (
                <div key={item} className="rounded-lg border border-ink/10 bg-white/75 p-4 shadow-sm">
                  <CheckCircle2 size={20} className="mb-3 text-lagoon" />
                  <p className="text-sm font-bold">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft sm:p-8">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-lagoon">Student Login</p>
                <h2 className="mt-2 text-2xl font-bold">Enter the learning portal</h2>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-lagoon text-white">
                <LockKeyhole size={22} />
              </div>
            </div>

            <label className="mb-5 block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-ink/80">
                <UserRound size={16} /> Student name
              </span>
              <input
                value={studentName}
                onChange={(event) => setStudentName(event.target.value)}
                className="w-full rounded-lg border border-ink/15 bg-mist/40 px-4 py-3 text-ink outline-none transition focus:border-lagoon"
                placeholder="Aarav Sharma"
                required
              />
            </label>

            <label className="mb-7 block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-ink/80">
                <Laptop size={16} /> Email
              </span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                className="w-full rounded-lg border border-ink/15 bg-mist/40 px-4 py-3 text-ink outline-none transition focus:border-lagoon"
                placeholder="student@example.com"
                required
              />
            </label>

            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-bold text-white transition hover:bg-lagoon">
              <Play size={18} />
              Continue to tests
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-6 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 rounded-lg border border-ink/10 bg-white/85 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-lagoon text-white">
              <BookOpenCheck size={23} />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink/60">Welcome back</p>
              <h1 className="text-xl font-bold">{studentName}</h1>
            </div>
          </div>
          <button onClick={logout} className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-2 font-bold transition hover:border-coral hover:text-coral">
            <LogOut size={17} />
            Logout
          </button>
        </header>

        {!activeTest && (
          <>
            <section className="mb-7 grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-ink p-5 text-white">
                <Sparkles className="mb-4 text-maize" size={24} />
                <p className="text-3xl font-bold">{tests.length}</p>
                <p className="mt-1 text-sm text-white/70">Available technology tests</p>
              </div>
              <div className="rounded-lg bg-white p-5 shadow-sm">
                <BarChart3 className="mb-4 text-lagoon" size={24} />
                <p className="text-3xl font-bold">4</p>
                <p className="mt-1 text-sm text-ink/60">Questions in each test</p>
              </div>
              <div className="rounded-lg bg-white p-5 shadow-sm">
                <Trophy className="mb-4 text-coral" size={24} />
                <p className="text-3xl font-bold">70%</p>
                <p className="mt-1 text-sm text-ink/60">Suggested passing score</p>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {tests.map((test) => (
                <article key={test.id} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className={`grid h-12 w-12 place-items-center rounded-lg ${test.accent} font-bold text-white`}>
                      {test.subject.slice(0, 2)}
                    </div>
                    <span className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-ink/70">{test.level}</span>
                  </div>
                  <h2 className="text-xl font-bold">{test.title}</h2>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-ink/65">{test.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink/60">
                      <Clock3 size={16} />
                      {test.duration}
                    </span>
                    <button onClick={() => startTest(test.id)} className="inline-flex items-center gap-2 rounded-lg bg-lagoon px-4 py-2 text-sm font-bold text-white transition hover:bg-ink">
                      Start
                      <Play size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}

        {activeTest && activeQuestion && (
          <section className="grid gap-6 lg:grid-cols-[1fr_20rem]">
            <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
              <button onClick={closeTest} className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-ink/60 transition hover:text-lagoon">
                <ArrowLeft size={17} />
                Back to tests
              </button>
              <div className="mb-6 flex flex-col gap-3 border-b border-ink/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-lagoon">{activeTest.subject}</p>
                  <h2 className="mt-2 text-3xl font-bold">{activeTest.title}</h2>
                </div>
                <p className="text-sm font-semibold text-ink/60">
                  {completedAnswers}/{activeTest.questions.length} answered
                </p>
              </div>

              <article className="rounded-lg border border-ink/10 bg-mist/35 p-4 sm:p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-sm font-bold shadow-sm">
                      {currentQuestionIndex + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/50">
                        Question {currentQuestionIndex + 1} of {activeTest.questions.length}
                      </p>
                      <h3 className="mt-2 text-xl font-bold leading-7">{activeQuestion.prompt}</h3>
                    </div>
                  </div>
                  {readQuestions[currentQuestionIndex] && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-lagoon/10 px-3 py-1 text-xs font-bold text-lagoon">
                      <Eye size={14} />
                      Read
                    </span>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeQuestion.options.map((option) => {
                    const selectedAnswer = answers[currentQuestionIndex];
                    const isSelected = selectedAnswer === option;
                    const isCorrect = selectedAnswer === activeQuestion.answer;
                    const showCorrect = submitted && option === activeQuestion.answer;
                    const showWrong = submitted && isSelected && !isCorrect;
                    return (
                      <button
                        key={option}
                        onClick={() => !submitted && setAnswers((current) => ({ ...current, [currentQuestionIndex]: option }))}
                        className={[
                          "min-h-14 rounded-lg border px-4 py-3 text-left text-sm font-semibold transition",
                          isSelected ? "border-lagoon bg-white shadow-sm" : "border-ink/10 bg-white/60 hover:border-lagoon",
                          showCorrect ? "border-lagoon bg-lagoon/10 text-lagoon" : "",
                          showWrong ? "border-coral bg-coral/10 text-coral" : "",
                          submitted ? "cursor-default" : "cursor-pointer",
                        ].join(" ")}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg bg-white p-3 text-sm leading-6">
                    {answers[currentQuestionIndex] === activeQuestion.answer ? (
                      <CheckCircle2 className="mt-0.5 text-lagoon" size={18} />
                    ) : (
                      <XCircle className="mt-0.5 text-coral" size={18} />
                    )}
                    <p>
                      <span className="font-bold">
                        {answers[currentQuestionIndex] === activeQuestion.answer ? "Correct." : `Correct answer: ${activeQuestion.answer}.`}
                      </span>{" "}
                      {activeQuestion.explanation}
                    </p>
                  </div>
                )}
              </article>

              <div className="mt-5 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={markCurrentQuestionAsRead}
                  disabled={submitted || readQuestions[currentQuestionIndex]}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-3 font-bold transition hover:border-lagoon hover:text-lagoon disabled:cursor-not-allowed disabled:border-ink/10 disabled:text-ink/35"
                >
                  <Eye size={18} />
                  Mark as read
                </button>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={goToNextQuestion}
                    disabled={isLastQuestion}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-3 font-bold transition hover:border-lagoon hover:text-lagoon disabled:cursor-not-allowed disabled:border-ink/10 disabled:text-ink/35"
                  >
                    Next
                    <ChevronRight size={18} />
                  </button>
                  <button
                    onClick={() => {
                      markCurrentQuestionAsRead();
                      setSubmitted(true);
                    }}
                    disabled={submitted || completedAnswers !== activeTest.questions.length}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-lagoon px-5 py-3 font-bold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:bg-ink/25"
                  >
                    <CheckCircle2 size={18} />
                    Submit
                  </button>
                </div>
              </div>
            </div>

            <aside className="h-fit rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-lagoon">Test Panel</p>
              <div className="my-5 rounded-lg bg-ink p-5 text-white">
                <p className="text-sm text-white/70">Current score</p>
                <p className="mt-2 text-5xl font-bold">{submitted ? score : "--"}%</p>
                <p className="mt-2 text-sm text-white/70">{submitted ? scoreMessage(score) : "Submit to calculate"}</p>
              </div>
              <div className="mb-5 h-3 rounded-full bg-mist">
                <div
                  className="h-3 rounded-full bg-lagoon transition-all"
                  style={{ width: `${(completedAnswers / activeTest.questions.length) * 100}%` }}
                />
              </div>
              <div className="mb-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-mist/60 p-3">
                  <p className="font-bold">{completedAnswers}</p>
                  <p className="text-ink/55">Answered</p>
                </div>
                <div className="rounded-lg bg-mist/60 p-3">
                  <p className="font-bold">{readCount}</p>
                  <p className="text-ink/55">Read</p>
                </div>
              </div>
              <div className="mb-5">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold text-ink/70">
                  <ListChecks size={16} />
                  Questions
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {activeTest.questions.map((question, index) => {
                    const isActive = index === currentQuestionIndex;
                    const isAnswered = Boolean(answers[index]);
                    const isRead = Boolean(readQuestions[index]);
                    return (
                      <button
                        key={question.prompt}
                        onClick={() => setCurrentQuestionIndex(index)}
                        className={[
                          "grid h-10 place-items-center rounded-lg border text-sm font-bold transition",
                          isActive ? "border-ink bg-ink text-white" : "border-ink/10 bg-white hover:border-lagoon",
                          isAnswered && !isActive ? "bg-lagoon/10 text-lagoon" : "",
                          isRead && !isAnswered && !isActive ? "bg-maize/20 text-ink" : "",
                        ].join(" ")}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={() => {
                  markCurrentQuestionAsRead();
                  setSubmitted(true);
                }}
                disabled={completedAnswers !== activeTest.questions.length || submitted}
                className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg bg-lagoon px-4 py-3 font-bold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:bg-ink/25"
              >
                <CheckCircle2 size={18} />
                Submit test
              </button>
              <button
                onClick={resetAttempt}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-3 font-bold transition hover:border-coral hover:text-coral"
              >
                <RotateCcw size={18} />
                Reset answers
              </button>
            </aside>
          </section>
        )}
      </div>
    </main>
  );
}
