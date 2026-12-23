"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

const input =
  "w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const redirectTarget = () => {
    const r = new URLSearchParams(window.location.search).get("redirect");
    return r && r.startsWith("/") ? r : null;
  };

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) {
        toast.error("Invalid email or password.");
        return;
      }
      toast.success("Successfully logged in!");
      const session = await authClient.getSession();
      const role = session?.data?.user?.role || "user";
      router.push(redirectTarget() || `/dashboard/${role}`);
      router.refresh();
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    await authClient.signIn.social({ provider: "google", callbackURL: redirectTarget() || "/" });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-8 shadow-xl">
        <h2 className="mb-2 text-2xl font-black text-white">Welcome Back</h2>
        <p className="mb-6 text-sm text-gray-500">Enter your credentials to access your account</p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:border-blue-500"
        >
          <FcGoogle size={20} /> Continue with Google
        </button>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-800" /></div>
          <span className="relative bg-gray-950 px-2 text-xs uppercase text-gray-500">Or with email</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-400">Email Address</label>
            <input type="email" className={input} placeholder="example@ticketnest.com" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-400">Password</label>
            <input type="password" className={input} placeholder="••••••••" {...register("password", { required: "Password is required" })} />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>
          <button type="submit" disabled={loading} className="keep-white mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:opacity-50">
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-semibold text-blue-500 hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
