"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark, Volume2, VolumeX } from "lucide-react";

interface TikTokActionsProps {
  pieceId: string;
  initialLikes?: number;
  initialComments?: number;
  initialShares?: number;
  initialSaves?: number;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export function TikTokActions({ 
  pieceId, 
  initialLikes = 0, 
  initialComments = 0, 
  initialShares = 0, 
  initialSaves = 0,
  isMuted = true,
  onToggleMute 
}: TikTokActionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [comments, setComments] = useState(initialComments);
  const [shares, setShares] = useState(initialShares);
  const [saves, setSaves] = useState(initialSaves);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setIsLiked(true);
    }
  };

  const handleSave = () => {
    if (isSaved) {
      setSaves(prev => prev - 1);
      setIsSaved(false);
    } else {
      setSaves(prev => prev + 1);
      setIsSaved(true);
    }
  };

  const handleShare = () => {
    setShares(prev => prev + 1);
    // Aquí se podría implementar la funcionalidad de compartir
  };

  const handleComment = () => {
    setComments(prev => prev + 1);
    // Aquí se podría abrir la sección de comentarios
  };

  return (
    <div className="absolute right-4 bottom-20 flex flex-col items-center gap-4 z-10 max-w-[80px]">
      {/* Botón de Mute/Unmute */}
      <button
        onClick={onToggleMute}
        className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-all"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Botón de Reacciones */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleLike}
          className={`w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
            isLiked 
              ? "bg-[var(--danger)]/80 text-white" 
              : "bg-black/20 text-white hover:bg-black/30"
          }`}
        >
          <Heart size={20} className={isLiked ? "fill-current" : ""} />
        </button>
        <span className="text-white text-xs font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
          {likes}
        </span>
      </div>

      {/* Botón de Comentarios */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleComment}
          className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-all"
        >
          <MessageCircle size={20} />
        </button>
        <span className="text-white text-xs font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
          {comments}
        </span>
      </div>

      {/* Botón de Compartir */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleShare}
          className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-all"
        >
          <Share2 size={20} />
        </button>
        <span className="text-white text-xs font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
          {shares}
        </span>
      </div>

      {/* Botón de Guardar */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleSave}
          className={`w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
            isSaved 
              ? "bg-[var(--accent-green)]/80 text-white" 
              : "bg-black/20 text-white hover:bg-black/30"
          }`}
        >
          <Bookmark size={20} className={isSaved ? "fill-current" : ""} />
        </button>
        <span className="text-white text-xs font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
          {saves}
        </span>
      </div>
    </div>
  );
}
