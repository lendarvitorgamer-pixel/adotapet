import type { Pet } from "./pet";
export function checkout(pet: Pet | null, showDemo: () => void) {
  if (pet) showDemo();
  else location.hash = "criar";
}
