import Link from "next/link"
import { Shield } from 'lucide-react'

export default function TermsOfService() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-4 lg:px-6 h-14 flex items-center">
                <Link className="flex items-center justify-center" href="/">
                    <Shield className="h-6 w-6" />
                    <span className="ml-2 text-lg font-bold">DermaSense</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:underline underline-offset-4" href="/">
                        Home
                    </Link>
                    <Link className="text-sm font-medium hover:underline underline-offset-4" href="/privacy">
                        Privacy Policy
                    </Link>
                </nav>
            </header>
            <main className="flex-1 py-12 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
                    <div className="space-y-4">
                        <section>
                            <h2 className="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
                            <p>By accessing and using DermaSense, you agree to be bound by these Terms of Service.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">2. Description of Service</h2>
                            <p>DermaSense provides AI-powered skin disease prediction based on user-uploaded images and an interactive chatbot for skin health inquiries.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">3. User Obligations</h2>
                            <p>Users must provide accurate information and use the service responsibly. Misuse or abuse of the service is prohibited.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">4. Privacy and Data Usage</h2>
                            <p>We collect and use data as described in our Privacy Policy. By using our service, you consent to our data practices.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">5. Disclaimer of Warranties</h2>
                            <p>DermaSense is provided as is without any warranties. Our AI predictions should not replace professional medical advice.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">6. Limitation of Liability</h2>
                            <p>DermaSense and its operators are not liable for any damages arising from the use of our service.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">7. Changes to Terms</h2>
                            <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of new terms.</p>
                        </section>
                    </div>
                </div>
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 SkinScan AI. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4" href="/terms">
                        Terms of Service
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4" href="/privacy">
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    )
}