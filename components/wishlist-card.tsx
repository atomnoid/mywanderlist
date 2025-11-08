"use client"

import { useState } from "react"
import { Trash2, Clock, Bell, BellOff, Heart, Edit2 } from "lucide-react"
import TimerModal from "./timer-modal"
import type { Destination } from "@/lib/types"

interface WishlistCardProps {
  destination: Destination
  onRemove: (id: string) => void
  onToggleReminder: (id: string) => void
  onToggleFavorite: (id: string) => void
  onEdit: (destination: Destination) => void
}

export default function WishlistCard({
  destination,
  onRemove,
  onToggleReminder,
  onToggleFavorite,
  onEdit,
}: WishlistCardProps) {
  const [showTimer, setShowTimer] = useState(false)

  const daysUntil = Math.ceil((destination.visitDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const categoryColors: Record<string, string> = {
    adventure: "bg-blue-500/20 text-blue-600",
    relaxation: "bg-purple-500/20 text-purple-600",
    culture: "bg-amber-500/20 text-amber-600",
    nature: "bg-green-500/20 text-green-600",
    other: "bg-gray-500/20 text-gray-600",
  }

  return (
    <>
      <div className="group glass rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer hover:animate-glow">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-muted">
          <img
            src={destination.imageUrl || "/placeholder.svg?height=200&width=400&query=travel destination"}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute top-3 right-3 flex items-center gap-2">
            {destination.isFavorite && (
              <div className="bg-red-500 rounded-full p-2 shadow-lg animate-bounce-subtle">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
            )}
            <div
              className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${categoryColors[destination.category]}`}
            >
              {destination.category}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2 text-foreground">{destination.name}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{destination.description}</p>

          {/* Date and Days Until */}
          <div className="flex items-center gap-2 mb-4 text-sm">
            <Clock className="w-4 h-4 text-accent" />
            <span>{formatDate(destination.visitDate)}</span>
            <span className="text-muted-foreground">{daysUntil > 0 ? `(${daysUntil} days away)` : "(Past trip)"}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowTimer(true)}
              className="flex-1 min-w-max px-3 py-2 bg-accent text-accent-foreground rounded-lg hover:shadow-md transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2 hover:scale-110 active:scale-95"
            >
              <Clock className="w-4 h-4" />
              Timer
            </button>

            <button
              onClick={() => onToggleFavorite(destination.id)}
              className={`px-3 py-2 rounded-lg transition-all duration-200 ${
                destination.isFavorite ? "bg-red-500 text-white" : "bg-muted text-muted-foreground hover:bg-muted"
              }`}
              title={destination.isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart className="w-4 h-4" fill={destination.isFavorite ? "currentColor" : "none"} />
            </button>

            <button
              onClick={() => onToggleReminder(destination.id)}
              className={`px-3 py-2 rounded-lg transition-all duration-200 ${
                destination.reminderSet
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted"
              }`}
              title={destination.reminderSet ? "Remove reminder" : "Set reminder"}
            >
              {destination.reminderSet ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onEdit(destination)}
              className="px-3 py-2 bg-muted hover:bg-primary hover:text-primary-foreground text-muted-foreground rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
              title="Edit destination"
            >
              <Edit2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => onRemove(destination.id)}
              className="px-3 py-2 bg-muted hover:bg-destructive hover:text-destructive-foreground text-muted-foreground rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
              title="Delete destination"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Timer Modal */}
      {showTimer && <TimerModal destination={destination} onClose={() => setShowTimer(false)} />}
    </>
  )
}
