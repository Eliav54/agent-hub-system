"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Package, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "./ui/Button";

export function Navbar() {
  const { currentUser, isAuthenticated, logout } = useApp();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const dashboardHref =
    currentUser?.role === "agent"
      ? "/dashboard/agent"
      : "/dashboard/customer";

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <Package className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              UagentHub
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link href={dashboardHref}>
                  <Button variant="ghost" size="sm">
                    Dashboard
                  </Button>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="bg-indigo-100 text-indigo-600 rounded-full p-1">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xs">
                    <p className="font-medium text-gray-800">
                      {currentUser?.name}
                    </p>
                    <p className="text-gray-500 capitalize">
                      {currentUser?.role}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  leftIcon={<LogOut className="w-4 h-4" />}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="secondary" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth?mode=signup">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
