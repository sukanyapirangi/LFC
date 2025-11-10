import "../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export const metadata = {
    title: "Lucknow Football Club",
    description: "official LFC website for LFC",
};
export default function
RootLayout({ children }) {
    return (
        <html lang ="en">
            <body>
                <Navbar />
                <main>{children}</main>
                <Footer/>
            </body>
        </html>
    );
}