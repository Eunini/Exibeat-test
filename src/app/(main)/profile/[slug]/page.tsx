import ProfilePage from '../components/ProfilePage'
import { notFound } from 'next/navigation'

export default async function Profile({ params }: { params: { slug: string } }) {
	const { slug } = params

	return <ProfilePage slug={slug} />
}
