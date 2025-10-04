import ffmpeg from 'fluent-ffmpeg'
import { Readable } from 'stream'

import { storageService } from '../common/services/storageService'

export interface ConversionOptions {
	inputKey: string
	outputKey: string
	quality?: number // 0-9, lower is better quality
}

class AudioConversionService {
	/**
	 * Convert audio file to MP3 format for optimized playback
	 * @param options Conversion configuration
	 * @returns Promise<string> - The S3 key of the converted MP3 file
	 */
	async convertToMp3(options: ConversionOptions): Promise<string> {
		const { inputKey, outputKey } = options

		try {
			console.log(`[AUDIO_CONVERSION] Starting conversion: ${inputKey} -> ${outputKey}`)

			const s3Object = await storageService.send({
				BucketKey: 'privateCdn',
				Key: inputKey,
			})

			if (!s3Object.Body) {
				throw new Error('Failed to download original audio file')
			}

			// Create readable stream from S3 object
			const inputStream = s3Object.Body as Readable

			// Convert to MP3 and get buffer
			const mp3Buffer = await this.streamToMp3Buffer(inputStream)

			// Validate conversion result
			if (!mp3Buffer || mp3Buffer.length === 0) {
				throw new Error('MP3 conversion produced empty buffer')
			}

			// Upload converted MP3 to S3
			await storageService.upload({
				BucketKey: 'privateCdn',
				Key: outputKey,
				Body: mp3Buffer,
				ContentType: 'audio/mpeg',
			})

			// Double-check upload was successful by verifying file exists in S3
			const fileExists = await storageService.fileExists({
				BucketKey: 'privateCdn',
				Key: outputKey,
			})

			if (!fileExists) {
				console.error(`[AUDIO_CONVERSION] ❌ Upload verification failed: file not found in S3`)
				throw new Error(`MP3 upload failed verification: file not found in S3`)
			}

			console.log(`[AUDIO_CONVERSION] ✅ Successfully converted and uploaded: ${outputKey}`)

			return outputKey
		} catch (error) {
			console.error(`[AUDIO_CONVERSION] Failed for ${inputKey}:`, error.message)
			throw new Error(`Audio conversion failed: ${error.message}`)
		}
	}

	/**
	 * Convert input stream to MP3 buffer with aggressive compression
	 */
	private streamToMp3Buffer(inputStream: Readable): Promise<Buffer> {
		return new Promise((resolve, reject) => {
			const chunks: Buffer[] = []

			const command = ffmpeg(inputStream)
				.audioCodec('libmp3lame')
				.audioBitrate('320k') // High quality fixed bitrate
				.audioChannels(2) // Stereo
				.audioFrequency(44100) // Standard sample rate
				.format('mp3')
				.on('error', reject)
				.on('end', () => {
					const buffer = Buffer.concat(chunks)
					if (buffer.length === 0) {
						reject(new Error('Conversion produced empty buffer'))
					} else {
						resolve(buffer)
					}
				})

			// Write to buffer chunks
			const outputStream = command.pipe()
			outputStream.on('data', (chunk: Buffer) => chunks.push(chunk))
			outputStream.on('error', reject)
		})
	}

	/**
	 * Check if file is already MP3 format
	 */
	isAlreadyMp3(extension: string, mimeType?: string): boolean {
		const mp3Extensions = ['mp3', 'mpeg']
		const mp3MimeTypes = ['audio/mpeg', 'audio/mp3', 'audio/x-mpeg']

		const ext = extension?.toLowerCase()
		const mime = mimeType?.toLowerCase()

		return mp3Extensions.includes(ext) || (mime ? mp3MimeTypes.includes(mime) : false)
	}

	/**
	 * Generate MP3 key from original key
	 */
	generateMp3Key(originalKey: string): string {
		// Extract base path and generate MP3 version
		// e.g., "track/123" -> "track/123_mp3"
		// e.g., "anonymous/456" -> "anonymous/456_mp3"
		return `${originalKey}_mp3`
	}
}

export const audioConversionService = new AudioConversionService()
