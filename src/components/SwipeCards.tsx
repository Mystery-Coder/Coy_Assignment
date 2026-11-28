"use client";

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
} from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
} from "framer-motion";
import ProfileCard from "./ProfileCard";
import MatchModal from "./MatchModal";
import { Profile } from "@/lib/types";
import { X, Heart, RefreshCw } from "lucide-react";

const SWIPE_THRESHOLD = 80;
const CARD_HEIGHT = 520;

// ─── Main SwipeCards orchestrator ────────────────────────────────────────────

export default function SwipeCards() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [match, setMatch] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSwiping, setIsSwiping] = useState(false);

  const topCardRef = useRef<SwipeCardHandle>(null);

  useEffect(() => {
    fetch("/api/feed")
      .then((r) => r.json())
      .then((data: { profiles: Profile[] }) => {
        setProfiles(data.profiles ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const remaining = profiles.slice(currentIndex);

  // Called AFTER the card animation finishes (card is off-screen)
  const handleSwipe = async (
    profile: Profile,
    direction: "like" | "pass"
  ): Promise<void> => {
    if (isSwiping) return;
    setIsSwiping(true);
    setCurrentIndex((i) => i + 1);

    try {
      const res = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId: profile.id, direction }),
      });
      const data = await res.json();
      if (data.matched && data.matchedProfile) {
        setMatch(data.matchedProfile);
      }
    } catch (err) {
      console.error("Swipe API error:", err);
    } finally {
      setIsSwiping(false);
    }
  };

  const handleButtonSwipe = (direction: "like" | "pass") => {
    if (isSwiping || remaining.length === 0) return;
    topCardRef.current?.swipe(direction);
  };

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div
        className="flex items-center justify-center"
        style={{ height: CARD_HEIGHT }}
      >
        <div className="w-10 h-10 border-2 border-rose-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── Empty state ───────────────────────────────────────────────────────────
  if (remaining.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 text-center"
        style={{ height: CARD_HEIGHT }}
      >
        <div className="text-6xl">🎉</div>
        <h3 className="text-xl font-bold text-gray-800">
          You&apos;ve seen everyone!
        </h3>
        <p className="text-gray-500 text-sm px-6">
          Check back later for new profiles
        </p>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-5 py-2.5 bg-rose-500 text-white rounded-2xl text-sm font-semibold mt-2 active:scale-95 transition-transform"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>
    );
  }

  // ── Card stack (up to 3 visible) ──────────────────────────────────────────
  const visibleProfiles = remaining.slice(0, 3);

  return (
    <>
      <div className="relative w-full" style={{ height: CARD_HEIGHT }}>
        {/* Render bottom → top so the top card is last in DOM (highest z-index) */}
        {[...visibleProfiles].reverse().map((profile, reverseIdx) => {
          const stackIndex = visibleProfiles.length - 1 - reverseIdx;
          const isTop = stackIndex === 0;

          return (
            <SwipeCard
              key={profile.id}
              ref={isTop ? topCardRef : null}
              profile={profile}
              isTop={isTop}
              stackIndex={stackIndex}
              onSwipe={handleSwipe}
              disabled={isSwiping}
            />
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex justify-center items-center gap-6 mt-6 mb-2">
        <button
          onClick={() => handleButtonSwipe("pass")}
          disabled={isSwiping}
          aria-label="Pass"
          className="w-14 h-14 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center active:scale-90 transition-transform disabled:opacity-40 cursor-pointer"
        >
          <X size={22} className="text-gray-500" strokeWidth={2.5} />
        </button>

        <button
          onClick={() => handleButtonSwipe("like")}
          disabled={isSwiping}
          aria-label="Like"
          className="w-16 h-16 bg-rose-500 rounded-full shadow-md flex items-center justify-center active:scale-90 transition-transform disabled:opacity-40 cursor-pointer"
        >
          <Heart size={24} className="text-white" fill="white" />
        </button>
      </div>

      <MatchModal match={match} onClose={() => setMatch(null)} />
    </>
  );
}

// ─── Individual SwipeCard ─────────────────────────────────────────────────────

interface SwipeCardHandle {
  swipe: (direction: "like" | "pass") => void;
}

interface SwipeCardProps {
  profile: Profile;
  isTop: boolean;
  stackIndex: number; // 0 = top, 1 = middle, 2 = bottom
  onSwipe: (profile: Profile, direction: "like" | "pass") => Promise<void>;
  disabled: boolean;
}

const SwipeCard = forwardRef<SwipeCardHandle, SwipeCardProps>(
  function SwipeCard({ profile, isTop, stackIndex, onSwipe, disabled }, ref) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-220, 0, 220], [-20, 0, 20]);
    // Green LIKE badge: fades in when dragging right
    const likeOpacity = useTransform(x, [25, 100], [0, 1]);
    // Red PASS badge: fades in when dragging left
    const passOpacity = useTransform(x, [-100, -25], [1, 0]);

    // Stack visual depth
    const scale = isTop ? 1 : stackIndex === 1 ? 0.95 : 0.9;
    const yOffset = isTop ? 0 : stackIndex === 1 ? 14 : 28;

    // Expose programmatic swipe to parent (for button clicks)
    useImperativeHandle(ref, () => ({
      swipe: async (direction: "like" | "pass") => {
        const targetX = direction === "like" ? 650 : -650;
        await animate(x, targetX, { duration: 0.28, ease: "easeIn" });
        onSwipe(profile, direction);
      },
    }));

    const handleDragEnd = async (
      _event: MouseEvent | TouchEvent | PointerEvent,
      info: PanInfo
    ) => {
      if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
        const direction = info.offset.x > 0 ? "like" : "pass";
        const targetX = direction === "like" ? 650 : -650;
        // Animate card off screen first, then notify parent
        await animate(x, targetX, { duration: 0.25, ease: "easeIn" });
        onSwipe(profile, direction);
      } else {
        // Snap back to center
        animate(x, 0, { type: "spring", stiffness: 500, damping: 32 });
      }
    };

    return (
      <motion.div
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          scale,
          y: yOffset,
        }}
        animate={{ scale, y: yOffset }}
        transition={{ duration: 0.2 }}
        drag={isTop && !disabled ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.65}
        onDragEnd={handleDragEnd}
        className={`absolute inset-0 touch-none ${
          isTop
            ? "cursor-grab active:cursor-grabbing"
            : "pointer-events-none"
        }`}
      >
        {/* LIKE badge — appears on right drag */}
        {isTop && (
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-7 left-5 z-10 -rotate-12 border-4 border-green-400 rounded-xl px-3 py-1 pointer-events-none"
          >
            <span className="text-green-400 font-black text-xl tracking-widest">
              LIKE
            </span>
          </motion.div>
        )}

        {/* PASS badge — appears on left drag */}
        {isTop && (
          <motion.div
            style={{ opacity: passOpacity }}
            className="absolute top-7 right-5 z-10 rotate-12 border-4 border-red-400 rounded-xl px-3 py-1 pointer-events-none"
          >
            <span className="text-red-400 font-black text-xl tracking-widest">
              PASS
            </span>
          </motion.div>
        )}

        <ProfileCard profile={profile} />
      </motion.div>
    );
  }
);
