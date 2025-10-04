import { ReactNode } from 'react'

import { CheckedState } from '@/components/ui/checkbox'
import { IUser } from '@/models/user'
import type {} from '@redux-devtools/extension'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface InfoDialog {
	title: string
	description?: string | React.JSX.Element
	image?: boolean
}

interface DeleteDialog {
	id: string
	onConfirm: () => void
	title?: string
	body?: string | React.JSX.Element
}

export interface ConfirmDialog {
	title?: string
	description?: string | React.JSX.Element
	confirmText?: string
	cancelText?: string
	hasCancelAction?: boolean
	actions?: { text: string; action(): void }[]
	onConfirm(): void
	onClose?(): void
	onDontAskAgain?(checked: CheckedState): void
}

interface SuccessDialog {
	onConfirm?(): void
	onDontShowAgain?(checked: CheckedState): void
}

interface OnboardingCompleteDialog {
	onGoToProfile?(): void
	onClose?(): void
}

interface ProgressDialog {
	title: string
	timestamp?: number
}

interface LoadingDialog {
	title: string
	timestamp?: number
}

interface TrackLibraryDialog {
	maxSelectable?: number
	onSelectTracks: (trackIds: string[]) => void
	selectedTracks?: string[]
	clearSelectedTracks?: () => void
	onClose?: () => void
}

export interface AuthDialog {
	title?: string
	description?: string
	callbackUrl?: string
	signupRoute?: string
	loginRoute?: string
}

interface CustomConfirmDialog {
	title?: string | ReactNode
	description?: string | React.JSX.Element
	confirmText?: string
	cancelText?: string
	onConfirm?(): void
	onCancel?(): void
	onDontAskAgain?(checked: CheckedState): void
	dontAskLabel?: string
}

interface FollowingDialog {
	followingCount: number
	followersCount: number
	isCurrentUser: boolean
	activeTab: 'followers' | 'following'
	list: IUser[]
	onFollow(id: string): void
	onTabChange(tab: 'followers' | 'following'): void
}

interface PrivateAccessDialog {
	artistName?: string
	artistId?: string
}
interface SubmitToDialogState {
	trackIds: string[]
}

interface DialogsStore {
	progressDialog?: ProgressDialog
	loadingDialog?: LoadingDialog
	confirmDialog?: ConfirmDialog
	infoDialog?: InfoDialog
	trackLibraryDialog?: TrackLibraryDialog
	authDialog?: AuthDialog
	followingDialog?: FollowingDialog
	privateAccessDialog?: PrivateAccessDialog
	submitToDialog?: SubmitToDialogState
	setInfoDialog(dialog: InfoDialog): void
	closeInfoDialog(): void
	setConfirmDialog(dialog: ConfirmDialog): void
	closeConfirmDialog(): void
	setProgressDialog(dialog: ProgressDialog): void
	closeProgressDialog(): void
	setTrackLibraryDialog(dialog: TrackLibraryDialog): void
	setLoadingDialog(dialog: LoadingDialog): void
	closeLoadingDialog(): void
	closeTrackLibraryDialog(): void
	clearSelectedTracks(): void
	setSelectedTracks(tracks: string[]): void
	setAuthDialog(dialog: AuthDialog): void
	closeAuthDialog(): void
	setFollowingDialog(dialog: FollowingDialog): void
	closeFollowingDialog(): void
	setPrivateAccessDialog(dialog: PrivateAccessDialog): void
	closePrivateAccessDialog(): void
	setSubmitToDialog(dialog: SubmitToDialogState): void
	closeSubmitToDialog(): void
	closeDialogs(): void

	successDialog?: SuccessDialog
	setSuccessDialog(dialog: SuccessDialog): void
	closeSuccessDialog(): void

	onboardingCompleteDialog?: OnboardingCompleteDialog
	setOnboardingCompleteDialog(dialog: OnboardingCompleteDialog): void
	closeOnboardingCompleteDialog(): void

