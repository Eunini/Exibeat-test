'use client'

import { Route } from '@/utils/routes'
import { useRouter } from 'next/navigation'

import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'

interface PrivateAccessDialogProps {
    isOpen: boolean
    onClose: () => void
    artistName?: string
    artistId?: string
}

export const PrivateAccessDialog = ({
    isOpen,
    onClose,
    artistName = 'this artist',
    artistId
}: PrivateAccessDialogProps) => {
    const router = useRouter()

    const handleGoToProfile = () => {
        onClose()
        if (artistId && artistId !== 'unknown') {
            router.push(`${Route.PROFILE}/${artistId}`)
        } else {
            router.push(Route.PROFILE)
        }
    }

    const ownerNameText = artistName && artistName !== 'Unknown Artist' ? artistName : 'the artist or producers who have access to it'


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
	        <DialogContent
				className="w-[400px] max-w-[90vw]"
				hasCancelAction={false}
				onInteractOutside={e => e.preventDefault()}
				onEscapeKeyDown={e => e.preventDefault()}
			> 
                <DialogHeader>
                    <DialogTitle className="text-center text-lg font-semibold">
                        Private Content
                    </DialogTitle>
                </DialogHeader>

                <div className="py-4 text-center">
                    <p className="text-sm text-gray-600 mb-4">
                        You can&#39;t access this private page.
                        Only {ownerNameText} can view their private track requests or inbox.
                    </p>
                </div>

                <DialogFooter className="flex justify-center space-x-3">
                    {/* <Button
                        variant="outline"
                        onClick={onClose}
                        className="px-6"
                    >
                        Cancel
                    </Button> */}
                    <Button
                        onClick={handleGoToProfile}
                        className="px-6 bg-black text-white focus-visible:ring-0"
                    >
                        Go to artist profile
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
