"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import type { Destination } from "@/lib/types"

interface AddDestinationModalProps {
  onAdd: (destination: Omit<Destination, "id">) => void
  onClose: () => void
}

export default function AddDestinationModal({ onAdd, onClose }: AddDestinationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageUrl: "/diverse-travel-destinations.png",
    visitDate: new Date().toISOString().split("T")[0],
    category: "other" as const,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onAdd({
      name: formData.name,
      description: formData.description,
      imageUrl: formData.imageUrl,
      visitDate: new Date(formData.visitDate),
      reminderSet: false,
      isFavorite: false,
      category: formData.category as "adventure" | "relaxation" | "culture" | "nature" | "other",
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-up">
      <div className="bg-card rounded-2xl shadow-2xl max-w-md w-full glass animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Add Destination</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Destination Name</label>
            <input
              type="text"
              placeholder="e.g., Paris, France"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              placeholder="What makes this place special?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none h-24"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="adventure">Adventure</option>
              <option value="relaxation">Relaxation</option>
              <option value="culture">Culture</option>
              <option value="nature">Nature</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Visit Date</label>
            <input
              type="date"
              value={formData.visitDate}
              onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg bg-muted text-foreground hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg transition-all duration-200 font-medium"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
