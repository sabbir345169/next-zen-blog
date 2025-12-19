import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeContext";

const outfit = Outfit({ subsets: ['latin'], weight: ["400", "500", "600", "700"] })

// ১. এপিআই থেকে ফেভিকন ডাটা নিয়ে আসার ফাংশন
async function getFaviconData() {
    try {
        // NEXT_PUBLIC_API_BASE_URL (http://localhost:5000/api) ব্যবহার করা হয়েছে
        // আপনার ব্যাকএন্ড রুট অনুযায়ী /favicon/current থেকে ডাটা আনা হচ্ছে
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/favicon/current`, {
            cache: 'no-store', // লেটেস্ট ডাটা নিশ্চিত করতে ক্যাশ বন্ধ রাখা হয়েছে
        });

        if (!res.ok) return null;
        const data = await res.json();
        return data; // এটি সরাসরি {_id, faviconUrl, ...} অবজেক্টটি রিটার্ন করবে
    } catch (error) {
        console.error("Favicon fetch error:", error);
        return null;
    }
}

// ২. ডাইনামিক মেটাডাটা জেনারেট করা
export async function generateMetadata() {
    const faviconData = await getFaviconData();
    
    // ডাটাবেস অবজেক্টের 'faviconUrl' ব্যবহার করা হয়েছে, না থাকলে ডিফল্ট /favicon.ico
    const faviconUrl = faviconData?.faviconUrl || "/favicon.ico";

    return {
        title: "Blog-App",
        icons: {
            icon: [
                {
                    url: faviconUrl,
                    href: faviconUrl,
                },
            ],
            apple: faviconUrl,
        },
    };
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body
            className={`${outfit.className} transition-colors duration-500`} 
        >
            <ThemeProvider>
                <div className="flex flex-col min-h-screen">
                    {/* Header এবং Navbar সেটআপ */}
                    <Header />
                    <Navbar />

                    <main className="flex-grow">
                        {children}
                    </main>

                    <Footer />
                </div>
            </ThemeProvider>
        </body>
        </html>
    );
}