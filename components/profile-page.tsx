"use client"

import { useState } from "react"
import { User, Edit2, Save, X, MapPin, Zap, Settings, LogOut } from "lucide-react"

interface UserProfile {
  name: string
  email: string
  bio: string
  favoriteDestination: string
  tripsPlanned: number
  countriesVisited: number
  averageTripLength: string
  preferredTravelStyle: string
  notificationsEnabled: boolean
  budgetType: string
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({
    name: "Alex Johnson",
    email: "alex@example.com",
    bio: "Passionate traveler exploring the world one destination at a time.",
    favoriteDestination: "Tokyo, Japan",
    tripsPlanned: 12,
    countriesVisited: 8,
    averageTripLength: "10 days",
    preferredTravelStyle: "Adventure",
    notificationsEnabled: true,
    budgetType: "Mid-range",
  })

  const [formData, setFormData] = useState(profile)

  const handleSave = () => {
    setProfile(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData(profile)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-3">My Profile</h2>
          <p className="text-muted-foreground text-lg">Manage your travel profile and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="glass rounded-2xl overflow-hidden animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {/* Header Background */}
          <div className="h-32 bg-gradient-to-r from-primary to-accent opacity-20" />

          {/* Profile Content */}
          <div className="px-6 pb-8 -mt-16 relative z-10">
            {/* Avatar and Basic Info */}
            <div className="flex items-end justify-between mb-6">
              <div className="flex items-end gap-4">
                <div className="w-32 h-32 rounded-2xl bg-primary/20 border-4 border-card flex items-center justify-center shadow-lg">
                  <User className="w-16 h-16 text-primary opacity-50" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{profile.name}</h3>
                  <p className="text-muted-foreground">{profile.email}</p>
                </div>
              </div>

              <button
                onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
                className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:shadow-lg transition-all duration-200 flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                {isEditing ? (
                  <>
                    <X className="w-4 h-4" />
                    Cancel
                  </>
                ) : (
                  <>
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </>
                )}
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass rounded-xl p-4 text-center">
                <Zap className="w-8 h-8 mx-auto text-primary mb-2 opacity-70" />
                <p className="text-3xl font-bold">{profile.tripsPlanned}</p>
                <p className="text-sm text-muted-foreground">Trips Planned</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <MapPin className="w-8 h-8 mx-auto text-accent mb-2 opacity-70" />
                <p className="text-3xl font-bold">{profile.countriesVisited}</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <span className="text-2xl mb-2">🌍</span>
                <p className="text-lg font-bold">{profile.averageTripLength}</p>
                <p className="text-sm text-muted-foreground">Avg Trip Length</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <span className="text-2xl mb-2">✈️</span>
                <p className="text-lg font-bold line-clamp-1">{profile.favoriteDestination}</p>
                <p className="text-sm text-muted-foreground">Favorite</p>
              </div>
            </div>

            {/* Bio Section */}
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                ) : (
                  <p className="text-foreground px-4 py-3 bg-muted/20 rounded-lg">{profile.bio}</p>
                )}
              </div>

              {isEditing && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Favorite Destination</label>
                      <input
                        type="text"
                        value={formData.favoriteDestination}
                        onChange={(e) => setFormData({ ...formData, favoriteDestination: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Trips Planned</label>
                      <input
                        type="number"
                        value={formData.tripsPlanned}
                        onChange={(e) => setFormData({ ...formData, tripsPlanned: Number.parseInt(e.target.value) })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Countries Visited</label>
                      <input
                        type="number"
                        value={formData.countriesVisited}
                        onChange={(e) =>
                          setFormData({ ...formData, countriesVisited: Number.parseInt(e.target.value) })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Travel Style</label>
                      <select
                        value={formData.preferredTravelStyle}
                        onChange={(e) => setFormData({ ...formData, preferredTravelStyle: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option>Adventure</option>
                        <option>Relaxation</option>
                        <option>Cultural</option>
                        <option>Beach</option>
                        <option>Mountain</option>
                        <option>Mixed</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Budget Type</label>
                      <select
                        value={formData.budgetType}
                        onChange={(e) => setFormData({ ...formData, budgetType: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option>Budget</option>
                        <option>Mid-range</option>
                        <option>Luxury</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Average Trip Length</label>
                      <input
                        type="text"
                        value={formData.averageTripLength}
                        onChange={(e) => setFormData({ ...formData, averageTripLength: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="e.g., 10 days"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSave}
                    className="w-full px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:shadow-lg transition-all duration-200 font-medium flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Preferences and Settings */}
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Travel Statistics
            </h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Travel Style:</span>
                <span className="font-medium">{profile.preferredTravelStyle}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Budget Type:</span>
                <span className="font-medium">{profile.budgetType}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Avg Trip Length:</span>
                <span className="font-medium">{profile.averageTripLength}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Countries Visited:</span>
                <span className="font-medium">{profile.countriesVisited}</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Preferences
            </h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Notifications:</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${profile.notificationsEnabled ? "bg-green-500/20 text-green-600" : "bg-gray-500/20 text-gray-600"}`}
                >
                  {profile.notificationsEnabled ? "Enabled" : "Disabled"}
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Account Status:</span>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-500/20 text-blue-600">Active</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-muted-foreground">Member Since:</span>
                <span className="font-medium">Jan 2024</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <button className="flex-1 px-6 py-3 rounded-lg bg-muted text-foreground hover:bg-secondary transition-all duration-200 font-medium flex items-center justify-center gap-2">
            <Settings className="w-4 h-4" />
            Account Settings
          </button>
          <button className="flex-1 px-6 py-3 rounded-lg bg-destructive text-destructive-foreground hover:shadow-lg transition-all duration-200 font-medium flex items-center justify-center gap-2">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}
