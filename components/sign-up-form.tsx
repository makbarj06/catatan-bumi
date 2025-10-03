/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import Image from "next/image";

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    if (password !== repeatPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
        },
      });
      if (error) throw error;
      router.push("/auth/sign-up-success");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "relative h-screen w-screen flex items-center justify-center p-8",
        className
      )}
      {...props}
    >
      <div className="w-full h-full absolute top-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1700820418081-b94f8458e4f6?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
          width={1980}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className=" w-full h-full absolute top-0 bg-gradient-to-b from-[#ffffff2e] to-[#001a0e] opacity-80"></div>
      </div>
      <div className="w-full max-w-4xl h-auto lg:h-[85vh] flex rounded-3xl shadow-2xl overflow-hidden bg-white">
        {/* Left Section - Sign Up Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-white overflow-y-auto relative">
          <Link
            href="/"
            className="absolute top-4 left-4 lg:top-8 lg:left-8 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="w-full max-w-md mt-12 lg:mt-4">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                Join us today!
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed">
                Simplify your workflow and boost your productivity with{" "}
                <span className="font-semibold text-gray-900">Tugas App</span>.
                Get started for free.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <Input
                  id="email"
                  type="email"
                  placeholder="Email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 lg:px-6 lg:py-5 rounded-full border-gray-300 focus:border-gray-400 focus:ring-0"
                />
              </div>

              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 lg:px-6 lg:py-5 rounded-full border-gray-300 focus:border-gray-400 focus:ring-0 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="relative">
                <Input
                  id="repeat-password"
                  type={showRepeatPassword ? "text" : "password"}
                  placeholder="Repeat Password"
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleSignUp(e);
                    }
                  }}
                  className="w-full px-6 py-6 rounded-full border-gray-300 focus:border-gray-400 focus:ring-0 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showRepeatPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
              )}

              <Button
                type="button"
                onClick={(e) => handleSignUp(e as any)}
                className="w-full py-4 lg:py-5 rounded-full bg-black hover:bg-gray-800 text-white font-medium"
                disabled={isLoading}
              >
                {isLoading ? "Creating an account..." : "Sign Up"}
              </Button>
            </div>

            <div className="mt-4 lg:mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-gray-900 font-medium hover:underline"
              >
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Right Section - Placeholder for Image */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-50 to-green-100 items-center justify-center p-12 relative overflow-hidden">
          <div className="w-full h-full absolute top-0">
            <Image
              src="https://images.unsplash.com/photo-1605600659908-0ef719419d41?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt=""
              width={1980}
              height={1080}
              className="w-full h-full object-cover"
            />
            <div className=" w-full h-full absolute top-0 bg-gradient-to-b from-[#ffffff15] to-[#001a0e] opacity-80"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
