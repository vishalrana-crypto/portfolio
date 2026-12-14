import "./globals.css";
import site from "../content/site.json";

export const metadata = {
  title: site.meta?.title || site.profile?.name || "Portfolio",
  description: site.meta?.description || site.profile?.tagline || "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
