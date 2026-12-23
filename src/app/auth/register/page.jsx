"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FaBus } from "react-icons/fa";
import { signUp } from "@/lib/auth-client";

const input =
  "w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ name, email, password }) => {
    setLoading(true);
    try {
      // role is NOT sent – every new account is a "user"; admins promote users to vendor/admin.
      const { error } = await signUp.email({ name, email, password });
      if (error) {
        toast.error(error.message || "Registration failed");
        return;
      }
      toast.success("Account created! Welcome to TicketNest.");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-gray-800 bg-gray-950 p-8 shadow-2xl">
        <div className="keep-white mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-900/40">
          <FaBus size={20} />
        </div>
        <h2 className="text-2xl font-black text-white">Create your account</h2>
        <p className="mb-6 mt-1 text-sm text-gray-500">Join TicketNest and start booking tickets.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-400">Full Name</label>
            <input className={input} placeholder="Your name" {...register("name", { required: "Name is required", minLength: { value: 2, message: "At least 2 characters" } })} />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-400">Email Address</label>
            <input type="email" className={input} placeholder="example@ticketnest.com" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-400">Password</label>
            <input type="password" className={input} placeholder="Minimum 8 characters" {...register("password", { required: "Password is required", minLength: { value: 8, message: "At least 8 characters" } })} />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="keep-white mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:opacity-50">
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-semibold text-blue-500 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
