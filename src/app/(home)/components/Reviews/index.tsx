'use client'

import React from 'react'

import { CarouselItem } from '@/components/ui/carousel'
import {
	DJSPIT,
	KrisBaha,
	Lokier,
	MiaKoden,
	NVST,
	Premis,
	ReneWise,
	VNTM,
} from '@/sources/images/reviews'
import Image from 'next/image'

// const REVIEWS_ITEMS = {
// 	role: 'Producer',
// 	review:
// 		'"The most frustrating part is too many inboxes, DMs, promos. I end up missing a lot just because I can’t keep up.”',
// 	image: '',
// 	name: 'Mia Koden',
// 	createdAt: '2023-06-16T16:41:10.100+00:00',
// }

const reviews = [KrisBaha, NVST, Premis, Lokier, ReneWise, MiaKoden, VNTM, DJSPIT]

const Reviews = () => {
	// const { role, review, image, name, createdAt } = REVIEWS_ITEMS

	return (
		<div className="w-full">
			{reviews.map((image, index) => (
				<CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/3 xl:basis-1/4">
					{/* <Card className="border rounded-sm">
							<CardContent className="flex flex-col items-start">
								<p className="text-sm text-black mb-4">{review} </p>
								<div className="flex items-center gap-4">
									<Avatar src={image} alt={name} className="rounded-full" />
									<div>
										<p className="font-medium text-black text-sm">
											{name} <span className="text-sm">({role})</span>
										</p>
										<p className="text-sm text-neutral-600">{format(createdAt, 'dd.MM.yy')}</p>
									</div>
								</div>
							</CardContent>
						</Card> */}
					<Image src={image} alt="review" className="border rounded-[4px] shadow" />
				</CarouselItem>
			))}
		</div>
	)
}

export default Reviews
