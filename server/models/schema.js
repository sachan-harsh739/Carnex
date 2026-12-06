import {
  bigint,
  boolean,
  date,
  datetime,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";
import { relations, sql } from "drizzle-orm";

/* All money values are whole rupees (INT). All timestamps are UTC. */

const id = () => serial("id").primaryKey();
const fk = (name) => bigint(name, { mode: "number", unsigned: true });
const createdAt = () => timestamp("created_at").notNull().defaultNow();
const updatedAt = () => timestamp("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`).onUpdateNow();

export const ROLES = ["buyer", "dealer_owner", "dealer_staff", "admin"];
export const STAFF_ROLES = ["dealer_owner", "dealer_staff", "admin"];

/* ---------------------------------------------------------------- Dealers */

export const dealerApplications = mysqlTable(
  "dealer_applications",
  {
    id: id(),
    referenceCode: varchar("reference_code", { length: 20 }).notNull(),
    legalName: varchar("legal_name", { length: 200 }).notNull(),
    gstin: varchar("gstin", { length: 15 }).notNull(),
    pincode: varchar("pincode", { length: 6 }).notNull(),
    ownerName: varchar("owner_name", { length: 120 }).notNull(),
    ownerPan: varchar("owner_pan", { length: 10 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    mobile: varchar("mobile", { length: 10 }).notNull(),
    brands: json("brands").$type().notNull(),
    termsAcceptedAt: datetime("terms_accepted_at").notNull(),
    status: mysqlEnum("status", ["submitted", "under_review", "approved", "rejected"]).notNull().default("submitted"),
    reviewNote: varchar("review_note", { length: 500 }),
    reviewedBy: fk("reviewed_by"),
    reviewedAt: datetime("reviewed_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("dealer_applications_ref_uq").on(t.referenceCode), index("dealer_applications_email_idx").on(t.email), index("dealer_applications_status_idx").on(t.status)]
);

export const dealerDocuments = mysqlTable(
  "dealer_documents",
  {
    id: id(),
    applicationId: fk("application_id").notNull().references(() => dealerApplications.id, { onDelete: "cascade" }),
    docType: mysqlEnum("doc_type", ["trade_certificate", "gst_registration", "manufacturer_loa"]).notNull(),
    originalName: varchar("original_name", { length: 255 }).notNull(),
    storedName: varchar("stored_name", { length: 100 }).notNull(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    sizeBytes: int("size_bytes", { unsigned: true }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("dealer_documents_app_idx").on(t.applicationId)]
);

export const dealers = mysqlTable(
  "dealers",
  {
    id: id(),
    applicationId: fk("application_id").references(() => dealerApplications.id, { onDelete: "set null" }),
    legalName: varchar("legal_name", { length: 200 }).notNull(),
    maskedName: varchar("masked_name", { length: 20 }).notNull(),
    gstin: varchar("gstin", { length: 15 }).notNull(),
    pincode: varchar("pincode", { length: 6 }).notNull(),
    city: varchar("city", { length: 80 }).notNull().default("Noida"),
    ownerName: varchar("owner_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    mobile: varchar("mobile", { length: 10 }).notNull(),
    brands: json("brands").$type().notNull(),
    reliabilityPct: int("reliability_pct", { unsigned: true }).notNull().default(90),
    status: mysqlEnum("status", ["active", "suspended"]).notNull().default("active"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("dealers_gstin_uq").on(t.gstin), index("dealers_status_idx").on(t.status)]
);

/* ------------------------------------------------------------------ Users */

export const users = mysqlTable(
  "users",
  {
    id: id(),
    email: varchar("email", { length: 255 }).notNull(),
    passwordHash: varchar("password_hash", { length: 100 }).notNull(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    mobile: varchar("mobile", { length: 10 }),
    pincode: varchar("pincode", { length: 6 }),
    role: mysqlEnum("role", ROLES).notNull().default("buyer"),
    dealerId: fk("dealer_id").references(() => dealers.id, { onDelete: "set null" }),
    emailVerifiedAt: datetime("email_verified_at"),
    termsAcceptedAt: datetime("terms_accepted_at"),
    whatsappConsent: boolean("whatsapp_consent").notNull().default(false),
    marketingConsent: boolean("marketing_consent").notNull().default(false),
    totpSecretEnc: varchar("totp_secret_enc", { length: 255 }),
    totpEnabled: boolean("totp_enabled").notNull().default(false),
    backupCodes: json("backup_codes").$type(),
    failedLoginCount: int("failed_login_count", { unsigned: true }).notNull().default(0),
    lockedUntil: datetime("locked_until"),
    tokenVersion: int("token_version", { unsigned: true }).notNull().default(0),
    lastLoginAt: datetime("last_login_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("users_email_uq").on(t.email), index("users_dealer_idx").on(t.dealerId)]
);

export const otpVerifications = mysqlTable(
  "otp_verifications",
  {
    id: id(),
    userId: fk("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    purpose: mysqlEnum("purpose", ["email_verify", "password_reset"]).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    codeHash: varchar("code_hash", { length: 64 }).notNull(),
    attempts: int("attempts", { unsigned: true }).notNull().default(0),
    expiresAt: datetime("expires_at").notNull(),
    consumedAt: datetime("consumed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("otp_user_purpose_idx").on(t.userId, t.purpose), index("otp_code_idx").on(t.codeHash)]
);

export const trustedDevices = mysqlTable(
  "trusted_devices",
  {
    id: id(),
    userId: fk("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    expiresAt: datetime("expires_at").notNull(),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("trusted_devices_token_uq").on(t.tokenHash)]
);

/* ------------------------------------------------------------------- Cars */

export const BODY_TYPES = ["suv", "hatch", "sedan", "mpv"];

export const cars = mysqlTable(
  "cars",
  {
    id: id(),
    slug: varchar("slug", { length: 120 }).notNull(),
    brand: varchar("brand", { length: 60 }).notNull(),
    model: varchar("model", { length: 80 }).notNull(),
    bodyType: mysqlEnum("body_type", BODY_TYPES).notNull(),
    typeLabel: varchar("type_label", { length: 40 }).notNull(),
    description: text("description").notNull(),
    fuelTypes: json("fuel_types").$type().notNull(),
    transmissionKinds: json("transmission_kinds").$type().notNull(),
    transmissionLabel: varchar("transmission_label", { length: 60 }).notNull(),
    seatsMin: int("seats_min", { unsigned: true }).notNull(),
    seatsMax: int("seats_max", { unsigned: true }).notNull(),
    priceMin: int("price_min", { unsigned: true }).notNull(),
    priceMax: int("price_max", { unsigned: true }).notNull(),
    engines: varchar("engines", { length: 120 }).notNull(),
    bootSpaceLitres: int("boot_space_litres", { unsigned: true }),
    mileage: varchar("mileage", { length: 60 }),
    waitingPeriod: varchar("waiting_period", { length: 120 }),
    colors: json("colors").$type().notNull(),
    artShape: mysqlEnum("art_shape", ["suv", "hatch", "sedan"]).notNull(),
    artColor: varchar("art_color", { length: 7 }).notNull(),
    has360: boolean("has_360").notNull().default(true),
    popularity: int("popularity", { unsigned: true }).notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("cars_slug_uq").on(t.slug),
    index("cars_body_idx").on(t.bodyType),
    index("cars_price_idx").on(t.priceMin),
    index("cars_brand_idx").on(t.brand),
  ]
);

export const carVariants = mysqlTable(
  "car_variants",
  {
    id: id(),
    carId: fk("car_id").notNull().references(() => cars.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 80 }).notNull(),
    engine: varchar("engine", { length: 60 }).notNull(),
    fuelType: mysqlEnum("fuel_type", ["petrol", "diesel", "cng", "electric"]).notNull(),
    transmission: varchar("transmission", { length: 30 }).notNull(),
    exShowroomPrice: int("ex_showroom_price", { unsigned: true }).notNull(),
    isMostBooked: boolean("is_most_booked").notNull().default(false),
    sortOrder: int("sort_order", { unsigned: true }).notNull().default(0),
  },
  (t) => [index("car_variants_car_idx").on(t.carId)]
);

export const CAR_VIEWS = ["front", "front34", "left", "rear34", "rear", "right", "top", "interior"];

export const carImages = mysqlTable(
  "car_images",
  {
    id: id(),
    carId: fk("car_id").notNull().references(() => cars.id, { onDelete: "cascade" }),
    view: mysqlEnum("view", CAR_VIEWS).notNull(),
    label: varchar("label", { length: 40 }).notNull(),
    /** Manufacturer photo URL. When null the UI renders the vector illustration. */
    url: varchar("url", { length: 500 }),
    sortOrder: int("sort_order", { unsigned: true }).notNull().default(0),
  },
  (t) => [index("car_images_car_idx").on(t.carId)]
);

/* ----------------------------------------------------------------- Offers */

export const dealerOffers = mysqlTable(
  "dealer_offers",
  {
    id: id(),
    dealerId: fk("dealer_id").notNull().references(() => dealers.id, { onDelete: "cascade" }),
    carId: fk("car_id").notNull().references(() => cars.id, { onDelete: "cascade" }),
    variantId: fk("variant_id").notNull().references(() => carVariants.id, { onDelete: "cascade" }),
    exShowroom: int("ex_showroom", { unsigned: true }).notNull(),
    dealerDiscount: int("dealer_discount", { unsigned: true }).notNull().default(0),
    manufacturerBenefits: int("manufacturer_benefits", { unsigned: true }).notNull().default(0),
    rtoRoadTax: int("rto_road_tax", { unsigned: true }).notNull(),
    insurance: int("insurance", { unsigned: true }).notNull(),
    accessories: int("accessories", { unsigned: true }).notNull().default(0),
    otherCharges: int("other_charges", { unsigned: true }).notNull().default(0),
    onRoadPrice: int("on_road_price", { unsigned: true }).notNull(),
    bookingAmount: int("booking_amount", { unsigned: true }).notNull().default(25000),
    stockStatus: mysqlEnum("stock_status", ["in_stock", "in_transit", "to_order"]).notNull(),
    deliveryDate: date("delivery_date", { mode: "string" }).notNull(),
    validUntil: date("valid_until", { mode: "string" }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("offers_variant_idx").on(t.variantId, t.isActive),
    index("offers_car_idx").on(t.carId, t.isActive),
    index("offers_dealer_idx").on(t.dealerId),
  ]
);

/* --------------------------------------------------------------- Bookings */

export const BOOKING_STATUSES = ["requested", "stock_confirmed", "declined", "cancelled", "expired"];

export const bookings = mysqlTable(
  "bookings",
  {
    id: id(),
    referenceCode: varchar("reference_code", { length: 20 }).notNull(),
    userId: fk("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    offerId: fk("offer_id").notNull().references(() => dealerOffers.id),
    dealerId: fk("dealer_id").notNull().references(() => dealers.id),
    carId: fk("car_id").notNull().references(() => cars.id),
    variantId: fk("variant_id").notNull().references(() => carVariants.id),
    colorName: varchar("color_name", { length: 60 }).notNull(),
    onRoadPrice: int("on_road_price", { unsigned: true }).notNull(),
    bookingAmount: int("booking_amount", { unsigned: true }).notNull(),
    status: mysqlEnum("status", BOOKING_STATUSES).notNull().default("requested"),
    /** No payment gateway is integrated yet, so this only ever reads "not_started". */
    paymentStatus: mysqlEnum("payment_status", ["not_started", "pending", "paid", "refunded"]).notNull().default("not_started"),
    buyerNote: varchar("buyer_note", { length: 500 }),
    dealerNote: varchar("dealer_note", { length: 500 }),
    stockConfirmedAt: datetime("stock_confirmed_at"),
    reservedUntil: datetime("reserved_until"),
    cancelledAt: datetime("cancelled_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("bookings_ref_uq").on(t.referenceCode),
    index("bookings_user_idx").on(t.userId),
    index("bookings_dealer_idx").on(t.dealerId, t.status),
  ]
);

/* ---------------------------------------------------------------- Support */

export const FAQ_CATEGORIES = ["getting-started", "offers", "prices", "booking", "finance", "delivery", "privacy", "dealers"];

export const faqs = mysqlTable(
  "faqs",
  {
    id: id(),
    category: mysqlEnum("category", FAQ_CATEGORIES).notNull(),
    question: varchar("question", { length: 255 }).notNull(),
    answer: text("answer").notNull(),
    isPopular: boolean("is_popular").notNull().default(false),
    isPublished: boolean("is_published").notNull().default(true),
    sortOrder: int("sort_order", { unsigned: true }).notNull().default(0),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("faqs_category_idx").on(t.category, t.isPublished)]
);

export const supportTickets = mysqlTable(
  "support_tickets",
  {
    id: id(),
    referenceCode: varchar("reference_code", { length: 20 }).notNull(),
    userId: fk("user_id").references(() => users.id, { onDelete: "set null" }),
    type: mysqlEnum("type", ["contact", "problem"]).notNull(),
    category: varchar("category", { length: 40 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    bookingRef: varchar("booking_ref", { length: 20 }),
    subject: varchar("subject", { length: 160 }).notNull(),
    message: text("message").notNull(),
    status: mysqlEnum("status", ["open", "in_progress", "resolved", "closed"]).notNull().default("open"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("support_tickets_ref_uq").on(t.referenceCode), index("support_tickets_status_idx").on(t.status), index("support_tickets_user_idx").on(t.userId)]
);

/* --------------------------------------------------------- Infrastructure */

export const rateLimits = mysqlTable("rate_limits", {
  key: varchar("bucket_key", { length: 191 }).primaryKey(),
  count: int("count", { unsigned: true }).notNull(),
  windowStart: datetime("window_start").notNull(),
});

export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: id(),
    userId: fk("user_id"),
    action: varchar("action", { length: 60 }).notNull(),
    ip: varchar("ip", { length: 45 }),
    meta: json("meta"),
    createdAt: createdAt(),
  },
  (t) => [index("audit_logs_user_idx").on(t.userId), index("audit_logs_action_idx").on(t.action)]
);

/* -------------------------------------------------------------- Relations */

export const usersRelations = relations(users, ({ one, many }) => ({
  dealer: one(dealers, { fields: [users.dealerId], references: [dealers.id] }),
  bookings: many(bookings),
}));

export const dealersRelations = relations(dealers, ({ one, many }) => ({
  application: one(dealerApplications, { fields: [dealers.applicationId], references: [dealerApplications.id] }),
  offers: many(dealerOffers),
  staff: many(users),
}));

export const dealerApplicationsRelations = relations(dealerApplications, ({ many }) => ({
  documents: many(dealerDocuments),
}));

export const dealerDocumentsRelations = relations(dealerDocuments, ({ one }) => ({
  application: one(dealerApplications, { fields: [dealerDocuments.applicationId], references: [dealerApplications.id] }),
}));

export const carsRelations = relations(cars, ({ many }) => ({
  variants: many(carVariants),
  images: many(carImages),
  offers: many(dealerOffers),
}));

export const carVariantsRelations = relations(carVariants, ({ one, many }) => ({
  car: one(cars, { fields: [carVariants.carId], references: [cars.id] }),
  offers: many(dealerOffers),
}));

export const carImagesRelations = relations(carImages, ({ one }) => ({
  car: one(cars, { fields: [carImages.carId], references: [cars.id] }),
}));

export const dealerOffersRelations = relations(dealerOffers, ({ one }) => ({
  dealer: one(dealers, { fields: [dealerOffers.dealerId], references: [dealers.id] }),
  car: one(cars, { fields: [dealerOffers.carId], references: [cars.id] }),
  variant: one(carVariants, { fields: [dealerOffers.variantId], references: [carVariants.id] }),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, { fields: [bookings.userId], references: [users.id] }),
  offer: one(dealerOffers, { fields: [bookings.offerId], references: [dealerOffers.id] }),
  dealer: one(dealers, { fields: [bookings.dealerId], references: [dealers.id] }),
  car: one(cars, { fields: [bookings.carId], references: [cars.id] }),
  variant: one(carVariants, { fields: [bookings.variantId], references: [carVariants.id] }),
}));
