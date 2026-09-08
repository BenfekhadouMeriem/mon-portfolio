import { jsPDF } from "jspdf";

// Brand palette (matches portfolio CSS vars)
type RGB = [number, number, number];

const BRAND: Record<"purple" | "coral" | "dark" | "light", RGB> = {
  purple: [160, 32, 240],
  coral: [250, 109, 96],
  dark: [12, 1, 18],
  light: [243, 243, 243],
};

interface PdfProject {
  title: string;
  desc: string;
  tech: string;
}

const PROJECTS: Record<"Web" | "Mobile" | "Desktop", PdfProject[]> = {
  Web: [
    { title: "Projet SIT (ministère)", desc: "Développement et maintenance d'une solution institutionnelle.", tech: "Spring Boot, Angular, PostgreSQL, Docker" },
    { title: "Conciergite", desc: "Site vitrine dynamique (CMS + stats).", tech: "Next.js, React, PostgreSQL, Tailwind" },
    { title: "Aufis", desc: "Plateforme web de gestion pour startup.", tech: "Laravel, PHP, MySQL" },
    { title: "fadialahmad.com", desc: "Site vitrine dynamique.", tech: "Next.js, React, Tailwind" },
    { title: "Menu QR Code", desc: "Gestion et affichage de menus pour restaurants.", tech: "Laravel, PHP, MySQL" },
    { title: "Chatbot Laravel", desc: "Assistant conversationnel intégré à une app web.", tech: "Laravel, PHP, API REST" },
    { title: "Global Agri Food", desc: "Site corporate (PFE).", tech: "Laravel, PHP, MySQL, Bootstrap" },
    { title: "OMC Portfolio", desc: "Portfolio club OMC, responsive.", tech: "React, Tailwind CSS" },
    { title: "MySite (Hackathon)", desc: "Web app moderne responsive.", tech: "React, Tailwind, Vite" },
    { title: "Squid Game", desc: "Mini-jeu Red Light, Green Light.", tech: "HTML, CSS, JavaScript" },
  ],
  Mobile: [
    { title: "AccentFlow / E-Learning App", desc: "Podcasts, vidéos, chatbot et jeux éducatifs.", tech: "Flutter, Dart, Firebase" },
  ],
  Desktop: [
    { title: "Inno Medical", desc: "Gestion stock, factures, livraison.", tech: "PHP, SQLite" },
  ],
};

const EXPERIENCE = [
  { role: "Développeuse IT — Full Stack", org: "IT DEV — Siège FNI (projet SIT, ministère)", period: "Avr. 2026 — Présent" },
  { role: "Fondatrice & formatrice en programmation", org: "École Code Way (temps partiel)", period: "2025 — Présent" },
  { role: "Développeuse Full Stack freelance", org: "Conciergite (Montréal), Accentflow, clients startups", period: "2024 — Présent" },
  { role: "Développeuse Full Stack junior", org: "Univer Delivery Services", period: "Juil. — Août 2025" },
  { role: "Développeuse web freelance", org: "Haddadou Telecom", period: "2024" },
  { role: "Développeuse web junior", org: "Global Agri Food (PFE)", period: "2023" },
];

const EDUCATION = [
  { degree: "Master Ingénierie Logicielle — Diplômée", school: "USTHB, Alger", period: "2024 — 2026" },
  { degree: "Licence Ingénierie Logicielle", school: "USTHB, Alger", period: "2021 — 2024" },
];

const LANGUAGES = "Arabe (langue maternelle) • Français (bon niveau professionnel) • Anglais (intermédiaire)";

const CERTS = [
  { title: "Summer Internship — FullStack Developer", issuer: "Univer Delivery", date: "Aug 2025", cat: "Internship" },
  { title: "Freelance Collaboration", issuer: "Conciergite (Montréal)", date: "Apr 2026", cat: "Freelance" },
  { title: "Mobile App Collaboration", issuer: "Accentflow", date: "May 2024", cat: "Freelance" },
  { title: "Code Your Career Hackathon (DevDivas)", issuer: "Open Minds Club", date: "Jun 2025", cat: "Hackathon" },
  { title: "Experia Hackathon (UX/UI, innovation)", issuer: "Open Minds Club × Uexc", date: "Feb 2025", cat: "Hackathon" },
  { title: "IDEATHON (Greenfy — smart farming)", issuer: "Open Minds Club", date: "Oct 2024", cat: "Hackathon" },
];

const SKILLS: [string, string[]][] = [
  ["Frontend", ["HTML", "CSS", "JavaScript", "React", "Next.js", "Angular", "Tailwind CSS", "Bootstrap"]],
  ["Backend",  ["Node.js", "PHP", "Laravel", "Python", "Django", "Spring Boot"]],
  ["Mobile",   ["Flutter", "Dart"]],
  ["Database", ["MySQL", "MongoDB", "PostgreSQL", "Firebase", "SQLite"]],
  ["Architecture", ["API REST", "Microservices", "Docker", "Auth JWT & rôles"]],
  ["Tools",    ["Git", "GitHub"]],
];

