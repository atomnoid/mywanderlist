export interface Destination {
  id: string
  name: string
  description: string
  imageUrl: string
  visitDate: Date
  reminderSet: boolean
  isFavorite: boolean
  category: "adventure" | "relaxation" | "culture" | "nature" | "other"
}
