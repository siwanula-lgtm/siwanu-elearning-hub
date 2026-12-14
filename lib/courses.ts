// ข้อมูลรายวิชาทั้งหมด — แก้ไข/เพิ่มรายวิชาได้ที่ไฟล์นี้ไฟล์เดียว
// ที่มา: lib/course.ts ของเว็บแต่ละรายวิชา, ตารางรายวิชาใน KSU-Courseware-Vault และลิงก์ homepage ของ repo บน GitHub (ตรวจ 14 ธ.ค. 2569)

export type Category = "plc" | "motor" | "sensor" | "robot";
export type Program = "mechatronics" | "computer" | "mechanical";

export interface Course {
  code: string;
  titleTh: string;
  titleEn: string;
  credits: string;
  program: Program;
  curriculum?: string; // ปีหลักสูตร
  semester: string;
  category: Category;
  units: number;
  worksheets: number;
  url?: string; // ลิงก์ Vercel (ว่าง = ยังไม่เผยแพร่ออนไลน์)
  localPort: number; // พอร์ต Docker ในเครื่องผู้สอน
  keywords: string;
  note?: string;
}

export const categories: Record<Category, { label: string; short: string }> = {
  plc: { label: "PLC และระบบควบคุมอัตโนมัติ", short: "PLC/อัตโนมัติ" },
  motor: { label: "มอเตอร์และระบบขับเคลื่อน", short: "มอเตอร์" },
  sensor: { label: "เซนเซอร์และไมโครคอนโทรลเลอร์", short: "เซนเซอร์/MCU" },
  robot: { label: "หุ่นยนต์และเมคคาทรอนิกส์", short: "หุ่นยนต์/เมคคาฯ" },
};

export const programs: Record<Program, string> = {
  mechatronics: "วิศวกรรมเมคคาทรอนิกส์",
  computer: "วิศวกรรมคอมพิวเตอร์",
  mechanical: "วิศวกรรมเครื่องกล",
};

