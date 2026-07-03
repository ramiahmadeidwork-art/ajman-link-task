import "./globals.css";

export const metadata = {
  title: "AjmanLink",
  description: "Discover Ajman’s culture, places, and experiences",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
