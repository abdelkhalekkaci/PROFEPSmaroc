# Security Specification (`security_spec.md`)

## 1. Data Invariants

1. **Strict Collection Scope**: Only `/testimonials/{testimonialId}`, `/article_comments/{commentId}`, `/ebook_access_codes/{codeId}`, `/ebook_orders/{orderId}`, and `/admins/{adminId}` exist. All other paths are denied by the global catch-all `match /{document=**} { allow read, write: if false; }`.
2. **No Blanket List Reads (Query Enforcer)**:
   - Listing `/testimonials` or `/article_comments` is strictly restricted to documents where `resource.data.status == 'published'` (or `isAdmin()`).
   - Listing `/ebook_access_codes` and `/ebook_orders` is strictly restricted to `isAdmin()`.
3. **PII Isolation**:
   - `ebook_access_codes` contains zero PII (no emails, phone numbers, or addresses). Unauthenticated buyers can only `get` a single document by its exact active code ID.
   - `ebook_orders` contains buyer contact info (`buyerName`, `city`, `phone`) and is write-only (`create` with `status == 'pending'`) for buyers; `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
4. **Strict Key & Volumetric Validation**:
   - Every string field enforces both minimum and maximum `.size()` bounds from `firebase-blueprint.json`.
   - `EbookAccessCode.code` matches `^[A-Z0-9\-]+$` and equals the document ID (`incoming().code == codeId`).
   - `EbookOrder.amountMad` must be `99` or `149`, and `paymentMethod` must be `'virement'` or `'cashplus'`.
5. **Immutable Identity & Content Fields on Update**:
   - Once created, `Testimonial` / `ArticleComment` content fields and `EbookAccessCode.code` / `createdByUid` / `createdAtIso` and `EbookOrder.buyerName` / `phone` / `amountMad` / `createdAtIso` can NEVER be modified.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Payload 1 (Shadow Field Injection)**: `Testimonial` create with extra field `"isAdmin": true` -> `PERMISSION_DENIED`.
2. **Payload 2 (Out-of-Range Rating)**: `Testimonial` create with `"rating": 6` -> `PERMISSION_DENIED`.
3. **Payload 3 (Oversized Comment DoS)**: `Testimonial` create with 1,200-char `comment` -> `PERMISSION_DENIED`.
4. **Payload 4 (Raw IP Leak Attempt)**: `Testimonial` create with `"ipHash": "192.168.1.100"` -> `PERMISSION_DENIED`.
5. **Payload 5 (Pre-Moderated Creation)**: `Testimonial` create with `"reportsCount": 10` -> `PERMISSION_DENIED`.
6. **Payload 6 (Path ID Poisoning)**: Create document with invalid characters -> `PERMISSION_DENIED`.
7. **Payload 7 (Comment Content Tampering on Update)**: Update existing `ArticleComment.comment` text -> `PERMISSION_DENIED`.
8. **Payload 8 (Report Count Jump Attack)**: Update `reportsCount` from `0` to `50` -> `PERMISSION_DENIED`.
9. **Payload 9 (Unauthorized Code Creation)**: Non-admin creates `/ebook_access_codes/PEPS-FREE-99` -> `PERMISSION_DENIED`.
10. **Payload 10 (Access Code Scraping)**: Non-admin calls `list` on `/ebook_access_codes` -> `PERMISSION_DENIED`.
11. **Payload 11 (Order PII Scraping)**: Non-admin calls `get` or `list` on `/ebook_orders` -> `PERMISSION_DENIED`.
12. **Payload 12 (Tampered Order Price or Status)**: Create `/ebook_orders` with `"amountMad": 1` or `"status": "verified"` -> `PERMISSION_DENIED`.
