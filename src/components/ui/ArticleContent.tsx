"use client";
import {extractTextFromBlocks} from "@/lib/article";
import { PortableText } from "@portabletext/react";
import type { ComponentProps } from "react";
import type { PortableTextComponents } from "@portabletext/react";

const headingId = (key: string) => `bagian-${key}`;
const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => <h2 id={headingId(value._key || "h2")} style={{scrollMarginTop: 100}}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={headingId(value._key || "h3")} style={{scrollMarginTop: 100}}>{children}</h3>,
  },
};
export default function ArticleContent({ content }: { content: ComponentProps<typeof PortableText>["value"] & unknown[] }) {
  const blocks = Array.isArray(content) ? content : [];
  const headings = blocks.filter(b => b._type === "block" && b._key && "style" in b && typeof b.style === "string" && ["h2", "h3"].includes(b.style)).map(b => ({ key: b._key || "heading", text: extractTextFromBlocks([b]) })).filter(b => b.text.trim());
  return <>
    {headings.length >= 3 && <nav aria-label="Daftar isi artikel" style={{padding: 20, border: "1px solid #E2E8F0", borderRadius: 16, marginBottom: 24}}><strong>Daftar Isi</strong><ul>{headings.map(h => <li key={h.key}><a href={`#${headingId(h.key)}`}>{h.text}</a></li>)}</ul></nav>}
    <PortableText value={blocks} components={components} />
  </>;
}
