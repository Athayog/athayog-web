# Forms (lead capture & contact)

All forms on the site (trial classes, contact, career, newsletter, picnic,
landing pages, account-deletion request) share one pipeline:

**Client**: TanStack Form v1 (`@tanstack/react-form-nextjs`) + Zod validators →
**Server**: `POST /api/submit-form` (Zod re-validation → Firestore write →
optional Resend email).

## Source files

| File                                    | Role                                                   |
| --------------------------------------- | ------------------------------------------------------ |
| `src/lib/forms/schemas.ts`              | Reusable Zod fragments (`strings.*`, `optional.*`)     |
| `src/lib/forms/validate.ts`             | `zodField(schema)` → TanStack validator                |
| `src/components/forms/FormField.tsx`    | Label + input/textarea/select + hint + error           |
| `src/components/forms/SubmitButton.tsx` | Submit button with loading state                       |
| `src/lib/forms/upload.ts`               | Client file upload to Firebase Storage                 |
| `src/lib/forms/email.ts`                | Server: HTML email via Resend (lazy, non-blocking)     |
| `src/app/api/submit-form/route.ts`      | Server endpoint: rate limit → validate → write → email |

## Client side

Every form uses the same pattern:

```tsx
const form = useForm({
	defaultValues: { name: "", email: "", phone: "" },
	validators: { onChange: { name: zodField(strings.name) /* ... */ } },
	onSubmit: async ({ value }) => {
		await fetch("/api/submit-form", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ collection: "trialClasses", data: value }),
		});
	},
});
// <FormField form={form} name="name" label="Name" />
// <SubmitButton isSubmitting={form.state.isSubmitting}>Send</SubmitButton>
```

- `useForm` **must** be imported from `@tanstack/react-form-nextjs` (not the
  plain `@tanstack/react-form` package).
- File inputs (`as="file"` on FormField) upload via `uploadFormFile(file)` from
  `lib/forms/upload.ts` → returns a download URL stored in the submitted data
  (e.g. resume URL in the career form).

## Server side (`POST /api/submit-form`)

1. **Rate limit** (best-effort): in-memory `Map` keyed by client IP
   (`x-forwarded-for`), max 5 requests per 60s → `429`.
   ⚠️ In-memory means it resets per serverless instance and can be bypassed;
   acceptable for a lead form, not a security boundary.
2. **Validate**: `bodySchema` — `collection` must be one of the registered
   names (Zod enum), `data` is a record. Returns `400` with Zod issues on
   failure.
3. **Write**: `db.collection(collection).add({ ...data, createdAt })`.
4. **Email**: if the collection has a configured subject (`formConfigs`), sends
   a formatted HTML table of the fields to `info@athayogliving.com` via Resend.
   Email failures are swallowed (form submission must not fail because of
   email). `sendFormEmail` no-ops when `RESEND_API_KEY` is missing.
5. Returns `201 { success: true }`.

### Collection registry (keep in sync!)

| Collection (`collection` value) | Email subject                             | Used by                                                                    |
| ------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------- |
| `aerialTrial`                   | New Aerial Yoga Booking                   | `/aerial-yoga-indiranagar` MagnetForm                                      |
| `contactMessages`               | New Contact Message                       | `/contact-us`                                                              |
| `enquiries`                     | New Enquiry                               | EnquireModal (TTC pages)                                                   |
| `festiveOffer`                  | New Festive Offer Claim                   | `/ld/festive-offer-indiranagar` FestiveOfferForm                           |
| `groupTrial`                    | New Group Trial                           | `/group-classes-indiranagar` MagnetForm                                    |
| `newsletter`                    | New Newsletter Signup                     | NewsletterForm (homepage footer area)                                      |
| `personalAdsLead`               | New Personal Yoga Training Lead           | `/ld/personal-yoga-training-indiranagar-ads` PYTAdsForm                    |
| `picnicForm`                    | New Picnic Sign Up                        | `/picnics`                                                                 |
| `resume`                        | New Career Application                    | `/career` (includes resume file URL)                                       |
| `trialClasses`                  | New Trial Class                           | `/trial-classes`                                                           |
| `deleteAccount`                 | _(no email)_                              | `/account/delete-request`                                                  |
| `group_classes_indiranagar`     | New Group Classes Lead (Landing Page)     | `/ld/group-classes-indiranagar` GroupClassesLdForm                         |
| `personal_training_indiranagar` | New Personal Training Lead (Landing Page) | `/ld/personal-yoga-training-indiranagar` YogaProgramHeroSection            |
| `ryt200_non_residential`        | New RYT 200 Non-Residential Lead          | `/ld/yoga-teacher-training-ryt-200-non-residential` YogaProgramHeroSection |
| `ryt_residential`               | New Residential TTC Lead                  | `/ld/residential-yoga-teacher-training` YogaProgramHeroSection             |
| `tattvaRetreat`                 | New TATTVA Retreat Reservation Enquiry    | `/tattva-yoga-retreat-kerala`                                              |
| `ttc_online`                    | New Online TTC Lead                       | `/ld/yoga-ttc-online-certification` TtcOnlineLdForm                        |

