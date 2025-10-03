import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="space-y-4">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 dark:bg-orange-900/20">
            <Search className="h-8 w-8 text-orange-600 dark:text-orange-400" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Page Not Found
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            Sorry, we {`couldn't`} find the page {`you're`} looking for. It
            might have been removed, had its name changed, or is temporarily
            unavailable.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link href="/" className="flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>

          <Button asChild variant="outline">
            <Link href="/support">Contact Support</Link>
          </Button>
        </div>

        <div className="pt-8">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Error code: 404
          </p>
        </div>
      </div>
    </div>
  );
}
