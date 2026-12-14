import { cookies } from "next/headers";
import { OWNER_COOKIE } from "@/lib/owner-cookie";

export async function getOwnerId(): Promise<string> {
  const store = await cookies();
  const ownerId = store.get(OWNER_COOKIE)?.value;
  if (!ownerId) {
    throw new Error("Missing owner_id cookie");
  }
  return ownerId;
}
