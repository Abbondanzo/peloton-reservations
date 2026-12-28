/**
 * Per-class waitlist fill record for a single instructor. Written by the
 * backend when a class's waitlist fills up, and only for waitlists we watched
 * from the start: either we saw the class sell out, or it was already sold out
 * when first seen but nobody was waiting yet.
 *
 * Stored at `selloutStats/{instructorId}/{classId}`, capped to the most recent
 * 50 classes per instructor.
 */
export interface SelloutRecord {
  classId: string;
  className: string | null;
  instructorName: string;
  /** Unix ms — when the waitlist began, i.e. once the seats were gone. */
  addedAt: number;
  /** Unix ms elapsed from addedAt until the waitlist first filled up. */
  timeToFullMs: number;
}