	customConfirmDialog?: CustomConfirmDialog
	setCustomConfirmDialog(dialog: CustomConfirmDialog): void
	closeCustomConfirmDialog(): void

	skippedConfirmations: Set<string>
	setSkippedConfirmations: (ids: Set<string>) => void

	deleteDialog?: DeleteDialog
	setDeleteDialog(dialog: DeleteDialog | undefined): void
	closeDeleteDialog(): void
}

const useAppDialogsStore = create<DialogsStore>()(
	devtools(set => ({
		skippedConfirmations: new Set(),
		setSkippedConfirmations: ids => set({ skippedConfirmations: ids }),

		setSuccessDialog: dialog => set(state => ({ ...state, successDialog: dialog })),
		closeSuccessDialog: () => set(state => ({ ...state, successDialog: undefined })),

		setOnboardingCompleteDialog: dialog =>
			set(state => ({ ...state, onboardingCompleteDialog: dialog })),
		closeOnboardingCompleteDialog: () =>
			set(state => ({ ...state, onboardingCompleteDialog: undefined })),

		setCustomConfirmDialog: dialog => set(state => ({ ...state, customConfirmDialog: dialog })),
		closeCustomConfirmDialog: () => set(state => ({ ...state, customConfirmDialog: undefined })),

		setInfoDialog: dialog => set(state => ({ ...state, infoDialog: dialog })),
		closeInfoDialog: () => set(state => ({ ...state, infoDialog: undefined })),
		setConfirmDialog: dialog => set(state => ({ ...state, confirmDialog: dialog })),
		closeConfirmDialog: () => set(state => ({ ...state, confirmDialog: undefined })),
		setProgressDialog: dialog => set(state => ({ ...state, progressDialog: dialog })),
		closeProgressDialog: () => set(state => ({ ...state, progressDialog: undefined })),
		setLoadingDialog: dialog => set(state => ({ ...state, loadingDialog: dialog })),

		setDeleteDialog: dialog => set(state => ({ ...state, deleteDialog: dialog })),
		closeDeleteDialog: () => set(state => ({ ...state, deleteDialog: undefined })),

		closeLoadingDialog: () => set(state => ({ ...state, loadingDialog: undefined })),
		setTrackLibraryDialog: dialog =>
			set(state => ({
				...state,
				trackLibraryDialog: {
					...dialog,
					selectedTracks: dialog.selectedTracks || [],
				},
			})),
		closeTrackLibraryDialog: () => set(state => ({ ...state, trackLibraryDialog: undefined })),
		setAuthDialog: dialog => set(state => ({ ...state, authDialog: dialog })),
		closeAuthDialog: () => set(state => ({ ...state, authDialog: undefined })),
		clearSelectedTracks: () =>
			set(state => ({
				...state,
				trackLibraryDialog: state.trackLibraryDialog
					? {
							...state.trackLibraryDialog,
							selectedTracks: [],
						}
					: undefined,
			})),
		setSelectedTracks: tracks =>
			set(state => ({
				...state,
				trackLibraryDialog: state.trackLibraryDialog
					? {
							...state.trackLibraryDialog,
							selectedTracks: tracks,
						}
					: undefined,
			})),
		setFollowingDialog: dialog => set(state => ({ ...state, followingDialog: dialog })),
		closeFollowingDialog: () => set(state => ({ ...state, followingDialog: undefined })),
		setPrivateAccessDialog: dialog => set(state => ({ ...state, privateAccessDialog: dialog })),
		closePrivateAccessDialog: () => set(state => ({ ...state, privateAccessDialog: undefined })),
		setSubmitToDialog: dialog => set(state => ({ ...state, submitToDialog: dialog })),
		closeSubmitToDialog: () => set(state => ({ ...state, submitToDialog: undefined })),
		closeDialogs: () => set({}),
	}))
)

export default useAppDialogsStore
