import BackButton from '@/components/BackButton'

export default async function TermsAndConditions() {
	return (
		<main className="relative flex items-center w-full min-h-screen overflow-hidden">
			<div className="flex gap-3 mx-15 relative z-10 w-full max-w-[1300px] bg-white/90 backdrop-blur-sm px-6 py-12 my-12">
				<BackButton />
				<div className="text-sm [&>h3]:text-lg">
					<h1 className="font-semibold text-2xl mb-3">
						<strong>Exibeat &ndash; Terms &amp; Conditions</strong>
					</h1>
					<p>
						<strong>Effective Date:</strong>
						<span className="font-normal"> September 2025</span>
						<span className="font-normal">
							<br />
						</span>
						<strong>Contact:</strong>
						<span className="font-normal"> contact@exibeat.co</span>
					</p>
					<div className="h-[1px] w-full my-6 bg-black" />
					<h3>
						<strong>1. Purpose of this Page</strong>
					</h3>
					<p>
						<span className="font-normal">This website and platform are operated by Exibeat to:</span>
						<span className="font-normal">
							<br />
						</span>
						<span className="font-normal">
							- Introduce our vision and collect contact details from users wishing to receive early access
							updates
						</span>
						<span className="font-normal">
							<br />
						</span>
						<span className="font-normal">
							- Provide DJs and Producers with tools for track exchange, discovery, and collaboration
						</span>
					</p>
					<p>
						<span className="font-normal">
							Users can create accounts, upload music tracks, submit them to DJ track requests, and DJs can
							download tracks for performance use. Users may also purchase or sell tracks via Exibeat’s
							payment system.
						</span>
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>2. Eligibility</strong>
					</h3>
					<p>
						<span className="font-normal">By using Exibeat, you confirm that:</span>
					</p>
					<ul className="[&>li]:font-normal [&>li]:list-disc [&>li]:ml-6 space-y-2">
						<li>You are at least 18 years old or the legal age in your country</li>
						<li>You are voluntarily providing your own contact information</li>
						<li>You have the legal right to upload and share the music files you submit</li>
					</ul>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>3. Privacy Policy – Data We Collect</strong>
					</h3>
					<p>
						<span className="font-normal">We collect and store:</span>
					</p>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>Email address (required)</li>
						<li>Optional context (such as your name or artist role)</li>
						<li>Account registration data (DJ/Producer profile details)</li>
						<li>Uploaded track files and related metadata like BPM</li>
						<li>
							Payment details (such as billing address, transaction records, and payout information)
							securely processed by third-party payment providers. We do not store or process any credit
							card information on our servers
						</li>
						<li>
							Technical information (such as IP address, device/browser type, and usage logs) collected by
							us or trusted third parties for security, fraud prevention, and to ensure proper
							functionality of the service.
						</li>
					</ul>

					<p className="mt-2">
						<span className="font-normal">
							All payments are handled via GDPR-compliant payment processors (Stripe).
						</span>
					</p>
					<p className="mt-2">
						<span className="font-normal">
							For further details about how we collect, process, and protect your personal data, please see
							our Privacy Policy.
						</span>
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>4. Purpose and Legal Basis</strong>
					</h3>
					<p>
						<span className="font-normal">We process your data to:</span>
					</p>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>Share updates about Exibeat’s development and early access opportunities</li>
						<li>Understand general interest (aggregated)</li>
						<li>
							Operate the platform’s services including track uploads, downloads, and user interactions
						</li>
						<li>Enable financial transactions including track purchases</li>
					</ul>
					<p>
						<span className="font-normal">The legal basis is your </span>
						<strong>explicit consent</strong>
						<span className="font-normal">
							{' '}
							and service contract fulfilment in accordance with Article 6(1)(a)(b) GDPR.
						</span>
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>5. Creating an account</strong>
					</h3>
					<p>
						<span className="font-normal">When registering as a DJ or Producer:</span>
					</p>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>You must provide accurate and up-to-date information.</li>
						<li>
							You are responsible for maintaining the confidentiality of your login credentials. Please
							contact Exibeat immediately if you suspect unauthorized use of your account.
						</li>
						<li>
							You agree not to use Exibeat for unlawful, infringing, abusive, or harmful purposes,
							including harassment, fraud, or distribution of malicious content.
						</li>
						<li>
							For payment-related features, you may be required to provide accurate banking or payout
							details. Failure to do so may result in delayed or failed payments.
						</li>
						<li>
							Exibeat reserves the right to suspend or terminate accounts at its sole discretion if these
							obligations are breached.
						</li>
					</ul>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>6. Uploading tracks (Producer users)</strong>
					</h3>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>You keep full ownership of your tracks.</li>
						<li>
							By uploading, you grant Exibeat a non-exclusive, royalty-free license to store, stream, and
							make your tracks available for DJs on the platform, valid while the track is available on
							Exibeat.
						</li>
						<li>
							DJs you submit to may stream, download, and use tracks for personal listening, evaluation,
							and DJ performance. Redistribution or resale outside Exibeat is not allowed.
						</li>
						<li>
							You confirm that uploads do not infringe third-party rights. You agree to indemnify and hold
							Exibeat harmless from any claims, damages, or expenses arising from content you upload that
							infringes third-party rights.
						</li>
						<li>
							If you choose to sell tracks, you authorize Exibeat to process payments on your behalf and
							remit payouts according to our revenue-sharing model (currently 80% Producer / 20% Exibeat,
							unless otherwise stated).
						</li>
					</ul>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>7. Downloading tracks (DJ users)</strong>
					</h3>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>
							You may download tracks submitted to you for evaluation, performance, and personal use.
						</li>
						<li>Downloads may be free or paid, depending on the Producer’s choice.</li>
						<li>
							Downloads are for personal DJ use only (including public performance). Redistribution,
							resale, or making tracks available to others is prohibited.
						</li>
						<li>
							If you purchased or downloaded a track, it remains in your personal library even if the
							Producer later removes it from Exibeat.
						</li>
					</ul>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>8. Intellectual property</strong>
					</h3>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>Exibeat does not claim ownership of your uploaded tracks</li>
						<li>
							You grant Exibeat the necessary rights to store, display, and facilitate downloads of your
							content within the platform
						</li>
						<li>Users must not upload copyrighted works they do not own or have rights to distribute</li>
						<li>
							For paid content, you warrant that you own the rights to sell such works or have obtained all
							necessary licenses from rights holders.
						</li>
					</ul>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>9. Communication</strong>
					</h3>
					<p>
						<span className="font-normal">
							By registering an account, you agree that Exibeat may send you:
						</span>
					</p>

					<p className="font-normal mt-2">
						Service communications (mandatory): account notices, payment confirmations, security alerts,
						and other essential information needed to use the platform. You cannot opt out of these.
					</p>

					<p className="font-normal mt-2">
						Optional updates (marketing): product news, early access invites, feature updates, or
						promotional content. You may opt out of these at any time by clicking “unsubscribe” in the
						email or contacting us at{' '}
						<a href="mailto:contact@exibeat.co" className="font-semibold">
							contact@exibeat.co
						</a>
						.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>10. Third-Party Services</strong>
					</h3>
					<p>
						<span className="font-normal">
							We may use secure third-party providers for hosting, email delivery, and platform
							functionality. These providers operate under GDPR-compliant agreements and do not use your
							data for their own purposes.
						</span>
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>11. Cookies Policy - Cookies and Tracking</strong>
					</h3>
					<p className="font-normal">
						Exibeat uses cookies and similar technologies to operate, secure, and improve the platform.
					</p>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>
							Essential cookies (always active): required for secure and proper functioning (e.g. login
							sessions, payments, fraud prevention).
						</li>
						<li>
							Analytics &amp; performance cookies (consent required): help us understand usage and improve
							features.
						</li>
						<li>
							Marketing &amp; tracking cookies (consent required): may be set by us or trusted third
							parties to measure campaigns and provide relevant content.
						</li>
					</ul>
					<p className="font-normal mt-2">
						On your first visit, you will see a cookie banner powered by Silktide Consent Manager, where
						you can accept, reject, or manage preferences. Some cookies are set by third-party providers
						(such as analytics or payment services).
					</p>
					<p className="font-normal mt-2">
						Session cookies expire when you close your browser. Persistent cookies remain for a limited
						time unless deleted. You may change your cookie settings at any time via the dedicated cookie
						button display on the corner-left.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>12. Privacy Policy - Your Data Rights</strong>
					</h3>
					<p className="font-normal">As a user, you have the following rights under GDPR:</p>
					<ul className="list-disc [&>li]:ml-11 space-y-3 my-2">
						<li>Access &amp; Copy – request a copy of the personal data you provided.</li>
						<li>
							Correction &amp; Deletion – request correction of inaccurate data or deletion where legally
							possible.
						</li>
						<li>
							Restriction &amp; Portability – request that processing is limited, or receive your data in a
							portable format.
						</li>
						<li>
							Withdraw Consent – withdraw your consent at any time, without affecting prior lawful use.
						</li>
					</ul>
					<p className="font-normal mt-2">
						To exercise these rights, contact us at{' '}
						<a href="mailto:contact@exibeat.co" className="font-semibold">
							contact@exibeat.co
						</a>
						. You also have the right to lodge a complaint with your local data protection authority.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>13. Privacy Policy - Data Security and Retention</strong>
					</h3>
					<p className="font-normal">
						We host data in the EU and apply industry-standard encryption and access controls to protect
						your personal data against loss, misuse, and unauthorized access, in line with GDPR
						requirements.
					</p>
					<p className="font-normal mt-2">
						Your data is retained: until you request deletion, or as long as necessary to provide the
						service and support. Payment and transaction records may be retained for up to 10 years in
						compliance with tax and accounting laws.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>14. Payments and Fees</strong>
					</h3>
					<p className="font-normal">
						All payments on Exibeat are processed through third-party providers (Stripe, PayPal) under
						their terms of service. Producers receive payouts for track sales, minus Exibeat’s platform
						commission.
					</p>
					<p className="font-normal mt-2">
						Payouts may be delayed if fraudulent activity is suspected. If you choose to close your
						account, please contact Exibeat via email. We will verify any remaining balance in your wallet
						and process a refund accordingly.
					</p>
					<p className="font-normal mt-2">
						Refunds: Track purchases are non-refundable. By completing a purchase, you expressly consent
						to the immediate supply of digital content and acknowledge that this waives your statutory
						right of withdrawal under applicable consumer protection laws. Exceptions may apply only if
						the purchased file cannot be accessed or used due to technical issues (e.g., corrupted file,
						failed download, or system error). In such cases, we will first attempt to provide the correct
						file; if this is not possible, a refund may be issued.
					</p>
					<p className="font-normal mt-2">
						Wallet refunds: If you choose to close your account, any remaining balance in your Exibeat
						wallet will be refunded after verification within 14 days. To initiate account closure, please
						contact Exibeat via email.
					</p>
					<p className="font-normal mt-2">
						Chargebacks or disputes will be investigated; repeated fraudulent disputes may result in
						account suspension.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>15. Governing Law</strong>
					</h3>
					<p className="font-normal">
						These Terms are governed by the laws of Germany. If you are a business user, jurisdiction is
						Leipzig, Saxony. If you are a consumer, mandatory legal provisions on jurisdiction apply.
					</p>

					<div className="h-[1px] w-full my-6 bg-black" />

					<h3>
						<strong>16. Legal Disclosure (Impressum)</strong>
					</h3>
					<p className="font-normal">In accordance with §5 of the German Telemedia Act (TMG):</p>
					<p className="mt-3">
						<strong>Website Operator:</strong>
						<br />
						<span className="font-normal">Noises Crew UG (haftungsbeschränkt)</span>
						<br />
						<span className="font-normal">Lionstraße 8</span>
						<br />
						<span className="font-normal">04117 Leipzig, Germany</span>
					</p>
					<p className="mt-3">
						<strong>Managing Director:</strong>
						<br />
						<span className="font-normal">Boris Parasochka</span>
					</p>
					<p className="mt-3">
						<strong>Contact:</strong>
						<br />
						<span className="font-normal">contact@exibeat.co</span>
					</p>
					<p className="mt-3">
						<strong>Commercial Register and Number:</strong>
						<br />
						<span className="font-normal">Amtsgericht Leipzig, HRB 43372</span>
					</p>
					<div className="h-[1px] w-full my-6 bg-black" />
					<p>
						<strong>
							By submitting your email, creating an account, uploading tracks, or downloading content, you
							confirm that you have read and accepted these Terms, including the integrated Privacy Policy
							and Cookie Policy.
						</strong>
					</p>
				</div>
			</div>
		</main>
	)
}
