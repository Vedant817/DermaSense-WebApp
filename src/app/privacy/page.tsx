import Link from "next/link"
import { Shield } from 'lucide-react'

export default function PrivacyPolicy() {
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
                    <Link className="text-sm font-medium hover:underline underline-offset-4" href="/terms">
                        Terms of Service
                    </Link>
                </nav>
            </header>
            <main className="flex-1 py-12 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
                    <div className="space-y-4">
                        <section>
                            <h2 className="text-xl font-semibold mb-2">1. Information We Collect</h2>
                            <p>We collect information you provide, including images uploaded for analysis and chat interactions.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">2. How We Use Your Information</h2>
                            <p>We use your information to provide and improve our skin disease prediction service and chatbot functionality.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">3. Data Storage and Security</h2>
                            <p>We implement security measures to protect your personal information and uploaded images.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">4. Sharing of Information</h2>
                            <p>We do not sell your personal information. We may share anonymized data for research purposes.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">5. Your Rights and Choices</h2>
                            <p>You have the right to access, correct, or delete your personal information.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">6. Cookies and Tracking Technologies</h2>
                            <p>We use cookies and similar technologies to enhance your experience and collect usage data.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">7. Changes to This Policy</h2>
                            <p>We may update this policy and will notify you of any significant changes.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-semibold mb-2">8. Contact Us</h2>
                            <p>If you have any questions about this Privacy Policy, please contact us at vedantmahajan271@gmail.com.</p>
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