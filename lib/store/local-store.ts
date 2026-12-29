import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {
  BIOLOGY_COURSE_SEED,
  COURSES_CATALOG,
  type CourseSeed,
  type CourseStatus,
} from "@/lib/constants";
import {
  generateCertificateCode,
  generateInvoiceNumber,
  generateOrderRef,
} from "@/lib/codes";

export interface StoredLead {
  id: string;
  type:
    | "CONSULTATION"
    | "DEMO_CLASS"
    | "BIOLOGY_WAITLIST"
    | "COURSE_WAITLIST"
    | "CONTACT";
  name: string;
  phone?: string;
  email?: string;
  courseOrService?: string;
  preferredSlot?: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export interface StoredOrder {
  id: string;
  orderRef: string;
  invoiceNumber?: string;
  userEmail: string;
  studentName: string;
  orderType: "COURSE" | "CONSULTATION" | "PRODUCT";
  itemRefId: string;
  itemTitle: string;
  amountInr: number;
  currency: "INR";
  status: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  /** Tracks simulated gateway capture when webhook hasn't synced yet */
  gatewayCaptured?: boolean;
  createdAt: string;
  paidAt?: string;
}

export interface StoredEntitlement {
  id: string;
  userEmail: string;
  courseSlug: string;
  orderId?: string;
  status: "ACTIVE" | "REVOKED";
  grantedBy: "WEBHOOK" | "RECONCILE" | "ADMIN_OVERRIDE";
  validUntil: null; // Always Lifetime Validity
  grantedAt: string;
}

export interface StoredProgress {
  userEmail: string;
  courseSlug: string;
  moduleId: string;
  watchedPct: number;
  completed: boolean;
  updatedAt: string;
}

export interface StoredCertificate {
  id: string;
  certCode: string;
  userEmail: string;
  courseSlug: string;
  studentNameSnapshot: string;
  courseTitleSnapshot: string;
  issuedAt: string;
  status: "VALID" | "REVOKED";
}

export interface StoredSupportTicket {
  id: string;
  orderId?: string;
  category:
    | "VIDEO_LOCKED_AFTER_PAYMENT"
    | "PAYMENT"
    | "CERTIFICATE"
    | "GENERAL";
  email: string;
  phone?: string;
  razorpayPaymentId?: string;
  message: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  resolutionNote?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface StoredWebhookEvent {
  eventId: string;
  eventType: string;
  processedAt: string;
}

interface LocalDatabase {
  coursesOverrides: Record<string, { status: CourseStatus; priceInr: number | null }>;
  leads: StoredLead[];
  orders: StoredOrder[];
  entitlements: StoredEntitlement[];
  progress: StoredProgress[];
  certificates: StoredCertificate[];
  supportTickets: StoredSupportTicket[];
  webhookEvents: StoredWebhookEvent[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "sanctuary-store.json");

function createEmptyDb(): LocalDatabase {
  return {
    coursesOverrides: {},
    leads: [],
    orders: [],
    entitlements: [],
    progress: [],
    certificates: [],
    supportTickets: [],
    webhookEvents: [],
  };
}

function readDb(): LocalDatabase {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return createEmptyDb();
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalDatabase>;
    return { ...createEmptyDb(), ...parsed };
  } catch {
    return createEmptyDb();
  }
}

function writeDb(db: LocalDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
}

function uid(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(5).toString("hex")}`;
}

export function getAllCoursesWithOverrides(): CourseSeed[] {
  const db = readDb();
  const list = [...COURSES_CATALOG, BIOLOGY_COURSE_SEED];
  return list.map((course) => {
    const ov = db.coursesOverrides[course.slug];
    if (!ov) return course;
    return { ...course, status: ov.status, priceInr: ov.priceInr };
  });
}

export function getCourseBySlug(slug: string): CourseSeed | undefined {
  return getAllCoursesWithOverrides().find((c) => c.slug === slug);
}

export function updateCourseOverride(
  slug: string,
  status: CourseStatus,
  priceInr?: number | null
): CourseSeed | null {
  const db = readDb();
  const base = [...COURSES_CATALOG, BIOLOGY_COURSE_SEED].find(
    (c) => c.slug === slug
  );
  if (!base) return null;

  db.coursesOverrides[slug] = {
    status,
    priceInr: priceInr !== undefined ? priceInr : base.priceInr,
  };
  writeDb(db);
  return { ...base, ...db.coursesOverrides[slug] };
}

export function addLead(input: Omit<StoredLead, "id" | "status" | "createdAt">): StoredLead {
  const db = readDb();
  const lead: StoredLead = {
    ...input,
    id: uid("lead"),
    status: "NEW",
    createdAt: new Date().toISOString(),
  };
  db.leads.unshift(lead);
  writeDb(db);
  return lead;
}

export function listLeads(): StoredLead[] {
  return readDb().leads;
}

export function createLocalOrder(input: {
  userEmail: string;
  studentName: string;
  orderType: "COURSE" | "CONSULTATION" | "PRODUCT";
  itemRefId: string;
  itemTitle: string;
  amountInr: number;
  razorpayOrderId: string;
  gatewayCaptured?: boolean;
}): StoredOrder {
  const db = readDb();
  const order: StoredOrder = {
    id: uid("ord"),
    orderRef: generateOrderRef(),
    userEmail: input.userEmail.toLowerCase(),
    studentName: input.studentName,
    orderType: input.orderType,
    itemRefId: input.itemRefId,
    itemTitle: input.itemTitle,
    amountInr: input.amountInr,
    currency: "INR",
    status: "PENDING",
    razorpayOrderId: input.razorpayOrderId,
    gatewayCaptured: input.gatewayCaptured ?? false,
    createdAt: new Date().toISOString(),
  };
  db.orders.unshift(order);
  writeDb(db);
  return order;
}

export function listOrders(emailFilter?: string): StoredOrder[] {
  const db = readDb();
  if (!emailFilter) return db.orders;
  const norm = emailFilter.toLowerCase();
  return db.orders.filter((o) => o.userEmail === norm);
}

export function getOrderById(orderId: string): StoredOrder | undefined {
  return readDb().orders.find(
    (o) => o.id === orderId || o.orderRef === orderId || o.razorpayOrderId === orderId
  );
}

export function hasProcessedWebhook(eventId: string): boolean {
  return readDb().webhookEvents.some((e) => e.eventId === eventId);
}

export function recordWebhookEvent(eventId: string, eventType: string): void {
  const db = readDb();
  if (db.webhookEvents.some((e) => e.eventId === eventId)) return;
  db.webhookEvents.push({
    eventId,
    eventType,
    processedAt: new Date().toISOString(),
  });
  writeDb(db);
}

export function markOrderPaidAndGrantEntitlement(params: {
  orderId: string;
  razorpayPaymentId: string;
  grantedBy: "WEBHOOK" | "RECONCILE" | "ADMIN_OVERRIDE";
}): { order: StoredOrder; entitlement?: StoredEntitlement } | null {
  const db = readDb();
  const order = db.orders.find(
    (o) =>
      o.id === params.orderId ||
      o.orderRef === params.orderId ||
      o.razorpayOrderId === params.orderId
  );
  if (!order) return null;

  order.status = "PAID";
  order.razorpayPaymentId = params.razorpayPaymentId;
  order.gatewayCaptured = true;
  if (!order.invoiceNumber) order.invoiceNumber = generateInvoiceNumber();
  if (!order.paidAt) order.paidAt = new Date().toISOString();

  let entitlement: StoredEntitlement | undefined;
  if (order.orderType === "COURSE") {
    const existing = db.entitlements.find(
      (e) =>
        e.userEmail === order.userEmail && e.courseSlug === order.itemRefId
    );
    if (existing) {
      existing.status = "ACTIVE";
      existing.grantedBy = params.grantedBy;
      existing.orderId = order.id;
      entitlement = existing;
    } else {
      entitlement = {
        id: uid("ent"),
        userEmail: order.userEmail,
        courseSlug: order.itemRefId,
        orderId: order.id,
        status: "ACTIVE",
        grantedBy: params.grantedBy,
        validUntil: null,
        grantedAt: new Date().toISOString(),
      };
      db.entitlements.push(entitlement);
    }
  }

  writeDb(db);
  return { order, entitlement };
}

export function markOrderGatewayCapturedOnly(
  orderId: string,
  razorpayPaymentId: string
): StoredOrder | null {
  const db = readDb();
  const order = db.orders.find((o) => o.id === orderId || o.orderRef === orderId);
  if (!order) return null;
  order.gatewayCaptured = true;
  order.razorpayPaymentId = razorpayPaymentId;
  writeDb(db);
  return order;
}

export function listEntitlements(emailFilter?: string): StoredEntitlement[] {
  const db = readDb();
  if (!emailFilter) return db.entitlements;
  const norm = emailFilter.toLowerCase();
  return db.entitlements.filter((e) => e.userEmail === norm);
}

export function hasActiveEntitlement(
  userEmail: string,
  courseSlug: string
): boolean {
  const norm = userEmail.toLowerCase();
  return readDb().entitlements.some(
    (e) =>
      e.userEmail === norm &&
      e.courseSlug === courseSlug &&
      e.status === "ACTIVE"
  );
}

export function saveProgress(input: {
  userEmail: string;
  courseSlug: string;
  moduleId: string;
  watchedPct: number;
}): StoredProgress {
  const db = readDb();
  const norm = input.userEmail.toLowerCase();
  const existing = db.progress.find(
    (p) =>
      p.userEmail === norm &&
      p.courseSlug === input.courseSlug &&
      p.moduleId === input.moduleId
  );
  const completed = input.watchedPct >= 85 || Boolean(existing?.completed);
  if (existing) {
    existing.watchedPct = Math.max(existing.watchedPct, input.watchedPct);
    existing.completed = completed;
    existing.updatedAt = new Date().toISOString();
    writeDb(db);
    return existing;
  }

  const row: StoredProgress = {
    userEmail: norm,
    courseSlug: input.courseSlug,
    moduleId: input.moduleId,
    watchedPct: input.watchedPct,
    completed,
    updatedAt: new Date().toISOString(),
  };
  db.progress.push(row);
  writeDb(db);
  return row;
}

export function listCourseProgress(
  userEmail: string,
  courseSlug: string
): StoredProgress[] {
  const norm = userEmail.toLowerCase();
  return readDb().progress.filter(
    (p) => p.userEmail === norm && p.courseSlug === courseSlug
  );
}

export function issueOrGetCertificate(input: {
  userEmail: string;
  courseSlug: string;
  studentName: string;
  courseTitle: string;
}): StoredCertificate {
  const db = readDb();
  const norm = input.userEmail.toLowerCase();
  const existing = db.certificates.find(
    (c) =>
      c.userEmail === norm &&
      c.courseSlug === input.courseSlug &&
      c.status === "VALID"
  );
  if (existing) return existing;

  const cert: StoredCertificate = {
    id: uid("cert"),
    certCode: generateCertificateCode(),
    userEmail: norm,
    courseSlug: input.courseSlug,
    studentNameSnapshot: input.studentName,
    courseTitleSnapshot: input.courseTitle,
    issuedAt: new Date().toISOString(),
    status: "VALID",
  };
  db.certificates.unshift(cert);
  writeDb(db);
  return cert;
}

export function getCertificateByCode(code: string): StoredCertificate | undefined {
  return readDb().certificates.find(
    (c) => c.certCode.toUpperCase() === code.toUpperCase()
  );
}

export function listCertificates(emailFilter?: string): StoredCertificate[] {
  const db = readDb();
  if (!emailFilter) return db.certificates;
  const norm = emailFilter.toLowerCase();
  return db.certificates.filter((c) => c.userEmail === norm);
}

export function createSupportTicket(
  input: Omit<StoredSupportTicket, "id" | "status" | "createdAt">
): StoredSupportTicket {
  const db = readDb();
  const ticket: StoredSupportTicket = {
    ...input,
    id: uid("tkt"),
    status: "OPEN",
    createdAt: new Date().toISOString(),
  };
  db.supportTickets.unshift(ticket);
  writeDb(db);
  return ticket;
}

export function listSupportTickets(emailFilter?: string): StoredSupportTicket[] {
  const db = readDb();
  if (!emailFilter) return db.supportTickets;
  const norm = emailFilter.toLowerCase();
  return db.supportTickets.filter((t) => t.email.toLowerCase() === norm);
}

export function resolveSupportTicket(
  ticketId: string,
  resolutionNote: string
): StoredSupportTicket | null {
  const db = readDb();
  const ticket = db.supportTickets.find((t) => t.id === ticketId);
  if (!ticket) return null;
  ticket.status = "RESOLVED";
  ticket.resolutionNote = resolutionNote;
  ticket.resolvedAt = new Date().toISOString();
  writeDb(db);
  return ticket;
}
