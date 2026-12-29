/* In-memory fallback store used ONLY when MongoDB is disconnected during local testing.
   As soon as MONGODB_URI connects, all routes read/write directly to MongoDB. */

const memoryTickets = [
  {
    ticketId: "ARF-2026-1042",
    name: "Demo Workspace",
    email: "demo@example.com",
    company: "Northstar SaaS",
    category: "Performance",
    severity: "P2 - High",
    plan: "Rescue Sprint ($2,400)",
    details:
      "Dashboard analytics endpoint slows down past 3.5s after nightly sync completes.",
    status: "In Progress",
    isDemo: true,
    attachment: {
      originalName: "slow-query-explain.log",
      storedName: "",
      sizeBytes: 43008,
      mimeType: "text/plain",
    },
    comments: [
      {
        _id: "demo-c1",
        author: "Arohaforever Triage",
        role: "engineer",
        text: "Reproduced slow seq scan on events table. Testing composite index in staging.",
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function memCreateTicket(doc) {
  const now = new Date().toISOString();
  const ticket = {
    ...doc,
    comments: (doc.comments || []).map((c, idx) => ({
      _id: `mc-${Date.now()}-${idx}`,
      ...c,
      createdAt: now,
    })),
    createdAt: now,
    updatedAt: now,
  };
  memoryTickets.unshift(ticket);
  return ticket;
}

export function memFindTickets({ status, ids, email, isAdmin }) {
  return memoryTickets.filter((t) => {
    if (status && status !== "All" && t.status !== status) return false;
    if (isAdmin) return true;
    const matchId = ids?.length && ids.includes(t.ticketId.toUpperCase());
    const matchEmail = email && t.email.toLowerCase() === email.toLowerCase();
    if (email && ids?.length) return matchEmail || matchId;
    if (email) return matchEmail;
    if (ids?.length) return matchId || t.isDemo;
    return t.isDemo;
  });
}

export function memFindOne(ticketId) {
  const id = ticketId.toUpperCase();
  return memoryTickets.find((t) => t.ticketId === id) || null;
}

export function memAddComment(ticketId, comment) {
  const ticket = memFindOne(ticketId);
  if (!ticket) return null;
  const entry = {
    _id: `mc-${Date.now()}`,
    ...comment,
    createdAt: new Date().toISOString(),
  };
  ticket.comments.push(entry);
  ticket.updatedAt = new Date().toISOString();
  return { ticket, comment: entry };
}

export function memUpdateStatus(ticketId, status, author) {
  const ticket = memFindOne(ticketId);
  if (!ticket) return null;
  ticket.status = status;
  ticket.updatedAt = new Date().toISOString();
  ticket.comments.push({
    _id: `mc-${Date.now()}`,
    author,
    role: "system",
    text: `Ticket status updated to ${status}.`,
    createdAt: ticket.updatedAt,
  });
  return ticket;
}

export function memDeleteTicket(ticketId) {
  const id = ticketId.toUpperCase();
  const idx = memoryTickets.findIndex((t) => t.ticketId === id);
  if (idx === -1) return null;
  const [removed] = memoryTickets.splice(idx, 1);
  return removed;
}
