"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";
import { Mail, Lock, Eye, EyeOff, User, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isLoading, error, clearError } = useAuthStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("ankit2@finbuddy.app");
  const [password, setPassword] = useState("finbuddy123");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    let success: boolean;
    if (mode === "login") {
      success = await login(email, password);
    } else {
      success = await register({ name, email, password, role: "User", monthlyIncome: 50000 });
    }

    if (success) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-surface px-6 py-8">
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <div className="flex flex-col items-center mb-8">
            <Mascot mood="happy" size="md" />
            <h1 className="text-2xl font-extrabold text-on-surface mt-4">
              {mode === "login" ? "Welcome Back!" : "Join FinBuddy"}
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              {mode === "login" ? "Sign in to continue" : "Create your account"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-low text-sm text-on-surface placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none"
                  required={mode === "register"}
                />
              </div>
            )}

            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-low text-sm text-on-surface placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none"
                required
              />
            </div>

            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full h-12 pl-11 pr-11 rounded-xl bg-surface-container-low text-sm text-on-surface placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-error font-medium text-center"
              >
                {error}
              </motion.p>
            )}

            <Button type="submit" size="xl" className="w-full" disabled={isLoading}>
              {isLoading ? (
                "Loading..."
              ) : mode === "login" ? (
                <>Sign In <ArrowRight size={18} /></>
              ) : (
                <>Create Account <ArrowRight size={18} /></>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => { setMode(mode === "login" ? "register" : "login"); clearError(); }}
              className="text-sm text-primary-container font-semibold"
            >
              {mode === "login" ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>

          {/* Skip to demo mode */}
          <div className="mt-4 text-center">
            <button
              onClick={() => router.push("/dashboard")}
              className="text-xs text-on-surface-variant hover:text-on-surface"
            >
              Skip → Use demo mode with mock data
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
