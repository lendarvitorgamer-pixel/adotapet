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
// Only accept previously approved campaign identifiers. Never relay arbitrary URL values.
export function campaignTags(
  search: URLSearchParams,
  approved: ReadonlySet<string>,
) {
  const tags: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = search.get(key);
    if (value && approved.has(value)) tags[key] = value;
  }
  return tags;
}
