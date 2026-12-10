// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

const mockAdd = vi.fn().mockResolvedValue({ id: "test-doc-id" });
const mockCollection = vi.fn().mockReturnValue({ add: mockAdd });
const mockDb = { collection: mockCollection };

vi.mock("@/lib/firebaseAdmin", () => ({
	getAdminFirestore: () => mockDb,
}));

vi.mock("@/lib/forms/email", () => ({
	sendFormEmail: vi.fn().mockResolvedValue(undefined),
}));

import { POST } from "../route";

let nextIp = 1;
function ip() {
	return `10.0.0.${++nextIp}`;
}

function createRequest(body: unknown, reqIp?: string) {
	return new Request("http://localhost/api/submit-form", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"x-forwarded-for": reqIp || ip(),
		},
		body: JSON.stringify(body),
	});
}

describe("POST /api/submit-form", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		// Tests must not inherit FORM_EMAIL_TO from the environment (e.g.
		// Vercel build env during `next build`).
		delete process.env.FORM_EMAIL_TO;
	});

	it("returns 201 for an approved form collection", async () => {
		const req = createRequest({
			collection: "trialClasses",
			data: { name: "John", email: "j@j.com" },
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(201);
		const json = await res.json();
		expect(json.success).toBe(true);
		expect(mockCollection).toHaveBeenCalledWith("trialClasses");
		expect(mockAdd).toHaveBeenCalled();
	});

	it("stores a TATTVA reservation enquiry and emails the configured recipient", async () => {
		const { sendFormEmail } = await import("@/lib/forms/email");
		const data = {
			name: "Anita",
			phone: "+44 7700 900123",
			party: "Two of us",
			room: "Private",
			city: "London",
		};
		const request = createRequest({ collection: "tattvaRetreat", data });

		const response = await POST(request as Parameters<typeof POST>[0]);

		expect(response.status).toBe(201);
		expect(mockCollection).toHaveBeenCalledWith("tattvaRetreat");
		expect(mockAdd).toHaveBeenCalledWith(expect.objectContaining(data));
		expect(sendFormEmail).toHaveBeenCalledWith(
			expect.objectContaining({
				to: "info@athayogliving.com",
				subject: "New TATTVA Retreat Reservation Enquiry",
			}),
		);
	});

	it("rejects incomplete TATTVA enquiries before writing them", async () => {
		const request = createRequest({
			collection: "tattvaRetreat",
			data: {
				name: "Anita",
				phone: "123",
				party: "Two of us",
				room: "Private",
				city: "",
			},
		});

		const response = await POST(request as Parameters<typeof POST>[0]);

		expect(response.status).toBe(400);
		expect(mockAdd).not.toHaveBeenCalled();
	});

	it("uses the server-configured recipient and subject", async () => {
		const { sendFormEmail } = await import("@/lib/forms/email");
		const req = createRequest({
			collection: "trialClasses",
			data: { name: "John" },
			email: { to: "attacker@example.com", subject: "Attacker subject" },
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(201);
		expect(sendFormEmail).toHaveBeenCalledWith({
			to: "info@athayogliving.com",
			subject: "New Trial Class",
			data: { name: "John" },
			collection: "trialClasses",
		});
	});

	it("honors FORM_EMAIL_TO when configured", async () => {
		process.env.FORM_EMAIL_TO = "leads@example.com";
		const { sendFormEmail } = await import("@/lib/forms/email");
		const req = createRequest({
			collection: "trialClasses",
			data: { name: "John" },
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(201);
		expect(sendFormEmail).toHaveBeenCalledWith(
			expect.objectContaining({ to: "leads@example.com" }),
		);
	});

	it("returns 400 for missing collection", async () => {
		const req = createRequest({ data: { name: "John" } });
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(400);
		const json = await res.json();
		expect(json.error).toBe("Validation failed");
	});

	it("returns 400 for missing data", async () => {
		const req = createRequest({ collection: "test" });
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(400);
	});

	it("returns 400 for an unapproved form collection", async () => {
		const req = createRequest({
			collection: "unapprovedCollection",
			data: { name: "John" },
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(400);
	});

	it("includes createdAt timestamp in saved data", async () => {
		const req = createRequest({
			collection: "trialClasses",
			data: { name: "John" },
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const res = await POST(req as any);
		expect(res.status).toBe(201);
		expect(mockAdd).toHaveBeenCalled();
		const savedData = mockAdd.mock.calls[0][0];
		expect(savedData.name).toBe("John");
		expect(savedData.createdAt).toBeInstanceOf(Date);
	});

	it("returns 429 when rate limited", async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const r = (b: unknown) => POST(createRequest(b, "10.0.0.99") as any);
		for (let i = 0; i < 6; i++) {
			await r({ collection: "trialClasses", data: { i } });
		}
		const res = await r({ collection: "trialClasses", data: {} });
		expect(res.status).toBe(429);
	});
});
