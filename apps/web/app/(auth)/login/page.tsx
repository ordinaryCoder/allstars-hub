'use client';

import { useState, useActionState, useEffect } from 'react';
import Link from 'next/link';
import { login } from './_actions/action';
import { AuthLayoutContainer } from '@/components/auth/AuthLayoutContainer';
import { PasswordInput } from '@/components/auth/PasswordInput';
import { getInputClassName } from '@/components/ui/inputStyles';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [shake, setShake] = useState(false);

  const [state, action, pending] = useActionState(login, undefined);

  useEffect(() => {
    if (state?.error) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 400);
      return () => clearTimeout(timer);
    }
  }, [state?.error]);

  return (
    <AuthLayoutContainer
      title="AllStars Attendance"
      subtitle="Log in to manage attendance and records"
      pending={pending}
    >
      <form action={action} className="flex flex-col gap-4">
        {state?.error && (
          <div
            role="alert"
            className={`p-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl text-center font-medium ${
              shake ? 'animate-shake' : ''
            }`}
          >
            {state.error}
          </div>
        )}

        {/* Email Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="coach@academy.com"
            disabled={pending}
            className={getInputClassName()}
          />
        </div>

        {/* Password Input */}
        <div className="mt-1">
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            disabled={pending}
          />
        </div>

        {/* Primary Login Button */}
        <button
          type="submit"
          disabled={pending}
          className="mt-4 w-full h-12 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        >
          Log In
        </button>

        <p className="mt-4 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="text-slate-900 font-semibold hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </AuthLayoutContainer>
  );
}