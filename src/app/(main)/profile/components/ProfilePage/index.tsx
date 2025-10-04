import { notFound } from 'next/navigation'
import { ProfileViewProvider } from '@/contexts/ProfileViewContext'
import { getMockUserById, CURRENT_USER } from '@/lib/mockData'
import ProfileInfo from './ProfileInfo'


export default async function Profile({ slug }: { slug?: string }) {
	const currentUserId = CURRENT_USER._id
	const searchUserId = slug || currentUserId

	// Get user from mock data
	const user = getMockUserById(searchUserId)
	if (!user) notFound()


	return (
		<ProfileViewProvider>
			<main className="flex flex-col items-center w-full h-full flex-1 mt-[64px]">
				<div className="fixed inset-0 -z-50 bg-black-light" />
				{/* Ensure ProfileInfo is rendered with mock data */}
				{/* @ts-expect-error Server component importing client component is allowed in app router */}
				<ProfileInfo user={user} slug={searchUserId} />
			</main>
		</ProfileViewProvider>
	)
}
