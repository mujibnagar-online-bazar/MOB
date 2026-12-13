import "./globals.css";

export const metadata = {
  title: "মুজিবনগর অনলাইন বাজার",
  description: "মুজিবনগর এলাকার অনলাইন বাজার — কল বা হোয়াটসঅ্যাপে অর্ডার করুন।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
