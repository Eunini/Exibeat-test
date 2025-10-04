'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Route } from '@/utils/routes'
import useUserStore from '@/store/user'

export default function NotFoundPage() {
  const user = useUserStore(state => state.user)
  const redirectUrl = user?._id ? `${Route.PROFILE}` : Route.HOME

  return (
    <div className="flex flex-col items-center justify-center h-[95vh] text-center">
      <h2 className="text-[180px] font-medium">404</h2>
      <p className="text-xs font-medium">
        Oops! Looks like there is nothing here!
      </p>
      <Link href={redirectUrl} passHref>
        <Button variant="accent" className="mt-[37px]">
          Go home
        </Button>
      </Link>
    </div>
  )
}
