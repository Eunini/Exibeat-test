export function makeFileName(
  userName: string,
  trackTitle: string,
  extension?: string
): string {
  const slugify = (input: string): string =>
    input
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_") 
      .replace(/^_+|_+$/g, "");

  const userSegment = slugify(userName);
  const trackSegment = slugify(trackTitle);

  return `${trackSegment}-${userSegment}.${extension || "mp3"}`;
}