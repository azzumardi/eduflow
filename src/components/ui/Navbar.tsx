"use client";

import Link from "next/link";
import { LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex items-center justify-between py-4 px-6 bg-background border-b">
      <Link href="/" className="text-2xl font-bold text-primary">
        EduFlow
      </Link>
      <div className="flex items-center gap-3">
        {session?.user ? (
          <>
            <span className="text-sm text-muted-foreground">{session.user.email}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/auth/login" })}
            >
              <LogOut className="w-4 h-4 mr-1" />
              Keluar
            </Button>
          </>
        ) : (
          <Link href="/auth/login">
            <Button variant="outline" size="sm">
              <LogIn className="w-4 h-4 mr-1" />
              Masuk
            </Button>
          </Link>
        )}
      </div>
    </nav>
  );
}

