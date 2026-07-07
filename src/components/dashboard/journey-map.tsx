"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Lock, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ExerciseData } from "@/types/exercise";

interface JourneyMapProps {
  exercises: ExerciseData[];
}

export function JourneyMap({ exercises }: JourneyMapProps) {
  return (
    <div className="relative flex flex-col items-center py-20">
      {/* Connector Line */}
      <div className="absolute top-0 bottom-0 w-1 bg-white/10 left-1/2 -translate-x-1/2" />

      {exercises.map((exercise, index) => {
        const isCompleted = false; // Mock
        const isCurrent = index === 0; // Mock
        const isLocked = index > 1; // Mock
        
        // Alternating positions
        const isLeft = index % 2 === 0;

        return (
          <div 
            key={exercise.id} 
            className={cn(
              "relative mb-16 flex w-full max-w-[600px] items-center gap-8",
              isLeft ? "flex-row-reverse pr-[50%]" : "flex-row pl-[50%]"
            )}
          >
            {/* Exercise Node */}
            <Link
              href={isLocked ? "#" : `/exercise/${exercise.id}`}
              className={cn(
                "group relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-2 transition shadow-xl",
                isCompleted && "border-emerald-300 bg-emerald-300 text-slate-900",
                isCurrent && "border-[#ff4fa2] bg-[#161625] text-[#ff4fa2] scale-110 shadow-[#ff4fa2]/20",
                isLocked && "border-white/10 bg-white/5 text-white/20 cursor-not-allowed"
              )}
            >
              {isCompleted ? <Check className="h-6 w-6 stroke-[3px]" /> : 
               isCurrent ? <Play className="h-6 w-6 fill-current" /> : 
               <Lock className="h-5 w-5" />}
              
              {/* Floating Tooltip */}
              <div className={cn(
                "absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-[#0f0f1a] px-4 py-2 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100",
                isLeft ? "right-full mr-4" : "left-full ml-4"
              )}>
                {exercise.title}
              </div>
            </Link>

            {/* Label (Always visible for current/completed) */}
            {!isLocked && (
               <div className={cn(
                 "absolute top-1/2 -translate-y-1/2 px-4 py-2",
                 isLeft ? "left-[calc(50%+4rem)]" : "right-[calc(50%+4rem)] text-right"
               )}>
                 <p className="text-xs font-bold uppercase tracking-widest text-white/30">
                   {exercise.meta.problemTag}
                 </p>
                 <p className="mt-1 text-sm font-semibold text-white">
                   {exercise.title}
                 </p>
               </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
