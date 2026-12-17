import { Suspense, type ComponentType } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, Navigate, useParams } from "react-router-dom";
import { legacyRedirects } from "./data/seoRedirects";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "./pages/NotFound.tsx";

const SlugRedirect = () => {
  const { slug } = useParams();
  const destination = slug && Object.prototype.hasOwnProperty.call(legacyRedirects, slug) ? legacyRedirects[slug] : undefined;
  return destination ? <Navigate to={destination} replace /> : <NotFound />;
};

const queryClient = new QueryClient();

export type Pages = Record<"Index" | "Product" | "HowItWorks" | "About" | "Privacy" | "Terms" | "Blog" | "BlogPost" | "DeleteAccount" | "AlternativesPage" | "AlternativesHub" | "CancelHubPage" | "CancelGuidePage", ComponentType>;

export const AppShell = ({ pages }: { pages: Pages }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Suspense fallback={<main aria-busy="true" aria-label="Loading page" />}>
        <Routes>
          <Route path="/" element={<pages.Index />} />
          <Route path="/product" element={<pages.Product />} />
          <Route path="/how-it-works" element={<pages.HowItWorks />} />
          <Route path="/about" element={<pages.About />} />
          <Route path="/privacy" element={<pages.Privacy />} />
          <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="/terms" element={<pages.Terms />} />
          <Route path="/blog" element={<pages.Blog />} />
          <Route path="/blog/:slug" element={<pages.BlogPost />} />
          <Route path="/waitlist" element={<Navigate to="/" replace />} />
          <Route path="/delete" element={<pages.DeleteAccount />} />
          <Route path="/alternatives" element={<pages.AlternativesHub />} />
          <Route path="/alternatives/:slug" element={<pages.AlternativesPage />} />
          <Route path="/cancel" element={<pages.CancelHubPage />} />
          <Route path="/cancel/:slug" element={<pages.CancelGuidePage />} />
          <Route path="/:slug" element={<SlugRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </TooltipProvider>
  </QueryClientProvider>
);
