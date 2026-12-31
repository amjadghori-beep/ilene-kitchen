import "./globals.css";

const base = "https://www.ilenekitchen.com";
const title = "Commercial Kitchen Rental in Central NJ | Ilene Kitchen";
const description = "Rent equipped commercial kitchen space and food truck commissary in Hillsborough, NJ. Flexible monthly and hourly access. Request a tour of Ilene Kitchen.";

export const metadata = {
  metadataBase: new URL(base),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: base, siteName: "Ilene Kitchen", title, description,
    images: [{ url: "/images/kettle-worktables.webp", alt: "Ilene Kitchen commercial kitchen interior" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/kettle-worktables.webp"] },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
