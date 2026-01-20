import "@/assets/scss/style.scss"

export const metadata = {
  title: "EUGE 포트폴리오",
  description: "최유진의 2026 포트폴리오",
  keywords: ["포트폴리오", "portfolio","next.js","euge"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <link rel="icon" type="image/svg+xml" href="favicon.ico"/>
      <body>{children}</body>
    </html>
  );
}
