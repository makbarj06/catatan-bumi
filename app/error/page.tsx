"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function ErrorPage() {
  const router = useRouter();

  // Log error untuk debugging
  useEffect(() => {
    console.error("Route error occurred");
  }, []);

  const handleRetry = () => {
    router.refresh();
  };

  const handleGoHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="space-y-4">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/20">
            <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Oops! Something went wrong
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            {"We're"} sorry, but it seems there was an error processing your
            request. Our team has been notified and {"we're"} working to fix it.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            What happened?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            A route error occurred, which means the page {"you're"} trying to
            access encountered an unexpected issue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={handleRetry}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Retry
          </Button>

          <Button
            onClick={handleGoHome}
            variant="outline"
            className="flex items-center justify-center gap-2"
          >
            <Home className="h-4 w-4" />
            Go Home
          </Button>
        </div>

        <div className="pt-4">
          <Link
            href="/support"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Contact support
          </Link>
        </div>
      </div>
    </div>
  );
}
