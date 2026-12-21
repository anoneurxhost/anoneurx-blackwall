import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";
import { canonicalUrl } from "@/lib/site";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};

const SOFTWARE = (name: string, path: string, description: string, extra: object = {}) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name,
  url: canonicalUrl(path),
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description,
  ...extra,
});

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/docs/blackwall": { title: "Black Wall OS Documentation", description: "Black Wall OS documentation — installation, syscall bindings, architecture and the enclave security model." },
  "/blackwall": {
    title: "Black Wall OS — Anoneurx Secure Operating System",
    description: "Black Wall is Anoneurx's privacy-first operating system: hardened Rust core, zero telemetry, blazing performance and blockchain-backed identity.",
    image: "/og-images/blackwall/og-imageblackwall.jpg",
    jsonLd: SOFTWARE("Black Wall OS", "/blackwall", "Privacy-first operating system with hardened kernel, zero telemetry and Rust core."),
  },
  "/blackwall/download": { title: "Download Black Wall OS", description: "Get Black Wall OS ISO images, checksums and installation guides." },
  "/blackwall/features": { title: "Black Wall OS Features", description: "Every feature of Black Wall OS — kernel, security, performance, DX." },
  "/blackwall/screenshots": { title: "Black Wall OS Screenshots", description: "Screenshots of the Black Wall desktop, terminal, installer and tooling." },
  "/blackwall/showcase": { title: "Black Wall Showcase", description: "Real hardware, real workloads — Black Wall in production." },
  "/blackwall/about": { title: "About Black Wall OS", description: "The mission, team and philosophy behind Black Wall OS." },
  "/blackwall/faq": { title: "Black Wall FAQ", description: "Frequently asked questions about Black Wall OS." },
  "/blackwall/architecture": { title: "Black Wall Architecture", description: "Kernel, userland and enclave architecture of Black Wall OS." },
  "/blackwall/security": { title: "Black Wall Security", description: "Security model, threat model and audits for Black Wall OS." },
  "/blackwall/performance": { title: "Black Wall Performance", description: "Boot times, memory footprint and workload benchmarks for Black Wall OS." },
  "/blackwall/server": {
    title: "Black Wall Server OS — Coming December 2026",
    description: "Black Wall Server OS — a hardened Anoneurx operating system for servers. Zero-trust, container-native, air-gap capable. Coming Dec 2026.",
    jsonLd: SOFTWARE("Black Wall Server OS", "/blackwall/server", "Hardened server operating system by Anoneurx. Zero-trust, container-native. Coming December 2026.", {
      releaseDate: "2026-12",
      applicationSubCategory: "ServerApplication",
    }),
  },
  "/blackwall/kinet": {
    title: "Black Wall Kinet — Robotics OS",
    description: "Black Wall Kinet is the Black Wall operating system for robotics: a real-time core with motion safety, sensor pipelines, on-device AI and secure fleet updates.",
    jsonLd: SOFTWARE("Black Wall Kinet", "/blackwall/kinet", "Real-time robotics operating system by Anoneurx, built on the Black Wall core.", {
      applicationSubCategory: "Robotics",
    }),
  },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
  "/blackwall/contact": { title: "Contact Black Wall OS", description: "Reach the Black Wall OS team — engineering, security disclosure, OEM and press at blackwall@anoneurx.com." },
  "/blackwall/install": { title: "Install Black Wall OS", description: "Step-by-step installation instructions for Black Wall OS." },
  "/blackwall/support": { title: "Black Wall OS Support", description: "Help with Black Wall OS — installation, drivers, hardening, updates and security reports." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;