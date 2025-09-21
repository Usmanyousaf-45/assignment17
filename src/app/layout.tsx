import Link from "next/link";
import { Home, Info, Phone } from "lucide-react"; // ✅ Icons (Lucide)
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        {/* Right Sidebar */}
        <aside className="w-64 bg-gradient-to-b from-purple-600 to-indigo-700 text-white p-6 flex flex-col justify-between shadow-xl">
          <div>
            <h2 className="text-2xl font-bold mb-10 tracking-wide text-yellow-300 drop-shadow-lg">
              🌐 My Website
            </h2>

            <nav className="space-y-6">
              <Link
                href="/"
                className="flex items-center gap-3 text-lg hover:text-yellow-300 hover:translate-x-2 transition-all"
              >
                <Home size={22} /> Home
              </Link>

              <Link
                href="/about"
                className="flex items-center gap-3 text-lg hover:text-yellow-300 hover:translate-x-2 transition-all"
              >
                <Info size={22} /> About
              </Link>

              <Link
                href="/contact"
                className="flex items-center gap-3 text-lg hover:text-yellow-300 hover:translate-x-2 transition-all"
              >
                <Phone size={22} /> Contact
              </Link>
            </nav>
          </div>

          <p className="text-sm text-gray-200 text-center mt-10">
            © 2025 My Website
          </p>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 p-12">
          {children}
        </main>
      </body>
    </html>
  );
}
