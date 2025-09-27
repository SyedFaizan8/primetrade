import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email({ message: 'Enter a valid email' }),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirm: z.string().min(6),
}).refine(data => data.password === data.confirm, {
  path: ['confirm'],
  message: "Passwords don't match",
});

type Form = z.infer<typeof schema>;

export default function Register() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const { login } = useAuth();
  const nav = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(data: Form) {
    setServerError(null);
    try {
      const payload = { name: data.name, email: data.email, password: data.password };
      const res = await api.post('/auth/register', payload);
      login(res.data.token, res.data.user);
      nav('/dashboard');
    } catch (err: any) {
      setServerError(err?.response?.data?.error || 'Registration failed');
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="card p-6 relative overflow-hidden">
        <div className="absolute -top-10 -left-16 w-44 h-44 rounded-full opacity-30" style={{ background: 'radial-gradient(circle at 30% 30%, var(--primary), transparent 40%)' }} />
        <div className="mb-4">
          <h2 className="text-2xl font-bold">Create your account</h2>
          <p className="text-sm text-slate-300">Join and start managing posts instantly.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
          <label className="text-xs text-slate-300">Full name</label>
          <input {...register('name')} placeholder="Jane Doe" className="bg-transparent border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
          {errors.name && <div className="text-red-400 text-sm">{errors.name.message}</div>}

          <label className="text-xs text-slate-300">Email</label>
          <input {...register('email')} placeholder="you@example.com" className="bg-transparent border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
          {errors.email && <div className="text-red-400 text-sm">{errors.email.message}</div>}

          <div>
            <label className="text-xs text-slate-300">Password</label>
            <div className="relative">
              <input {...register('password')} type={showPassword ? 'text' : 'password'} placeholder="Create a password" className="bg-transparent border rounded-md p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] w-full" />
              <button type="button" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <div className="text-red-400 text-sm">{errors.password.message}</div>}
          </div>

          <div>
            <label className="text-xs text-slate-300">Confirm password</label>
            <input {...register('confirm')} type={showPassword ? 'text' : 'password'} placeholder="Repeat password" className="bg-transparent border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] w-full" />
            {errors.confirm && <div className="text-red-400 text-sm">{errors.confirm.message}</div>}
          </div>

          {serverError && <div className="text-red-400 text-sm">{serverError}</div>}

          <button disabled={isSubmitting} className="btn btn-primary mt-1">
            {isSubmitting ? 'Creating…' : 'Create account'}
          </button>

          <div className="text-center text-sm text-slate-400 mt-3">
            Already a member? <Link to="/login" className="text-white underline">Sign in</Link>
          </div>
        </form>
      </div>

      <div className="text-center text-xs text-slate-500 mt-3">
        We use bcrypt + JWT — your credentials are secure.
      </div>
    </div>
  );
}
