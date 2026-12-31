import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const baseUrl = "https://scts599-source.github.io/vertex-marketing-agency";

const routes = {
  "/": {
    title: "Vertex Group | Growth Marketing & Brand Strategy — Bengaluru",
    description: "Build measurable growth with Vertex Group. We connect performance marketing, social media and experiential marketing around business objectives.",
  },
  "/performance-marketing": {
    title: "Performance Marketing Agency Bengaluru | Vertex Group",
    description: "Paid acquisition across Meta and Google, lead generation, conversion tracking and optimisation from Vertex Group.",
  },
  "/social-media-marketing": {
    title: "Social Media Marketing Agency Bengaluru | Vertex Group",
    description: "Social media strategy, content creation, reels, design, calendars and account management from Vertex Group Bengaluru.",
  },
  "/field-marketing": {
    title: "Field & Experiential Marketing Agency Bengaluru | Vertex Group",
    description: "Brand activations, experiential campaigns, on-ground promotions and retail activity from Vertex Experiences.",
  },
  "/about": {
    title: "About Vertex Group | Strategy-Led Growth Agency Bengaluru",
    description: "Learn how Vertex Group connects performance marketing, social media and experiential marketing around business direction.",
  },
  "/results": {
    title: "Marketing Results & Case Studies | Vertex Group",
    description: "Vertex Group's approach to reporting, client results, platform metrics and honest advertising measurement.",
  },
  "/contact": {
    title: "Contact Vertex Group | Start a Growth Project",
    description: "Tell Vertex Group about your business, growth objectives and marketing requirements.",
  },
  "/careers": {
    title: "Careers at Vertex Group | Build What's Next",
    description: "Explore Vertex Group's culture and send a general application for marketing, design and video disciplines.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Vertex Group",
    description: "How Vertex Group handles website enquiries, applications, local drafts, consent and analytics.",
  },
  "/terms": {
    title: "Terms and Conditions | Vertex Group",
    description: "Terms for using the Vertex Group website and understanding service, intellectual property and liability information.",
  },
};

const indexPath = path.join(dist, "index.html");
const template = await readFile(indexPath, "utf8");

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

for (const [route, metadata] of Object.entries(routes)) {
  const canonical = route === "/" ? `${baseUrl}/` : `${baseUrl}${route}`;
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(metadata.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`);
  const canonicalTag = `<link rel="canonical" href="${canonical}" />`;
  html = html.replace("</head>", `    ${canonicalTag}\n    <meta property="og:url" content="${canonical}" />\n  </head>`);

  if (route === "/") {
    await writeFile(indexPath, html);
  } else {
    const dir = path.join(dist, route.replace(/^\//, ""));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
  }
}

await copyFile(indexPath, path.join(dist, "404.html"));
