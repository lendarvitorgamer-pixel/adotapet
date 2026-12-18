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
  const target = new URL(checkoutUrl);
  const link = document.querySelector<HTMLAnchorElement>("#checkout-link");
  const tracked = new URLSearchParams(link?.search);
  const incoming = new URLSearchParams(window.location.search);
  // Mantém a atribuição em cliques rápidos ou com o script bloqueado.
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "utm_id",
    "fbclid",
    "src",
    "sck",
    "xcod",
  ]) {
    const value = tracked.get(key) || incoming.get(key);
    if (value) target.searchParams.set(key, value);
  }
  window.location.assign(target.href);
}
