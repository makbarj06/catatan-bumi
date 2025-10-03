/* eslint-disable @typescript-eslint/no-unused-vars */
import { updateSession } from "@/lib/supabase/middleware";

import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Update session with Supabase
  const response = await updateSession(request);

  // Daftar route yang memerlukan autentikasi
  const protectedRoutes = ["/protected", "/dashboard"];
  const currentPath = request.nextUrl.pathname;

  // Cek jika route memerlukan autentikasi
  const isProtectedRoute = protectedRoutes.some((route) =>
    currentPath.startsWith(route)
  );

  // Jika ini adalah route yang dilindungi, biarkan middleware Supabase menangani
  // Kita gunakan middleware updateSession yang sudah ada

  return response;
}

export const config = {
  matcher: [
    /*
     * Mengecualikan file dengan ekstensi statis, plus next/
     * Ini memastikan middleware hanya berjalan pada route yang kita tentukan
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
