import { Button } from "../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Upload, MessageSquare, Zap, Shield } from 'lucide-react'
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-2">
        <div className="container flex h-14 items-center">
          <Link className="flex items-center justify-center" href="#">
            <Shield className="h-6 w-6" />
            <span className="ml-2 text-lg font-bold">DermaSense</span>
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6">
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
              Features
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#how-it-works">
              How It Works
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#chatbot">
              Chatbot
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Detect Skin Conditions with AI
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Upload an image of your skin concern and get instant AI-powered predictions. Consult our chatbot for
                  more information.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/login">
                  <Button>Get Started</Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Upload className="w-8 h-8 mb-2" />
                  <CardTitle>Easy Image Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Quickly upload images of skin concerns for instant analysis.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Zap className="w-8 h-8 mb-2" />
                  <CardTitle>AI-Powered Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Get accurate predictions using our advanced machine learning model.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <MessageSquare className="w-8 h-8 mb-2" />
                  <CardTitle>Interactive Chatbot</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Ask questions and get immediate responses from our intelligent chatbot.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">1. Upload Your Image</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Take a clear photo of the skin area you@&apos;re concerned about and upload it to our secure platform.
                </p>
                <h3 className="text-xl font-bold">2. AI Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Our advanced AI model analyzes the image and provides a prediction of potential skin conditions.
                </p>
                <h3 className="text-xl font-bold">3. Get Results & Chat</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Review your results and use our chatbot for more information or to ask specific questions.
                </p>
              </div>
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-6">
                <div className="text-center mb-4">Image Upload Demo</div>
                <Input type="file" accept="image/*" className="mb-4" disabled />
                <Button className="w-full">Analyze Image</Button>
              </div>
            </div>
          </div>
        </section>
        <section id="chatbot" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ask Our AI Chatbot</h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Have questions about skin conditions or our service? Our AI chatbot is here to help 24/7.
              </p>
              <Link href="/chatbot">
                <Button className="w-full max-w-sm">Start Chatting</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 DermaSense. All rights reserved.</p>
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
  );
}
