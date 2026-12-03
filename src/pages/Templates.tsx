import { useEffect } from "react";
import { Header } from "@/components/Header";
import { GoogleIcon } from "@/components/GoogleIcon";
import { TemplateBrowser } from "@/components/TemplateBrowser";
import { useAuth } from "@/lib/auth";
import { navigate } from "@/lib/router";
import { toast } from "sonner";

export function Templates() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      toast.info("Please sign in or create an account to browse templates.");
      navigate("/login?redirect=/templates");
    }
  }, [loading, user]);

  if (loading || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-hero">
        <GoogleIcon name="sync" className="animate-spin text-[28px] text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hero">
      <Header />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-2">
        <TemplateBrowser onSelectTemplate={(typeId) => navigate(`/create/${typeId}`)} />
      </main>
    </div>
  );
}
