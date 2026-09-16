import type { CreateOccurrenceData, Occurrence } from "@/types/occurrence"

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function createOccurrenceMock(data: CreateOccurrenceData): Promise<Occurrence> {
  await wait(500)

  return {
    id: `occ-${Date.now()}`,
    title: data.title,
    category: "Categoria selecionada",
    location: "Localização será adicionada na próxima etapa",
    coordinates: data.coordinates ?? undefined,
    status: "open",
    createdAt: "Agora",
    description: data.description,
    photoCount: data.photos.length,
  }
}
