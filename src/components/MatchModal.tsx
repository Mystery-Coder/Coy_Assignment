"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Profile } from "@/lib/types";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

interface Props {
  match: Profile | null;
  onClose: () => void;
}

// Alex's placeholder photo (the logged-in user)
const ALEX_PHOTO = "https://randomuser.me/api/portraits/men/32.jpg";

export default function MatchModal({ match, onClose }: Props) {
  const router = useRouter();

  return (
    <AnimatePresence>
      {match && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm px-6"
          onClick={onClose}
        >
          <motion.div
            key="modal"
            initial={{ scale: 0.75, y: 60, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.75, y: 60, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 280 }}
            className="bg-white rounded-3xl px-8 py-10 w-full max-w-xs text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="text-5xl mb-2">🎉</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              It&apos;s a Match!
            </h2>
            <p className="text-gray-500 text-sm mb-7">
              You and <strong>{match.name}</strong> liked each other
            </p>

            {/* Avatar pair */}
            <div className="flex justify-center items-center gap-1 mb-8">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-rose-400">
                <img
                  src={ALEX_PHOTO}
                  alt="You"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-center w-8 h-8 bg-rose-500 rounded-full shadow-md z-10 text-base">
                ❤️
              </div>
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-rose-400">
                <img
                  src={match.photo}
                  alt={match.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  onClose();
                  router.push("/matches");
                }}
                className="w-full py-3.5 bg-rose-500 text-white rounded-2xl font-semibold text-sm active:scale-95 transition-transform"
              >
                View Matches →
              </button>
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-gray-100 text-gray-600 rounded-2xl font-semibold text-sm active:scale-95 transition-transform"
              >
                Keep Swiping
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
