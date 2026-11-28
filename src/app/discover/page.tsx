"use client";

import SwipeCards from "@/components/SwipeCards";
import { Flame } from "lucide-react";

export default function DiscoverPage() {
  return (
    <div className="max-w-sm mx-auto px-4 pt-6">
      <div className="flex items-center gap-2 mb-5">
        <Flame className="text-rose-500" size={22} fill="currentColor" />
        <h1 className="text-xl font-bold text-gray-900">Discover</h1>
      </div>

      <SwipeCards />
    </div>
  );
}
