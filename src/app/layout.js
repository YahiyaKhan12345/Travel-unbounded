import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Travel Unbounded | India's Most Trusted Experiential Travel Experts",
  description:
    "Discover journeys built around people, culture and unforgettable experiences. From Kerala backwaters to Kenya safaris — Travel Unbounded designs trips that blend comfort, culture, and raw nature.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
