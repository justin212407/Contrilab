"use client";

import { Skeleton } from "@repo/ui";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 py-6 md:py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-start gap-4 md:gap-6">
            <div className="flex-shrink-0">
              <Skeleton className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-4 w-64" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <Skeleton className="w-10 h-10 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-6 md:pb-12">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <div className="w-full">
              <Skeleton className="h-32 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-6 md:pb-12">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4">
            <Skeleton className="h-6 w-40" />
            <div className="grid gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
