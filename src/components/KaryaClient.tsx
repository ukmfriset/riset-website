"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";


import { useMemo } from "react";
import { useListNavigation } from "@/hooks/useListNavigation";
import Link from "next/link";
import { Search, ArrowLeft, ArrowRight } from "lucide-react";
import KaryaCard, { KaryaItem } from "@/components/ui/KaryaCard";


const ITEMS_PER_PAGE = 6;
const PAGINATION_DELTA = 2;

const getVisiblePages = (current: number, total: number): (number | string)[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const range: number[] = [];
  for (let i = Math.max(2, current - PAGINATION_DELTA); i <= Math.min(total - 1, current + PAGINATION_DELTA); i++) {
    range.push(i);
  }
  const pages: (number | string)[] = [1];
  if (range[0] > 2) pages.push("...");
  pages.push(...range);
  if (range[range.length - 1] < total - 1) pages.push("...");
  if (total > 1) pages.push(total);
  return pages;
};


export default function KaryaClient({ initialKarya,total,page,query,category }: { initialKarya: KaryaItem[];total:number;page:number;query:string;category:string }) {
  const {t}=useLanguage();

 const {rawQuery,setRawQuery,pending,navigate}=useListNavigation('/karya',query,category);
 const searchQuery=query;
 const totalPages=Math.max(1,Math.ceil(total/ITEMS_PER_PAGE));
 const currentPageSafe=page;
 const currentKarya=initialKarya;
 const visiblePages=useMemo(()=>getVisiblePages(page,totalPages),[page,totalPages]);
 const goToPage=(p:number)=>navigate(p);
 const goToPrev=()=>navigate(Math.max(1,page-1));
 const goToNext=()=>navigate(Math.min(totalPages,page+1));
 const activeCategory=category ? category[0].toUpperCase()+category.slice(1) : "Semua";
 const setActiveCategory=(cat:string)=>navigate(1,cat==="Semua"?"":cat.toLowerCase());
  return (
    <main aria-busy={pending} style={{ width: "100%", minHeight: "100vh", backgroundColor: "#FAFAFA", paddingBottom: "120px" }}>
      {/* HERO */}
      <section
        style={{
          background: "linear-gradient(to bottom, var(--accent-purple-bg) 0%, #FAFAFA 100%)",
          padding: "clamp(40px, 4vw, 64px) 20px 32px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", maskImage: "linear-gradient(to bottom, #000 0%, #000 15%, transparent 90%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 15%, transparent 90%, transparent 100%)", zIndex: 0 }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "10%",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "var(--accent-purple-bg)",
              opacity: 0.8,
              filter: "blur(80px)",
              zIndex: 0,
            }}
          />
        </div>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "#fff",
              color: "var(--accent-purple-text)",
              padding: "6px 16px",
              borderRadius: 999,
              fontFamily: "var(--font-heading)",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2,
              border: "1px solid var(--accent-purple-border)",
            }}
          >
            {t("KARYA ANGGOTA")}
          </span>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(36px,5vw,56px)",
              fontWeight: 800,
              color: "var(--color-dark-slate)",
              margin: 0,
            }}
          >
            {t("Etalase")}{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--accent-purple-text)" }}>
              {t("Karya")}
            </span>
          </h1>
          <div style={{ position: "relative", width: "100%", maxWidth: 420, marginTop: 8 }}>
            <label htmlFor="search-karya" style={{ position: "absolute", left: -9999 }}>{t("Cari karya")}</label>
            <input
              id="search-karya"
              type="search" maxLength={120}
              placeholder={t("Cari karya...")}
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 48px 12px 24px",
                borderRadius: 999,
                border: "1px solid var(--accent-purple-border)",
                background: "#fff",
                
                fontSize: 15,
              }}
            />
            <span style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Search size={19} color="var(--accent-purple-text)" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* FILTER BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
          marginTop: 24,
          padding: "0 20px",
        }}
      >
        {["Semua", "Essay", "Artikel", "Cerpen", "Puisi"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              cursor: "pointer",
              fontWeight: 700,
              fontFamily: "var(--font-body)",
              fontSize: 14,
              background: activeCategory === cat ? "var(--accent-purple-text)" : "#ffffff",
              color: activeCategory === cat ? "#ffffff" : "var(--color-dark-slate)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              transition: "all 0.2s ease",
              border: activeCategory === cat
                ? "1px solid var(--accent-purple-text)"
                : "1px solid #E2E8F0",
            }}
          >
            {t(cat)}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            marginBottom: 24,
            color: "var(--color-text-muted)",
            textDecoration: "none",
            fontWeight: 700,
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" /> {t("Kembali ke Beranda")}
        </Link>

        {currentKarya.length > 0 ? (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 32,
              }}
            >
              {currentKarya.map((karya, index) => {
                return (
                  <KaryaCard
                    key={karya.link}
                    item={karya}
                    index={index}
                    delay={`${index * 0.05}s`}
                    isVisible={true}
                  />
                );
              })}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <nav
                aria-label={t("Navigasi halaman")}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 60,
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={goToPrev}
                  disabled={currentPageSafe === 1}
                  aria-label={t("Halaman sebelumnya")}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid #E2E8F0",
                    background: currentPageSafe === 1 ? "#F8FAFC" : "#fff",
                    color: "#0F172A",
                    cursor: currentPageSafe === 1 ? "not-allowed" : "pointer",
                    fontWeight: 700,
                    opacity: currentPageSafe === 1 ? 0.5 : 1,
                  }}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>

                {visiblePages.map((page, idx) =>
                  page === "..." ? (
                    <span key={`ellipsis-${idx}`} style={{ color: "#94A3B8", padding: "0 4px" }}>
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => goToPage(page as number)}
                      aria-label={`${t("Halaman")} ${page}`}
                      aria-current={currentPageSafe === page ? "page" : undefined}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        border: currentPageSafe === page ? "none" : "1px solid #E2E8F0",
                        background: currentPageSafe === page ? "var(--accent-purple-text)" : "#fff",
                        color: currentPageSafe === page ? "#fff" : "#0F172A",
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: ".2s",
                      }}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  onClick={goToNext}
                  disabled={currentPageSafe === totalPages}
                  aria-label={t("Halaman berikutnya")}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid #E2E8F0",
                    background: currentPageSafe === totalPages ? "#F8FAFC" : "#fff",
                    color: "#0F172A",
                    cursor: currentPageSafe === totalPages ? "not-allowed" : "pointer",
                    fontWeight: 700,
                    opacity: currentPageSafe === totalPages ? 0.5 : 1,
                  }}
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "70px 20px",
              background: "#fff",
              borderRadius: 24,
              border: "1px dashed #CBD5E1",
            }}
          >
            <h3 style={{ marginBottom: 10, color: "#0F172A" }}>{t("Tidak ada karya ditemukan")}</h3>
            <p style={{ color: "#64748B", margin: 0 }}>
              {searchQuery
                ? `${t("Tidak ada hasil untuk")} "${searchQuery}". ${t("Coba gunakan kata kunci lain.")}`
                : t("Belum ada karya yang tersedia.")}
            </p>
          </div>
        )}
      </div>

      {/* FOOTER INFO */}
      <section
        style={{
          marginTop: "80px",
          padding: "60px 20px",
          background: "#ffffff",
          borderTop: "1px solid #E2E8F0",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                marginBottom: 8,
                fontSize: 24,
                fontWeight: 800,
                color: "var(--color-dark-slate)",
                fontFamily: "var(--font-heading)",
              }}
            >
              {t("Total Karya")}
            </h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: 15 }}>
              {t("Menampilkan")}{" "} <strong>{currentKarya.length}</strong> {t("dari")}{" "}
              <strong>{total}</strong> {t("karya")}
              {searchQuery && ` (${t("pencarian")}: "${searchQuery}")`}
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <div
              style={{
                padding: "12px 20px",
                background: "var(--accent-purple-bg)",
                color: "var(--accent-purple-text)",
                borderRadius: 999,
                fontWeight: 700,
              }}
            >
              {t("Halaman")}{" "} {currentPageSafe} / {totalPages}
            </div>
            <div
              style={{
                padding: "12px 20px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: 999,
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {initialKarya.length} {t("Karya")}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}