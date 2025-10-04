import Track, { ITrack, PrivacySetting, TrackStatus } from '@/lib/db/models/Track'
import mongoose from 'mongoose'

import { audioConversionService } from './audioConversionService'
import { СreateTrackDTO } from './dto/create-track.dto'
import { UpdateTrackDTO } from './dto/update-track.dto'

import { AbstractModelService } from '../abstractions/entity-level.abstration'
import { BadRequestException } from '../common/exeptions'
import { storageService } from '../common/services/storageService'

class TrackService extends AbstractModelService<ITrack> {
	constructor() {
		super(Track)
	}

	async upload(userId: string, body: СreateTrackDTO, submissionId?: string) {
		const track = await Track.create({
			...body,
			user: new mongoose.Types.ObjectId(userId),
			submission: submissionId ? new mongoose.Types.ObjectId(body.submissionId) : null,
		})

		// Convert to MP3 synchronously - wait for completion before returning
		console.log(
			`[TRACK_UPLOAD] Starting MP3 conversion for ${track._id}: ${body.extension} (${body.type})`
		)
		await this.convertToMp3Async(track._id.toString(), body.link, body.extension, body.type)

		return track
	}

	/**
	 * Convert track to MP3 asynchronously for optimized playback
	 */
	private async convertToMp3Async(
		trackId: string,
		originalKey: string,
		extension?: string,
		mimeType?: string
	): Promise<void> {
		try {
			console.log(
				`[MP3_CONVERSION] Processing track ${trackId} - ext: ${extension}, mime: ${mimeType}`
			)

			// Skip conversion if already MP3, but still set mp3Link for consistency
			if (audioConversionService.isAlreadyMp3(extension || '', mimeType)) {
				console.log(`[MP3_CONVERSION] Track ${trackId} is already MP3, setting mp3Link`)
				await Track.findByIdAndUpdate(trackId, { mp3Link: originalKey })
				return
			}

			console.log(`[MP3_CONVERSION] Converting ${trackId} from ${extension} to MP3`)
			const mp3Key = audioConversionService.generateMp3Key(originalKey)

			await audioConversionService.convertToMp3({
				inputKey: originalKey,
				outputKey: mp3Key,
			})

			console.log(`[MP3_CONVERSION] Conversion completed, verifying MP3 exists in S3...`)

			// CRITICAL: Verify MP3 actually exists in S3 before updating database
			try {
				const mp3Exists = await storageService.fileExists({
					BucketKey: 'privateCdn',
					Key: mp3Key,
				})

				if (!mp3Exists) {
					throw new Error('MP3 file not found in S3 after upload')
				}

				console.log(`[MP3_CONVERSION] ✅ Verified MP3 exists in S3, updating database`)
				await Track.findByIdAndUpdate(trackId, { mp3Link: mp3Key })
				console.log(`[MP3_CONVERSION] ✅ Completed conversion for ${trackId}`)
			} catch (verifyError) {
				console.error(
					`[MP3_CONVERSION] ❌ MP3 verification failed for ${trackId}:`,
					verifyError.message
				)
				throw new Error(`MP3 upload verification failed: ${verifyError.message}`)
			}
		} catch (error) {
			console.error(`[MP3_CONVERSION] Failed converting track ${trackId}:`, error.message)
			// Don't set mp3Link if conversion failed - original will be used
		}
	}

	async update(_id: string, userId: string, body: UpdateTrackDTO) {
		const track = await this.findOne({
			_id,
			user: { _id: userId },
		})
		if (!track) {
			throw new BadRequestException('Track not found')
		}
		Object.assign(track, body)
		return track.save()
	}

	async updateDownloadedBy(trackId: string, userId: string) {
		const user = await mongoose.model('User').findById(userId)
		const track = await this.findOne({ _id: trackId })
		if (!track) {
			throw new BadRequestException('Track not found')
		}
		if (!track.downloadedBy) {
			track.downloadedBy = []
		}
		if (!track.downloadedBy.includes(user._id)) {
			track.downloadedBy.push(user._id)
		}
		track.downlodedCount = (track.downlodedCount || 0) + 1
		return track.save()
	}

	async getUserTracks(userId: string) {
		return Track.find({
			user: new mongoose.Types.ObjectId(userId),
			status: { $ne: TrackStatus.DUPlICATE },
			isDeleted: { $ne: true },
		})
			.populate('user', 'name profilePicture djProfile producerProfile roles role activeRole')
			.sort({ createdAt: -1 })
	}

	async getUserTracksByIds(userId: string, trackIds: string[]) {
		return Track.find({
			_id: { $in: trackIds.map(id => new mongoose.Types.ObjectId(id)) },
			user: new mongoose.Types.ObjectId(userId),
			isDeleted: { $ne: true },
		}).populate('user', 'name profilePicture')
	}

	async softDelete(trackId: string, userId: string) {
		const track = await this.findOne({
			_id: trackId,
			user: { _id: userId },
		})
		if (!track) {
			throw new BadRequestException('Track not found')
		}
		track.isDeleted = true
		track.privacy = PrivacySetting.PRIVATE
		return track.save()
	}

	async batchSoftDelete(userId: string, trackIds: string[]) {
		const result = await Track.updateMany(
			{
				_id: { $in: trackIds.map(id => new mongoose.Types.ObjectId(id)) },
				user: new mongoose.Types.ObjectId(userId),
			},
			{ isDeleted: true, privacy: PrivacySetting.PRIVATE }
		)
		return result
	}

	async restoreTrack(trackId: string, userId: string, updateData?: Partial<ITrack>) {
		const track = await this.findOne({
			_id: trackId,
			user: { _id: userId },
			isDeleted: true, // Only restore soft-deleted tracks
		})

		if (!track) {
			throw new BadRequestException('Track not found or cannot be restored')
		}

		const updates = {
			isDeleted: false,
			privacy: PrivacySetting.PRIVATE, // Start as private, user can change later
			...updateData,
		}

		Object.assign(track, updates)
		return track.save()
	}
}

export const trackService = new TrackService()
