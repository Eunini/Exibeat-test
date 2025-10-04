import Link from "next/link";

// Simplified home page - just shows a welcome message
export default function Home() {
	return (
		<main className="w-full flex-1 flex items-center justify-center min-h-screen bg-white">
			<div className="text-center max-w-2xl px-4">
				<h1 className="text-4xl font-bold mb-4 text-black">Exibeat Candidate Test</h1>
				<p className="text-gray-600 mb-8 text-lg">
					Welcome to the messaging test case. This is a simplified version of the Exibeat platform.
				</p>
				<div className="space-y-4 text-left bg-gray-50 p-6 rounded-lg">
					<h2 className="font-semibold text-lg text-black">Quick Links:</h2>
					<ul className="space-y-2 text-gray-700">
						<li>
							<Link href="/profile" className="text-blue-600 hover:underline">
								→ View Profile
							</Link>
						</li>
						<li>
							<a href="/messages" className="text-blue-600 hover:underline">
								→ Messages
							</a>
						</li>
					</ul>
				</div>
			</div>
		</main>
	)
}
