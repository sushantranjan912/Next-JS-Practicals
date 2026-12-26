import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "CampusConnect – Student Portal",
  description: "University Student Management Portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="main-container">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}