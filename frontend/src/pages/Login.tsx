import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const schema = z.object({
  email: z.email({ message: 'Enter a valid email' }),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type Form = z.infer<typeof schema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const { login } = useAuth();
  const nav = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(data: Form) {
    setServerError(null);
    try {
      const res = await api.post('/auth/login', data);
      login(res.data.token, res.data.user);
      nav('/dashboard');
    } catch (err: any) {
      setServerError(err?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="card p-6 relative overflow-hidden">
        {/* decorative top-right gradient blob */}
        <div className="absolute -top-10 -right-16 w-44 h-44 rounded-full opacity-30" style={{ background: 'radial-gradient(circle at 30% 30%, var(--accent), transparent 40%)' }} />
        <h2 className="text-2xl font-bold mb-1">Welcome back</h2>
        <p className="text-sm text-slate-300 mb-4">Sign in to access your dashboard.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
          <label className="text-xs text-slate-300">Email</label>
          <input
            {...register('email')}
            placeholder="you@example.com"
            className="bg-transparent border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            autoCapitalize="none"
          />
          {errors.email && <div className="text-red-400 text-sm">{errors.email.message}</div>}

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-slate-300">Password</label>
              <Link to="/forgot" className="text-xs text-slate-400 hover:underline">Forgot?</Link>
            </div>
            <div className="relative">
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="bg-transparent border rounded-md p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-slate-400"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <div className="text-red-400 text-sm">{errors.password.message}</div>}
          </div>

          {serverError && <div className="text-red-400 text-sm">{serverError}</div>}

          <button disabled={isSubmitting} className="btn btn-primary mt-2">
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>

          <div className="text-center text-sm text-slate-400 mt-3">
            Don't have an account? <Link to="/register" className="text-white underline">Create one</Link>
          </div>
        </form>
      </div>

      {/* small helpful note */}
      <div className="text-center text-xs text-slate-500 mt-3">
        By signing in you agree to our <span className="underline">Terms</span>.
      </div>
    </div>
  );
}
