import type { Coordinates } from "@/types/location"

export type OccurrenceStatus = "open" | "in_progress" | "resolved"

export type Occurrence = {
  id: string
  protocol?: string
  title: string
  category: string
  categoryId?: string
  location: string
  coordinates?: Coordinates
  status: OccurrenceStatus
  createdAt: string
  description?: string
  photoCount?: number
}

export type OccurrenceHistoryItem = {
  id: string
  title: string
  description: string
  date: string
  status: OccurrenceStatus
  completed: boolean
}

export type CreateOccurrenceData = {
  title: string
  categoryId: string
  description: string
  photos: File[]
  coordinates: Coordinates | null
}

export type DashboardSummary = {
  total: number
  open: number
  inProgress: number
  resolved: number
}
