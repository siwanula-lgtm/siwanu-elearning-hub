import Link from "next/link";
import { BarChart3, ArrowLeft } from "lucide-react";
import StatsReport from "@/components/StatsReport";
import { instructor } from "@/lib/courses";

export const metadata = {
  title: "สถิติการเข้าใช้เว็บไซต์ | Siwanu e-Learning Hub",
  description: "รายงานสถิติการเข้าใช้เว็บรวมรายวิชา จำนวนผู้เข้าใช้ การเข้าใช้ การเปิดหน้า และการคลิกเข้าเว็บรายวิชา",
};

export default function StatsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 print:hidden dark:text-gray-400 dark:hover:text-white">
          <ArrowLeft size={15} /> กลับหน้ารวมรายวิชา
        </Link>
        <div className="mb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            <BarChart3 className="h-3.5 w-3.5" /> รายงานสถิติ
          </div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">สถิติการเข้าใช้เว็บรวมรายวิชา</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">สื่อการสอนออนไลน์ {instructor.name} · {instructor.university}</p>
        </div>
        <StatsReport />
      </div>
    </div>
  );
}
