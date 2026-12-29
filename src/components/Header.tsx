import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { navigate, useRoute } from "@/lib/router";
import { useAuth } from "@/lib/auth";
import { countDocuments } from "@/lib/saved";
import { BrandLogo } from "@/components/BrandLogo";
import { GoogleIcon } from "@/components/GoogleIcon";

export function Header() {
  const route = useRoute();
  const { user, signOut } = useAuth();
  const [count, setCount] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [route.path]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!user) {
      setCount(null);
      return;
    }
    let active = true;
    countDocuments()
      .then((n) => active && setCount(n))
      .catch(() => active && setCount(null));
    return () => {
      active = false;
    };
  }, [user, route.path]);

  const handleNavDoc = (id: string) => {
    setMenuOpen(false);
    navigate(`/create/${id}`);
  };

  const handleTemplatesClick = () => {
    setMenuOpen(false);
    if (!user) {
      toast.info("Please sign in or create an account to browse templates.");
      navigate("/login?redirect=/templates");
      return;
    }
    navigate("/templates");
  };

  const toolItems = [
    {
      label: "Job Letter",
      icon: "work",
      active: route.path === "/create/job-application",
      onClick: () => handleNavDoc("job-application"),
    },
    {
      label: "HELSB Appeal",
      icon: "school",
      active: route.path === "/create/helsb",
      onClick: () => handleNavDoc("helsb"),
    },
    {
      label: "CV Builder",
      icon: "description",
      active: route.path === "/create/cv",
      onClick: () => handleNavDoc("cv"),
    },
    {
      label: "Business Invoice",
      icon: "receipt_long",
      active: route.path === "/create/business",
      onClick: () => handleNavDoc("business"),
    },
    {
      label: "Visa SOP",
      icon: "flight_takeoff",
      active: route.path === "/create/student-visa-sop",
      onClick: () => handleNavDoc("student-visa-sop"),
    },
    {
      label: "ATS Resume",
      icon: "fact_check",
      active: route.path === "/create/ats-resume",
      onClick: () => handleNavDoc("ats-resume"),
    },
    {
      label: "Image to Text",
      icon: "document_scanner",
      active: route.path === "/image-to-text",
      onClick: () => {
        setMenuOpen(false);
        navigate("/image-to-text");
      },
    },
    {
      label: "Templates",
      icon: "layers",
      active: route.path === "/templates",
      onClick: handleTemplatesClick,
    },
  ];

  return (
    <div ref={menuRef} className="relative">
      {/* Primary Bar with 3D beveled edge */}
      <header className="sticky top-0 z-30 border-b-2 border-primary/25 bg-card/95 shadow-[0_4px_12px_rgba(0,0,0,0.06)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:py-4.5">
          <button
            onClick={() => navigate("/")}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-foreground"
          >
            <BrandLogo className="h-9 w-auto" />
            <span>Zalemba</span>
          </button>

          <div className="flex shrink-0 items-center gap-3">
            {user ? (
              <>
                <button
                  onClick={() => navigate("/account")}
                  data-testid="header-account-btn"
                  className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
                >
                  <GoogleIcon name="grid_view" className="text-[18px]" />
                  My documents{count !== null && count > 0 ? ` (${count})` : ""}
                </button>
                <button
                  onClick={() => {
                    void signOut();
                    navigate("/");
                  }}
                  data-testid="header-logout-btn"
                  className="hidden sm:flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40"
                  aria-label="Log out"
                >
                  <GoogleIcon name="logout" className="text-[18px]" />
                  Log out
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate("/login")}
                data-testid="header-login-btn"
                className="flex shrink-0 items-center justify-center whitespace-nowrap rounded-[8px] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
              >
                Log in
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              data-testid="header-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid size-11 shrink-0 place-items-center rounded-full text-foreground transition hover:bg-secondary/80"
            >
              <GoogleIcon name={menuOpen ? "close" : "menu"} className="text-[24px]" />
            </button>
          </div>
        </div>

        {/* Hamburger Menu Drawer */}
        {menuOpen && (
          <div className="border-t border-border/70 bg-card shadow-paper">
            <div className="mx-auto max-w-6xl px-5 py-4">
              <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="home" className="text-[19px] text-primary" /> Homepage
                </button>
                <button
                  onClick={() => handleNavDoc("job-application")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="work" className="text-[19px] text-primary" /> Job Application Letter
                </button>
                <button
                  onClick={() => handleNavDoc("helsb")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="school" className="text-[19px] text-primary" /> HELSB Loan Appeal
                </button>
                <button
                  onClick={() => handleNavDoc("cv")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="description" className="text-[19px] text-primary" /> Zambian CV Builder
                </button>
                <button
                  onClick={() => handleNavDoc("business")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="receipt_long" className="text-[19px] text-primary" /> Quotation &amp; Invoice
                </button>
                <button
                  onClick={() => handleNavDoc("student-visa-sop")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="flight_takeoff" className="text-[19px] text-primary" /> Student Visa SOP
                </button>
                <button
                  onClick={() => handleNavDoc("ats-resume")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="fact_check" className="text-[19px] text-primary" /> ATS Resume Converter
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/image-to-text");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="document_scanner" className="text-[19px] text-primary" /> Image to Text
                </button>
                <button
                  onClick={handleTemplatesClick}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="layers" className="text-[19px] text-primary" /> Document Templates
                </button>
                <a
                  href="/landing/zambian-letter-format"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/landing/zambian-letter-format");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="menu_book" className="text-[19px] text-primary" /> Letter Guides &amp; Samples
                </a>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/about");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="info" className="text-[19px] text-primary" /> About Zalemba
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/contact");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="mail" className="text-[19px] text-primary" /> Contact Us
                </a>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/privacy-policy");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="policy" className="text-[19px] text-primary" /> Privacy Policy
                </a>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/terms");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GoogleIcon name="gavel" className="text-[19px] text-primary" /> Terms of Service
                </a>
                {user ? (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      void signOut();
                      navigate("/");
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-destructive transition hover:bg-destructive/10 sm:hidden"
                  >
                    <GoogleIcon name="logout" className="text-[19px]" /> Log out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/login?mode=signup");
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-primary transition hover:bg-secondary/70"
                  >
                    <GoogleIcon name="login" className="text-[19px]" /> Create free account
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Scrollable Breadcrumb / Category Navigation Bar */}
      <nav
        aria-label="Document tools"
        className="border-b border-border/80 bg-card/95 shadow-xs backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:justify-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
          >
            <GoogleIcon name="home" className="text-[16px]" />
            <span>Home</span>
          </button>
          {toolItems.map((item, idx) => {
            const isLast = idx === toolItems.length - 1;
            return (
              <div key={item.label} className="flex shrink-0 items-center gap-2">
                <GoogleIcon name="chevron_right" className="text-[15px] text-muted-foreground/60" />
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                    item.active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <GoogleIcon
                    name={item.icon}
                    filled={item.active}
                    className={`text-[16px] ${item.active ? "text-primary" : "text-muted-foreground/80"}`}
                  />
                  <span>{item.label}</span>
                </button>
              </div>
            );
          })}

        </div>
      </nav>
    </div>
  );
}
