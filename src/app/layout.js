import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { ExpenseProvider } from "@/context/ExpenseContext";
import Chatbot from "@/components/Chatbot";
import CursorGlow from "@/components/CursorGlow";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata = {
  title: "Expense Tracker — Smart Personal Finance",
  description: "Premium fintech-style expense tracker with budgets, goals, analytics, and AI insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="antialiased font-body">
        <ExpenseProvider>
          <CursorGlow />
          {children}
          <Chatbot />
        </ExpenseProvider>
      </body>
    </html>
  );
}
