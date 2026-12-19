# DOCMAC Digital Studio — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **CMS Integrity**: `siteSettings`, `projects`, `artLibrary`, and `journalPosts` can only be mutated by verified admins (`isAdmin()`). Public visitors may only read published portfolio projects and journal articles.
2. **PII Isolation (Leads & Newsletter)**: `leads` and `newsletterSubscribers` accept strictly validated creation payloads (forcing `status == 'new'`, `internalNotes == ''`, `consentGiven == true` on leads), and strictly deny `get`, `list`, `update`, and `delete` to anyone other than `isAdmin()`.
3. **Client Portal Isolation**: A `clientProjects/{clientProjectId}` document is readable only by its owning `clientUid` or an admin. A client cannot list or read another client's project.
4. **Master Gate on Subcollections**: `clientProjects/{clientProjectId}/feedback/{feedbackId}` MUST verify parent ownership via `get(/databases/$(database)/documents/clientProjects/$(clientProjectId))` so revoked or non-owning users immediately lose subcollection access.
5. **No Privilege Escalation**: Users creating `/users/{userId}` may only set `role == 'client'` and `uid == request.auth.uid`. Modifying `role` or `uid` is blocked for non-admins.
6. **Terminal State Locking**: Once a `clientProject` reaches `status == 'completed'`, non-admins cannot mutate it.
7. **Temporal Integrity & Anti-Poisoning**: Every write enforces `request.time` on `createdAt`/`updatedAt`, strict `isValidId()` regex, `.size()` bounds on all strings and arrays, and explicit `hasOnly` / `affectedKeys().hasOnly()` gates.
8. **Super Admin Hierarchy**: Verified `taminhnghia.com@gmail.com` holds `isSuperAdmin()` privileges (full admin access plus exclusive `list`, `create`, `update`, and `delete` control over `/admins/{adminId}`). Verified `keita2610.vn@gmail.com` retains `isAdmin()` access.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Lead Create**: `{ clientName: "A", email: "a@b.co", briefSummary: "hi", status: "new", consentGiven: true, isAdmin: true }` -> DENIED (`hasOnly` rejects `isAdmin`).
2. **Status Spoofing on Lead Create**: `{ ..., status: "won" }` -> DENIED (`incoming().status == 'new'`).
3. **Unauthenticated PII Read on Leads**: `GET /leads/lead-1` without admin -> DENIED.
4. **Cross-Tenant Client Project Read**: Client B reading `/clientProjects/proj-A` where `clientUid == uidA` -> DENIED.
5. **Blanket List Scraping on Client Projects**: Client A calling `LIST /clientProjects` without `where('clientUid', '==', uidA)` -> DENIED (`resource.data.clientUid == request.auth.uid`).
6. **Orphaned Feedback Subcollection Write**: Client B posting to `/clientProjects/proj-A/feedback/fb-1` -> DENIED (Master Gate `get()` parent check).
7. **Self-Assigned Admin Role**: User creating `/users/{uid}` with `role: "admin"` -> DENIED (`incoming().role == 'client'`).
8. **Role Escalation Update**: Client updating `/users/{uid}` changing `role` to `"admin"` -> DENIED (`affectedKeys().hasOnly(['displayName', 'company'])`).
9. **Spoofed Email Unverified Admin**: Token with `email: "taminhnghia.com@gmail.com"` or `email: "keita2610.vn@gmail.com"` and `email_verified: false` -> DENIED (`email_verified == true`).
10. **ID Poisoning**: Creating `/moodboards/../../hack?x=1` or 500-char ID -> DENIED (`isValidId()`).
11. **Value Poisoning / Denial of Wallet**: Creating moodboard with 50,000-character `notes` or 100-item `palette` -> DENIED (`.size() <= 2000`, `.size() <= 8`).
12. **Client Timestamp Forgery**: Creating lead with backdated `createdAt` instead of `serverTimestamp()` -> DENIED (`incoming().createdAt == request.time`).
