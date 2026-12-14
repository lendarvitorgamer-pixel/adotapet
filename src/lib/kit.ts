import { get, set } from "idb-keyval";
import type { Pet } from "./pet";

const key = "atf-kit-v1";
export function photoData(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
export const readKit = () => get<Pet>(key);
export const saveKit = (pet: Pet) => set(key, pet);

export async function startKit(pet: Pet | null) {
  if (pet && !(await readKit())?.id) {
    const photo = await photoData(await (await fetch(pet.photo)).blob());
    await saveKit({ ...pet, photo });
  }
}
