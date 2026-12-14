"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Search, BookOpen, ExternalLink, Moon, Sun, Mail, MessageCircle, GraduationCap,
  Layers, ClipboardList, Cpu, Bot, Gauge, Cog, BarChart3, Info, X, Server,
} from "lucide-react";
import { courses, categories, programs, instructor, courseKey, type Category, type Program, type Course } from "@/lib/courses";
import VisitCounter from "./VisitCounter";
import { trackClick } from "./VisitTracker";

const catIcon: Record<Category, typeof Cpu> = { plc: Cog, motor: Gauge, sensor: Cpu, robot: Bot };
const catColor: Record<Category, string> = {
  plc: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800",
  motor: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800",
  sensor: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800",
  robot: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:ring-violet-800",
};
const catBar: Record<Category, string> = { plc: "bg-blue-500", motor: "bg-amber-500", sensor: "bg-emerald-500", robot: "bg-violet-500" };

function norm(s: string) {
  return s.toLowerCase().replace(/[\s\-–()]/g, "");
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  return (
    <button
      aria-label="สลับโหมดสว่าง/มืด"
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
      }}
      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition ${
        active
          ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
          : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-gray-300 dark:bg-gray-900 dark:text-gray-300 dark:ring-gray-700"
      }`}
    >
      {children}
    </button>
  );
}

function CourseCard({ c }: { c: Course }) {
  const Icon = catIcon[c.category];
  const go = () => trackClick(courseKey(c));
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 dark:hover:ring-gray-700">
      <div className={`h-1 ${catBar[c.category]}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-sm font-semibold tracking-wide text-gray-500 dark:text-gray-400">{c.code}</span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ring-1 ${catColor[c.category]}`}>
            <Icon size={12} /> {categories[c.category].short}
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-gray-900 dark:text-white">{c.titleTh}</h3>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{c.titleEn}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-gray-50 py-2 dark:bg-gray-800/60">
            <dt className="text-[11px] text-gray-500 dark:text-gray-400">หน่วยกิต</dt>
            <dd className="text-sm font-medium">{c.credits}</dd>
          </div>
          <div className="rounded-lg bg-gray-50 py-2 dark:bg-gray-800/60">
            <dt className="text-[11px] text-gray-500 dark:text-gray-400">หน่วยเรียน</dt>
            <dd className="text-sm font-medium">{c.units}</dd>
          </div>
          <div className="rounded-lg bg-gray-50 py-2 dark:bg-gray-800/60">
            <dt className="text-[11px] text-gray-500 dark:text-gray-400">ใบงาน</dt>
            <dd className="text-sm font-medium">{c.worksheets}</dd>
          </div>
        </dl>

        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          {programs[c.program]}
          {c.curriculum && ` · หลักสูตร ${c.curriculum}`} · ภาคเรียนที่ {c.semester}
        </p>

        <div className="mt-auto pt-5">
          {c.url ? (
            <>
              <a
                href={c.url}
                target="_blank"
                rel="noopener"
                onClick={go}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
              >
                <BookOpen size={16} /> เข้าสู่บทเรียน <ExternalLink size={13} className="opacity-60" />
              </a>
              <div className="mt-2 flex justify-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <a href={`${c.url}/course-info`} target="_blank" rel="noopener" onClick={go} className="inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white">
                  <Info size={12} /> ข้อมูลรายวิชา
                </a>
                <a href={`${c.url}/exam/pre/01`} target="_blank" rel="noopener" onClick={go} className="inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white">
                  <ClipboardList size={12} /> แบบทดสอบ
                </a>
                <a href={`${c.url}/stats`} target="_blank" rel="noopener" onClick={go} className="inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white">
                  <BarChart3 size={12} /> สถิติ
                </a>
              </div>
            </>
          ) : (
            <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-2.5 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
              {c.note ?? "เร็ว ๆ นี้"}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Hub() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [prog, setProg] = useState<Program | "all">("all");

  const list = useMemo(() => {
    const nq = norm(q);
    return courses.filter((c) => {
      if (cat !== "all" && c.category !== cat) return false;
      if (prog !== "all" && c.program !== prog) return false;
      if (!nq) return true;
      return norm([c.code, c.titleTh, c.titleEn, c.keywords, categories[c.category].label].join(" ")).includes(nq);
    });
  }, [q, cat, prog]);

  const totalUnits = courses.reduce((s, c) => s + c.units, 0);
  const totalWs = courses.reduce((s, c) => s + c.worksheets, 0);
  const online = courses.filter((c) => c.url).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* แถบบน */}
      <header className="sticky top-0 z-20 border-b border-gray-200/80 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900">
              <GraduationCap size={20} />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold">Siwanu e-Learning Hub</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{instructor.university}</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* ส่วนหัว */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:pt-14">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">สื่อการสอนออนไลน์</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">{instructor.name}</h1>
        <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-400">
          {instructor.department} {instructor.faculty} {instructor.university} — รวมเว็บบทเรียนทุกรายวิชาไว้ที่เดียว
          พร้อมใบความรู้ ใบงานปฏิบัติ และแบบทดสอบก่อน/หลังเรียน
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          {[
            { icon: BookOpen, n: courses.length, t: "รายวิชา" },
            { icon: Layers, n: totalUnits, t: "หน่วยเรียน" },
            { icon: ClipboardList, n: totalWs, t: "ใบงานปฏิบัติ" },
            { icon: ExternalLink, n: online, t: "เว็บออนไลน์" },
          ].map(({ icon: I, n, t }) => (
            <div key={t} className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
              <I size={16} className="text-gray-400" />
              <span className="font-semibold">{n}</span>
              <span className="text-gray-500 dark:text-gray-400">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ค้นหาและตัวกรอง */}
      <section className="sticky top-[61px] z-10 border-y border-gray-200/80 bg-gray-50/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-3">
          <label className="relative block">
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ค้นหารหัสวิชา ชื่อวิชา หรือคำสำคัญ เช่น PLC, มอเตอร์, ESP32, หุ่นยนต์"
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-10 text-sm ring-1 ring-gray-200 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-gray-900 dark:bg-gray-900 dark:ring-gray-700 dark:focus:ring-white"
            />
            {q && (
              <button aria-label="ล้างคำค้น" onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700">
                <X size={16} />
              </button>
            )}
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <Chip active={cat === "all"} onClick={() => setCat("all")}>ทุกหมวด</Chip>
            {(Object.keys(categories) as Category[]).map((k) => (
              <Chip key={k} active={cat === k} onClick={() => setCat(k)}>{categories[k].label}</Chip>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <Chip active={prog === "all"} onClick={() => setProg("all")}>ทุกหลักสูตร</Chip>
            {(Object.keys(programs) as Program[]).map((k) => (
              <Chip key={k} active={prog === k} onClick={() => setProg(k)}>{programs[k]}</Chip>
            ))}
          </div>
        </div>
      </section>

      {/* รายวิชา */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">พบ {list.length} รายวิชา</p>
        {list.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => <CourseCard key={c.code + c.titleEn} c={c} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center text-gray-500 dark:border-gray-700">
            ไม่พบรายวิชาที่ตรงกับคำค้น ลองใช้คำอื่นหรือล้างตัวกรอง
          </div>
        )}

        <div className="mt-14">
          <VisitCounter />
        </div>

        {/* วิธีใช้งาน */}
        <section className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            ["1. เลือกรายวิชา", "ค้นหาด้วยรหัสวิชาหรือชื่อวิชา หรือกรองตามหมวดและหลักสูตร แล้วกด “เข้าสู่บทเรียน”"],
            ["2. ทำแบบทดสอบก่อนเรียน", "เริ่มแต่ละหน่วยด้วยแบบทดสอบก่อนเรียน แล้วศึกษาใบความรู้และแผนการเรียนรู้"],
            ["3. ปฏิบัติและทบทวน", "ทำใบงานปฏิบัติ แบบฝึกหัดท้ายหน่วย และแบบทดสอบหลังเรียน (เกณฑ์ผ่านร้อยละ 50)"],
          ].map(([h, t]) => (
            <div key={h} className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
              <h3 className="font-semibold">{h}</h3>
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">{t}</p>
            </div>
          ))}
        </section>

        {/* สำหรับผู้สอน */}
        <details className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <Server size={16} /> สำหรับผู้สอน: พอร์ตเว็บในเครื่อง (Docker)
          </summary>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr><th className="py-1.5 pr-4 font-normal">รหัสวิชา</th><th className="py-1.5 pr-4 font-normal">รายวิชา</th><th className="py-1.5 font-normal">ในเครื่อง</th></tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.code + c.titleEn} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="py-1.5 pr-4 font-mono">{c.code}</td>
                    <td className="py-1.5 pr-4">{c.titleTh}</td>
                    <td className="py-1.5 font-mono">localhost:{c.localPort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </main>

      {/* ติดต่อ */}
      <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">{instructor.name}</p>
            <p className="text-gray-500 dark:text-gray-400">{instructor.department} {instructor.faculty} {instructor.university}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${instructor.email}`} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 ring-1 ring-gray-200 hover:bg-gray-50 dark:ring-gray-700 dark:hover:bg-gray-800">
              <Mail size={15} /> {instructor.email}
            </a>
            <a href={`https://line.me/ti/p/~${instructor.lineId}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 ring-1 ring-gray-200 hover:bg-gray-50 dark:ring-gray-700 dark:hover:bg-gray-800">
              <MessageCircle size={15} className="text-[#06C755]" /> Line: {instructor.lineId}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
