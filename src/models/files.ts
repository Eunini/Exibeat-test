export enum DocumentType {
	ProfilePicture = 'profilePicture',
	DjProfilePicture = 'djProfilePicture',
	ProducerProfilePicture = 'producerProfilePicture',
	TrackArtwork = 'trackArtwork',
	SubmissionImage = 'submissionImage',
	PlaylistImage = 'playlistImage',
}

export interface PresignedFile {
	url: string
	key: string
}
