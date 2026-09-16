import type { User } from "@/types/auth"

type UpdateProfileData = Pick<User, "name" | "phone">

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function updateProfileMock(user: User, data: UpdateProfileData): Promise<User> {
  await wait(500)
  return { ...user, ...data }
}
