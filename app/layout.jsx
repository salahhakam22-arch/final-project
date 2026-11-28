import "../styles/theme.css";
import Providers from "./providers";

export const metadata = {
  title: "FreshCart",
  description: "Shop products, brands, and everyday essentials with FreshCart.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
