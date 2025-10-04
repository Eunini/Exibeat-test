'use client'

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { IUser } from '@/models/user'
import GreenFrog from '@/sources/images/greenFrog.png'
import LogoTransparentIcon from '@/sources/images/icons/LogoTransparentIcon'
import useAppDialogsStore from '@/store/app-dialogs'
import { X } from 'lucide-react'
import Image from 'next/image'

import { PrivateAccessDialog } from './PrivateAccessDialog'

import Avatar from '../Avatar'
import CustomLoader from '../CustomLoader'
import { Progress } from '../Progress'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'

export const InfoDialog = () => {
	const dialog = useAppDialogsStore(state => state.infoDialog)
	const closeDialog = useAppDialogsStore(state => state.closeInfoDialog)

	return (
		<AlertDialog open={!!dialog}>
			<AlertDialogContent onClose={closeDialog} className="w-[336px]" hasCancelAction={false}>
				<AlertDialogHeader>
					<AlertDialogTitle>{dialog?.title || ''}</AlertDialogTitle>
					{dialog?.image && <Image src={GreenFrog} alt="green frog" className="mx-auto" />}
					{dialog?.description && <AlertDialogDescription>{dialog.description}</AlertDialogDescription>}
				</AlertDialogHeader>
			</AlertDialogContent>
		</AlertDialog>
	)
}

