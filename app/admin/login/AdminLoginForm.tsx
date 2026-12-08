"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle, Loader2, ShieldCheck } from "lucide-react";
import Logo from "@/components/public/Logo";

interface AdminLoginFormProps {
  redirectTo: string;
  isAuthConfigured: boolean;
}

export default function AdminLoginForm({
  redirectTo,
  isAuthConfigured,
}: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json()) as { error?: string; success?: boolean };

      if (!res.ok || !data.success) {
        setError(data.error || "Invalid email or password.");
        return;
      }

      router.replace(redirectTo || "/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#072213] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Botanical Background Accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-emerald-800/20 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10 border border-emerald-900/10 space-y-6">
        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <Logo height={72} />
          </div>
          <span className="text-[10px] font-bold tracking-widest text-emerald-800 uppercase block">
            Administrative Management Portal
          </span>
          <h1 className="text-2xl font-bold font-serif-ayur text-[#0d3b27]">
            Admin Sign In
          </h1>
          <p className="text-xs text-stone-500">
            Sign in with your clinic administrator account to manage inventory, enquiries, and settings.
          </p>
        </div>

        {!isAuthConfigured && (
          <div className="p-3.5 rounded-xl bg-amber-50 text-amber-900 text-xs flex items-start gap-2.5 border border-amber-200">
            <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-700" />
            <div className="space-y-1">
              <p className="font-bold">Admin authentication setup required</p>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Configure Supabase Auth (<code className="bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> &amp;{" "}
                <code className="bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> with an entry in{" "}
                <code className="bg-white px-1 rounded">public.admin_profiles</code>) or set{" "}
                <code className="bg-white px-1 rounded">ADMIN_EMAIL</code> and{" "}
                <code className="bg-white px-1 rounded">ADMIN_PASSWORD</code> in environment variables.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 text-red-700 text-xs flex items-start gap-2 border border-red-200">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1"
            >
              Admin Email
            </label>
            <div className="relative">
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@pvsayurvedics.com"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d3b27] focus:bg-white"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d3b27] focus:bg-white"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !isAuthConfigured}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#0d3b27] text-white text-xs font-semibold hover:bg-[#165b33] transition-all duration-200 shadow-md shadow-emerald-950/20 disabled:opacity-60 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs text-stone-500 hover:text-[#0d3b27] transition-colors"
          >
            &larr; Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
