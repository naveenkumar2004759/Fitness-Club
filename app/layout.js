import "./globals.css";

export const metadata = {
  title: "FITNEZZ — Once You Start Exercising, Never Stop",
  description:
    "Transform your body and mind with modern fitness facilities, certified personal trainers, and tailored workout programs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth h-full antialiased">
      <body className="min-h-full bg-white text-[#111827] font-sans selection:bg-[#7B68EE]/20 selection:text-[#5B47D6]">
        {children}
      </body>
    </html>
  );
}
