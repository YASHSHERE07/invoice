import React, { Suspense, lazy, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import AppShell from "../layout/AppShell.jsx";
import SelectedInvoicePaper from "../pages/Invoices/SelectedInvoicePaper.jsx";
import HomePage from "../pages/HomePage.jsx";
import FeaturesPage from "../pages/FeaturesPage.jsx";

const InvoicesPage = lazy(() => import("../pages/Invoices/InvoicesPage.jsx"));
const TemplatesPage = lazy(
  () => import("../pages/Templates/TemplatesPage.jsx"),
);
const SettingsPage = lazy(() => import("../pages/Settings/SettingsPage.jsx"));

function PageFallback() {
  return (
    <div className="p-6">
      <div className="h-5 w-40 rounded bg-slate-200 animate-pulse" />
      <div className="mt-4 space-y-2">
        <div className="h-4 w-full rounded bg-slate-200 animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-slate-200 animate-pulse" />
        <div className="h-4 w-2/3 rounded bg-slate-200 animate-pulse" />
      </div>
    </div>
  );
}

function PrintRoute() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const from =
      new URLSearchParams(location.search).get("from") || "/invoices";

    const onAfterPrint = () => {
      window.removeEventListener("afterprint", onAfterPrint);
      navigate(from, { replace: true });
    };

    window.addEventListener("afterprint", onAfterPrint);

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      window.removeEventListener("afterprint", onAfterPrint);
    };
  }, [navigate, location.search]);

  return (
    <>
      <div className="screen-only sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between p-3">
          <div className="text-sm font-semibold">Print View (A4)</div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-md bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      <div className="print-root mx-auto max-w-4xl p-4">
        <SelectedInvoicePaper mode="print" />
      </div>
    </>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<AppShell />}>
          <Route path="/invoices" element={<InvoicesPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="/print" element={<PrintRoute />} />

        <Route
          path="*"
          element={
            <>
              <div className="p-8 text-center">
                <div className="text-xl font-semibold">404</div>
                <div className="mt-2 text-slate-600">
                  This page doesn’t exist.
                </div>
              </div>
            </>
          }
        />
      </Routes>
    </Suspense>
  );
}