export const courses: Course[] = [
  {
    code: "EN-001-016",
    titleTh: "ระบบควบคุมอัตโนมัติ",
    titleEn: "Automation Control Systems",
    credits: "3 (2-2-5)",
    program: "computer",
    curriculum: "2568",
    semester: "1",
    category: "plc",
    units: 10,
    worksheets: 15,
    url: "https://en-001-016-automation-e-learning.vercel.app",
    localPort: 8050,
    keywords: "PLC FX5U GX Works3 ladder sequence ไทเมอร์ เคาน์เตอร์ สายพาน",
  },
  {
    code: "EN-001-026",
    titleTh: "โปรแกรมเมเบิลลอจิกคอนโทรลเลอร์",
    titleEn: "Programmable Logic Controllers",
    credits: "3 (2-2-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "2",
    category: "plc",
    units: 10,
    worksheets: 15,
    url: "https://en-001-026-plc-e-learning.vercel.app",
    localPort: 8026,
    keywords: "PLC FX5UJ HMI GOT2000 ladder นิวแมติกส์ แขนกล",
  },
  {
    code: "EN-023-012",
    titleTh: "โปรแกรมเมเบิล ลอจิก คอนโทรลเลอร์",
    titleEn: "Programmable Logic Controller",
    credits: "3 (2-2-5)",
    program: "mechanical",
    curriculum: "2567",
    semester: "1",
    category: "plc",
    units: 10,
    worksheets: 15,
    url: "https://en-023-012-plc-e-learning.vercel.app",
    localPort: 8023,
    keywords: "PLC FX5UJ ladder นิวแมติกส์ สเต็ปปิงมอเตอร์ เซนเซอร์",
  },
  {
    code: "EN-132-006",
    titleTh: "โปรแกรมเมเบิลลอจิกคอนโทรลเลอร์",
    titleEn: "Programmable Logic Controller (PLC)",
    credits: "3 (2-3-5)",
    program: "mechatronics",
    semester: "2",
    category: "plc",
    units: 10,
    worksheets: 16,
    url: "https://en-132-006-plc-e-learning.vercel.app",
    localPort: 8036,
    keywords: "PLC HMI ladder SCADA",
  },
  {
    code: "EN-132-006",
    titleTh: "การขับเคลื่อนมอเตอร์ไฟฟ้า",
    titleEn: "Electric Motor Drive",
    credits: "3 (2-2-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "1",
    category: "motor",
    units: 10,
    worksheets: 15,
    url: "https://en-132-006-motor-drive-e-learning.vercel.app",
    localPort: 8006,
    keywords: "มอเตอร์ อินเวอร์เตอร์ เซอร์โว สเต็ปปิง แม่เหล็กไฟฟ้า inverter servo",
  },
  {
    code: "EN-132-009",
    titleTh: "การขับเคลื่อนมอเตอร์ไฟฟ้า",
    titleEn: "Electric Motor Drives",
    credits: "3 (2-3-5)",
    program: "mechatronics",
    curriculum: "2563",
    semester: "1",
    category: "motor",
    units: 10,
    worksheets: 15,
    url: "https://en-132-009-motor-drives-e-learning.vercel.app",
    localPort: 8039,
    keywords: "มอเตอร์ อินเวอร์เตอร์ เซอร์โว สเต็ปปิง inverter servo stepper",
  },
  {
    code: "EN-132-003",
    titleTh: "เซนเซอร์และทรานสดิวเซอร์",
    titleEn: "Sensors and Transducers",
    credits: "3 (2-2-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "1",
    category: "sensor",
    units: 10,
    worksheets: 15,
    url: "https://en-132-003-sensors-e-learning.vercel.app",
    localPort: 8033,
    keywords: "sensor ESP32 IoT ทรานสดิวเซอร์ วัดอุณหภูมิ load cell",
  },
  {
    code: "EN-132-004",
    titleTh: "ไมโครคอนโทรลเลอร์และการประยุกต์",
    titleEn: "Microcontrollers and Applications",
    credits: "3 (2-2-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "2",
    category: "sensor",
    units: 9,
    worksheets: 15,
    url: "https://en-132-004-microcontroller-e-learni.vercel.app",
    localPort: 8060,
    keywords: "microcontroller ESP32 Arduino Python MicroPython interrupt ไมโครโพรเซสเซอร์",
  },
  {
    code: "EN-132-012",
    titleTh: "การออกแบบระบบเมคคาทรอนิกส์",
    titleEn: "Mechatronics Systems Design",
    credits: "3 (2-3-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "2",
    category: "robot",
    units: 9,
    worksheets: 15,
    url: "https://en-132-012-mechatronics-e-learning.vercel.app",
    localPort: 8040,
    keywords: "mechatronics design กลไก ระบบส่งกำลัง ออกแบบ",
  },
  {
    code: "EN-132-013",
    titleTh: "ปฏิบัติการวิศวกรรมเมคคาทรอนิกส์",
    titleEn: "Mechatronics Engineering Laboratory",
    credits: "3 (1-6-4)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "1",
    category: "robot",
    units: 12,
    worksheets: 18,
    localPort: 8132,
    keywords: "Industry 4.0 PLC HMI vision IoT MG400 CR3 cobot load cell สถานีงาน",
    note: "กำลังเตรียมเผยแพร่ออนไลน์",
  },
  {
    code: "EN-133-029",
    titleTh: "หุ่นยนต์อุตสาหกรรม",
    titleEn: "Industrial Robotics",
    credits: "3 (2-2-5)",
    program: "mechatronics",
    curriculum: "2568",
    semester: "1",
    category: "robot",
    units: 9,
    worksheets: 15,
    url: "https://en-133-029-industrial-robotics-e-le.vercel.app",
    localPort: 8030,
    keywords: "robot หุ่นยนต์ แขนกล kinematics Dobot",
  },
];

export const instructor = {
  name: "อาจารย์ศิวณุ เหล่าบุตรสา",
  nameEn: "Siwanu Lawbootsa",
  department: "สาขาวิชาวิศวกรรมเครื่องกลและเมคคาทรอนิกส์",
  faculty: "คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม",
  university: "มหาวิทยาลัยกาฬสินธุ์",
  email: "siwanu.la@ksu.ac.th",
  lineId: "mechatronicttor",
};

/** รหัสรายการไม่ซ้ำของการ์ดแต่ละใบ (ใช้นับคลิก) เช่น EN-132-006-motor */
export const courseKey = (c: Course) => `${c.code}-${c.category}`;
