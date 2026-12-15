import { checkoutUrl } from "../config/site";
import type { Pet } from "./pet";

async function preservePreview(pet: Pet) {
  const { startKit } = await import("./kit");
  await startKit(pet);
}

export async function checkout(pet: Pet | null) {
  if (pet) {
    // O armazenamento pode estar bloqueado ou não responder no navegador.
    try {
      await Promise.race([
        preservePreview(pet),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
    } catch {
      // O comprador ainda pode preencher o cadastro após o pagamento.
    }
  }
  window.location.assign(checkoutUrl);
}
