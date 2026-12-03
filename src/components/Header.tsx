import { useEffect, useRef, useState } from "react";
import {
  LogIn,
  LayoutGrid,
  LogOut,
  Menu,
  X,
  Home,
  Briefcase,
  GraduationCap,
  FileText,
  ScanText,
  Receipt,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { navigate, useRoute } from "@/lib/router";
import { useAuth } from "@/lib/auth";
import { countDocuments } from "@/lib/saved";
import { BrandLogo } from "@/components/BrandLogo";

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
    if (!user) {
      toast.info("Please sign in or create an account to start creating documents.");
      navigate(`/login?redirect=${encodeURIComponent(`/create/${id}`)}`);
      return;
    }
    navigate(`/create/${id}`);
  };

  const handleTemplatesClick = () => {
    setMenuOpen(false);
    if (route.path !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toolItems = [
    {
      label: "Job Letter",
      icon: Briefcase,
      active: route.path === "/create/job-application",
      onClick: () => handleNavDoc("job-application"),
    },
    {
      label: "HELSB Appeal",
      icon: GraduationCap,
      active: route.path === "/create/helsb",
      onClick: () => handleNavDoc("helsb"),
    },
    {
      label: "CV Builder",
      icon: FileText,
      active: route.path === "/create/cv",
      onClick: () => handleNavDoc("cv"),
    },
    {
      label: "Business Invoice",
      icon: Receipt,
      active: route.path === "/create/business",
      onClick: () => handleNavDoc("business"),
    },
    {
      label: "Image to Text",
      icon: ScanText,
      active: route.path === "/image-to-text",
      onClick: () => {
        setMenuOpen(false);
        navigate("/image-to-text");
      },
    },
    {
      label: "Templates",
      icon: Layers,
      active: false,
      onClick: handleTemplatesClick,
    },
  ];

  return (
    <div ref={menuRef} className="relative">
      {/* Primary Bar */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-card/95 backdrop-blur">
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
                  <LayoutGrid className="size-4" />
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
                  <LogOut className="size-4" />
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
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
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
                  <Home className="size-4 text-primary" /> Homepage
                </button>
                <button
                  onClick={() => handleNavDoc("job-application")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <Briefcase className="size-4 text-primary" /> Job Application Letter
                </button>
                <button
                  onClick={() => handleNavDoc("helsb")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <GraduationCap className="size-4 text-primary" /> HELSB Loan Appeal
                </button>
                <button
                  onClick={() => handleNavDoc("cv")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <FileText className="size-4 text-primary" /> Zambian CV Builder
                </button>
                <button
                  onClick={() => handleNavDoc("business")}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <Receipt className="size-4 text-primary" /> Quotation &amp; Invoice
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/image-to-text");
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <ScanText className="size-4 text-primary" /> Image to Text
                </button>
                <button
                  onClick={handleTemplatesClick}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  <Layers className="size-4 text-primary" /> Document Templates
                </button>
                {user ? (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      void signOut();
                      navigate("/");
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-destructive transition hover:bg-destructive/10 sm:hidden"
                  >
                    <LogOut className="size-4" /> Log out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/login?mode=signup");
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-primary transition hover:bg-secondary/70"
                  >
                    <LogIn className="size-4" /> Create free account
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Scrollable Tool Strip Inspired by Reference Screenshot */}
      <nav
        aria-label="Document tools"
        className="border-b border-border/70 bg-card/85 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-7 overflow-x-auto px-5 py-3.5 [scrollbar-width:none] md:justify-center md:gap-9">
          {toolItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`group flex shrink-0 items-center gap-2.5 whitespace-nowrap border-b-2 py-1.5 text-sm font-medium transition-colors sm:text-[15px] ${
                  item.active
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon
                  className={`size-5 shrink-0 transition-colors ${
                    item.active ? "text-primary" : "text-foreground/70 group-hover:text-primary"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
