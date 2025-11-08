"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import WishlistPage from "@/components/wishlist-page"
import ProfilePage from "@/components/profile-page"
import RemindersPage from "@/components/reminders-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"wishlist" | "profile" | "reminders">("wishlist")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />

      {currentPage === "wishlist" && <WishlistPage />}
      {currentPage === "profile" && <ProfilePage />}
      {currentPage === "reminders" && <RemindersPage />}
    </div>
  )
}
