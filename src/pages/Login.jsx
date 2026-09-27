import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, BookOpen } from "lucide-react";

const boardSquares = [
  ["", "♞", "", "♚", ""],
  ["♟", "", "♟", "", "♟"],
  ["", "", "♙", "", ""],
  ["♙", "", "", "♘", "♙"],
  ["", "♘", "", "♔", ""],
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    const resultAction = await dispatch(loginUser({ email, password }));

    if (loginUser.fulfilled.match(resultAction)) {
      const user = resultAction.payload.user;
      navigate(user.role === "trainer" ? "/trainer" : "/student");
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-800/55 shadow-2xl shadow-black/20 backdrop-blur-xl md:grid-cols-[0.9fr_1.1fr]"
      >
        <section className="relative flex min-h-56 flex-col justify-between overflow-hidden border-b border-slate-700/70 bg-gradient-to-br from-emerald-500/[0.11] via-slate-800/70 to-slate-900/70 p-6 sm:p-9 md:min-h-[540px] md:border-b-0 md:border-r">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-400/[0.08] blur-3xl" />
          <div className="relative flex items-center gap-2 text-sm font-medium text-emerald-300">
            <BookOpen className="h-5 w-5" />
            <span>ChessCoach</span>
          </div>

          <div className="relative my-6 flex items-center gap-6 md:my-0 md:block">
            <div className="grid h-28 w-28 shrink-0 grid-cols-5 overflow-hidden rounded-xl border border-white/10 shadow-xl shadow-black/20 sm:h-36 sm:w-36 md:mb-8 md:h-48 md:w-48">
              {boardSquares.flatMap((row, rowIndex) =>
                row.map((piece, colIndex) => {
                  const isLight = (rowIndex + colIndex) % 2 === 0;
                  return (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`flex items-center justify-center text-xl sm:text-2xl md:text-4xl ${isLight ? "bg-slate-300/90 text-slate-800" : "bg-slate-700 text-emerald-100"}`}
                    >
                      {piece}
                    </div>
                  );
                }),
              )}
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
                Your coaching space
              </p>
              <h1 className="max-w-sm text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                Every great game starts with a good move.
              </h1>
              <p className="mt-3 hidden max-w-sm text-sm leading-6 text-slate-400 md:block">
                Pick up where you left off with your lessons, practice, and progress.
              </p>
            </div>
          </div>

          <p className="relative hidden text-xs text-slate-500 md:block">
            Learn with purpose. Improve one move at a time.
          </p>
        </section>

        <section className="flex items-center p-6 sm:p-10 md:p-12">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8">
              <p className="mb-2 text-sm font-medium text-emerald-400">Welcome back</p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">Sign in</h2>
              <p className="mt-2 text-sm text-slate-400">
                Access your coaching dashboard.
              </p>
            </div>

            {error && (
              <div role="alert" className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="login-email" className="text-sm font-medium text-slate-300">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3.5 text-slate-100 outline-none transition placeholder:text-slate-600 hover:border-slate-600 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="login-password" className="text-sm font-medium text-slate-300">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3.5 text-slate-100 outline-none transition placeholder:text-slate-600 hover:border-slate-600 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-400/25 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "loading" ? (
                  <span aria-label="Signing in" className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
