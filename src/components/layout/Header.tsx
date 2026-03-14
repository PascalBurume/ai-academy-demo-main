"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-900 dark:to-slate-950 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
              AIAcademy
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-blue-300 transition-colors">
              Home
            </Link>
            <Link
              href="/courses"
              className="hover:text-blue-300 transition-colors"
            >
              Courses
            </Link>
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="hover:text-blue-300 transition-colors"
                >
                  Dashboard
                </Link>
                {session.user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="hover:text-blue-300 transition-colors"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="hover:text-blue-300 transition-colors"
                >
                  Profile
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="border border-blue-400 text-blue-400 hover:bg-blue-400/10 px-4 py-2 rounded-md transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
            <ThemeToggle />
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              className="flex items-center p-2 rounded-md hover:bg-slate-700 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 flex flex-col">
            <Link
              href="/"
              className="hover:text-blue-300 transition-colors py-2"
            >
              Home
            </Link>
            <Link
              href="/courses"
              className="hover:text-blue-300 transition-colors py-2"
            >
              Courses
            </Link>
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="hover:text-blue-300 transition-colors py-2"
                >
                  Dashboard
                </Link>
                {session.user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="hover:text-blue-300 transition-colors py-2"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="hover:text-blue-300 transition-colors py-2"
                >
                  Profile
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md transition-colors w-full text-left mt-2"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-3 mt-2">
                <Link
                  href="/signin"
                  className="border border-blue-400 text-blue-400 hover:bg-blue-400/10 px-4 py-2 rounded-md transition-colors block text-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors block text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
