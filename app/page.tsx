"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
// Importamos directamente authClient desde tu cliente de autenticación
import { authClient } from "@/lib/auth/client";

export default function EventDetailsPage() {
  // Usamos el hook nativo de authClient
  const { data: sessionData, isPending } = authClient.useSession();

  // Si existe sessionData y contiene un usuario, está autenticado
  const isAuthenticated = !!sessionData?.user;

  return (
    <main className="min-h-screen text-foreground p-6 md:p-12 mt-8">
      <div className="max-w-2xl mx-auto space-y-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">
            Plan events and track RSVPs fast
          </h1>

          <div className="text-muted-foreground text-sm space-y-1">
            <p>
              Create events, share a unique invite link, and watch attendee
              status update in real-time with Going, Maybe and Not going counts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4">
            {isPending ? null : isAuthenticated ? (
              <Button
                asChild
                variant="outline"
                className="px-3 py-0.5 opacity-70"
              >
                <Link href="/dashboard">Open dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild className="px-3 py-0.5">
                  <Link href="/sign-up">Create account</Link>
                </Button>

                <Button
                  asChild
                  variant="secondary"
                  className="px-3 py-0.5 opacity-70"
                >
                  <Link href="/sign-in">Sign in</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-row w-full gap-4 justify-between items-center">
          <Card className="flex-1 min-w-0 bg-transparent border-white border-2">
            <CardHeader>
              <CardTitle className="text-lg">Create events</CardTitle>
              <CardDescription className="text-gray-400">
                Set title, date, and details in seconds.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-0 bg-transparent border-white border-2">
            <CardHeader>
              <CardTitle className="text-lg">Share invite links</CardTitle>
              <CardDescription className="text-gray-400">
                Generate a unique event token per event.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-0 bg-transparent border-white border-2">
            <CardHeader>
              <CardTitle className="text-lg">Track attendance</CardTitle>
              <CardDescription className="text-gray-400">
                See attendee list response totals at glance.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </main>
  );
}
