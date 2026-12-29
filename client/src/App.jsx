import React, { useCallback, useEffect, useState } from "react";
import { api, getAuthToken, getMyTicketIds, rememberTicketId, setAuthToken } from "./api/client.js";
import { FALLBACK_CASES, FALLBACK_SERVICES } from "./data/fallbackData.js";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import MetricsBand from "./components/MetricsBand.jsx";
import VisionMission from "./components/VisionMission.jsx";
import ServicesCatalog from "./components/ServicesCatalog.jsx";
import DiagnosticEstimator from "./components/DiagnosticEstimator.jsx";
import ProcessPipeline from "./components/ProcessPipeline.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Pricing from "./components/Pricing.jsx";
import FaqSection from "./components/FaqSection.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import IntakeModal from "./components/IntakeModal.jsx";
import DetailModal from "./components/DetailModal.jsx";
import TicketPortalDrawer from "./components/TicketPortalDrawer.jsx";
import AdminLoginModal from "./components/AdminLoginModal.jsx";
import ToastStack from "./components/ToastStack.jsx";

export default function App() {
  const [dbStatus, setDbStatus] = useState("checking");
  const [user, setUser] = useState(null);

  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [serviceCategory, setServiceCategory] = useState("All");
  const [serviceSearch, setServiceSearch] = useState("");

  const [cases, setCases] = useState(FALLBACK_CASES);

  const [tickets, setTickets] = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(false);
  const [portalFilter, setPortalFilter] = useState("All");
  const [lookupEmail, setLookupEmail] = useState("");

  const [intakeOpen, setIntakeOpen] = useState(false);
  const [intakePrefill, setIntakePrefill] = useState(null);
  const [detail, setDetail] = useState(null);
  const [portalOpen, setPortalOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  /* Check API / MongoDB health & existing JWT session */
  useEffect(() => {
    api
      .health()
      .then((res) => setDbStatus(res.db || "connected"))
      .catch(() => setDbStatus("offline"));

    if (getAuthToken()) {
      api
        .me()
        .then((res) => setUser(res.user))
        .catch(() => setAuthToken(""));
    }
  }, []);

  /* Fetch Services (with graceful fallback when API/DB offline) */
  useEffect(() => {
    let active = true;
    setServicesLoading(true);

    const timer = setTimeout(async () => {
      try {
        const res = await api.getServices({ category: serviceCategory, q: serviceSearch });
        if (active && Array.isArray(res.services) && res.services.length > 0) {
          setServices(res.services);
          setServicesLoading(false);
          return;
        }
        if (active && Array.isArray(res.services) && res.services.length === 0) {
          setServices([]);
          setServicesLoading(false);
          return;
        }
      } catch {
        // Fallback client-side filter when API is offline
      }

      if (!active) return;
      const q = serviceSearch.trim().toLowerCase();
      setServices(
        FALLBACK_SERVICES.filter((svc) => {
          const catOk = serviceCategory === "All" || svc.category === serviceCategory;
          const textOk =
            !q ||
            `${svc.title} ${svc.summary} ${svc.category} ${svc.bullets.join(" ")}`
              .toLowerCase()
              .includes(q);
          return catOk && textOk;
        })
      );
      setServicesLoading(false);
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [serviceCategory, serviceSearch]);

  /* Fetch Case Studies */
  useEffect(() => {
    api
      .getCases()
      .then((res) => {
        if (Array.isArray(res.cases) && res.cases.length > 0) setCases(res.cases);
      })
      .catch(() => {
        // Keep fallback cases
      });
  }, []);

  /* Fetch Tickets */
  const refreshTickets = useCallback(async () => {
    setTicketsLoading(true);
    try {
      const res = await api.listTickets({
        status: portalFilter,
        ids: user ? [] : getMyTicketIds(),
        email: user ? "" : lookupEmail,
      });
      setTickets(res.tickets || []);
    } catch {
      setTickets([]);
    } finally {
      setTicketsLoading(false);
    }
  }, [portalFilter, lookupEmail, user]);

  useEffect(() => {
    refreshTickets();
  }, [refreshTickets]);

  function openIntakeWithPrefill(prefill = null) {
    setIntakePrefill(prefill ? { ...prefill, _ts: Date.now() } : null);
    setIntakeOpen(true);
  }

  function handleTicketCreated(ticket) {
    if (ticket?.ticketId) rememberTicketId(ticket.ticketId);
    refreshTickets();
    setPortalFilter("All");
  }

  function handleLogout() {
    setAuthToken("");
    setUser(null);
    showToast("Signed out of admin mode");
  }

  const activeTicketCount = tickets.filter((t) => t.status !== "Resolved").length;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header
        ticketCount={activeTicketCount}
        user={user}
        onOpenIntake={() => openIntakeWithPrefill()}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main id="main-content">
        <Hero onOpenIntake={() => openIntakeWithPrefill()} />
        <MetricsBand />
        <VisionMission />

        <ServicesCatalog
          services={services}
          loading={servicesLoading}
          category={serviceCategory}
          search={serviceSearch}
          onCategoryChange={setServiceCategory}
          onSearchChange={setServiceSearch}
          onViewService={(svc) => setDetail({ type: "service", data: svc })}
          onBookService={(svc) =>
            openIntakeWithPrefill({
              category: svc.category,
              plan: `${svc.title} (${svc.price})`,
            })
          }
        />

        <DiagnosticEstimator onBookEstimate={(prefill) => openIntakeWithPrefill(prefill)} />
        <ProcessPipeline />

        <CaseStudies
          cases={cases}
          onViewCase={(cs) => setDetail({ type: "case", data: cs })}
        />

        <Pricing onSelectPlan={(prefill) => openIntakeWithPrefill(prefill)} />
        <FaqSection />

        <ContactForm
          prefill={intakePrefill}
          onTicketCreated={handleTicketCreated}
          onOpenPortal={() => setPortalOpen(true)}
          showToast={showToast}
        />
      </main>

      <Footer
        dbStatus={dbStatus}
        user={user}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onLogout={handleLogout}
        showToast={showToast}
      />

      <IntakeModal
        open={intakeOpen}
        prefill={intakePrefill}
        onClose={() => setIntakeOpen(false)}
        onCreated={(t) => {
          handleTicketCreated(t);
          setPortalOpen(true);
        }}
        showToast={showToast}
      />

      <DetailModal
        detail={detail}
        onClose={() => setDetail(null)}
        onAction={(d) => {
          setDetail(null);
          if (d.type === "service") {
            openIntakeWithPrefill({
              category: d.data.category,
              plan: `${d.data.title} (${d.data.price})`,
            });
          } else {
            openIntakeWithPrefill({
              category: d.data.category,
              details: `Similar to case study "${d.data.title}": `,
            });
          }
        }}
      />

      <TicketPortalDrawer
        open={portalOpen}
        tickets={tickets}
        loading={ticketsLoading}
        user={user}
        statusFilter={portalFilter}
        onStatusFilterChange={setPortalFilter}
        onLookupEmail={(email) => setLookupEmail(email)}
        onRefresh={refreshTickets}
        onClose={() => setPortalOpen(false)}
        onNewTicket={() => {
          setPortalOpen(false);
          openIntakeWithPrefill();
        }}
        onOpenAdmin={() => {
          setPortalOpen(false);
          setAdminOpen(true);
        }}
        showToast={showToast}
      />

      <AdminLoginModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onLoginSuccess={(u) => {
          setUser(u);
          setPortalOpen(true);
        }}
        showToast={showToast}
      />

      <ToastStack toasts={toasts} />
    </>
  );
}
