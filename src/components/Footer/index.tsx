import LogoFooter from '@/sources/images/icons/LogoFooter'
import { Route } from '@/utils/routes'
import Link from 'next/link'

export default function Footer() {
	return (
		<footer className="w-full px-6 py-3 bg-black text-white pb-[87px] md:pb-3">
			<div className="max-w-[1400px] w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-y-6 text-center md:text-left">
				<div className="flex flex-col items-center md:items-start">
					<Link href={Route.HOME}>
						<LogoFooter width={70} height={40} />
					</Link>
					<span className="text-xs font-normal">Copyright &copy; 2025</span>
				</div>
				<div className="justify-between flex flex-col sm:flex-row flex-wrap items-center md:items-start gap-y-9 gap-x-10 md:gap-x-25">
					<div className="flex flex-col items-center md:items-end gap-1">
						<span className="text-xs font-normal uppercase">Follow us</span>
						<div className="flex gap-2">
							<Link
								className="text-xs font-medium underline"
								href="https://www.instagram.com/exibeat_music/"
								target="_blank"
							>
								Instagram
							</Link>
							<Link
								className="text-xs font-medium underline"
								href="https://www.linkedin.com/company/102579224/"
								target="_blank"
							>
								LinkedIn
							</Link>
						</div>
					</div>
					<div className="flex flex-col items-center md:items-end gap-1">
						<span className="text-xs font-normal uppercase">Legal</span>
						<Link className="text-xs font-medium underline" href={Route.TERMS_AND_CONDITIONS} target="_blank">
							Terms and conditions
						</Link>
					</div>
					<div className="flex flex-col items-center md:items-end gap-1">
						<span className="text-xs font-normal uppercase">Contact Us</span>
						<a href="mailto:contact@exibeat.co" className="text-xs font-normal underline">
							contact@exibeat.co
						</a>
					</div>
				</div>
			</div>
		</footer>
	)
}
