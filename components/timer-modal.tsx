"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import type { Destination } from "@/lib/types"

interface TimerModalProps {
  destination: Destination
  onClose: () => void
}

export default function TimerModal({ destination, onClose }: TimerModalProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = destination.visitDate.getTime()
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [destination.visitDate])

  const getDaysLeftColor = () => {
    const daysLeft = timeLeft.days
    if (daysLeft <= 0) return "text-destructive"
    if (daysLeft <= 7) return "text-accent"
    return "text-primary"
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-up">
      <div className="bg-card rounded-2xl shadow-2xl max-w-md w-full glass animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Countdown Timer</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-center text-muted-foreground mb-8 font-medium">{destination.name}</p>

          <div className="grid grid-cols-4 gap-3 mb-8">
            {[
              { label: "Days", value: timeLeft.days, isMain: true },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-4 text-center animate-pulse-subtle">
                <div className={`text-3xl font-bold mb-2 ${item.isMain ? getDaysLeftColor() : "text-primary"}`}>
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-xs text-muted-foreground uppercase">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Status Message */}
          <div className="mb-6 p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-center text-sm font-medium">
              {timeLeft.days <= 0 ? (
                <span className="text-destructive">Trip is happening soon or has passed!</span>
              ) : timeLeft.days <= 7 ? (
                <span className="text-accent">Less than a week away - start packing!</span>
              ) : (
                <span className="text-primary">Plenty of time to prepare</span>
              )}
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:shadow-lg transition-all duration-200 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