export const ConfirmDialog = () => {
	const dialog = useAppDialogsStore(state => state.confirmDialog)
	const closeDialog = useAppDialogsStore(state => state.closeConfirmDialog)

	const handleConfirm = () => {
		dialog?.onConfirm()

		closeDialog()
	}

	const handleClose = () => {
		dialog?.onClose?.()

		closeDialog()
	}

	return (
		<AlertDialog open={!!dialog}>
			<AlertDialogContent
				onClose={handleClose}
				hasCancelAction={dialog?.hasCancelAction}
				className="w-[336px]"
			>
				<AlertDialogHeader>
					<AlertDialogTitle>{dialog?.title || 'Are you sur?'}</AlertDialogTitle>
					{!!dialog?.description && (
						<AlertDialogDescription>{dialog?.description}</AlertDialogDescription>
					)}
				</AlertDialogHeader>
				<AlertDialogFooter>
					{!!dialog?.onConfirm ? (
						<AlertDialogAction onClick={handleConfirm}>{dialog?.confirmText || 'Ok'}</AlertDialogAction>
					) : (
						dialog?.actions?.map(({ text, action }, key) => (
							<AlertDialogAction onClick={action} key={key}>
								{text}
							</AlertDialogAction>
						))
					)}
					{!!dialog?.cancelText && (
						<AlertDialogCancel onClick={handleClose}>{dialog.cancelText}</AlertDialogCancel>
					)}
					{!!dialog?.onDontAskAgain && (
						<div className="flex items-center space-x-2">
							<Checkbox id="ask" onCheckedChange={dialog.onDontAskAgain} />
							<label
								htmlFor="ask"
								className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
							>
								Don`t ask again
							</label>
						</div>
					)}
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}

export const ProgressDialog = () => {
	const dialog = useAppDialogsStore(state => state.progressDialog)
	const closeDialog = useAppDialogsStore(state => state.closeProgressDialog)

	const handleOpenChange = () => {
		closeDialog()
	}
	return (
		<Dialog open={!!dialog} onOpenChange={handleOpenChange}>
			<DialogContent
				className="flex flex-col justify-center font-sans text-center w-[336px]"
				hasCancelAction={false}
			>
				<DialogHeader className="mx-auto">
					<DialogTitle>{dialog?.title || 'LOADING...'}</DialogTitle>
				</DialogHeader>
				{Progress(!!dialog, 0)}
			</DialogContent>
		</Dialog>
	)
}

export const LoadingDialog = () => {
	const dialog = useAppDialogsStore(state => state.loadingDialog)
	const closeDialog = useAppDialogsStore(state => state.closeLoadingDialog)

	const handleOpenChange = () => {
		closeDialog()
	}

	return (
		<Dialog open={!!dialog} onOpenChange={handleOpenChange}>
			<DialogContent
				className="flex flex-col justify-center font-sans text-center w-[280px]"
				hasCancelAction={false}
			>
				<DialogHeader className="sr-only">
					<DialogTitle>{dialog?.title || 'Loading'}</DialogTitle>
				</DialogHeader>
				<div className="flex justify-center">
					<CustomLoader width={60} height={60} speed={1} />
				</div>
			</DialogContent>
		</Dialog>
	)
}

export const AuthDialog = () => {
	const dialog = useAppDialogsStore(state => state.authDialog)
	const closeDialog = useAppDialogsStore(state => state.closeAuthDialog)

	const handleOpenChange = () => {
		closeDialog()
	}


	if (!dialog) return null

	return (
		<Dialog open={!!dialog} onOpenChange={handleOpenChange}>
			<DialogContent
				className="flex flex-col justify-center font-sans text-center w-[336px] p-6"
				hasCancelAction={false}
			>
				<button
					onClick={closeDialog}
					aria-label="Close"
					className="absolute top-3 right-3 hover:text-gray-600"
				>
					<X className="h-5 w-5 cursor-pointer" />
				</button>

				<DialogHeader className="space-y-5">
					<LogoTransparentIcon className="mx-auto" />
					<DialogTitle>{dialog.title || 'JOIN EXIBEAT'}</DialogTitle>
				</DialogHeader>
				<p className="text-sm font-normal mb-4">
					{dialog.description || 'Log in or sign up for free to send '}
				</p>

			</DialogContent>
		</Dialog>
	)
}

type IFolowItem = IUser & {
	isCurrentUser: boolean
	onFollow: () => void
}

const FollowingItem = ({ profilePicture, name, isCurrentUser, onFollow }: IFolowItem) => {
	return (
		<li>
			<Avatar src={profilePicture} />
			<span>{name}</span>
			{isCurrentUser && <Button onClick={onFollow}>Follow</Button>}
		</li>
	)
}

const FollowingDialog = () => {
	const dialog = useAppDialogsStore(state => state.followingDialog)
	const closeDialog = useAppDialogsStore(state => state.closeFollowingDialog)

	const handleOpenChange = () => {
		closeDialog()
	}

	return (
		<Dialog open={!!dialog} onOpenChange={handleOpenChange}>
			<DialogContent className="flex flex-col justify-center font-sans text-center w-[456px]">
				<Tabs
					defaultValue={dialog?.activeTab}
					className="w-full h-[272px] gap-6"
					onValueChange={value => dialog?.onTabChange(value as 'followers' | 'following')}
				>
					<TabsList className="flex justify-center">
						<TabsTrigger value="followers" className="px-4 py-2 uppercase">
							{`followers(${dialog?.followersCount || 0})`}
						</TabsTrigger>
						<TabsTrigger value="following" className="px-4 py-2 uppercase">
							{`following(${dialog?.followingCount || 0})`}
						</TabsTrigger>
					</TabsList>
					<TabsContent value="followers">
						{dialog?.list?.length ? (
							dialog?.list.map((item, index) => (
								<FollowingItem
									key={index}
									isCurrentUser={dialog?.isCurrentUser}
									onFollow={() => dialog.onFollow(item._id)}
									{...item}
								/>
							))
						) : (
							<p className="text-sm text-muted-foreground text-center">No followers yet</p>
						)}
					</TabsContent>
					<TabsContent value="following">
						{dialog?.list.length ? (
							dialog?.list.map((item, index) => (
								<FollowingItem
									key={index}
									isCurrentUser={dialog?.isCurrentUser}
									onFollow={() => dialog.onFollow(item._id)}
									{...item}
								/>
							))
						) : (
							<p className="text-sm text-muted-foreground text-center">No following yet</p>
						)}
					</TabsContent>
				</Tabs>
			</DialogContent>
		</Dialog>
	)
}

export const PrivateAccessDialogComponent = () => {
	const dialog = useAppDialogsStore(state => state.privateAccessDialog)
	const closeDialog = useAppDialogsStore(state => state.closePrivateAccessDialog)

	return (
		<PrivateAccessDialog
			isOpen={!!dialog}
			onClose={closeDialog}
			artistName={dialog?.artistName}
			artistId={dialog?.artistId}
		/>
	)
}

export const CustomConfirmDialog = () => {
	const dialog = useAppDialogsStore(state => state.customConfirmDialog)
	const closeDialog = useAppDialogsStore(state => state.closeCustomConfirmDialog)

	const handleConfirm = () => {
		dialog?.onConfirm?.()
		closeDialog()
	}

	const handleCancel = () => {
		dialog?.onCancel?.()
		closeDialog()
	}

	return (
		<AlertDialog open={!!dialog} onOpenChange={closeDialog}>
			<AlertDialogContent
				onClose={handleCancel}
				className="w-[316px] h-[216px]"
				hasCancelAction={false}
			>
				<button
					aria-label="Close"
					className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
					onClick={closeDialog}
				>
					<X size={20} />
				</button>

				<AlertDialogHeader>
					<AlertDialogTitle className="font-medium">{dialog?.title}</AlertDialogTitle>
					{dialog?.description && (
						<AlertDialogDescription className="font-semibold">
							{dialog.description}
						</AlertDialogDescription>
					)}
				</AlertDialogHeader>

				<div className="flex flex-col items-center mt-2">
					<div className="flex gap-2">
						{dialog?.cancelText && (
							<Button variant="accent" onClick={handleCancel} className="w-[120px]">
								{dialog.cancelText}
							</Button>
						)}
						<Button variant="accent" onClick={handleConfirm} className="w-[120px]">
							{dialog?.confirmText}
						</Button>
					</div>

					{dialog?.onDontAskAgain && (
						<div className="mt-5 flex items-center mr-5">
							<Checkbox id="dont-ask-again" onCheckedChange={dialog.onDontAskAgain} />
							<label htmlFor="dont-ask-again" className="ml-2 text-[14px] font-light">
								{dialog?.dontAskLabel || 'Don’t ask again for this request'}
							</label>
						</div>
					)}
				</div>
			</AlertDialogContent>
		</AlertDialog>
	)
}

export const SuccessDialog = () => {
	const dialog = useAppDialogsStore(state => state.successDialog)
	const closeDialog = useAppDialogsStore(state => state.closeSuccessDialog)

	const handleConfirm = () => {
		dialog?.onConfirm?.()
		closeDialog()
	}

	return (
		<AlertDialog open={!!dialog} onOpenChange={closeDialog}>
			<AlertDialogContent className="w-[316px] h-[320px]" hasCancelAction={false}>
				<button
					aria-label="Close"
					className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
					onClick={closeDialog}
				>
					<X size={20} />
				</button>

				<AlertDialogHeader>
					<AlertDialogTitle className="text-center font-medium">SUBMISSION(S) DECLINED</AlertDialogTitle>
					<div className="mt-4 text-sm">
						<p className="font-bold">An automatic message has been send:</p>
						<p className="italic font-light">
							&ldquo;Thank you for your submission and your work. Unfortunately, this one isn&apos;t the
							right fit this time. Wishing you success&rdquo;
						</p>
					</div>
				</AlertDialogHeader>

				<div className="mt-2 flex flex-col items-start w-full">
					<Button variant="accent" onClick={handleConfirm} className="w-full">
						Ok, got it
					</Button>

					<div className="mt-6 flex items-center font-light">
						<Checkbox
							id="dont-show-again"
							onCheckedChange={checked => {
								dialog?.onDontShowAgain?.(checked)
							}}
						/>
						<label htmlFor="dont-show-again" className="ml-2 text-[14px] font-light">
							Don&apos;t ask again for this request
						</label>
					</div>
				</div>
			</AlertDialogContent>
		</AlertDialog>
	)
}

export const DeleteDialog = () => {
	const dialog = useAppDialogsStore(state => state.deleteDialog)
	const closeDialog = useAppDialogsStore(state => state.closeDeleteDialog)

	const handleConfirm = () => {
		dialog?.onConfirm?.()
		closeDialog()
	}

	return (
		<AlertDialog open={!!dialog}>
			<AlertDialogContent
				className="w-[336px] p-6 max-h-[216px] overflow-auto"
				onClose={closeDialog}
				hasCancelAction={false}
			>
				<AlertDialogHeader>
					<AlertDialogTitle className="text-center uppercase font-medium">
						{dialog?.title ?? 'DELETE?'}
					</AlertDialogTitle>

					{dialog?.body ? (
						<div className="mt-3.5 mb-1 text-[14px] text-center font-light">{dialog.body}</div>
					) : null}
				</AlertDialogHeader>

				<AlertDialogFooter className="flex flex-row justify-center gap-2">
					<Button variant="accent" onClick={closeDialog} className="w-[120px]">
						Cancel
					</Button>
					<Button variant="accent" onClick={handleConfirm} className="w-[120px]">
						Yes, delete
					</Button>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}

export const OnboardingCompleteDialog = () => {
	const dialog = useAppDialogsStore(state => state.onboardingCompleteDialog)
	const closeDialog = useAppDialogsStore(state => state.closeOnboardingCompleteDialog)

	const handleGoToProfile = () => {
		dialog?.onGoToProfile?.()
		closeDialog()
	}

	const handleClose = () => {
		dialog?.onClose?.()
		closeDialog()
	}

	return (
		<AlertDialog open={!!dialog} onOpenChange={handleClose}>
			<AlertDialogContent style={{ width: '400px' }} onClose={handleClose} className="max-w-[90vw]" hasCancelAction={false}>
				<AlertDialogHeader>
					<AlertDialogTitle className="text-2xl font-semibold text-center mb-4">
						WHAT IS NEXT?
					</AlertDialogTitle>
				</AlertDialogHeader>

				<div className=" text-md leading-6 gap-0 space-y-2">
					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							Our beta launches in few weeks with more DJs and producers - <span className="font-semibold">more ways to connect and share music.</span>
						</p>
					</div>

					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							As a <span className="font-semibold">founding producer</span>, you&apos;ll be able to invite others once the beta is live.
						</p>
					</div>

					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							For now, explore artists on Exibeat and finish setting up your profile.
						</p>
					</div>

					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							<span className="font-semibold">Coming soon: </span> feed with DJ track requests and payments to earn from unreleased music.
						</p>
					</div>

					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							Questions? Reach us at{' '}
							<a href="mailto:contact@exibeat.co" className="hover:underline">
								contact@exibeat.co
							</a>
							.
						</p>
					</div>

					<div className="flex items-start space-x-3">
						<div className="w-1 h-1 bg-black rounded-full mt-3 flex-shrink-0" />
						<p>
							Have fun - we&apos;re excited to help you grow your career!
						</p>
					</div>
				</div>

				<div className="mt-4">
					<Button
						onClick={handleGoToProfile}
						className="w-full rounded-0"
						variant="accent"
					>
						Go to my profile
					</Button>
				</div>
			</AlertDialogContent>
		</AlertDialog>
	)
}

const Dialogs = () => {
	return (
		<>
			<InfoDialog />
			<ConfirmDialog />
			<ProgressDialog />
			<LoadingDialog />
			<AuthDialog />
			<FollowingDialog />
			<CustomConfirmDialog />
			<SuccessDialog />
			<DeleteDialog />
		</>
	)
}

export default Dialogs
