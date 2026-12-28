import "./globals.css";

export const metadata = { title: "Daastoken", description: "Engineering intelligence: AI, software, cloud and cybersecurity" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap" />
        <link rel="icon" href="data:," />
      </head>
      <body>{children}</body>
    </html>
  );
}
