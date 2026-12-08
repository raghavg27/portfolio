import { allStudies, hero, services, site } from "@/data/content";
import { plain } from "@/lib/text";

// /llms.txt — a plain-text map of the site for AI assistants and answer
// engines (see llmstxt.org). Built from data/content.js like everything else,
// and prerendered at build time: there is nothing request-dependent in it.
export const dynamic = "force-static";

export function GET() {
  const name = `${site.name.first} ${site.name.last}`;

  const body = [
    `# ${name}`,
    "",
    `> ${plain(hero.lede)}`,
    "",
    `${name} is a full-stack and AI engineer based in ${site.location}, working remotely with clients worldwide.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.name}: ${plain(s.line)}`),
    "",
    "## Case studies",
    "",
    ...allStudies.map((c) => `- [${c.name}](${site.url}/work/${c.slug}): ${plain([c.card].flat().join(" "))}`),
    "",
    "## Contact",
    "",
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
