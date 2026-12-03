import { useEffect } from "react";
import { Toaster } from "sonner";
import { useRoute, matchRoute, navigate } from "@/lib/router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Home } from "@/pages/Home";
import { Create } from "@/pages/Create";
import { ImageToText } from "@/pages/ImageToText";
import { Landing, LANDINGS } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { ResetPassword } from "@/pages/ResetPassword";
import { Account } from "@/pages/Account";
import { Templates } from "@/pages/Templates";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { PrivacyPolicy } from "@/pages/PrivacyPolicy";
import { Terms } from "@/pages/Terms";
import { getDocType } from "@/lib/documents";

type MetaInfo = {
  title: string;
  description: string;
  canonical: string;
  jsonLd?: Record<string, unknown>;
};

function getMeta(path: string): MetaInfo {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://zalemba.vercel.app";
  const canonicalUrl = `${origin}${path === "/" ? "/" : path}`;

  if (path === "/") {
    return {
      title: "Zalemba – Free AI Letter Writer & Zambian Letter Format",
      description:
        "Free AI letter writer for Zambia. Generate job application letters, no-experience samples, HELSB appeals, Zambian CVs, and ZMW quotations with PDF download.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/about") {
    return {
      title: "About Zalemba – Zambian Letter & CV Formatting Tools | ZEDBUTE TECH SERVICES",
      description:
        "Learn about Zalemba, operated by ZEDBUTE TECH SERVICES in Lusaka, Zambia, helping students, job seekers, and small businesses format official documents.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/contact") {
    return {
      title: "Contact Us – Zalemba Support & Inquiries | ZEDBUTE TECH SERVICES",
      description:
        "Contact ZEDBUTE TECH SERVICES in Lusaka, Zambia at zedbute@gmail.com for Zalemba support, feedback, or privacy and data requests.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/privacy-policy") {
    return {
      title: "Privacy Policy – Cookies, Google AdSense & Data Protection | Zalemba",
      description:
        "Read Zalemba's Privacy Policy covering data handling, browser cookies, Google AdSense third-party ad cookies, and how to opt out of personalized ads.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/terms") {
    return {
      title: "Terms of Service – Usage Guidelines & Legal Notice | Zalemba",
      description:
        "Review the Terms of Service for using Zalemba's free Zambian letter writer, CV builder, sample PDFs, and Image to Text tools.",
      canonical: canonicalUrl,
    };
  }

  const createMatch = matchRoute("/create/$type", path);
  if (createMatch) {
    const t = getDocType(createMatch.type);
    if (t) {
      return {
        title: t.seo.title,
        description: t.seo.description,
        canonical: canonicalUrl,
      };
    }
  }

  const landingMatch = matchRoute("/landing/$slug", path);
  if (landingMatch) {
    const l = LANDINGS[landingMatch.slug];
    if (l) {
      return {
        title: l.metaTitle,
        description: l.metaDescription,
        canonical: canonicalUrl,
        jsonLd: l.steps
          ? {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: l.h1,
              description: l.metaDescription,
              step: l.steps.map((text, idx) => ({
                "@type": "HowToStep",
                position: idx + 1,
                name: text,
                text,
              })),
            }
          : undefined,
      };
    }
  }

  if (path === "/image-to-text") {
    return {
      title: "Image to Text Converter — Free OCR Online | Zalemba",
      description:
        "Upload an image or screenshot and extract its text instantly. Free image to text converter with OCR — edit, copy, download, or use the text to create a document.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/templates") {
    return {
      title: "Document Templates — Zambian Letter & CV Formats | Zalemba",
      description:
        "Browse official Zambian document templates including HELSB appeals, job applications, CVs, and ZRA-aligned invoices.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/login") {
    return {
      title: "Log In to Zalemba – Access Saved Letters & CVs",
      description:
        "Sign in to your Zalemba account to manage, edit, and export your saved Zambian letters, CVs, HELSB appeals, and business quotations.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/signup") {
    return {
      title: "Create a Free Zalemba Account – Save Your Documents",
      description:
        "Create a free Zalemba account to store your Zambian job letters, CVs, and HELSB appeals securely and access document templates anytime.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/forgot-password" || path === "/reset-password") {
    return {
      title: "Reset Your Password – Zalemba Account Recovery",
      description:
        "Recover access to your Zalemba account by requesting a password reset link or setting a new password.",
      canonical: canonicalUrl,
    };
  }

  if (path === "/account") {
    return {
      title: "Saved Documents Dashboard – Manage Letters & CVs | Zalemba",
      description:
        "View, search, edit, print, and download your saved Zambian formal letters, CVs, and quotations from your Zalemba dashboard.",
      canonical: canonicalUrl,
    };
  }

  return {
    title: "Page Not Found (404) | Zalemba",
    description:
      "The requested page could not be found on Zalemba. Return to the homepage to create Zambian letters, CVs, and formal documents.",
    canonical: canonicalUrl,
  };
}

function setMeta(path: string) {
  const meta = getMeta(path);
  document.title = meta.title;

  const setOrCreate = (selector: string, attr: string, value: string) => {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      if (selector.startsWith("meta[name")) {
        el.setAttribute("name", selector.match(/name="(.+?)"/)?.[1] ?? "");
      } else if (selector.startsWith("meta[property")) {
        el.setAttribute("property", selector.match(/property="(.+?)"/)?.[1] ?? "");
      }
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  setOrCreate('meta[name="description"]', "content", meta.description);
  setOrCreate('meta[property="og:title"]', "content", meta.title);
  setOrCreate('meta[property="og:description"]', "content", meta.description);
  setOrCreate('meta[property="og:url"]', "content", meta.canonical);
  setOrCreate('meta[property="og:type"]', "content", "website");
  setOrCreate('meta[name="twitter:title"]', "content", meta.title);
  setOrCreate('meta[name="twitter:description"]', "content", meta.description);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.canonical;

  const existingSchema = document.getElementById("route-jsonld");
  if (meta.jsonLd) {
    const script = existingSchema || document.createElement("script");
    script.id = "route-jsonld";
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(meta.jsonLd);
    if (!existingSchema) document.head.appendChild(script);
  } else if (existingSchema) {
    existingSchema.remove();
  }
}

function App() {
  const route = useRoute();

  useEffect(() => {
    setMeta(route.path);
  }, [route.path]);

  const createRouteMatch = matchRoute("/create/$type", route.path);
  let page: React.ReactNode;
  if (route.path === "/") {
    page = <Home />;
  } else if (route.path === "/about") {
    page = <About />;
  } else if (route.path === "/contact") {
    page = <Contact />;
  } else if (route.path === "/privacy-policy") {
    page = <PrivacyPolicy />;
  } else if (route.path === "/terms") {
    page = <Terms />;
  } else if (createRouteMatch) {
    page = <Create key={createRouteMatch.type} />;
  } else if (route.path === "/image-to-text") {
    page = <ImageToText />;
  } else if (matchRoute("/landing/$slug", route.path)) {
    page = <Landing />;
  } else if (route.path === "/login" || route.path === "/signup" || route.path === "/forgot-password") {
    page = <Login />;
  } else if (route.path === "/reset-password") {
    page = <ResetPassword />;
  } else if (route.path === "/account") {
    page = <Account />;
  } else if (route.path === "/templates") {
    page = <Templates />;
  } else {
    page = (
      <div className="min-h-screen bg-hero flex flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center px-4 py-20">
          <div className="max-w-md text-center">
            <h1 className="text-7xl font-bold text-foreground">404</h1>
            <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Go home
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {page}
      <Toaster position="top-center" />
    </>
  );
}

export default App;
