"use client";

import { useState, useEffect } from "react";
import MatchList from "@/components/MatchList";
import { Profile } from "@/lib/types";
import { Heart } from "lucide-react";

export default function MatchesPage() {
  const [matches, setMatches] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/matches")
      .then((r) => r.json())
      .then((data) => {
        setMatches(data.matches ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-sm mx-auto pt-6">
      <div className="flex items-center gap-2 mb-5 px-4">
        <Heart className="text-rose-500" size={22} fill="currentColor" />
        <h1 className="text-xl font-bold text-gray-900">Matches</h1>
        {matches.length > 0 && (
          <span className="ml-auto bg-rose-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
            {matches.length}
          </span>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <MatchList matches={matches} />
      )}
    </div>
  );
}
