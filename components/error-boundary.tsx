"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCcw, Home, Bug } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // Jika fallback disediakan, gunakan itu
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Render fallback UI default
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full space-y-8 text-center">
            <div className="space-y-4">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/20">
                <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Something went wrong!
              </h1>

              <p className="text-gray-600 dark:text-gray-400">
                {`We're`} sorry, but something went wrong. Please try again.
              </p>

              {/* Debug info - only shown in development */}
              {process.env.NODE_ENV === "development" && this.state.error && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <Bug className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    <h3 className="font-medium text-yellow-800 dark:text-yellow-200">
                      Debug Information
                    </h3>
                  </div>
                  <p className="text-xs text-yellow-700 dark:text-yellow-300 font-mono">
                    {this.state.error.message}
                  </p>
                  {this.state.error.stack && (
                    <details className="mt-2">
                      <summary className="text-xs text-yellow-700 dark:text-yellow-300 cursor-pointer">
                        View stack trace
                      </summary>
                      <pre className="text-xs text-yellow-700 dark:text-yellow-300 mt-2 overflow-auto max-h-32">
                        {this.state.error.stack}
                      </pre>
                    </details>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => this.setState({ hasError: false })}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </Button>

              <Button asChild variant="outline">
                <Link
                  href="/"
                  className="flex items-center justify-center gap-2"
                >
                  <Home className="h-4 w-4" />
                  Go Home
                </Link>
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
