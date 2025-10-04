import { IEmailSubscriber } from '@/lib/db/models'
import EmailSubscriber from '@/lib/db/models/EmailSubscriber'

import { SubscribeDTO } from './dto/subscribe.dto'

import { AbstractModelService } from '../abstractions/entity-level.abstration'
import { mailerService } from '../common/services/mailerService'

class MailService extends AbstractModelService<IEmailSubscriber> {
	constructor() {
		super(EmailSubscriber)
	}

	async subscribe(body: SubscribeDTO) {
		const existing = await EmailSubscriber.findOne({ email: body.email })

		const first_name = body.email.split('@')?.[0]
		await mailerService.subscribe({ email: body.email, first_name, roles: body.roles.toString() })

		if (existing) {
			Object.assign(existing, body)
			await existing.save()
			return { subscriber: existing, isNewSubscription: false }
		}

		const newSubscriber = await EmailSubscriber.create(body)
		await mailerService.sendWelcomeEmail(newSubscriber.email)

		return { subscriber: newSubscriber, isNewSubscription: true }
	}
}

export const mailService = new MailService()
