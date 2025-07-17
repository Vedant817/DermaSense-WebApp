
import Link from "next/link"
import { Shield } from 'lucide-react'
import Header from "@/components/landing/Header"
import Footer from "@/components/landing/Footer"

export default function PrivacyPolicy() {
    return (
        <div className="bg-gray-50">
            <Header />
            <main className="py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto bg-white p-12 shadow-lg rounded-lg">
                        <h1 className="text-4xl font-bold text-center mb-8">Privacy Policy</h1>
                        <div className="space-y-6 text-lg text-gray-700">
                            <section>
                                <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
                                <p>We collect information you provide directly to us, such as when you create an account, upload images for analysis, or communicate with our chatbot. This may include personal information like your name and email address, as well as the images and chat logs themselves.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                                <p>Your information is used to provide, maintain, and improve our services. This includes using your uploaded images to provide skin condition predictions and using chat logs to enhance our chatbot's performance. We are committed to using your data responsibly and ethically.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">3. Data Storage and Security</h2>
                                <p>We implement robust security measures to protect your personal information and uploaded images from unauthorized access, use, or disclosure. Your data is stored on secure servers, and we use encryption to protect it both in transit and at rest.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">4. Sharing of Information</h2>
                                <p>We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. We may share anonymized, aggregated data for research purposes to advance the field of dermatology, but this data will not be traceable to any individual user.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">5. Your Rights and Choices</h2>
                                <p>You have the right to access, correct, or delete your personal information at any time. You can manage your account information through your dashboard or by contacting us directly.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">6. Cookies and Tracking Technologies</h2>
                                <p>We use cookies and similar tracking technologies to enhance your experience on our site, such as by remembering your login status. You can control the use of cookies at the individual browser level.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">7. Changes to This Policy</h2>
                                <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the effective date.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">8. Contact Us</h2>
                                <p>If you have any questions about this Privacy Policy, please do not hesitate to contact us at <a href="mailto:vedantmahajan271@gmail.com" className="text-blue-500 hover:underline">vedantmahajan271@gmail.com</a>.</p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
