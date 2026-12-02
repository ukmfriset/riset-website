"use client";

import NewsCard from "./NewsCard";

export interface KaryaItem {
  slug: string;
  title: string;
  author: string;
  date: string;
  category: string;
  excerpt: string;
  image?: string;
  imageAlt?: string; // Tambahan properti gambar dari Sanity
  content: unknown;   // Format Rich-Text Sanity
  link: string;   // Link dinamis
}

interface KaryaCardProps {
  item: KaryaItem;
  index: number;
  delay: string;
  isVisible: boolean;
}

export default function KaryaCard(props: KaryaCardProps) {
  return <NewsCard {...props} variant="work" />;
}
