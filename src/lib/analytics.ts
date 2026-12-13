type EventName =
  | "PageView"
  | "ViewContent"
  | "HeroCTAClick"
  | "PreviewStarted"
  | "PetPhotoSelected"
  | "PreviewGenerated"
  | "OfferViewed"
  | "InitiateCheckout"
  | "Purchase";
export function track(event: EventName) {
  window.dispatchEvent(new CustomEvent("familia:event", { detail: event }));
}
