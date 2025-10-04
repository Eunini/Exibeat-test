import { z } from 'zod'

export enum DocumentType {
	ProfilePicture = 'profilePicture',
	DjProfilePicture = 'djProfilePicture',
	ProducerProfilePicture = 'producerProfilePicture',
	TrackArtwork = 'trackArtwork',
	SubmissionImage = 'submissionImage',
	Track = 'track',
	PlaylistImage = 'playlistImage',
}

export const GenerateDocumentUploadUrlDTO = z.object({
	documentType: z.enum([
		DocumentType.ProfilePicture,
		DocumentType.DjProfilePicture,
		DocumentType.ProducerProfilePicture,
		DocumentType.TrackArtwork,
		DocumentType.SubmissionImage,
		DocumentType.PlaylistImage,
	]),
})
