'use client'
import Link from "next/link"

export default function AboutPage(){
    return (
        <div className="mx-6 min-h-[70vh] my-16 text-slate-600">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-semibold text-slate-800 mb-4">About un1ca cart</h1>
                <p className="mb-6">un1ca cart is a lightweight multi-vendor e-commerce demo built with Next.js and Tailwind CSS. Our goal is to showcase a modern seller &amp; buyer experience with a clean design and simple flows for product management, store onboarding and order handling.</p>

                <h2 className="text-2xl font-medium mt-6 mb-3">Mission</h2>
                <p className="mb-4">Make it easy for small sellers to list products and reach customers online. This demo focuses on practical UI patterns and a modular codebase you can extend.</p>

                <h2 className="text-2xl font-medium mt-6 mb-3">Contact</h2>
                <p className="mb-4">For questions or contributions, visit our <Link href="/" className="text-slate-800 hover:underline">home</Link> page or email <a href="mailto:contact@example.com" className="text-slate-800 hover:underline">contact@example.com</a>.</p>

                <h2 className="text-2xl font-medium mt-6 mb-3">Contribute</h2>
                <p className="mb-8">See the <Link href="/CONTRIBUTING.md" className="text-slate-800 hover:underline">CONTRIBUTING</Link> guide for how to get involved.</p>

                <Link href="/" className="inline-block bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900">Back to Home</Link>
            </div>
        </div>
    )
}
