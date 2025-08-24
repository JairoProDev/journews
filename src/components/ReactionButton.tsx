"use client";

import { useState, useRef, useEffect } from "react";
import { Heart, ThumbsUp, Frown, Angry, Surprise } from "lucide-react";

interface Reaction {
  id: string;
  icon: React.ReactNode;
  label: string;
  color: string;
  count: number;
}

interface ReactionButtonProps {
  initialReaction?: string;
  initialCount?: number;
  onReactionChange?: (reaction: string | null) => void;
}

const reactions: Reaction[] = [
  { id: "like", icon: <ThumbsUp size={16} />, label: "Me gusta", color: "text-[var(--accent-blue)]", count: 0 },
  { id: "love", icon: <Heart size={16} />, label: "Me encanta", color: "text-[var(--danger)]", count: 0 },
  { id: "sad", icon: <Frown size={16} />, label: "Me entristece", color: "text-[var(--warning)]", count: 0 },
  { id: "angry", icon: <Angry size={16} />, label: "Me enoja", color: "text-[var(--danger)]", count: 0 },
  { id: "surprised", icon: <Surprise size={16} />, label: "Me sorprende", color: "text-[var(--accent-teal)]", count: 0 }
];

export function ReactionButton({ initialReaction, initialCount = 0, onReactionChange }: ReactionButtonProps) {
  const [currentReaction, setCurrentReaction] = useState<string | null>(initialReaction || null);
  const [showReactions, setShowReactions] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({
    like: initialCount,
    love: 0,
    sad: 0,
    angry: 0,
    surprised: 0
  });
  
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setShowReactions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleReaction = (reactionId: string) => {
    const newCounts = { ...counts };
    
    // Remove previous reaction
    if (currentReaction && currentReaction !== reactionId) {
      newCounts[currentReaction] = Math.max(0, newCounts[currentReaction] - 1);
    }
    
    // Toggle current reaction
    if (currentReaction === reactionId) {
      newCounts[reactionId] = Math.max(0, newCounts[reactionId] - 1);
      setCurrentReaction(null);
      onReactionChange?.(null);
    } else {
      newCounts[reactionId] += 1;
      setCurrentReaction(reactionId);
      onReactionChange?.(reactionId);
    }
    
    setCounts(newCounts);
    setShowReactions(false);
  };

  const getCurrentReaction = () => {
    if (!currentReaction) return reactions[0]; // Default to "like"
    return reactions.find(r => r.id === currentReaction) || reactions[0];
  };

  const totalCount = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <div ref={buttonRef} className="relative">
      <button
        onMouseEnter={() => setShowReactions(true)}
        onMouseLeave={() => setTimeout(() => setShowReactions(false), 200)}
        onClick={() => handleReaction(getCurrentReaction().id)}
        className={`flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[var(--bg-base)] transition-all group ${
          currentReaction ? getCurrentReaction().color : "text-[var(--fg-muted)]"
        }`}
      >
        <div className={`transition-transform group-hover:scale-110 ${
          currentReaction ? "animate-bounce" : ""
        }`}>
          {getCurrentReaction().icon}
        </div>
        {totalCount > 0 && (
          <span className="text-[13px] font-medium">{totalCount}</span>
        )}
      </button>

      {/* Reaction Picker */}
      {showReactions && (
        <div className="absolute bottom-full left-0 mb-2 bg-[var(--bg-elev)] border border-[var(--border)] rounded-2xl shadow-lg p-2 z-50">
          <div className="flex items-center gap-1">
            {reactions.map((reaction) => (
              <button
                key={reaction.id}
                onClick={() => handleReaction(reaction.id)}
                className={`p-2 rounded-full hover:scale-110 transition-all ${
                  currentReaction === reaction.id ? "bg-[var(--bg-base)]" : "hover:bg-[var(--bg-base)]"
                }`}
                title={reaction.label}
              >
                <div className={reaction.color}>
                  {reaction.icon}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
