import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import TattvaPage, { metadata } from "@/app/tattva-yoga-retreat-kerala/page";

vi.mock("next/font/google", () => ({
	Newsreader: () => ({ variable: "newsreader" }),
	Open_Sans: () => ({ variable: "open-sans" }),
}));

describe("TATTVA retreat page", () => {
	it("uses the public route and renders one main heading", () => {
		render(<TattvaPage />);

		expect(metadata.alternates?.canonical).toBe(
			"https://athayogliving.com/tattva-yoga-retreat-kerala",
		);
		expect(screen.getByRole("main")).toContainElement(
			screen.getByRole("heading", { level: 1, name: /TATTVA/ }),
		);
		const itinerary = screen.getByRole("region", { name: "Day-by-day programme" });
		expect(within(itinerary).getAllByRole("article")).toHaveLength(6);
	});

	it("describes all images and prioritizes the hero image", () => {
		render(<TattvaPage />);

		const images = screen.getAllByRole("img");
		expect(images).toHaveLength(11);
		images.forEach((image) => expect(image.getAttribute("alt")?.trim()).toBeTruthy());
		expect(
			screen.getByRole("img", { name: /woman meditates on a mat/ }),
		).not.toHaveAttribute("loading", "lazy");
	});
});
