"use client";

import { useEffect, useState } from "react";
import { Download, Printer } from "lucide-react";
import { courses, courseKey } from "@/lib/courses";
import { thDate } from "./VisitCounter";

type C = { views: number; visits: number; visitors: number; clicks: number };
type R = {
  summary: { ready?: boolean; since: string; today: C; yesterday: C; week: C; month: C; year: C; total: C; online: number };
  days: (C & { date: string })[];
  months: (C & { month: string })[];
  pages: { path: string; views: number }[];
  clicks: Record<string, number>;
  devices: Record<string, number>;
};

const n = (x: number) => (x || 0).toLocaleString("th-TH");
const TH_M = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const thMonth = (k: string) => `${TH_M[Number(k.slice(5, 7)) - 1]} ${Number(k.slice(0, 4)) + 543}`;
const pageName = (p: string) => (p === "/" ? "หน้าแรก (รวมรายวิชา)" : p === "/stats" ? "สถิติการเข้าใช้เว็บไซต์" : p);

function lastDays(days: R["days"], count = 30) {
  const map = new Map(days.map((d) => [d.date, d]));
  const out: { date: string; visitors: number; views: number }[] = [];
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" });
  for (let i = count - 1; i >= 0; i--) {
    const k = fmt.format(new Date(Date.now() - i * 86400000));
    const d = map.get(k);
    out.push({ date: k, visitors: d?.visitors || 0, views: d?.views || 0 });
  }
  return out;
}

const card = "rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4";
const th = "px-3 py-2 whitespace-nowrap text-left font-semibold text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800/60";
const td = "px-3 py-1.5 border-t border-gray-100 dark:border-gray-800";
const num = td + " text-right tabular-nums";