**Both** the Zod `collectionSchema` enum and the `formConfigs` map live in
`src/app/api/submit-form/route.ts`. If you add a form, add it to both.

> **A `201` response does not mean an email was sent.** The lead is written to
> Firestore first, and `sendFormEmail` silently no-ops when the collection has
> no `subject`, when `RESEND_API_KEY` is unset, or when Resend rejects the send
> (the error is only logged). Every lead form must have a subject here, and
> email delivery must be confirmed in the Resend dashboard, not by the HTTP
> status. `deleteAccount` is the only intentionally silent collection.

### TATTVA retreat reservations

The [TATTVA reservation form](../src/app/tattva-yoga-retreat-kerala/ReservationForm.tsx)
posts to `tattvaRetreat`. The
[shared retreat schema](../src/lib/forms/tattva.ts) validates the guest’s name,
WhatsApp number, travel party, room preference and optional departure city.
After the enquiry is saved, the guest can open WhatsApp with a prefilled
message to continue the conversation. The form collects enquiries only.

## Submit feedback (confirmation, toast, conversions)

Every form shares one feedback path, so a submission behaves the same way
wherever it happens:

- **`src/components/forms/FormStatus.tsx`** renders the in-place confirmation.
  Pass `submitted`, `message`, and optionally `title`, `titleAs="h1"`,
  `tone="onDark"` (dark bands) and `compact` (modal). Omit `title` for the
  single-sentence treatment used on the landing page hero cards. Use
  `titleAs="h1"` when the confirmation replaces a page's only heading, so the
  page still has exactly one `<h1>`.
- **`src/components/ToastRegion.tsx`** is the site's only notification region.
  It is mounted once in `src/components/Providers.tsx`, renders **empty into the
  initial HTML** (so the live region exists before content is appended, which is
  what makes the announcement reliable on VoiceOver), and is announced via
  `role="status" aria-live="polite"`. Toasts auto-dismiss after 6s and can be
  dismissed manually.
- **`src/lib/forms/useFormFeedback.ts`** is the hook that ties a submit outcome
  to both. Call `notifySuccess({ title, message, source })` once on success and
  `notifyError(message)` on failure.

`FormStatus` is deliberately **not** a live region. The toast owns the
announcement; two live regions for one submission would be read out twice.

### Conversion tracking

`notifySuccess` calls `trackLead(source)` (`src/lib/analytics.ts`), which fires
the Facebook `Lead` event and, when `NEXT_PUBLIC_GOOGLE_ADS_ID` is set, a Google
Ads conversion. Both are no-ops if the pixel is absent and can never throw, so a
blocked pixel cannot break a submit.

**Pass `source` only for genuine lead conversions.** It is deliberately omitted
for the career application (`resume`) and account-deletion (`deleteAccount`)
submissions so they do not inflate conversion reporting. The Facebook pixel is
loaded on `/thank-you`; no lead form redirects there any more, which is why the
event is now fired on submit instead.

## How to add a new form

1. Add Zod fields to `src/lib/forms/schemas.ts` (or reuse `strings.*` /
   `optional.*`).
2. Build the page form with `useForm` + `FormField` + `SubmitButton` (see any
   existing page, e.g. `src/app/contact-us/page.tsx`).
3. Register the collection in `src/app/api/submit-form/route.ts`:
    - add the name to `collectionSchema` (z.enum),
    - add `{ subject: "..." }` to `formConfigs` if it should email.
4. Wire up the shared feedback: render `<FormStatus />` and call
   `notifySuccess` / `notifyError` from `useFormFeedback()` (see above). Do not
   hand-roll a success block or a live region.
5. Add a test under `src/app/api/submit-form/__tests__/` (existing tests cover
   validation, rate limit, email).
6. Update this table. Run `npm run format` + `npm run build`.

## Notes & caveats

- The rate limiter is per-instance memory — fine for abuse damping, not a
  real protection against distributed spam. Consider Firestore/Upstash-based
  limiting if it becomes a problem.
- Form data is stored **unencrypted** in Firestore and emailed. Do not collect
  sensitive data (payment details, government IDs) through forms.
- The career form uploads files to Firebase Storage under `uploads/`; rules
  should restrict uploads (size/type).
