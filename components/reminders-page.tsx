"use client"

import { useState, useEffect } from "react"
import { Bell, AlertCircle, CheckCircle2, Clock } from "lucide-react"

interface Reminder {
  id: string
  destinationName: string
  daysUntil: number
  visitDate: Date
  status: "upcoming" | "urgent" | "completed"
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    // Simulated reminders data - in a real app, this would come from your destinations with reminderSet = true
    setReminders([
      {
        id: "1",
        destinationName: "Tokyo, Japan",
        daysUntil: 162,
        visitDate: new Date(2025, 5, 15),
        status: "upcoming",
      },
      {
        id: "2",
        destinationName: "Paris, France",
        daysUntil: 197,
        visitDate: new Date(2025, 7, 20),
        status: "upcoming",
      },
      {
        id: "3",
        destinationName: "New York, USA",
        daysUntil: 5,
        visitDate: new Date(2025, 10, 10),
        status: "urgent",
      },
    ])
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "urgent":
        return "bg-red-500/10 border-red-500/30"
      case "completed":
        return "bg-green-500/10 border-green-500/30"
      default:
        return "bg-blue-500/10 border-blue-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "urgent":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      default:
        return <Clock className="w-5 h-5 text-blue-500" />
    }
  }

  const upcomingReminders = reminders.filter((r) => r.status === "upcoming")
  const urgentReminders = reminders.filter((r) => r.status === "urgent")
  const completedReminders = reminders.filter((r) => r.status === "completed")

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-3">Reminders</h2>
          <p className="text-muted-foreground text-lg">Stay on top of your upcoming adventures</p>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="glass rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 animate-slide-up">
            <Clock className="w-8 h-8 mx-auto text-blue-500 mb-2 animate-bounce-subtle" />
            <p className="text-3xl font-bold">{upcomingReminders.length}</p>
            <p className="text-sm text-muted-foreground">Upcoming</p>
          </div>
          <div
            className="glass rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            <AlertCircle className="w-8 h-8 mx-auto text-red-500 mb-2 animate-bounce-subtle" />
            <p className="text-3xl font-bold">{urgentReminders.length}</p>
            <p className="text-sm text-muted-foreground">Urgent</p>
          </div>
          <div
            className="glass rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <CheckCircle2 className="w-8 h-8 mx-auto text-green-500 mb-2 animate-bounce-subtle" />
            <p className="text-3xl font-bold">{completedReminders.length}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </div>

        {/* Urgent Reminders */}
        {urgentReminders.length > 0 && (
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-red-500 animate-pulse" />
              Urgent - Act Now!
            </h3>
            <div className="space-y-3">
              {urgentReminders.map((reminder, idx) => (
                <div
                  key={reminder.id}
                  className={`glass rounded-xl p-6 border ${getStatusColor(reminder.status)} animate-scale-in hover:shadow-lg transition-all duration-300`}
                  style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold mb-1">{reminder.destinationName}</h4>
                      <p className="text-sm text-muted-foreground">
                        Departing in {reminder.daysUntil} day{reminder.daysUntil !== 1 ? "s" : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-red-500 animate-bounce-subtle">{reminder.daysUntil}</p>
                      <p className="text-xs text-muted-foreground">days left</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Reminders */}
        {upcomingReminders.length > 0 && (
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-blue-500" />
              Upcoming Trips
            </h3>
            <div className="space-y-3">
              {upcomingReminders.map((reminder, idx) => (
                <div
                  key={reminder.id}
                  className={`glass rounded-xl p-6 border ${getStatusColor(reminder.status)} animate-scale-in hover:shadow-lg transition-all duration-300`}
                  style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold mb-1">{reminder.destinationName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {reminder.visitDate.toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-500">{reminder.daysUntil}</p>
                      <p className="text-xs text-muted-foreground">days away</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Reminders */}
        {completedReminders.length > 0 && (
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              Completed Trips
            </h3>
            <div className="space-y-3">
              {completedReminders.map((reminder, idx) => (
                <div
                  key={reminder.id}
                  className={`glass rounded-xl p-6 border ${getStatusColor(reminder.status)} opacity-60 animate-scale-in hover:shadow-lg transition-all duration-300`}
                  style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold mb-1 line-through">{reminder.destinationName}</h4>
                      <p className="text-sm text-muted-foreground">Trip completed</p>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {reminders.length === 0 && (
          <div className="text-center py-12 animate-fade-in-up">
            <Bell className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground text-lg">No reminders yet. Set reminders on your destinations!</p>
          </div>
        )}

        {/* Tips Section */}
        <div
          className="mt-12 glass rounded-xl p-6 animate-fade-in-up hover:shadow-lg transition-all duration-300"
          style={{ animationDelay: "0.5s" }}
        >
          <h3 className="text-lg font-bold mb-4">Reminder Tips</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li className="flex gap-2 hover:text-foreground transition-colors duration-200">
              <span className="text-accent">→</span> Set reminders on trips within 2 weeks to get alerts
            </li>
            <li className="flex gap-2 hover:text-foreground transition-colors duration-200">
              <span className="text-accent">→</span> Urgent reminders appear when your trip is less than a week away
            </li>
            <li className="flex gap-2 hover:text-foreground transition-colors duration-200">
              <span className="text-accent">→</span> Mark trips as completed after your adventure
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
