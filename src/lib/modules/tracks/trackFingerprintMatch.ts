import TrackFingerprintMatch from '@/lib/db/models/TrackFingerPrintMatch'
import { AbstractModelService } from '../abstractions/entity-level.abstration'
import { ITrackFingerprintMatch } from '@/lib/db/models/TrackFingerPrintMatch'

class TrackFingerprintMatchService extends AbstractModelService<ITrackFingerprintMatch> {
  constructor() {
    super(TrackFingerprintMatch)
  }
}

export const trackFingerprintMatchService = new TrackFingerprintMatchService()
