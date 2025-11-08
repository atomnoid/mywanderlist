"use client"

import { MapPin, User, Bell } from "lucide-react"

interface NavigationProps {
  currentPage: "wishlist" | "profile" | "reminders"
  onPageChange: (page: "wishlist" | "profile" | "reminders") => void
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-border glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 animate-fade-in-up">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Wanderlist</h1>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => onPageChange("wishlist")}
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                currentPage === "wishlist"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-muted text-foreground"
              } animate-fade-in-up`}
              style={{ animationDelay: "0.1s" }}
            >
              <MapPin className="w-5 h-5" />
              <span className="hidden sm:inline">Wishlist</span>
            </button>

            <button
              onClick={() => onPageChange("reminders")}
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                currentPage === "reminders"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-muted text-foreground"
              } animate-fade-in-up`}
              style={{ animationDelay: "0.15s" }}
            >
              <Bell className="w-5 h-5" />
              <span className="hidden sm:inline">Reminders</span>
            </button>

            <button
              onClick={() => onPageChange("profile")}
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                currentPage === "profile"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-muted text-foreground"
              } animate-fade-in-up`}
              style={{ animationDelay: "0.2s" }}
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