export default function StatsReport() {
  const [r, setR] = useState<R | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    fetch("/api/stats?format=json", { cache: "no-store" }).then((x) => x.json()).then(setR).catch(() => setErr(true));
  }, []);
  if (err) return <p className="text-red-600">ไม่สามารถโหลดข้อมูลสถิติได้</p>;
  if (!r) return <p className="text-gray-500">กำลังโหลดข้อมูลสถิติ…</p>;
  const s = r.summary;
  const periods: [string, C][] = [["วันนี้", s.today], ["เมื่อวาน", s.yesterday], ["7 วันล่าสุด", s.week], ["เดือนนี้", s.month], ["ปีนี้", s.year], ["ทั้งหมด", s.total]];
  const chart = lastDays(r.days);
  const max = Math.max(1, ...chart.map((d) => d.visitors));
  const devTotal = Object.values(r.devices).reduce((a, b) => a + b, 0) || 1;
  const devName: Record<string, string> = { desktop: "คอมพิวเตอร์", tablet: "แท็บเล็ต", mobile: "โทรศัพท์มือถือ" };
  const courseRows = courses
    .map((c) => ({ c, v: r.clicks[courseKey(c)] || 0 }))
    .sort((a, b) => b.v - a.v);
  const clickMax = Math.max(1, ...courseRows.map((x) => x.v));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 print:hidden">
        {[["daily", "รายวัน"], ["monthly", "รายเดือน"], ["courses", "รายวิชา"]].map(([k, l]) => (
          <a key={k} href={`/api/stats?format=csv&type=${k}`} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">
            <Download className="h-4 w-4" /> ดาวน์โหลด CSV ({l})
          </a>
        ))}
        <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">
          <Printer className="h-4 w-4" /> พิมพ์รายงาน / บันทึกเป็น PDF
        </button>
      </div>

      {s.ready === false && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
          ระบบนับสถิติยังไม่ได้เชื่อมต่อฐานข้อมูล (Redis) บนเซิร์ฟเวอร์นี้ จึงยังไม่บันทึกการเข้าใช้ — ผู้ดูแลต้องเพิ่มฐานข้อมูล Upstash Redis ให้โปรเจกต์บน Vercel ก่อน
        </div>
      )}
      <p className="text-sm text-gray-600 dark:text-gray-400">
        เริ่มเก็บสถิติ {thDate(s.since)} · ข้อมูล ณ {new Date().toLocaleString("th-TH", { timeZone: "Asia/Bangkok", dateStyle: "long", timeStyle: "short" })} น. · กำลังออนไลน์ {n(s.online)} คน
      </p>

      <div className={card + " overflow-x-auto"}>
        <h2 className="mb-3 font-semibold">สรุปสถิติตามช่วงเวลา</h2>
        <table className="w-full text-sm">
          <thead><tr><th className={th}>ช่วงเวลา</th><th className={th + " text-right"}>ผู้เข้าใช้ (คน)</th><th className={th + " text-right"}>การเข้าใช้ (ครั้ง)</th><th className={th + " text-right"}>การเปิดหน้า (หน้า)</th><th className={th + " text-right"}>คลิกเข้าบทเรียน</th></tr></thead>
          <tbody>
            {periods.map(([l, c]) => (
              <tr key={l} className={l === "ทั้งหมด" ? "font-semibold" : ""}><td className={td}>{l}</td><td className={num}>{n(c.visitors)}</td><td className={num}>{n(c.visits)}</td><td className={num}>{n(c.views)}</td><td className={num}>{n(c.clicks)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={card + " overflow-x-auto"}>
        <h2 className="mb-3 font-semibold">คลิกเข้าเว็บบทเรียนแยกตามรายวิชา</h2>
        <table className="w-full text-sm">
          <thead><tr><th className={th}>รหัสวิชา</th><th className={th}>รายวิชา</th><th className={th + " w-1/3"}></th><th className={th + " text-right"}>คลิก</th></tr></thead>
          <tbody>{courseRows.map(({ c, v }) => (
            <tr key={courseKey(c)}>
              <td className={td + " font-mono whitespace-nowrap"}>{c.code}</td>
              <td className={td}>{c.titleTh}</td>
              <td className={td}><div className="h-1.5 rounded bg-gray-100 dark:bg-gray-800"><div className="h-1.5 rounded bg-blue-500" style={{ width: `${(v / clickMax) * 100}%` }} /></div></td>
              <td className={num}>{n(v)}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className="mt-2 text-xs text-gray-500">นับเมื่อกดปุ่ม “เข้าสู่บทเรียน” หรือลิงก์ลัด (ข้อมูลรายวิชา / แบบทดสอบ / สถิติ) จากหน้านี้ สถิติละเอียดของแต่ละวิชาดูได้ที่หน้า /stats ของเว็บรายวิชานั้น</p>
      </div>

      <div className={card}>
        <h2 className="mb-3 font-semibold">ผู้เข้าใช้รายวัน 30 วันล่าสุด</h2>
        <div className="flex h-40 items-end gap-[3px]" role="img" aria-label="แผนภูมิแท่งผู้เข้าใช้รายวัน 30 วันล่าสุด">
          {chart.map((d) => (
            <div key={d.date} className="group relative flex h-full flex-1 flex-col justify-end">
              <div className="min-h-[1px] rounded-t-sm bg-blue-500 dark:bg-blue-400" style={{ height: `${(d.visitors / max) * 100}%` }} />
              <div className="absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-1.5 py-0.5 text-[11px] text-white group-hover:block">
                {thDate(d.date)}: {n(d.visitors)} คน / {n(d.views)} หน้า
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-gray-500"><span>{thDate(chart[0].date)}</span><span>สูงสุด {n(max)} คน/วัน</span><span>{thDate(chart[chart.length - 1].date)}</span></div>
      </div>

      <div className={card + " overflow-x-auto"}>
        <h2 className="mb-3 font-semibold">สถิติรายเดือน</h2>
        {r.months.length === 0 ? <p className="text-sm text-gray-500">ยังไม่มีข้อมูล</p> : (
          <table className="w-full text-sm">
            <thead><tr><th className={th}>เดือน</th><th className={th + " text-right"}>ผู้เข้าใช้ (รวมรายวัน)</th><th className={th + " text-right"}>การเข้าใช้</th><th className={th + " text-right"}>การเปิดหน้า</th><th className={th + " text-right"}>คลิกเข้าบทเรียน</th></tr></thead>
            <tbody>{r.months.slice().reverse().map((m) => (
              <tr key={m.month}><td className={td}>{thMonth(m.month)}</td><td className={num}>{n(m.visitors)}</td><td className={num}>{n(m.visits)}</td><td className={num}>{n(m.views)}</td><td className={num}>{n(m.clicks)}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className={card}>
          <h2 className="mb-3 font-semibold">อุปกรณ์ที่ใช้เข้าชม (ผู้เข้าใช้รายวัน)</h2>
          {Object.entries(r.devices).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
            <div key={k} className="mb-2 text-sm">
              <div className="flex justify-between"><span>{devName[k] || k}</span><span className="tabular-nums">{n(v)} ({((v / devTotal) * 100).toFixed(1)}%)</span></div>
              <div className="h-1.5 rounded bg-gray-100 dark:bg-gray-800"><div className="h-1.5 rounded bg-green-600" style={{ width: `${(v / devTotal) * 100}%` }} /></div>
            </div>
          ))}
          {Object.keys(r.devices).length === 0 && <p className="text-sm text-gray-500">ยังไม่มีข้อมูล</p>}
        </div>
        <div className={card}>
          <h2 className="mb-3 font-semibold">การเปิดหน้า</h2>
          {r.pages.slice(0, 10).map((p) => (
            <div key={p.path} className="flex justify-between border-t border-gray-100 py-1.5 text-sm first:border-0 dark:border-gray-800"><span>{pageName(p.path)}</span><span className="tabular-nums">{n(p.views)}</span></div>
          ))}
          {r.pages.length === 0 && <p className="text-sm text-gray-500">ยังไม่มีข้อมูล</p>}
        </div>
      </div>

      <div className="space-y-1 border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
        <p><b>นิยาม:</b> ผู้เข้าใช้ (Unique visitor) = อุปกรณ์/เบราว์เซอร์ที่ไม่ซ้ำกันในแต่ละวัน · การเข้าใช้ (Visit/Session) = การเข้าใช้ 1 ครั้ง สิ้นสุดเมื่อไม่มีการใช้งานเกิน 30 นาที · การเปิดหน้า (Page view) = จำนวนครั้งที่เปิดหน้าเว็บ · คลิกเข้าบทเรียน = จำนวนครั้งที่กดลิงก์ไปยังเว็บรายวิชา</p>
        <p><b>การคุ้มครองข้อมูลส่วนบุคคล (PDPA):</b> ไม่เก็บหมายเลข IP ชื่อ อีเมล หรือข้อมูลที่ระบุตัวบุคคล เบราว์เซอร์สร้างรหัสสุ่มที่ไม่ระบุตัวตนเก็บไว้ในเครื่องผู้ใช้ และเซิร์ฟเวอร์เก็บเพียงค่าแฮชของรหัสนั้น ไม่นับการเข้าชมจากโปรแกรมอัตโนมัติ (Bot)</p>
      </div>
    </div>
  );
}
