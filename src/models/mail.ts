export enum MailSubscriberRole {
	Producer = 'producer',
	DJ = 'dj',
	Label = 'label',
	MusicEnthusiast = 'music_enthusiast',
}

export interface IEmailSubscriber extends Document {
	email: string
	roles: (MailSubscriberRole | string)[]
}
