"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "@/app/tattva-yoga-retreat-kerala/Tattva.module.css";

export default function EnquiryDock({ children }: { children: ReactNode }) {
	const dock = useRef<HTMLDivElement>(null);
	const [hideDock, setHideDock] = useState(false);

	useEffect(() => {
		if (!("IntersectionObserver" in window)) return;
		const page = dock.current?.closest("main");
		const hero = page?.querySelector("#hero-cta");
		const form = page?.querySelector("#reserve-form");
		const footer = document.querySelector("footer");
		const visible = new Set<Element>();
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) visible.add(entry.target);
					else visible.delete(entry.target);
				}
				setHideDock(visible.size > 0);
			},
			{ rootMargin: "0px 0px 72px 0px" },
		);
		for (const target of [hero, form, footer]) {
			if (target) observer.observe(target);
		}
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={dock}
			className={styles.dock}
			inert={hideDock}
			role="region"
			aria-label="Reserve or ask a question"
		>
			{children}
		</div>
	);
}
