import "./style.css";

export const metadata = {
  title: "Dispatch · Weekly SaaS & Product Notes",
  description: "A clean Next.js newsletter and issue archive starter powered by Sequenzy.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
