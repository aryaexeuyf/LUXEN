import "./globals.css";

export const metadata = {
  title: "LUXEN — The Art of Seeing",
  description: "LUXEN is a camera experience shaped around clarity, control, and the moments worth keeping.",
  applicationName: "LUXEN",
  keywords: ["LUXEN", "camera", "photography", "mobile camera"],
  openGraph: {
    title: "LUXEN — The Art of Seeing",
    description: "A more considered camera experience.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
