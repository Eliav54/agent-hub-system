"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Package, Eye, EyeOff, ShoppingBag, Briefcase } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { MOCK_USERS } from "@/lib/mockData";
import { UserRole } from "@/lib/types";
import { Suspense } from "react";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, currentUser } = useApp();

  const [mode, setMode] = useState<"signin" | "signup">(
    searchParams.get("mode") === "signup" ? "signup" : "signin"
  );
  const [role, setRole] = useState<UserRole>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && currentUser) {
      router.push(
        currentUser.role === "agent" ? "/dashboard/agent" : "/dashboard/customer"
      );
    }
  }, [isAuthenticated, currentUser, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate async auth
    await new Promise((res) => setTimeout(res, 800));

    if (mode === "signin") {
      // Try to match a mock user by email
      const found = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (found) {
        login(found);
        router.push(
          found.role === "agent" ? "/dashboard/agent" : "/dashboard/customer"
        );
      } else {
        // Demo: create a new session based on the role chosen
        login({
          id: `user-${Date.now()}`,
          email,
          name: email.split("@")[0],
          role,
        });
        router.push(
          role === "agent" ? "/dashboard/agent" : "/dashboard/customer"
        );
      }
    } else {
      // Sign up
      if (!name.trim()) {
        setError("Please enter your name.");
        setLoading(false);
        return;
      }
      login({
        id: `user-${Date.now()}`,
        email,
        name,
        role,
      });
      router.push(
        role === "agent" ? "/dashboard/agent" : "/dashboard/customer"
      );
    }

    setLoading(false);
  };

  const demoLogin = (demoRole: UserRole) => {
    const user = MOCK_USERS.find((u) => u.role === demoRole);
    if (user) {
      login(user);
      router.push(
        demoRole === "agent" ? "/dashboard/agent" : "/dashboard/customer"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="bg-indigo-600 text-white p-2 rounded-xl">
              <Package className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-gray-900">UagentHub</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-gray-500 text-sm">
            {mode === "signin"
              ? "Sign in to your UagentHub account"
              : "Start managing your dropshipping orders"}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          {/* Role selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              I am a...
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  role === "customer"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 hover:border-gray-300 text-gray-600"
                }`}
              >
                <ShoppingBag
                  className={`w-6 h-6 ${
                    role === "customer" ? "text-indigo-600" : "text-gray-400"
                  }`}
                />
                <div>
                  <p className="font-semibold text-sm">Dropshipper</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Israeli store owner
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setRole("agent")}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  role === "agent"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 hover:border-gray-300 text-gray-600"
                }`}
              >
                <Briefcase
                  className={`w-6 h-6 ${
                    role === "agent" ? "text-indigo-600" : "text-gray-400"
                  }`}
                />
                <div>
                  <p className="font-semibold text-sm">Sourcing Agent</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    China-based agent
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              {mode === "signin" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          {/* Toggle mode */}
          <p className="text-center text-sm text-gray-500 mt-4">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setMode("signin")}
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>

          {/* Demo accounts */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400 mb-3">
              — Quick demo access —
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => demoLogin("customer")}
                className="text-xs py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-600 hover:bg-indigo-50 transition font-medium cursor-pointer"
              >
                Demo: Dropshipper
              </button>
              <button
                onClick={() => demoLogin("agent")}
                className="text-xs py-2 px-3 rounded-lg border border-dashed border-purple-300 text-purple-600 hover:bg-purple-50 transition font-medium cursor-pointer"
              >
                Demo: Agent
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  );
}
