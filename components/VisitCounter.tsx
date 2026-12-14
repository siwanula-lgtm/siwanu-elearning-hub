"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3 } from "lucide-react";

type C = { views: number; visits: number; visitors: number; clicks: number };
type S = { ready?: boolean; since: string; today: C; yesterday: C; week: C; month: C; year: C; total: C; online: number };

const n = (x: number) => (x || 0).toLocaleString("th-TH");
export const thDate = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
};

export default function VisitCounter() {
  const [s, setS] = useState<S | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () => fetch("/api/stats", { cache: "no-store" }).then((r) => r.json()).then((j) => alive && setS(j)).catch(() => {});
    const t0 = setTimeout(load, 800);
    const iv = setInterval(load, 60000);
    const on = () => setTimeout(load, 800);
    window.addEventListener("stats:refresh", on);
    return () => { alive = false; clearTimeout(t0); clearInterval(iv); window.removeEventListener("stats:refresh", on); };
  }, []);

  const items: [string, number | undefined][] = [
    ["ผู้เข้าใช้วันนี้", s?.today.visitors],
    ["ผู้เข้าใช้เมื่อวาน", s?.yesterday.visitors],
    ["ผู้เข้าใช้เดือนนี้", s?.month.visitors],
    ["ผู้เข้าใช้ทั้งหมด", s?.total.visitors],
    ["การเข้าใช้ทั้งหมด", s?.total.visits],
    ["คลิกเข้าบทเรียน", s?.total.clicks],
  ];

  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold">
          <BarChart3 size={18} className="text-blue-600" /> สถิติการเข้าใช้เว็บไซต์
        </h2>
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" /> กำลังออนไลน์ {s ? n(s.online) : "–"} คน
          </span>
          <Link href="/stats" className="text-blue-600 hover:underline dark:text-blue-400">รายงานสถิติ →</Link>
        </div>
      </div>
      {s && s.ready === false && (
        <p className="mb-3 text-xs text-amber-700 dark:text-amber-400">ยังไม่ได้เชื่อมต่อฐานข้อมูลสถิติ (ดู README หัวข้อ “สถิติการเข้าใช้บน Vercel”)</p>
      )}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(([label, v]) => (
          <div key={label} className="rounded-xl bg-gray-50 px-3 py-2.5 dark:bg-gray-800/60">
            <dt className="text-xs text-gray-500 dark:text-gray-400">{label}</dt>
            <dd className="mt-0.5 text-lg font-semibold tabular-nums">{v === undefined ? "–" : n(v)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[11px] text-gray-500">เริ่มนับ {s ? thDate(s.since) : "–"} · ไม่เก็บข้อมูลส่วนบุคคล</p>
    </section>
  );
}
