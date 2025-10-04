import React from 'react'

import { Skeleton } from '@/components/ui/skeleton'

const ProfileSkeleton = () => {
	return (
		<div className="w-full p-12 md:p-6 text-white relative flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 min-h-[225px]">
			<Skeleton className="h-[170px] w-[170px] mr-5" />
			<div className="space-y-4 flex-1 [&>div]:w-[250px] lg:[&>div]:w-[400px]">
				<Skeleton className="h-6" />
				<Skeleton className="h-10" />
				<Skeleton className="h-14" />
			</div>
			<div className="flex flex-col md:items-baseline h-full justify-between items-end">
				<Skeleton className="h-6 w-[140px] text-xs bottom-4 md:bottom-auto ml-auto" />
				<Skeleton className="h-[45px] w-[130px] mt-[61px]" />
				<div className="flex mt-[32px] gap-4 ml-auto mb-auto [&>div]:w-[30px] [&>div]:h-[12px]">
					<Skeleton />
					<Skeleton />
					<Skeleton />
				</div>
			</div>
		</div>
	)
}

export default ProfileSkeleton
