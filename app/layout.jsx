import "./globals.css";
import Navbar from "../components/Navbar";
import { navLinks } from "../data/navigation";

export const metadata = {
  title: "Smart School Learning and National Examination Revision Platform",
  description:
    "Read learning materials, practise national examination questions and track your quiz progress.",
};

// This is the shared layout for every page in the App Router.
// Anything placed here (like the Navbar and footer) appears on all pages.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <Navbar brand="Smart School" links={navLinks} />

        {/* Each page.js file is rendered here */}
        {children}

        <footer className="mt-16 border-t border-slate-200 bg-white py-6">
          <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 sm:px-6">
            Smart School Learning and National Examination Revision Platform ·
            L5 SODA Vacation Assignment
          </div>
        </footer>
      </body>
    </html>
  );
}
