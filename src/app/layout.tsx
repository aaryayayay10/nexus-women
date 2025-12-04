import "./globals.css";
import ReduxProvider from "@/lib/ReduxProvider";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
        <Toaster position="top-center" duration={4000} />
      </body>
    </html>
  );
}
