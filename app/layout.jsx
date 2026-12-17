import "./globals.css";

export const metadata = {
  title: "Vaibhav Kumar — A shelf full of ideas",
  description: "Vaibhav Kumar leads design at Panorbit in Bangalore. Selected work in branding, product and film.",
};

export const viewport = {
  themeColor: "#0b0b0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
