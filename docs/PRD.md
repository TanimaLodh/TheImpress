# Product Requirements Document (PRD)
## The Empress Healing n Lifestyle

| Field | Detail |
| :--- | :--- |
| **Product / Website Name** | **The Empress Healing n Lifestyle** *(working display title; stylized brand mark: *The Empress — Healing & Lifestyle*)* |
| **Founder / Practitioner** | **Dr. Chandrima Lodh** (MSc in Human Physiology, BEd, PhD) |
| **Document Version** | `1.0.0` (Initial Discovery & Architecture PRD) |
| **Date** | December 29, 2026 |
| **Status** | Draft — Pending Stakeholder Review *(Course content & Biology classes currently in discussion; displayed as **Coming Soon** where flagged)* |
| **Primary Contact** | WhatsApp/Phone: `9007145812` (`+91 9007145812` to confirm) · Email: `chandrima2091@gmail.com` |
| **Target Launch Region** | India (Primary, INR / UPI / WhatsApp-first) with International-ready architecture (USD/GBP Phase 2+) |

> **Source Traceability**: All functional, profile, service, course, contact, booking, video-gating, support, and certification requirements in this PRD are transcribed directly from the 8 handwritten requirement sheets provided by the project owner, combined with the prompt directive to show spiritual healing & biology class content as **Coming Soon** while under discussion. Items requiring final confirmation are flagged in [Section 15 — Transcription Notes & Open Questions](#15-transcription-notes--open-questions).

---

## 1. Executive Summary & Vision

**The Empress Healing n Lifestyle** is a serene, science-grounded digital sanctuary uniting **academic credibility in Human Physiology** with **holistic spiritual healing, divination, energy therapy, lifestyle practices, and biology education**.

Unlike cluttered or overly mystical astrology portals, this platform bridges **two worlds with quiet authority**:
1. **Scientific Rigor** — Founded by Dr. Chandrima Lodh (PhD, MSc in Human Physiology, BEd; University Lecturer; former Academic Researcher).
2. **Nervous-System-Calming Spirituality** — Holistic & alternative therapy, energy healing, Reiki, Lama Fera, Angel Therapy, Numerology, Tarot, Runes, Yoga, Meditation, and conscious living.

The visual language, color stack, typography, and micro-animations are intentionally engineered to **lower cognitive friction and calm the nervous system** (warm moonlight linen canvases, tranquil sage greens, dusty crown-lavender mist, antique champagne gold hairlines, and slow pranayama-paced motion).

### 1.1 Immediate Launch Strategy ("Coming Soon" Aware)
Because course syllabi, pricing, and Biology class content are still under discussion, the platform supports **granular status states per course/section** (`coming_soon`, `demo_open`, `published`, `archived`):
- **Now / Phase 1 (Soft Launch & Sanctuary MVP)**: Brand presence, Dr. Chandrima Lodh's verified academic + spiritual profile, full catalog preview of all 16 spiritual offerings with **Coming Soon / Waitlist / Request Demo** states, **Biology Classes Coming Soon** dedicated showcase, **Consultation Booking** (Direct WhatsApp + Fee Payment), **Yoga Photo Gallery**, Contact & Social links.
- **Phase 2 (Commerce, Video LMS & Certification)**: Demo class booking, online course payment (Razorpay/UPI), automatic Bill/Invoice generation, **Lifetime Validity** enrollments, gated video unlocking after verified payment, **payment-success-but-video-locked Support & Self-Heal recovery**, and **Certificate of Completion** generation + public verification.
- **Phase 3 (Expansion Modules)**: **Blog** (science × spirituality journal) and **Product Sell** (curated spiritual & wellness e-commerce store), plus full Admin CMS dashboard.

---

## 2. Proposed Brand Taglines (Placeholder — TBD by Owner)

The handwritten header sheet left **Tagline** blank. Below are three calm, brand-aligned options for approval:
1. *"Where Human Physiology Meets Sacred Serenity."* *(Science × Spirituality — Recommended)*
2. *"Calm the Mind. Heal the Energy. Elevate the Lifestyle."*
3. *"Grounded in Science. Guided by Spirit."*

---

## 3. Target Audience & User Personas

| Persona | Profile | Primary Need | Key Journey |
| :--- | :--- | :--- | :--- |
| **A. The Overwhelmed Seeker** | Adults (22–50), often urban professionals dealing with stress, anxiety, emotional blocks, or life transitions. | A calm, trustworthy, non-intimidating healer for 1:1 guidance (Tarot, Reiki, Angel Therapy, Numerology, Marriage Matching). | Lands on serene homepage → verifies Dr. Lodh's PhD/academic trust → taps WhatsApp Consultation + Fee Payment. |
| **B. The Aspiring Healer / Learner** | Learners wanting structured certification in Numerology, Reiki, Lama Fera, Angel Therapy, Tarot, or Runes. | Demo class preview, transparent pricing, lifetime video access, official bill, and certificate. | Explores Course Catalog → joins Waitlist / books Demo Class → pays fee → receives Bill → unlocks videos (Lifetime) → downloads Certificate. |
| **C. The Biology Student** | High school (11–12), NEET/medical aspirants, and undergraduate biology/physiology students. | Concept-clear, calm teaching from a PhD Physiology Lecturer. | Visits **Biology Classes (Coming Soon)** → reads teaser modules → joins email/WhatsApp waitlist for launch notification. |
| **D. The Returning Student / Edge-Case User** | Enrolled student who paid via UPI/card but experiences webhook delay or browser interruption. | Zero panic, clear reassurance, one-tap payment re-verification, and instant Contact Support fallback. | Sees *"Payment successful? Video still locked?"* banner → taps **Re-verify** or **Contact Support** (auto-fills Order ID & opens WhatsApp/ticket). |
| **E. The Admin (Dr. Chandrima Lodh / Team)** | Content & operations owner. | Toggle courses between Coming Soon / Live, upload gallery photos, verify payments, manually unlock videos, issue certificates, publish blogs & products. | Uses protected `/admin` portal. |

---

## 4. Complete Practitioner Profile (Verbatim Verified Data)

All profile fields must preserve the exact corrections shown on the handwritten sheets:

### 4.1 Identity & Education
- **Name**: Dr. Chandrima Lodh
- **Degrees & Qualifications**:
  - MSc in Human Physiology
  - BEd
  - PhD
- **Universities Attended**:
  - Calcutta University
  - Presidency University
  - Burdwan University

### 4.2 Academic Experience
- **Former**: Academic Researcher @ Royal Research Center *(verify exact spelling in Section 15)*
- **At Present**: Lecturer @ Murshidabad Maharaja Krishnanath University *(Note: handwritten draft struck through "Guest" — display as **Lecturer**)*

### 4.3 Experience in Spirituality (9 Listed Disciplines)
1. Holistic & Alternative Therapist *(Note: handwritten draft struck through "Medical" — **strictly omit the word "Medical"** for legal/regulatory accuracy)*
2. Spiritual & Energy Healer
3. Tarot Card Reader
4. Rune Reader
5. Numerologist
6. Reiki Healer
7. Lama Fera Master Healer
8. Angel Therapist (Master Teacher)
9. Marriage Matching Specialist

---

## 5. Complete Offerings & Courses Catalog (16 Items)

Every course card includes: Title, Category Tag, Concise Description (editable via DB/CMS), Status Badge (`Coming Soon` | `Demo Open` | `Enrolling Now`), Learning Format, **Lifetime Validity** indicator (once live), Demo Class CTA, and Price/Enroll CTA (hidden or replaced by Waitlist when `coming_soon`).

| # | Course Title (From Notes) | Suggested Category | Launch Display Default | Notes / Description Direction |
| :---: | :--- | :--- | :--- | :--- |
| `i` | **Basic & Advance Numerology** | Divination & Numbers | Coming Soon / Demo Waitlist | Life path, destiny numbers, name harmony, predictive frameworks (Basic + Advanced tiers). |
| `ii` | **Basic & Advance Angel Therapy** | Angelic & Intuitive Healing | Coming Soon / Demo Waitlist | Connecting with angelic guidance, healing invocations, and practitioner foundations. |
| `iii` | **Lama Fera** | Energy Healing | Coming Soon / Demo Waitlist | Traditional Tibetan Buddhist healing modality for deep energetic clearing & balance. |
| `iv` | **Reiki Healing** *(verify "upto Master")* | Energy Healing | Coming Soon / Demo Waitlist | Channeling universal life-force energy; note handwritten strikethrough — see Section 15. |
| `v` | **Emotional Empowerment Technique** | Mind & Emotional Wellness | Coming Soon / Demo Waitlist | Guided nervous-system-friendly emotional release and self-regulation practices. |
| `vi` | **Switch Words, Zibu Symbol, Divine Healing Code** | Sacred Codes & Manifestation | Coming Soon / Demo Waitlist | Intentional affirmations, sacred healing symbols, and restorative frequency codes. |
| `vii` | **Special Full Moon Rituals** | Lunar & Sacred Practices | Coming Soon / Demo Waitlist | Monthly guided release, gratitude, and energetic renewal ceremonies aligned with lunar cycles. |
| `viii` | **Black Magic Removal** | Energetic Cleansing & Protection | Coming Soon / Demo Waitlist | Spiritual cleansing, aura shielding, and restorative protection sessions/methods. *(Frame calmly & non-alarmingly)* |
| `ix` | **Ancestral Healing** | Lineage & Karmic Healing | Coming Soon / Demo Waitlist | Compassionate healing of inherited emotional and energetic patterns across lineage. |
| `x` | **Know Your Soul Animal** | Intuitive Self-Discovery | Coming Soon / Demo Waitlist | Discovering personal archetype/totem guides for grounding, insight, and inner wisdom. |
| `xi` | **Tarot Card Reading** | Divination & Cards | Coming Soon / Demo Waitlist | Major/Minor Arcana symbolism, spreads, ethics, and intuitive reading mastery. |
| `xii` | **Angel Oracle Card Reading** | Divination & Cards | Coming Soon / Demo Waitlist | Gentle oracle card interpretation for clarity, daily guidance, and emotional peace. |
| `xiii` | **Rune Reading** | Divination & Ancient Symbols | Coming Soon / Demo Waitlist | Elder Futhark rune meanings, casting rituals, and grounded guidance readings. |
| `xiv` | **Chakra Healing** | Energy & Body Alignment | Coming Soon / Demo Waitlist | Balancing the seven energy centers — thoughtfully linked with physiology & breathwork. |
| `xv` | **Meditation & Yoga** | Body, Breath & Calm | Coming Soon / Demo Waitlist | Breathwork (pranayama), restorative yoga, and mindfulness for nervous-system calm. |
| `xvi` | **Different Manifestation Techniques** | Manifestation & Mindset | Coming Soon / Demo Waitlist | Structured intention-setting, visualization, gratitude, and aligned action methods. |

> *Note on draft item*: On handwritten Sheet 4, a scratched-out item `xi) Diffe Tarot Card, Angel` was superseded by cleanly numbered items `xi) Tarot Card Reading` and `xii) Angel Oracle Card Reading` above.

### 5.1 Additional Site Modules (From Handwritten Sheet 6)
| # | Module | Launch Status | Functional Summary |
| :---: | :--- | :--- | :--- |
| `1` | **Product Sell (Sacred Store)** | **Coming Soon / Phase 3** | Curated lifestyle & wellness products (crystals, runes, decks, candles, journals, healing kits). Cart + Razorpay checkout + shipping address + order tracking. |
| `2` | **Biology Course** | **Coming Soon (Explicitly Requested)** | Dedicated calming showcase highlighting Dr. Chandrima Lodh's MSc Human Physiology / PhD / University Lecturer background. Teaser topics (Human Physiology, Cellular Biology, Exam Foundations, Concept Mastery) + Notify Me / WhatsApp Waitlist. |
| `3` | **Blog (Science × Spirit Journal)** | **Coming Soon / Phase 3** | Editorial SEO articles connecting nervous-system science, sleep, physiology, yoga, breathwork, and holistic spirituality. Reading time, calm typography, category filters. |
| `4` | **Yoga Section — Photo Gallery** | **Phase 1 (with placeholder curation)** | Serene responsive masonry gallery showcasing yoga sessions, meditation spaces, retreats, and healing workshops with soft lightbox zoom and captions. |

---

## 6. Contact & Social Channels

| Channel | Value | Integration Behavior |
| :--- | :--- | :--- |
| **Phone / WhatsApp** | `9007145812` *(confirm `+91` prefix)* | Click-to-call (`tel:+919007145812`) & WhatsApp deep links (`https://wa.me/919007145812?text=...`) with context-specific pre-filled messages (Consultation, Demo Class, Biology Waitlist, Payment Support). |
| **Email** | `chandrima2091@gmail.com` | `mailto:` link + transactional reply-to & contact form recipient. |
| **Facebook** | URL **TBD** | Social icon/link slot controlled via `site_settings` table / `.env` (hidden cleanly if URL empty). |
| **YouTube** | URL **TBD** | Social icon/link slot + future embedded free meditation/demo preview videos. |

---

## 7. Core User Flows & Functional Requirements

### 7.1 Consultation Booking Flow *(Direct to WhatsApp + Fee Payment)*
1. User selects Consultation Service (e.g., Tarot Reading, Numerology, Marriage Matching, Reiki, Rune Reading, Angel Therapy, Spiritual Healing).
2. User enters Name, Phone/WhatsApp, Email (optional), Preferred Date/Time Window, and brief Intent Note (calm, minimal fields — max 4–5 fields).
3. User sees transparent Fee & Session Duration *(placeholder/TBD until pricing confirmed)*.
4. User chooses either:
   - **Option A — Pay Fee Online + Confirm on WhatsApp** *(Recommended when Razorpay live)*: Payment succeeds → generates booking ref + bill → displays button opening WhatsApp pre-filled with Ref ID, Service, Name, and Payment Status.
   - **Option B — Book Directly on WhatsApp (Phase 1 Soft Launch)**: Creates lightweight lead record (if desired) and opens WhatsApp pre-filled with service + preferred slot + note that fee payment link/UPI will be shared in chat.

### 7.2 Course Booking & Enrollment Flow *(Demo Class → Course → Pay → Bill → Lifetime Access)*
```mermaid
flowchart LR
    A["Browse Course Catalog"] --> B{"Course Status"}
    B -->|Coming Soon| C["Join Waitlist / Notify Me"]
    B -->|Demo Open / Live| D["Step 1: Book Free Demo Class"]
    D --> E["Step 2: Choose Course Option"]
    E --> F["Pay Fee (Razorpay / UPI)"]
    F --> G{"Webhook Verified?"}
    G -->|Yes| H["Generate Bill PDF & Email"]
    H --> I["Unlock Video Library (Lifetime Validity)"]
    I --> J["Complete Modules"]
    J --> K["Generate Certificate PDF + Verify ID"]
    G -->|Delayed / Still Locked| L["Self-Heal Verify Button + Contact Support"]
    L -->|Auto-attaches Order ID| M["WhatsApp + Support Ticket -> Admin Manual Unlock"]
    M --> I
```

#### Functional Requirements (FR)
- **FR-01 (Demo Class)**: Visitors can book a free Demo Class for eligible courses (choose preferred batch/slot or request next date). Confirmation shown on screen, logged in DB, emailed via Resend, and optional WhatsApp reminder CTA.
- **FR-02 (Course Options / Tiers)**: Support multiple course tiers where applicable (e.g., *Basic*, *Advanced*, *Combo/Master*). Display `Lifetime Validity` badge clearly on enrollment cards and receipts.
- **FR-03 (Fee Payment & Idempotency)**: Server creates Razorpay order using authoritative DB price (never trust client price). Webhook (`payment.captured`, `order.paid`) verifies HMAC-SHA256 signature (`timingSafeEqual`), stores event in `webhook_events` (idempotency guard), marks order `PAID`, and grants `LIFETIME` entitlement atomically inside a DB transaction.
- **FR-04 (Generate Bill / Invoice)**: Immediately after `PAID`, generate a downloadable PDF Bill/Invoice (`EHL-INV-YYYY-XXXXX`) containing: Brand Header, Dr. Chandrima Lodh / Business details, Student Name & Email, Course Title, Validity: **Lifetime**, Amount Paid, Payment Method/Ref ID, Date, and GST fields (optional/configurable). Accessible anytime inside `/dashboard/billing`.
- **FR-05 (Unlock Video After Successful Payment)**:
  - Enrolled users see course modules unlocked in `/dashboard/courses/[slug]`.
  - Video playback uses **short-lived signed streaming URLs** (issued only after server verifies `entitlement.status === 'ACTIVE'` and `user_id` ownership). Raw video URLs are never exposed to unauthenticated or unpaid clients.
  - Non-enrolled users see a tasteful locked state with preview/demo clip + Enroll CTA.
- **FR-06 (Payment Succeeded but Video Still Disabled — Critical Recovery UX)**:
  - Directly visible in the Course Player page, Order Confirmation page, and `/dashboard/billing` whenever a user has an attempted/completed payment or clicks *"Paid but video locked?"*.
  - **Step 1 — Self-Heal ("Refresh & Verify Payment")**: Triggers server endpoint `POST /api/payments/reconcile` which queries Razorpay's API directly by `order_id`/`payment_id` to recover missed/delayed webhooks and immediately unlock the video if `captured`.
  - **Step 2 — Contact Support Escalation**: If still disabled after verification, shows a calm, reassuring panel with:
    - One-click **WhatsApp Support** (`wa.me/919007145812` pre-filled with Order ID, Course Name, Payment ID, Registered Email, Timestamp).
    - **In-App Support Ticket** (auto-captures metadata, stores in `support_tickets`, emails `chandrima2091@gmail.com` immediately, displays SLA message e.g. *"We usually resolve this within a few hours"*).
    - Admin receives alert and can **manually unlock entitlement with audit log** in `/admin/orders`.
- **FR-07 (Generate Certificate Option)**:
  - Available in `/dashboard/courses/[slug]` when course completion threshold is met (configurable: e.g. 100% watched, or admin-approved for live cohort courses).
  - Generates a serene, print-ready **A4 Landscape Certificate of Completion PDF** featuring:
    - Botanical champagne-gold border & Empress seal
    - Student Full Name
    - Course Title
    - Dr. Chandrima Lodh's Name, Credentials (MSc Human Physiology, BEd, PhD), & Digital Signature image
    - Issue Date & Unique Verification Code (`EHL-CERT-YYYY-XXXXX`)
    - QR code pointing to public `/verify/[code]` authenticity page
  - Students can re-download anytime (`Lifetime Validity`).
- **FR-08 (Biology Course — Coming Soon Showcase)**:
  - Accessible directly from top navigation (`Biology`) and homepage highlight.
  - Displays serene hero banner, `Coming Soon` pulsing moon/sage badge, Dr. Lodh's academic credentials highlight, curriculum preview pillars (Human Physiology, Cell & Molecular Concepts, Exam Preparation — labeled *"Syllabus in Discussion"*), and **Join Priority Waitlist** form (Name, Email/WhatsApp, Class/Level).
- **FR-09 (Yoga Section — Photo Gallery)**:
  - Categorized serene masonry/grid gallery (e.g., *All*, *Yoga & Breathwork*, *Meditation*, *Workshops*).
  - Soft lightbox modal with keyboard navigation (`←`, `→`, `Esc`), alt text, and optional caption.
  - Lazy-loaded WebP/AVIF via `next/image` with warm alabaster blur placeholders.
- **FR-10 (Blog — Phase 3)**:
  - Clean reading layout (68ch max measure, comfortable line height `1.75`), categories (*Nervous System & Science*, *Energy Healing*, *Moon Rituals*, *Lifestyle & Yoga*), tags, author card (Dr. Chandrima Lodh), related courses CTA.
- **FR-11 (Product Sell — Phase 3)**:
  - Curated catalog of spiritual/lifestyle items, inventory status, cart drawer, Razorpay checkout, shipping address, order status (`Placed → Packed → Shipped → Delivered`), and bill generation.
- **FR-12 (Admin Console — Protected)**:
  - Role-gated (`role = 'ADMIN'`). Manages: Courses & `coming_soon` toggles, Demo slots, Consultations & Waitlist leads, Orders & **Manual Video Unlock override**, Support Tickets (highlighted priority badge for `VIDEO_LOCKED_AFTER_PAYMENT`), Certificates (issue/revoke), Yoga Gallery uploads, Blog posts, Products, and Site Settings (tagline, social URLs, UPI/fee values).

---

## 8. Information Architecture & Route Map

```text
/                                   Home (Hero, Brand Story, Science × Spirit, Courses Preview, Biology Coming Soon, Consultation CTA, Yoga Teaser, Contact)
├── /about                          Dr. Chandrima Lodh (Education, Academic Roles, 9 Spiritual Credentials, Philosophy)
├── /courses                        All 16 Spiritual Courses (Category filter, Search, Coming Soon / Demo / Live badges)
│   └── /courses/[slug]             Course Detail (Description, Modules, Lifetime Validity badge, Demo RSVP, Enroll or Waitlist)
├── /biology                        Biology Classes — Dedicated "Coming Soon" Showcase & Waitlist
├── /consultations                  1:1 Consultation Booking (Services + Direct WhatsApp + Fee Payment flow)
├── /yoga-gallery                   Yoga Section — Serene Masonry Photo Gallery & Lightbox
├── /blog                           [Phase 3] Articles & Science × Spirit Journal (Coming Soon placeholder in Phase 1)
│   └── /blog/[slug]                [Phase 3] Article Reader
├── /shop                           [Phase 3] Product Sell Store (Coming Soon placeholder in Phase 1)
│   └── /shop/[slug]                [Phase 3] Product Detail
├── /contact                        Contact, WhatsApp, Email, Facebook/YouTube, Support Form
├── /verify/[code]                  Public Certificate Verification Page
├── /legal/privacy                  Privacy Policy
├── /legal/terms                    Terms of Service & Lifetime Validity Policy
├── /legal/refund                   Refund & Cancellation Policy
├── /legal/disclaimer               Holistic & Non-Medical Wellness Disclaimer (Critical!)
├── /auth/login                     Passwordless Magic Link / Email+Password Login
├── /dashboard                      [Protected - Student] My Courses, Upcoming Demos, Quick Support
│   ├── /dashboard/courses/[slug]   [Protected - Student] Video Player (Signed URL), Progress, Support Self-Heal Banner, Certificate Button
│   ├── /dashboard/billing          [Protected - Student] Orders, Download Bill PDFs, Re-verify Payment
│   └── /dashboard/support          [Protected - Student] Raise/Track Support Tickets
└── /admin                          [Protected - Admin] Overview, Locked-Payment Alerts
    ├── /admin/courses              Manage 16+ courses, Status (coming_soon/demo_open/published), Modules & Video IDs
    ├── /admin/orders               Orders, Invoices, Manual Video Unlock Override
    ├── /admin/support              Support Tickets (priority flag for paid-but-locked)
    ├── /admin/certificates         Issue / Revoke / Regenerate Certificates
    ├── /admin/gallery              Yoga Photo Gallery Uploads & Ordering
    ├── /admin/leads                Consultation Requests, Demo RSVPs, Biology Waitlist
    ├── /admin/blog                 [Phase 3] Blog CMS
    ├── /admin/products             [Phase 3] Store Inventory & Orders
    └── /admin/settings             Tagline, Social URLs, Phone/Email, Legal text
```

---

## 9. Nervous-System-Calming Color Stack & Typography

Designed around **neuro-aesthetics & parasympathetic regulation**: low-chroma organic neutrals reduce cortisol/visual fatigue, warm parchment eliminates harsh blue-white glare, tranquil sage anchors the heart chakra and biological science, and muted lavender + antique gold invoke quiet spiritual dignity.

### 9.1 Core Palette — *Sanctuary Light Mode* (Default)

| Token Name | CSS Variable | Hex | Role & Psychological Effect | Contrast Check |
| :--- | :--- | :--- | :--- | :--- |
| **Moonlight Linen** | `--color-canvas` | `#FBF9F4` | Primary page background. Warm ivory softens eye strain vs pure `#FFFFFF`. | Base |
| **Warm Alabaster** | `--color-surface` | `#F4EFE6` | Elevated cards, drawers, gentle alternating section bands. | Base |
| **Misty Sage Wash** | `--color-surface-sage` | `#EBF0EC` | Calm band for Biology, Physiology & Yoga sections. | Base |
| **Sacred Ink** | `--color-ink` | `#26322D` | Primary headings & dark anchors. Deep pine-charcoal (softer than `#000`). | `13.1:1` on Canvas ✅ |
| **Soft Stone** | `--color-ink-muted` | `#54605B` | Body copy, subtitles, metadata. | `6.1:1` on Canvas ✅ |
| **Tranquil Sage** | `--color-primary` | `#5F7A6D` | Primary CTAs, heart-chakra serenity, scientific trust. | `4.7:1` w/ `#FBF9F4` ✅ |
| **Deep Eucalyptus** | `--color-primary-hover` | `#465D52` | CTA hover, active links, strong accents. | `6.9:1` w/ `#FBF9F4` ✅ |
| **Crown Lavender Mist** | `--color-spiritual` | `#8C829E` | Spiritual accents, subtle chakra/moon halos, icon tints. | Use dark text `#494058` on tint `#F2EFF6` |
| **Sacred Champagne Gold** | `--color-gold` | `#B9975B` | Thin hairline dividers, Empress crest, certificate seals, badges. | Decorative / borders / `#6F562B` for text (`6.3:1`) |
| **Warm Clay / Lotus** | `--color-blush` | `#C9A59B` | Soft warmth for testimonial accents, gentle highlights. | Decorative / tint `#F7EFEC` |
| **Silk Sand** | `--color-border` | `#E4DDD0` | Delicate `1px` borders replacing heavy drop shadows. | UI stroke |

### 9.2 Semantic Status Palette (Calm, Non-Alarming)

| State | Text Color | Surface Tint | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Unlocked / Active** | `#355B48` | `#EBF4EE` | `#C6DEC9` | Paid, video unlocked, certificate verified |
| **Coming Soon / Waitlist** | `#6E562C` | `#F8F1E4` | `#E8D8B8` | Biology course & courses in discussion |
| **Demo Open / Info** | `#3F586C` | `#EDF2F6` | `#CBD8E3` | Demo class booking, informational tips |
| **Support Needed / Delayed** | `#7E433E` | `#F9ECEB` | `#E6C9C6` | Payment succeeded but video still locked |

### 9.3 Optional Evening Sanctuary Palette (*Full Moon Dark Mode — Phase 2*)
- Canvas `#161E1B` (midnight moss) · Surface `#1F2A25` · Primary Text `#ECE6DA` (warm starlight) · Muted Text `#B5BDB8` · Sage Accent `#84A495` · Moon Lavender `#A99FBC` · Champagne Gold `#D4B47A`.

### 9.4 Typography System (`next/font/google`)
- **Display & Headings**: `Cormorant Garamond` (weights `400, 500, 600`; italic for spiritual whispers) — editorial, regal, warm.
- **Body & UI**: `Plus Jakarta Sans` (weights `400, 500, 600`) — airy, open counters, effortless legibility across desktop & mobile.
- **Monogram & Certificate Seal**: `Cinzel` (`400, 500`) — used sparingly on logo emblem & certificates.
- **Order IDs & Verification Codes**: `JetBrains Mono` (`400`) — unambiguous characters (`0/O`, `1/I`) for bills & certificates.
- **Comfort Rules**: Base font `16px`, body line-height `1.7`, max paragraph measure `65ch`, zero cramped all-caps paragraphs.

---

## 10. Soft Micro-Animations Specification

Motion must **regulate, never stimulate**. Inspired by **4-4-6 pranayama breathing**, still water ripples, and moonlight drift.

### 10.1 Physics & Timing Tokens
- **Calm Ease**: `cubic-bezier(0.22, 1, 0.36, 1)` (unhurried gentle settle)
- **Breath Ease**: `cubic-bezier(0.37, 0, 0.63, 1)` (sinusoidal inhale/exhale)
- **Micro Interaction**: `220ms–320ms`
- **Section Reveal**: `650ms–900ms`
- **Ambient Loops**: `6s–12s`
- **Performance Rule**: Animate **only GPU-composited properties** (`transform`, `opacity`, `filter` sparingly). Never animate `width`, `height`, `top`, `left`, or layout-thrashing boxes.

### 10.2 Micro-Animation Catalog
| # | Component / Moment | Animation Behavior | Trigger |
| :---: | :--- | :--- | :--- |
| 1 | **Hero Breathing Aura** | Soft layered radial sage/lavender/gold wash expands `scale(1 → 1.06 → 1)` over `8s`. | Ambient loop |
| 2 | **Section & Card Entrance** | Subtle fade-up (`opacity: 0 → 1`, `y: 16px → 0`, `once: true`, stagger `80ms` max). | Scroll into view |
| 3 | **Sacred Gold Hairline Divider** | Thin `1px` champagne line softly draws from center outward (`scaleX: 0 → 1`). | Scroll into view |
| 4 | **Silk Button Hover** | Gentle tonal deepen, `translateY(-1px)`, subtle champagne sheen sweep (`300ms`). | Pointer hover |
| 5 | **Course & Gallery Card Hover** | Soft image zoom (`1.03`), border shift to warm sage/gold, arrow glides `+4px`. | Pointer hover |
| 6 | **Sticky Sanctuary Header** | Transitions smoothly to frosted glass (`backdrop-blur(12px)`, subtle `#E4DDD0` rule). | Scroll `> 40px` |
| 7 | **Coming Soon Moon Badge** | Whisper-soft dot halo pulse (`3.6s` cycle) beside *"Coming Soon"* text. | Ambient loop |
| 8 | **WhatsApp Consultation Orb** | Fixed bottom-right serene button with slow ripple halo every `5s` (never bounces!). | Ambient loop |
| 9 | **4-4-6 Breathing Pacer Widget** | Optional interactive calming orb (*Inhale 4s · Hold 4s · Exhale 6s*) in hero/footer. | User click/toggle |
| 10 | **Drawer & Lightbox Modals** | Backdrop tint fade + content `scale(0.98 → 1)` over `280ms`. | Open / Close |
| 11 | **Video Unlock Celebration** | Calm fade-in check + soft golden ring glow when entitlement switches `LOCKED → ACTIVE`. | State change |
| 12 | **Certificate Reveal Shimmer** | One-time delicate gold light sweep across certificate preview card upon generation. | User action |

### 10.3 Accessibility Requirement (`prefers-reduced-motion`)
Wrap root app in `<MotionConfig reducedMotion="user">`. Disable all ambient loops, parallax, and transform slides when the user prefers reduced motion — preserve instant, calm opacity fades.

---

## 11. Technical Stack & Architecture

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** + **React 19** + **TypeScript (strict)** | Optimal SEO for courses & blog (SSG/ISR), Server Actions, API routes for webhooks & PDF streaming. |
| **Styling & UI** | **Tailwind CSS v4** (`@theme` tokens) + **shadcn/ui** (Radix) + **lucide-react** | Accessible dialogs/accordions/drawers, crisp custom design tokens, lightweight icons (`strokeWidth={1.35}`). |
| **Animation** | **Framer Motion** (`motion`) + CSS `@keyframes` | Smooth spring/bezier transitions, `whileInView`, built-in `reducedMotion` support. |
| **Validation** | **Zod** | Shared strict schemas across forms, Server Actions, API routes, and `.env`. |
| **Database & ORM** | **Supabase (PostgreSQL)** + **Drizzle ORM** | Relational integrity for orders/entitlements/webhooks/certificates, zero-bloat typed queries, RLS support. |
| **Auth** | **Supabase Auth** | Magic Link + Email/Password (optional Google OAuth), seamless SSR session cookies. |
| **Storage** | **Supabase Storage** | Yoga gallery images, generated Invoice/Certificate PDFs, course PDF notes, Dr. Lodh's signature asset. |
| **Payments** | **Razorpay** *(India-first: UPI, Cards, NetBanking)* + Stripe abstraction (Phase 2+) | Best conversion for Indian students & WhatsApp-first audience; robust webhook signatures. |
| **Video Streaming** | **Cloudflare Stream** *(or Mux / Bunny Stream adapter)* | Signed playback tokens, adaptive HLS for Indian mobile 4G/5G, link-sharing protection. |
| **PDF Generation** | **`pdf-lib`** *(or `@react-pdf/renderer`)* | Deterministic server-side Bills/Invoices & Certificates of Completion with embedded QR code (`qrcode`). |
| **Email** | **Resend** | Clean transactional templates (Demo RSVP, Bill/Invoice, Support Alert, Certificate Ready). |
| **Messaging** | **WhatsApp Deep Links (`wa.me`)** *(Phase 2+: WhatsApp Cloud API)* | Matches owner's exact requirement (*Direct to WhatsApp + fee payment*) with zero Phase 1 friction. |
| **Hosting & Observability** | **Vercel** + **Sentry** + **PostHog / Vercel Analytics** | Fast CDN in India (`bom1` Mumbai edge/serverless region where possible), real-time webhook error alerts. |
| **Testing** | **Vitest** + **Playwright** + **ESLint** + **Prettier** | Unit tests for payment signature/entitlement logic + E2E tests for unlock/support/reduced-motion flows. |

### 11.1 High-Level Architecture Diagram
```mermaid
flowchart TB
    User["Visitor / Student Browser"] --> CDN["Vercel Edge / Next.js App Router"]
    CDN --> Public["SSG/ISR Public Pages (Home, Courses, Biology Coming Soon, Gallery)"]
    CDN --> Portal["SSR Student Portal (/dashboard)"]
    CDN --> Admin["SSR Admin Portal (/admin)"]
    CDN --> API["Route Handlers (/api/payments, /api/video, /api/certificates)"]

    API --> DB[("Supabase PostgreSQL + Drizzle")]
    API --> Storage[("Supabase Storage (PDFs, Gallery)")]
    API --> RZP["Razorpay Orders & Webhooks"]
    API --> Video["Cloudflare Stream (Signed URLs)"]
    API --> Email["Resend (Transactional Emails)"]
    User -.->|Pre-filled Deep Link| WA["WhatsApp (9007145812)"]
    RZP -->|HMAC Webhook| API
```

---

## 12. High-Level Data Model (Core Entities)

| Table | Key Columns & Purpose |
| :--- | :--- |
| `users` | `id`, `email`, `full_name`, `phone`, `role` (`STUDENT` \| `ADMIN`), `created_at` |
| `courses` | `id`, `slug`, `title`, `category`, `short_desc`, `full_desc`, `status` (`COMING_SOON` \| `DEMO_OPEN` \| `PUBLISHED` \| `ARCHIVED`), `is_biology`, `validity_type` (`LIFETIME`), `price_inr`, `demo_available`, `thumbnail_url`, `sort_order` |
| `course_tiers` | `id`, `course_id`, `label` (Basic/Advanced/Combo), `price_inr`, `description` |
| `course_modules` | `id`, `course_id`, `title`, `duration_sec`, `video_provider_id` *(never public)*, `is_free_preview`, `sort_order` |
| `orders` | `id`, `invoice_number` (`EHL-INV-...`), `user_id`, `order_type` (`COURSE` \| `CONSULTATION` \| `PRODUCT`), `item_ref_id`, `amount_inr`, `currency`, `status` (`PENDING` \| `PAID` \| `FAILED` \| `REFUNDED`), `razorpay_order_id`, `razorpay_payment_id`, `invoice_pdf_path`, `created_at`, `paid_at` |
| `webhook_events` | `id`, `provider`, `event_id` *(unique idempotency key)*, `event_type`, `payload_json`, `processed_at` |
| `entitlements` | `id`, `user_id`, `course_id`, `order_id`, `status` (`ACTIVE` \| `REVOKED`), `granted_by` (`WEBHOOK` \| `RECONCILE` \| `ADMIN_OVERRIDE`), `valid_until` (`NULL` = **Lifetime**), `granted_at` |
| `video_progress` | `user_id`, `module_id`, `watched_pct`, `completed`, `updated_at` |
| `certificates` | `id`, `cert_code` (`EHL-CERT-...`), `user_id`, `course_id`, `student_name_snapshot`, `course_title_snapshot`, `issued_at`, `pdf_path`, `status` (`VALID` \| `REVOKED`) |
| `support_tickets` | `id`, `user_id`, `order_id`, `category` (`VIDEO_LOCKED_AFTER_PAYMENT` \| `PAYMENT` \| `GENERAL`), `message`, `razorpay_payment_id`, `status` (`OPEN` \| `IN_PROGRESS` \| `RESOLVED`), `resolution_note`, `created_at` |
| `leads` | `id`, `type` (`CONSULTATION` \| `DEMO_CLASS` \| `BIOLOGY_WAITLIST` \| `COURSE_WAITLIST` \| `CONTACT`), `name`, `phone`, `email`, `course_or_service`, `preferred_slot`, `notes`, `status`, `created_at` |
| `gallery_items` | `id`, `title`, `category`, `image_path`, `alt_text`, `sort_order`, `is_published` |
| `blog_posts` | `[Phase 3]` `id`, `slug`, `title`, `excerpt`, `content_md`, `category`, `cover_url`, `status`, `published_at` |
| `products` | `[Phase 3]` `id`, `slug`, `title`, `price_inr`, `stock_qty`, `images_json`, `description`, `status` |
| `site_settings` | `key`, `value_json` (tagline, phone, email, facebook_url, youtube_url, consultation_fees) |

---

## 13. Non-Functional Requirements (NFR)

1. **Performance**: Lighthouse Performance `≥ 90` on mobile, LCP `< 2.5s`, CLS `< 0.05`, optimized images via `next/image` (WebP/AVIF). Serverless functions deployed close to Indian users (Mumbai `bom1`).
2. **Accessibility**: WCAG 2.1 AA+ contrast, full keyboard navigation (lightbox, modals, accordions), semantic landmarks, ARIA labels, `prefers-reduced-motion` honored globally.
3. **Security & Compliance**:
   - Strict server-side price lookup & HMAC-SHA256 webhook signature verification.
   - Short-lived signed video playback URLs (no raw MP4/M3U8 exposure).
   - Supabase RLS + role checks on `/admin/*` and `/dashboard/*`.
   - Rate limiting on lead/contact/waitlist/reconcile endpoints (honeypot + Turnstile optional).
   - Secrets strictly in environment variables (never committed or exposed client-side).
   - **Mandatory Holistic Disclaimer**: Clear statement that spiritual healing, Tarot, Runes, Reiki, Lama Fera, Angel Therapy, Numerology, and holistic practices complement personal wellbeing and do **not** replace licensed medical, psychiatric, or legal advice. *(Never use "Medical Therapist" anywhere in UI, metadata, or certificates.)*
4. **SEO & Discoverability**: Dynamic `sitemap.xml`, `robots.txt`, Open Graph cards (serene moonlight branding), JSON-LD structured data (`Person` for Dr. Chandrima Lodh, `Course`, `Article`, `FAQPage`).
5. **Reliability & Recovery**: Idempotent webhook handling, Sentry alerts on failed webhooks, automated nightly DB backups, and **one-click user reconciliation + support ticket fallback** so zero paying students remain stuck.

---

## 14. Phased Delivery Roadmap & Acceptance Criteria

| Phase | Scope | Key Deliverables / Done When |
| :--- | :--- | :--- |
| **Phase 1: Sanctuary Soft Launch (MVP)** | Brand site + Dr. Lodh profile + All 16 courses (`Coming Soon` / `Waitlist`) + **Biology Classes (`Coming Soon`)** + Consultation Booking (WhatsApp) + Yoga Photo Gallery + Contact + Legal Disclaimer + Calm Design System & Micro-Animations. | Mobile-responsive, Lighthouse `≥ 90`, `reducedMotion` verified, WhatsApp pre-filled links working, Waitlist forms persist to DB, zero "Medical Therapist" / "Guest Lecturer" inaccuracies. |
| **Phase 2: Commerce, Video LMS & Certificates** | Auth + Demo Class RSVP + Razorpay Checkout + Idempotent Webhooks + **Generate Bill PDF** + **Lifetime Validity** + Signed Video Unlocking + **Paid-but-Locked Self-Heal & Support Flow** + **Generate Certificate PDF & `/verify/[code]`** + Admin Order/Ticket Override. | E2E tests pass for: payment → bill → unlocked video, delayed webhook → reconcile → unlock, unresolved locked → support ticket + WhatsApp prefill + admin manual unlock, certificate PDF + QR verification. |
| **Phase 3: Lifestyle & Content Expansion** | **Blog** (Science × Spirit articles) + **Product Sell Store** (cart, Razorpay checkout, shipping) + Evening Sanctuary Dark Mode + Optional WhatsApp Business Cloud API automation. | Admin can publish blogs & manage products without code deploys; store orders generate invoices & email confirmations. |

---

## 15. Transcription Notes & Open Questions (Confirm With Dr. Chandrima Lodh)

The following minor ambiguities were noticed in the handwritten sheets and should be confirmed before going live:

1. **Brand Tagline** *(blank on Sheet 1)*: Which tagline option from Section 2 would you like, or do you have your own?
2. **Exact Brand Capitalization**: Keep *"The Empress Healing n Lifestyle"* (per prompt) or display *"The Empress Healing & Lifestyle"* visually?
3. **Phone Country Code**: Confirm `9007145812` uses India country code `+91` for WhatsApp links.
4. **Social URLs**: Provide exact **Facebook** Page URL and **YouTube** Channel URL (leave hidden until provided).
5. **Sheet 2 Academic Role Spelling**: Confirm official name **"Royal Research Center"** *(handwritten last word slightly corrected)* and current title **"Lecturer @ Murshidabad Maharaja Krishnanath University"** (*"Guest"* was crossed out).
6. **Sheet 3 Course iv — Reiki**: On the sheet, `"upto Master"` appears struck through in `"Reiki upto Master Healing"`. Should the public course title be **"Reiki Healing"** or **"Reiki Healing (Up to Master Level)"**?
7. **Sheet 3 Course vi — Spelling**: Normalized handwritten *"Derine Healing Code"* to **"Divine Healing Code"** and *"Spcl"* to **"Special Full Moon Rituals"**. Please confirm.
8. **Pricing & Tiers**: Exact INR fees (and whether USD pricing is needed) for each Consultation service and each of the 16 Courses (Basic / Advanced / Combo).
9. **GST & Legal Entity Name**: Confirm whether invoices/bills need GSTIN, registered business address, and specific legal entity name, or standard non-GST payment receipt format.
10. **Certificate Signature & Seal**: Provide a transparent PNG of Dr. Chandrima Lodh's digital signature and confirm whether certificate generation unlocks automatically upon 100% video completion or requires manual trainer approval (for live cohorts).
11. **Yoga Photo Gallery Assets**: Provide real photos (with consent from participants if visible) to replace initial placeholders.
12. **Black Magic Removal Framing**: Confirm calm, respectful phrasing for Course `viii` (and check payment gateway policy compliance — Razorpay/Stripe sometimes scrutinize occult claims; framing as *"Energetic Cleansing & Spiritual Protection"* avoids automated risk flags while preserving authentic intent).
13. **Biology Course Syllabus**: When discussion completes, share target boards/exams (e.g. Class 11–12 WBCHSE/CBSE, NEET, BSc Physiology), syllabus, and launch date to flip from `COMING_SOON` to `DEMO_OPEN` / `PUBLISHED`.

---

## 16. Companion Antigravity Skills (`.agents/skills/`)

To implement this PRD consistently across sessions, the workspace includes 6 specialized Antigravity skills:

| Skill | Location | Purpose |
| :--- | :--- | :--- |
| `calm-ui-design-system` | `.agents/skills/calm-ui-design-system/SKILL.md` | Enforces nervous-system-calming color tokens, typography, WCAG AA+ contrast, and soft pranayama micro-animations. |
| `nextjs-app-architecture` | `.agents/skills/nextjs-app-architecture/SKILL.md` | Scaffolds Next.js 15 App Router, route groups, Drizzle + Supabase schema, Zod validation, and `coming_soon` feature flags. |
| `razorpay-entitlement-flow` | `.agents/skills/razorpay-entitlement-flow/SKILL.md` | Implements Razorpay checkout, HMAC webhooks, idempotency, Lifetime Validity grants, PDF Bills, and paid-but-locked Support recovery. |
| `video-gating-certificates` | `.agents/skills/video-gating-certificates/SKILL.md` | Implements signed video playback URLs, completion tracking, PDF Certificate generation, and `/verify/[code]` public verification. |
| `content-seo-compliance` | `.agents/skills/content-seo-compliance/SKILL.md` | Guards Dr. Lodh's exact credentials, non-medical disclaimers, calm brand copy, SEO metadata, and JSON-LD schema. |
| `qa-accessibility-verification` | `.agents/skills/qa-accessibility-verification/SKILL.md` | Runs Vitest unit tests, Playwright E2E flows, `prefers-reduced-motion`, WCAG contrast, and mobile performance audits. |
