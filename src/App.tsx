import { lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppShell, type Pages } from "./AppShell";
import Index from "./pages/Index.tsx";

const pages: Pages = {
  Index,
  Product: lazy(() => import("./pages/Product.tsx")),
  HowItWorks: lazy(() => import("./pages/HowItWorks.tsx")),
  About: lazy(() => import("./pages/About.tsx")),
  Privacy: lazy(() => import("./pages/Privacy.tsx")),
  Terms: lazy(() => import("./pages/Terms.tsx")),
  Blog: lazy(() => import("./pages/Blog.tsx")),
  BlogPost: lazy(() => import("./pages/BlogPost.tsx")),
  DeleteAccount: lazy(() => import("./pages/DeleteAccount.tsx")),
  AlternativesPage: lazy(() => import("./pages/AlternativesPage.tsx")),
  AlternativesHub: lazy(() => import("./pages/AlternativesPage.tsx").then((module) => ({ default: module.AlternativesHub }))),
  CancelHubPage: lazy(() => import("./pages/CancelHubPage.tsx")),
  CancelGuidePage: lazy(() => import("./pages/CancelGuidePage.tsx")),
};

export default function App() {
  return <BrowserRouter><AppShell pages={pages} /></BrowserRouter>;
}
