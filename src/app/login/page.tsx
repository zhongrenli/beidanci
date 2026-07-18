"use client";

import { FormEvent, useState } from "react";
import { BookOpen, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("parent@example.com");
  const [password, setPassword] = useState("ChangeMe123!");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    setIsSubmitting(false);

    if (!response.ok) {
      setError("账号或密码不正确。");
      return;
    }

    router.push("/profiles");
    router.refresh();
  }

  return (
    <main className="grid min-h-screen place-items-center px-5 py-8">
      <section className="w-full max-w-md rounded-lg border border-leaf-100 bg-white p-6 shadow-soft">
        <div className="mb-7 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-leaf-100 text-leaf-700">
            <BookOpen aria-hidden="true" size={26} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink">贝单词</h1>
            <p className="mt-1 text-sm text-slate-600">爸爸妈妈登录后管理两个孩子的学习进度</p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">邮箱</span>
            <input
              className="mt-2 h-12 w-full rounded-lg border border-slate-300 px-3 outline-none transition focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
              type="email"
              value={email}
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">密码</span>
            <input
              className="mt-2 h-12 w-full rounded-lg border border-slate-300 px-3 outline-none transition focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

          <button
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf-700 px-4 font-bold text-white transition hover:bg-leaf-900 disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" size={18} /> : null}
            登录
          </button>
        </form>
      </section>
    </main>
  );
}
