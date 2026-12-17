import "./globals.css";

export const metadata = {
  title: "FITNEZZ — Once You Start Exercising, Never Stop",
  description:
    "Transform your body and mind with modern fitness facilities, certified personal trainers, and tailored workout programs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-white text-[#111827] font-sans selection:bg-[#7B68EE]/20 selection:text-[#5B47D6]">
        {children}
      </body>
    </html>
  );
}
