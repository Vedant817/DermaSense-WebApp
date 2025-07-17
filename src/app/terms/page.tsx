
import Link from "next/link"
import { Shield } from 'lucide-react'
import Header from "@/components/landing/Header"
import Footer from "@/components/landing/Footer"

export default function TermsOfService() {
    return (
        <div className="bg-gray-50">
            <Header />
            <main className="py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto bg-white p-12 shadow-lg rounded-lg">
                        <h1 className="text-4xl font-bold text-center mb-8">Terms of Service</h1>
                        <div className="space-y-6 text-lg text-gray-700">
                            <section>
                                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                                <p>By accessing or using the DermaSense application ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
                                <p>DermaSense provides an AI-powered tool for analyzing images of skin lesions to provide a risk assessment. The Service is intended for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">3. User Obligations</h2>
                                <p>You agree to use the Service responsibly and in compliance with all applicable laws. You are responsible for the images you upload and for ensuring they do not violate any privacy or intellectual property rights.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">4. Privacy and Data Usage</h2>
                                <p>Our Privacy Policy, which is incorporated into these Terms by reference, explains how we collect, use, and protect your personal information. By using our Service, you consent to our data practices as described in the Privacy Policy.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">5. Disclaimer of Warranties</h2>
                                <p>The Service is provided "as is" and "as available" without any warranties of any kind, express or implied. We do not warrant that the Service will be accurate, reliable, or free from errors. The AI-powered predictions are not a medical diagnosis.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
                                <p>In no event shall DermaSense or its affiliates be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or in connection with your use of the Service. Always consult a qualified healthcare professional for any medical concerns.</p>
                            </section>
                            <section>
                                <h2 className="text-2xl font-bold mb-4">7. Changes to Terms</h2>
                                <p>We reserve the right to modify these Terms at any time. We will provide notice of any significant changes, and your continued use of the Service after such changes constitutes your acceptance of the new Terms.</p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
