"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="text-center py-20 bg-primary/10">
      <h1 className="text-5xl font-bold mb-4">Belajar dengan Mudah, Tanpa Batas</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Platform LMS modern untuk instruktur dan pelajar.
      </p>
      <Link href="/courses">
        <Button>Jelajahi Kursus</Button>
      </Link>
    </section>
  );
}

