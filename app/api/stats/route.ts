import { NextRequest, NextResponse } from "next/server";
import { summary, report } from "@/lib/stats-store";
import { courses, courseKey } from "@/lib/courses";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const csv = (rows: (string | number)[][]) =>
  "﻿" + rows.map((r) => r.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\r\n");

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const fmt = q.get("format");
  if (!fmt) return NextResponse.json(await summary(), { headers: { "Cache-Control": "no-store" } });
  const r = await report();
  if (fmt === "json") return NextResponse.json(r, { headers: { "Cache-Control": "no-store" } });
  const kind = q.get("type") || "daily";
  let rows: (string | number)[][];
  if (kind === "monthly") {
    rows = [["เดือน (YYYY-MM)", "จำนวนการเปิดหน้า (Page views)", "จำนวนครั้งที่เข้าใช้ (Visits)", "ผู้เข้าใช้ไม่ซ้ำรายวัน (รวม)", "คลิกเข้าเว็บรายวิชา"],
      ...r.months.map((m) => [m.month, m.views, m.visits, m.visitors, m.clicks])];
  } else if (kind === "courses") {
    rows = [["รหัสวิชา", "รายวิชา", "คลิกเข้าเว็บรายวิชา"],
      ...courses.map((c) => [c.code, `${c.titleTh} (${c.titleEn})`, r.clicks[courseKey(c)] || 0])];
  } else {
    rows = [["วันที่ (YYYY-MM-DD)", "จำนวนการเปิดหน้า (Page views)", "จำนวนครั้งที่เข้าใช้ (Visits)", "ผู้เข้าใช้ไม่ซ้ำ (Unique visitors)", "คลิกเข้าเว็บรายวิชา"],
      ...r.days.map((d) => [d.date, d.views, d.visits, d.visitors, d.clicks])];
  }
  return new NextResponse(csv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="siwanu-elearning-hub_visitor-stats_${kind}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
