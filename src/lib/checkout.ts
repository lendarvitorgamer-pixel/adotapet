import type { Pet } from "./pet";
import { demo } from "../config/site";
export function checkout(pet: Pet | null) {
  return {
    title: pet ? "Kit de " + pet.name : "Kit de documentos",
    message: demo + " Você já pode experimentar o RG gratuitamente.",
  };
}
