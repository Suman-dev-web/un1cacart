'use client'
import Link from "next/link"

export default function ContactPage(){
    return (
        <div className="mx-6 min-h-[70vh] my-16 text-slate-600">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-semibold text-slate-800 mb-4">Contact Us</h1>
                <p className="mb-4">We're happy to help. Reach out to us using the details below or send a message using your email client.</p>

                <div className="space-y-3 mb-6">
                    <p><strong>Phone:</strong> +91-8918273721</p>
                    <p><strong>Email:</strong> <a href="mailto:denverdenver@gmail.com" className="text-slate-800 hover:underline">denverdenver@gmail.com</a></p>
                    <p><strong>Address:</strong> Domkal, Murshidabad, West Bengal, India, 742303</p>
                </div>

                <p className="mb-6">For vendor inquiries, visit the <Link href="/create-store" className="text-slate-800 hover:underline">Create Store</Link> page.</p>

                <div className="mb-6">
                    <p className="mb-2 font-medium">24/7 Customer Support</p>
                    <p className="mb-4">We're here for you. <a href="https://wa.me/918918273721" target="_blank" rel="noreferrer" className="text-slate-800 hover:underline">Chat on WhatsApp</a></p>
                </div>

                <Link href="/" className="inline-block bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900">Back to Home</Link>
            </div>
        </div>
    )
}