function gradientHeader(doc: jsPDF, title: string) {
  // Simulate a horizontal gradient by stacking thin colored rects
  const w = doc.internal.pageSize.getWidth();
  const steps = 40;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const r = Math.round(BRAND.purple[0] + (BRAND.coral[0] - BRAND.purple[0]) * t);
    const g = Math.round(BRAND.purple[1] + (BRAND.coral[1] - BRAND.purple[1]) * t);
    const b = Math.round(BRAND.purple[2] + (BRAND.coral[2] - BRAND.purple[2]) * t);
    doc.setFillColor(r, g, b);
    doc.rect((w / steps) * i, 0, w / steps + 0.5, 28, "F");
  }
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(title, 14, 18);
}

function sectionTitle(doc: jsPDF, y: number, label: string) {
  doc.setFillColor(...BRAND.purple);
  doc.rect(14, y - 4, 3, 6, "F");
  doc.setTextColor(...BRAND.purple);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(label, 20, y);
  return y + 6;
}

function ensure(doc: jsPDF, y: number, needed = 20) {
  const h = doc.internal.pageSize.getHeight();
  if (y + needed > h - 14) {
    doc.addPage();
    gradientHeader(doc, "Portfolio — Meriem BENFEKHADOU");
    return 38;
  }
  return y;
}

export function generatePortfolioPdf() {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  gradientHeader(doc, "Portfolio — Meriem BENFEKHADOU");

  doc.setTextColor(...BRAND.dark);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Full Stack Developer — Web, Mobile & Desktop applications", 14, 36);
  doc.setFontSize(9.5); doc.setTextColor(90, 90, 90);
  doc.text("Reghaia, Alger • benfekhadoumeriem@gmail.com • 0792191310 • github.com/BenfekhadouMeriem", 14, 41);

  let y = 52;

  // Experience
  y = sectionTitle(doc, y, "Experience");
  EXPERIENCE.forEach((e) => {
    y = ensure(doc, y, 12);
    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(40, 40, 40);
    doc.text(`• ${e.role}`, 16, y); y += 4.5;
    doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(80, 80, 80);
    doc.text(`${e.org} — ${e.period}`, 19, y); y += 6;
  });

  // Education & languages
  y = ensure(doc, y + 2, 24);
  y = sectionTitle(doc, y, "Education & Languages");
  EDUCATION.forEach((e) => {
    y = ensure(doc, y, 12);
    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(40, 40, 40);
    doc.text(`• ${e.degree}`, 16, y); y += 4.5;
    doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(80, 80, 80);
    doc.text(`${e.school} — ${e.period}`, 19, y); y += 6;
  });
  y = ensure(doc, y, 12);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(80, 80, 80);
  doc.text(doc.splitTextToSize(LANGUAGES, 175), 16, y); y += 8;

  // Projects
  y = ensure(doc, y, 20);

  y = sectionTitle(doc, y, "Projects");
  for (const [cat, items] of Object.entries(PROJECTS)) {
    y = ensure(doc, y, 12);
    doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(...BRAND.coral);
    doc.text(cat, 14, y); y += 5;
    doc.setTextColor(40, 40, 40);
    items.forEach((p) => {
      y = ensure(doc, y, 16);
      doc.setFont("helvetica", "bold"); doc.setFontSize(10.5);
      doc.text(`• ${p.title}`, 16, y); y += 4.5;
      doc.setFont("helvetica", "normal"); doc.setFontSize(9.5);
      const lines = doc.splitTextToSize(p.desc, 175);
      doc.text(lines, 19, y); y += lines.length * 4;
      doc.setTextColor(...BRAND.purple);
      doc.setFont("helvetica", "italic");
      doc.text(`Stack: ${p.tech}`, 19, y);
      doc.setTextColor(40, 40, 40); y += 6;
    });
    y += 2;
  }

  // Certificates
  y = ensure(doc, y, 20);
  y = sectionTitle(doc, y + 4, "Certificates & Achievements");
  CERTS.forEach((c) => {
    y = ensure(doc, y, 12);
    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(40, 40, 40);
    doc.text(`• ${c.title}`, 16, y); y += 4.5;
    doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(80, 80, 80);
    doc.text(`${c.issuer} — ${c.date}  [${c.cat}]`, 19, y); y += 6;
  });

  // Skills
  y = ensure(doc, y + 4, 20);
  y = sectionTitle(doc, y, "Skills");
  SKILLS.forEach(([cat, list]) => {
    y = ensure(doc, y, 12);
    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(...BRAND.coral);
    doc.text(cat, 14, y); y += 5;
    doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
    const txt = list.join("  •  ");
    const lines = doc.splitTextToSize(txt, 180);
    doc.text(lines, 16, y); y += lines.length * 4.5 + 2;
  });

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8); doc.setTextColor(140, 140, 140);
    doc.text(
      `Meriem BENFEKHADOU • benfekhadoumeriem@gmail.com • Page ${i}/${pageCount}`,
      14,
      doc.internal.pageSize.getHeight() - 8
    );
  }

  doc.save("portfolio-meriem-benfekhadou.pdf");
}
