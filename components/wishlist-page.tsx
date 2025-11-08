"use client"

import { useState } from "react"
import { Plus, MapPin, Heart, Filter } from "lucide-react"
import WishlistCard from "./wishlist-card"
import AddDestinationModal from "./add-destination-modal"
import EditDestinationModal from "./edit-destination-modal"
import type { Destination } from "@/lib/types"

type CategoryFilter = "all" | "adventure" | "relaxation" | "culture" | "nature" | "other"

export default function WishlistPage() {
  const [destinations, setDestinations] = useState<Destination[]>([
    {
      id: "1",
      name: "Tokyo, Japan",
      description: "Experience the vibrant culture and technology",
      imageUrl: "/tokyo-cityscape-modern-architecture.jpg",
      visitDate: new Date(2025, 5, 15),
      reminderSet: true,
      isFavorite: true,
      category: "culture",
    },
    {
      id: "2",
      name: "Paris, France",
      description: "The city of love and iconic landmarks",
      imageUrl: "/paris-eiffel-tower-romantic-sunset.jpg",
      visitDate: new Date(2025, 7, 20),
      reminderSet: false,
      isFavorite: true,
      category: "culture",
    },
  ])

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingDestination, setEditingDestination] = useState<Destination | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all")
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const filteredDestinations = destinations.filter((d) => {
    const categoryMatch = selectedCategory === "all" || d.category === selectedCategory
    const favoriteMatch = !showFavoritesOnly || d.isFavorite
    return categoryMatch && favoriteMatch
  })

  const addDestination = (newDestination: Omit<Destination, "id">) => {
    const destination: Destination = {
      ...newDestination,
      id: Date.now().toString(),
    }
    setDestinations([...destinations, destination])
    setShowAddModal(false)
  }

  const updateDestination = (updatedDestination: Destination) => {
    setDestinations(destinations.map((d) => (d.id === updatedDestination.id ? updatedDestination : d)))
    setEditingDestination(null)
    setShowEditModal(false)
  }

  const removeDestination = (id: string) => {
    setDestinations(destinations.filter((d) => d.id !== id))
  }

  const toggleReminder = (id: string) => {
    setDestinations(destinations.map((d) => (d.id === id ? { ...d, reminderSet: !d.reminderSet } : d)))
  }

  const toggleFavorite = (id: string) => {
    setDestinations(destinations.map((d) => (d.id === id ? { ...d, isFavorite: !d.isFavorite } : d)))
  }

  const openEditModal = (destination: Destination) => {
    setEditingDestination(destination)
    setShowEditModal(true)
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-3">My Wanderlist</h2>
          <p className="text-muted-foreground text-lg">Discover and plan your next adventure</p>
        </div>

        {/* Controls Section */}
        <div className="mb-8 animate-fade-in-up flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 hover:scale-105 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Add Destination
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                showFavoritesOnly
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted"
              }`}
            >
              <Heart className="w-5 h-5" fill={showFavoritesOnly ? "currentColor" : "none"} />
              Favorites
            </button>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground hidden sm:block" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as CategoryFilter)}
                className="px-4 py-2 rounded-lg bg-muted text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                <option value="all">All Categories</option>
                <option value="adventure">Adventure</option>
                <option value="relaxation">Relaxation</option>
                <option value="culture">Culture</option>
                <option value="nature">Nature</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          {filteredDestinations.map((destination, index) => (
            <div key={destination.id} style={{ animationDelay: `${0.4 + index * 0.1}s` }} className="animate-scale-in">
              <WishlistCard
                destination={destination}
                onRemove={removeDestination}
                onToggleReminder={toggleReminder}
                onToggleFavorite={toggleFavorite}
                onEdit={openEditModal}
              />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDestinations.length === 0 && (
          <div className="text-center py-12 animate-fade-in-up">
            <MapPin className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground text-lg">
              {showFavoritesOnly ? "No favorite destinations yet!" : "No destinations found. Add one to get started!"}
            </p>
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddModal && <AddDestinationModal onAdd={addDestination} onClose={() => setShowAddModal(false)} />}
      {showEditModal && editingDestination && (
        <EditDestinationModal
          destination={editingDestination}
          onUpdate={updateDestination}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  )
}
