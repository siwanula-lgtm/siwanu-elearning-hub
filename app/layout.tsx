import type { Metadata } from "next";
import "@fontsource/prompt/300.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/500.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "./globals.css";
import VisitTracker from "@/components/VisitTracker";

export const metadata: Metadata = {
  title: "สื่อการสอนออนไลน์ อาจารย์ศิวณุ เหล่าบุตรสา | Siwanu e-Learning Hub",
  description:
    "รวมเว็บบทเรียนออนไลน์ทุกรายวิชาของอาจารย์ศิวณุ เหล่าบุตรสา สาขาวิชาวิศวกรรมเครื่องกลและเมคคาทรอนิกส์ มหาวิทยาลัยกาฬสินธุ์",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d))document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-prompt text-gray-800 antialiased dark:text-gray-200">
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
