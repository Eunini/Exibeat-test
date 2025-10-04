import { z } from "zod";

export const CreateTrackFingerprintMatchDto = z.object({
  acrid: z.string(),
  title: z.string(),
  artists: z.array(z.string()),
  album: z.string(),
  releaseDate: z.string(),
  durationMs: z.number().int().positive(),
  label: z.string().optional(),
  score: z.number().min(0).max(100),
  spotifyTrackId: z.string().optional(),
  spotifyAlbumId: z.string().optional(),
  spotifyArtistIds: z.array(z.string()).optional(),
  status: z.enum(["matched", "under_review"]).default("matched"),
  raw: z.any().optional(),
});

export type CreateTrackFingerprintMatchDto = z.infer<typeof CreateTrackFingerprintMatchDto>;