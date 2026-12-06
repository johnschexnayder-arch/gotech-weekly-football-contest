
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";

type HeroBannerProps = {
  weekNumber: number;
  deadline: string;
  gameCount: number;
  weekId: string | null;
};

export default function HeroBanner({
  weekNumber,
  deadline,
  gameCount,
  weekId,
}: HeroBannerProps) {
  const hasWeek = weekNumber > 0;

  const [picksComplete, setPicksComplete] = useState(false);

  const formattedDeadline = hasWeek
    ? new Date(deadline).toLocaleString("en-US", {
        timeZone: "America/Chicago",
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  useEffect(() => {
    async function checkPicks() {
      if (!hasWeek || !weekId) {
        setPicksComplete(false);
        return;
      }

      try {
        const storedPlayer = localStorage.getItem("gotech_player");

        if (!storedPlayer) {
          setPicksComplete(false);
          return;
        }

        const player = JSON.parse(storedPlayer);

        if (!player?.id) {
          setPicksComplete(false);
          return;
        }

        const { data, error } = await supabase
          .from("entries")
          .select("id")
          .eq("player_id", player.id)
          .eq("week_id", weekId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setPicksComplete(!!data);
      } catch (error) {
        console.error("CHECK HOMEPAGE PICKS ERROR:", error);
        setPicksComplete(false);
      }
    }

    checkPicks();
  }, [hasWeek, weekId]);

  const buttonText = picksComplete
    ? "✓ PICKS COMPLETE"
    : "🏈 MAKE YOUR PICKS";

  return (
    <section className="relative overflow-hidden rounded-3xl border border-yellow-600/30 text-white shadow-2xl">
      {/* Desktop background */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src="/images/Final Week Fireworks End Zone.png"
          alt="GOTECH Final Week Fireworks Football Field"
          fill
          priority
          sizes="100vw"
          className="object-fill"
        />
      </div>

      <div className="absolute inset-0 hidden bg-gradient-to-r from-green-950/75 via-green-950/30 to-green-950/15 lg:block" />

      {/* Desktop layout */}
      <div className="relative hidden min-h-[280px] flex-col justify-between gap-8 px-8 py-8 lg:flex lg:flex-row lg:items-center">
        <div className="flex flex-col">
          <div>
            <h1
              className={`font-black tracking-tight ${
                hasWeek
                  ? "text-5xl lg:-translate-y-10"
                  : "text-4xl text-yellow-400 lg:translate-y-28"
              }`}
            >
              {hasWeek
                ? `Week ${weekNumber} Picks`
                : "Register Today! Week 1 Slate goes live on August 31."}
            </h1>
          </div>

          {hasWeek && (
            <div className="mt-6 flex flex-wrap gap-4 lg:translate-y-10">
              <div className="rounded-xl border border-yellow-400/30 bg-black/30 px-5 py-3 backdrop-blur">
                <div className="text-xs font-black uppercase tracking-wide text-yellow-300">
                  Games
                </div>
                <div className="mt-1 text-3xl font-black">
                  {gameCount}
                </div>
              </div>

              <div className="rounded-xl border border-yellow-400/30 bg-black/30 px-5 py-3 backdrop-blur">
                <div className="text-xs font-black uppercase tracking-wide text-yellow-300">
                  Picks Close
                </div>
                <div className="mt-1 text-sm font-bold">
                  {formattedDeadline}
                </div>
              </div>
            </div>
          )}
        </div>

        {hasWeek && (
          <Link
            href="/picks"
            className="group inline-flex items-center justify-center rounded-2xl border-2 border-yellow-400 bg-gradient-to-r from-yellow-500 to-yellow-600 px-10 py-5 text-base font-black uppercase tracking-wide text-green-950 shadow-xl transition-all duration-200 hover:-translate-y-1 hover:from-yellow-400 hover:to-yellow-500 lg:self-start lg:-mt-2"
          >
            <span>{buttonText}</span>
          </Link>
        )}
      </div>

      {/* Mobile layout */}
      <div className="relative bg-green-950 lg:hidden">
        {/* Mobile headline */}
        <div className="relative z-10 px-5 pb-4 pt-5 text-center">
          <h1 className="mt-1 text-3xl font-black tracking-tight">
            {hasWeek
              ? `Week ${weekNumber} Picks`
              : "Register Today! Week 1 Slate goes live on August 31."}
          </h1>
        </div>

        {/* Mobile football image */}
        <div className="relative mx-3 aspect-[1939/811] overflow-hidden rounded-2xl border border-yellow-400/20">
          <Image
            src="/images/Final Week Fireworks End Zone.png"
            alt="GOTECH Final Week Fireworks Football Field"
            fill
            sizes="calc(100vw - 24px)"
            className="object-contain"
          />

          <div className="absolute inset-0 bg-green-950/10" />
        </div>

        {/* Mobile controls */}
        {hasWeek && (
          <div className="relative z-10 px-5 pb-5 pt-4">
            <div className="flex justify-center gap-3">
              <div className="rounded-xl border border-yellow-400/30 bg-black/50 px-4 py-2 backdrop-blur">
                <div className="text-[9px] font-black uppercase tracking-wide text-yellow-300">
                  Games
                </div>
                <div className="mt-0.5 text-2xl font-black">
                  {gameCount}
                </div>
              </div>

              <div className="rounded-xl border border-yellow-400/30 bg-black/50 px-4 py-2 backdrop-blur">
                <div className="text-[9px] font-black uppercase tracking-wide text-yellow-300">
                  Picks Close
                </div>
                <div className="mt-0.5 text-xs font-bold">
                  {formattedDeadline}
                </div>
              </div>
            </div>

            <Link
              href="/picks"
              className="mt-3 flex w-full items-center justify-center rounded-2xl border-2 border-yellow-400 bg-gradient-to-r from-yellow-500 to-yellow-600 px-5 py-3 text-sm font-black uppercase tracking-wide text-green-950 shadow-xl transition-all duration-200 hover:-translate-y-1 hover:from-yellow-400 hover:to-yellow-500"
            >
              <span>{buttonText}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
