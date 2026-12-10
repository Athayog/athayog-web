"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "@/app/tattva-yoga-retreat-kerala/Tattva.module.css";

const days = [
	"Sat 6 Feb",
	"Sun 7 Feb",
	"Mon 8 Feb",
	"Tue 9 Feb",
	"Wed 10 Feb",
	"Thu 11 Feb",
];

function snapOffset(element: HTMLElement) {
	return (
		element.getBoundingClientRect().left +
		parseFloat(getComputedStyle(element).paddingLeft)
	);
}

export default function Itinerary({ children }: { children: ReactNode }) {
	const track = useRef<HTMLDivElement>(null);
	const tabs = useRef<HTMLElement>(null);
	const [active, setActive] = useState(0);

	useEffect(() => {
		const element = tabs.current;
		const tab = element?.children[active];
		if (!element || !tab) return;

		const left =
			tab.getBoundingClientRect().left - element.getBoundingClientRect().left;
		element.scrollLeft += left - (element.clientWidth - tab.clientWidth) / 2;
	}, [active]);

	function goTo(index: number) {
		const element = track.current;
		const panel = element?.children[index];
		if (!element || !panel) return;

		const left = panel.getBoundingClientRect().left - snapOffset(element);
		element.scrollTo({
			left: element.scrollLeft + left,
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
				? "instant"
				: "smooth",
		});
	}

	function syncActiveDay(element: HTMLDivElement) {
		const offset = snapOffset(element);
		let closest = 0;
		let shortestDistance = Infinity;
		Array.from(element.children).forEach((panel, index) => {
			const distance = Math.abs(panel.getBoundingClientRect().left - offset);
			if (distance < shortestDistance) {
				shortestDistance = distance;
				closest = index;
			}
		});
		setActive(closest);
	}

	return (
		<>
			<div className={styles.wrap}>
				<div className={styles["day-nav"]}>
					<nav
						className={styles["day-tabs"]}
						aria-label="Choose a day"
						ref={tabs}
					>
						{days.map((date, index) => (
							<a
								key={date}
								className={styles["day-tab"]}
								href={`#day-${index + 1}`}
								aria-current={active === index ? "true" : undefined}
								onClick={(event) => {
									event.preventDefault();
									goTo(index);
								}}
							>
								Day 0{index + 1}
								<small>{date}</small>
							</a>
						))}
					</nav>
					<div className={styles["day-arrows"]}>
						<button
							className={styles["day-arrow"]}
							type="button"
							aria-label="Previous day"
							disabled={active === 0}
							onClick={() => goTo(active - 1)}
						>
							<ChevronLeft aria-hidden="true" />
						</button>
						<button
							className={styles["day-arrow"]}
							type="button"
							aria-label="Next day"
							disabled={active === days.length - 1}
							onClick={() => goTo(active + 1)}
						>
							<ChevronRight aria-hidden="true" />
						</button>
					</div>
				</div>
			</div>
			<div
				className={styles["day-track"]}
				ref={track}
				role="region"
				aria-label="Day-by-day programme"
				tabIndex={0}
				onScroll={(event) => syncActiveDay(event.currentTarget)}
			>
				{children}
			</div>
		</>
	);
}
