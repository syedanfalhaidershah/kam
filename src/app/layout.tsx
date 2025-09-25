import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopWave",
  description: "ShopWave - Modern E-Commerce Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-blue-700 text-white">
          <nav className="container mx-auto flex items-center justify-between p-4">
            <h1 className="text-xl font-bold">ShopWave</h1>
            <ul className="flex gap-6">
              <li><a href="#" className="hover:text-gray-200">Home</a></li>
              <li><a href="#" className="hover:text-gray-200">Products</a></li>
              <li><a href="#" className="hover:text-gray-200">About</a></li>
              <li><a href="#" className="hover:text-gray-200">Contact</a></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center py-4 mt-10">
          <p>© 2025 ShopWave. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
