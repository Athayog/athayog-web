import { z } from "zod";
import { strings } from "@/lib/forms/schemas";

export const tattvaPartyOptions = ["Just me", "Two of us", "A small group"] as const;
export const tattvaRoomOptions = ["Shared", "Private", "Not sure yet"] as const;

export const tattvaReservationSchema = z.object({
	name: z.string().trim().pipe(strings.name),
	phone: z
		.string()
		.trim()
		.regex(/^\+?[\d\s().-]+$/, "Enter a valid WhatsApp number")
		.refine((number) => /^\d{10,15}$/.test(number.replace(/\D/g, "")), {
			message: "Enter a WhatsApp number with 10 to 15 digits",
		}),
	party: z.enum(tattvaPartyOptions),
	room: z.enum(tattvaRoomOptions),
	city: z.string().trim().max(100),
});
