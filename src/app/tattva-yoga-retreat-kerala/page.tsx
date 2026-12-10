import type { Metadata } from "next";
import Image from "next/image";
import { Newsreader, Open_Sans } from "next/font/google";
import EnquiryDock from "@/app/tattva-yoga-retreat-kerala/EnquiryDock";
import Itinerary from "@/app/tattva-yoga-retreat-kerala/Itinerary";
import ReservationForm from "@/app/tattva-yoga-retreat-kerala/ReservationForm";
import styles from "@/app/tattva-yoga-retreat-kerala/Tattva.module.css";

const newsreader = Newsreader({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--tattva-serif",
});

const openSans = Open_Sans({
	subsets: ["latin"],
	weight: ["400", "600"],
	variable: "--tattva-sans",
});

export const metadata: Metadata = {
	title: "TATTVA: Yoga & Ayurveda Retreat in Kerala, Feb 2027",
	description:
		"Six days of yoga, Ayurveda, meditation and Kerala culture in Perumpadanna, near Kochi. 6–11 February 2027. Limited to 10 guests. From ₹35,000 per person.",
	alternates: { canonical: "https://athayogliving.com/tattva-yoga-retreat-kerala" },
};

export default function TattvaPage() {
	return (
		<main className={[styles.page, newsreader.variable, openSans.variable].join(" ")}>
			<section className={styles["hero"]} aria-labelledby="hero-h">
				<div className={[styles["wrap"], styles["cobrand"]].join(" ")}>
					<Image
						className={styles["cobrand__atha"]}
						src="/tattva-retreat/athayog.webp"
						alt="Athayog Living"
						width={240}
						height={260}
					/>
					<Image
						className={styles["cobrand__nalp"]}
						src="/tattva-retreat/nalpamara.webp"
						alt="Nalpamara Retreats. Breathe. Balance. Restore."
						width={344}
						height={212}
					/>
				</div>
				<div className={[styles["wrap"], styles["hero__grid"]].join(" ")}>
					<div className={styles["hero__title"]}>
						<p className={styles["label"]}>
							Athayog Living × Nalpamara Retreats present
						</p>
						<h1 id="hero-h">
							<span className={styles["wordmark"]}>TATTVA</span>
							<span className={styles["tagline"]}>Back to Yourself.</span>
							<span className={styles["h1-kind"]}>
								A six-day yoga and Ayurveda retreat in Kerala
							</span>
						</h1>
					</div>
					<figure className={styles["hero__photo"]}>
						<Image
							src="/tattva-retreat/hero.webp"
							alt="A woman meditates on a mat beside still water, facing a white house among coconut palms"
							width={1080}
							height={590}
							priority
							sizes="(min-width: 960px) 55vw, 100vw"
						/>
					</figure>
					<div className={styles["hero__body"]}>
						<p className={styles["lede"]}>
							We spend years becoming who everyone needs us to be. TATTVA is
							six days in Kerala to set that down.
						</p>
						<dl className={styles["facts"]}>
							<div>
								<dt>Dates</dt>
								<dd>
									6–11 February 2027
									<small>Saturday to Thursday. 5 nights, 6 days.</small>
								</dd>
							</div>
							<div>
								<dt>Place</dt>
								<dd>
									Perumpadanna, Kerala
									<small>A waterfront property near Kochi.</small>
								</dd>
							</div>
							<div>
								<dt>Group</dt>
								<dd>
									Limited to 10 participants
									<small>Personal attention for every guest.</small>
								</dd>
							</div>
							<div>
								<dt>Price</dt>
								<dd>
									From ₹35,000 per person
									<small>
										Shared occupancy. Private room on request.
									</small>
								</dd>
							</div>
						</dl>
						<div className={styles["cta-row"]} id="hero-cta">
							<a
								className={[styles["btn"], styles["btn--cream"]].join(
									" ",
								)}
								href="#reserve-form"
							>
								Reserve your place
							</a>
							<a
								className={[styles["btn"], styles["btn--ghost"]].join(
									" ",
								)}
								href="https://wa.me/919611771434?text=Hi%20Athayog%20Living%2C%20I%27d%20like%20to%20know%20more%20about%20the%20TATTVA%20retreat%20in%20Kerala%20%286%E2%80%9311%20February%202027%29."
								target="_blank"
								rel="noopener noreferrer"
							>
								<svg
									viewBox="0 0 24 24"
									fill="currentColor"
									aria-hidden="true"
								>
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
								</svg>
								Ask on WhatsApp
							</a>
						</div>
					</div>
				</div>
			</section>

			<section
				className={[
					styles["band"],
					styles["band--dark"],
					styles["experience"],
				].join(" ")}
				id="experience"
				aria-labelledby="experience-h"
			>
				<div className={styles["wrap"]}>
					<div className={styles["split"]}>
						<div>
							<p className={styles["label"]}>The experience</p>
							<h2 id="experience-h">
								More than a retreat. <em>A journey back to yourself.</em>
							</h2>
						</div>
						<div>
							<p className={styles["lede"]}>
								Six days of yoga, Ayurveda, meditation and authentic
								Kerala experiences designed to help you slow down,
								reconnect and restore your mind and body.
							</p>
							<p className={styles["in-short"]} id="in-short">
								<strong>In short:</strong> TATTVA is a six-day, five-night
								yoga, Ayurveda and cultural immersion in Perumpadanna,
								Kerala, hosted by Athayog Living and Nalpamara Retreats.
								It runs from 6 to 11 February 2027, is limited to ten
								participants, and starts at ₹35,000 per person on shared
								occupancy.
							</p>
						</div>
					</div>
					<figure className={styles["melt"]}>
						<Image
							src="/tattva-retreat/experience.webp"
							alt="A rolled yoga mat, a brass teapot and two cups on a wooden verandah table overlooking the water"
							width={1080}
							height={450}
							sizes="(min-width: 960px) 55vw, 100vw"
						/>
					</figure>
					<div className={styles["awaits"]}>
						<p className={styles["label"]}>What awaits you</p>
						<ul>
							<li>Inner peace and mental clarity</li>
							<li>Mind-body balance</li>
							<li>Personalised wellness therapies</li>
							<li>Nourishing Kerala cuisine</li>
							<li>Meaningful cultural experiences</li>
						</ul>
					</div>
				</div>
			</section>

			<section
				className={[styles["band"], styles["band--paper"]].join(" ")}
				id="story"
				aria-labelledby="story-h"
			>
				<div className={styles["wrap"]}>
					<div className={styles["story__grid"]}>
						<h2 id="story-h">
							Nobody decides to become someone else.{" "}
							<em>It happens slowly.</em>
						</h2>
						<div className={styles["prose"]}>
							<p>
								A role is added here, an expectation there. We learn to be
								the efficient one, the reliable one, the one who is always
								fine. We answer to a title, a schedule, a version of
								ourselves that other people rely on. Over the years these
								layers stop feeling like something we put on and start
								feeling like who we are.
							</p>
							<p>
								Then one quiet evening comes, usually unplanned. We notice
								we are tired in a way sleep doesn’t touch. We are doing
								everything right and still feel slightly absent from our
								own lives. We have been living as someone else for so long
								that we can’t quite remember where we left ourselves.
							</p>
							<p className={styles["turn"]}>
								TATTVA is a retreat for that moment.
							</p>
							<p>
								Tattva means essence, the core of who you are beneath the
								roles and routines. The retreat isn’t about becoming
								someone new or fixing something broken. It is about taking
								things off: the hurry, the performing, the constant
								availability, the noise that isn’t yours. Over six days in
								Kerala, one layer is set down at a time.
							</p>
						</div>
					</div>

					<div className={styles["layers-block"]}>
						<h2 className={styles["h2-small"]} id="layers-h">
							How the layers come off
						</h2>
						<dl className={styles["layers"]}>
							<div>
								<dt>On the mat</dt>
								<dd>
									Yoga and pranayama slow the body, and the breath
									brings you back into it.
								</dd>
							</div>
							<div>
								<dt>In stillness</dt>
								<dd>
									Guided meditation and sound bowls quiet the mind
									enough to hear what is underneath.
								</dd>
							</div>
							<div>
								<dt>In the hands of Ayurveda</dt>
								<dd>
									A doctor’s guidance and therapies care for you as an
									individual, not as a task.
								</dd>
							</div>
							<div>
								<dt>On the water and in the culture</dt>
								<dd>
									Kayaking, the fishing nets of Fort Kochi,
									Kalaripayattu and a brush on watercolour paper. You
									are present, curious and unperformed, doing things
									only because they are beautiful.
								</dd>
							</div>
						</dl>
						<div className={styles["layers-foot"]}>
							<p
								className={[styles["lede"], styles["layers-close"]].join(
									" ",
								)}
							>
								By the final morning there is nothing left to achieve.
								What remains is quieter and more familiar than anything
								you arrived with: yourself.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section
				className={[styles["band"], styles["band--dark"], styles["days"]].join(
					" ",
				)}
				id="days"
				aria-labelledby="days-h"
			>
				<div className={styles["wrap"]}>
					<div className={styles["days__head"]}>
						<h2 id="days-h">
							Six days in Kerala, <em>one layer at a time.</em>
						</h2>
						<p className={[styles["days__intro"], styles["muted"]].join(" ")}>
							The days follow a gentle arc, from arriving and unwinding to
							carrying the calm home. Each one has its own theme, and no day
							is rushed or empty.
						</p>
					</div>
				</div>
				<Itinerary>
					<article
						className={styles["day"]}
						id="day-1"
						aria-labelledby="day-1-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-1.webp"
								alt="A woman carrying a travel bag walks through an open gate into a garden"
								width={1080}
								height={534}
								style={{ objectPosition: "50% 35%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 01 <span>Saturday 6 February 2027</span>
								</p>
								<h3 id="day-1-h">
									Arrive. Unwind. <em>Reconnect.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The first day sets down the hurry.
								</p>
								<p className={styles["day__blurb"]}>
									Morning yoga and a Kerala breakfast, then you meet the
									doctor and receive a therapy chosen for you. The day
									closes with guided meditation and dinner.
								</p>
							</div>
							<ol className={styles["schedule"]}>
								<li>
									<time dateTime="2027-02-06T07:00">7:00 AM</time>
									<span>Morning yoga</span>
								</li>
								<li>
									<time dateTime="2027-02-06T08:30">8:30 AM</time>
									<span>Kerala breakfast</span>
								</li>
								<li>
									<time dateTime="2027-02-06T10:00">10:00 AM</time>
									<span>Doctor consultation</span>
								</li>
								<li>
									<time dateTime="2027-02-06T11:00">11:00 AM</time>
									<span>Personalised therapy</span>
								</li>
								<li>
									<time dateTime="2027-02-06T17:30">5:30 PM</time>
									<span>Guided meditation</span>
								</li>
								<li>
									<time dateTime="2027-02-06T19:30">7:30 PM</time>
									<span>Dinner</span>
								</li>
							</ol>
						</div>
					</article>
					<article
						className={styles["day"]}
						id="day-2"
						aria-labelledby="day-2-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-2.webp"
								alt="A man in a life jacket paddles a kayak across calm water at sunset"
								width={1080}
								height={534}
								style={{ objectPosition: "50% 62%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 02 <span>Sunday 7 February 2027</span>
								</p>
								<h3 id="day-2-h">
									Nature. Movement. <em>Balance.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The second day returns the body to nature.
								</p>
								<p className={styles["day__blurb"]}>
									Yoga on the beach at Cherai, then breakfast and a
									wellness therapy. Mindful activities fill the
									afternoon, and you kayak before dinner.
								</p>
							</div>
							<ol className={styles["schedule"]}>
								<li>
									<time dateTime="2027-02-07T06:00">6:00 AM</time>
									<span>Beach yoga at Cherai</span>
								</li>
								<li>
									<time dateTime="2027-02-07T08:30">8:30 AM</time>
									<span>Breakfast</span>
								</li>
								<li>
									<time dateTime="2027-02-07T10:00">10:00 AM</time>
									<span>Wellness therapy</span>
								</li>
								<li>
									<time dateTime="2027-02-07T15:30">3:30 PM</time>
									<span>Mindful activities</span>
								</li>
								<li>
									<time dateTime="2027-02-07T17:30">5:30 PM</time>
									<span>Kayaking</span>
								</li>
								<li>
									<time dateTime="2027-02-07T19:30">7:30 PM</time>
									<span>Dinner</span>
								</li>
							</ol>
						</div>
					</article>
					<article
						className={styles["day"]}
						id="day-3"
						aria-labelledby="day-3-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-3.webp"
								alt="Chinese fishing nets against an orange evening sky, with a fisherman on the wooden platform"
								width={1080}
								height={482}
								style={{ objectPosition: "50% 60%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 03 / Kochi excursion{" "}
									<span>Monday 8 February 2027</span>
								</p>
								<h3 id="day-3-h">
									Discover the <em>soul of Kochi.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The third day brings curiosity back.
								</p>
								<p className={styles["day__blurb"]}>
									An early start for the Kadamakudy backwaters, then a
									Shiva temple visit and Fort Kochi. A traditional
									seafood lunch, the Pizhala sunset and a Kerala dinner
									follow.
								</p>
							</div>
							<ol className={styles["schedule"]}>
								<li>
									<time dateTime="2027-02-08T06:00">6:00 AM</time>
									<span>Departure</span>
								</li>
								<li>
									<time dateTime="2027-02-08T06:30">6:30 AM</time>
									<span>Kadamakudy backwaters</span>
								</li>
								<li>
									<time dateTime="2027-02-08T08:00">8:00 AM</time>
									<span>Shiva temple visit</span>
								</li>
								<li>
									<time dateTime="2027-02-08T10:30">10:30 AM</time>
									<span>Fort Kochi</span>
								</li>
								<li>
									<time dateTime="2027-02-08T13:00">1:00 PM</time>
									<span>Traditional seafood lunch</span>
								</li>
								<li>
									<time dateTime="2027-02-08T17:30">5:30 PM</time>
									<span>Pizhala sunset</span>
								</li>
								<li>
									<time dateTime="2027-02-08T18:30">6:30 PM</time>
									<span>Kerala dinner</span>
								</li>
							</ol>
						</div>
					</article>
					<article
						className={styles["day"]}
						id="day-4"
						aria-labelledby="day-4-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-4.webp"
								alt="A hand paints a watercolour of coconut palms at an outdoor wooden table, with a cup of tea beside the paintbox"
								width={1080}
								height={482}
								style={{ objectPosition: "50% 66%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 04 <span>Tuesday 9 February 2027</span>
								</p>
								<h3 id="day-4-h">
									Culture. Creativity. <em>Connection.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The fourth day reopens creativity.
								</p>
								<p className={styles["day__blurb"]}>
									After morning yoga and breakfast come Kalaripayattu
									and a wellness therapy. Guided painting fills the
									afternoon, and sound bowl meditation closes the
									evening.
								</p>
							</div>
							<ol className={styles["schedule"]}>
								<li>
									<time dateTime="2027-02-09T07:00">7:00 AM</time>
									<span>Morning yoga</span>
								</li>
								<li>
									<time dateTime="2027-02-09T08:30">8:30 AM</time>
									<span>Breakfast</span>
								</li>
								<li>
									<time dateTime="2027-02-09T10:00">10:00 AM</time>
									<span>Kalaripayattu</span>
								</li>
								<li>
									<time dateTime="2027-02-09T11:30">11:30 AM</time>
									<span>Wellness therapy</span>
								</li>
								<li>
									<time dateTime="2027-02-09T15:30">3:30 PM</time>
									<span>Guided painting</span>
								</li>
								<li>
									<time dateTime="2027-02-09T17:30">5:30 PM</time>
									<span>Sound bowl meditation</span>
								</li>
								<li>
									<time dateTime="2027-02-09T19:30">7:30 PM</time>
									<span>Dinner</span>
								</li>
							</ol>
						</div>
					</article>
					<article
						className={styles["day"]}
						id="day-5"
						aria-labelledby="day-5-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-5.webp"
								alt="A hammered copper vessel hangs from chains in a softly lit therapy room"
								width={1080}
								height={482}
								style={{ objectPosition: "50% 34%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 05 <span>Wednesday 10 February 2027</span>
								</p>
								<h3 id="day-5-h">
									Restore. Reflect. <em>Rebalance.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The fifth day restores and reflects.
								</p>
								<p className={styles["day__blurb"]}>
									Yoga and pranayama, then a wellness review and a
									personalised therapy. Group activities in the
									afternoon lead to a closing meditation and a special
									Kerala dinner.
								</p>
							</div>
							<ol className={styles["schedule"]}>
								<li>
									<time dateTime="2027-02-10T07:00">7:00 AM</time>
									<span>Yoga and pranayama</span>
								</li>
								<li>
									<time dateTime="2027-02-10T08:30">8:30 AM</time>
									<span>Breakfast</span>
								</li>
								<li>
									<time dateTime="2027-02-10T10:00">10:00 AM</time>
									<span>Wellness review</span>
								</li>
								<li>
									<time dateTime="2027-02-10T11:00">11:00 AM</time>
									<span>Personalised therapy</span>
								</li>
								<li>
									<time dateTime="2027-02-10T15:30">3:30 PM</time>
									<span>Group activities</span>
								</li>
								<li>
									<time dateTime="2027-02-10T17:30">5:30 PM</time>
									<span>Closing meditation</span>
								</li>
								<li>
									<time dateTime="2027-02-10T19:30">7:30 PM</time>
									<span>Special Kerala dinner</span>
								</li>
							</ol>
						</div>
					</article>
					<article
						className={styles["day"]}
						id="day-6"
						aria-labelledby="day-6-h"
					>
						<figure className={styles["day__photo"]}>
							<Image
								src="/tattva-retreat/day-6.webp"
								alt="A canvas travel bag and a rolled yoga mat rest on a wooden bench beside a garden path"
								width={1080}
								height={522}
								style={{ objectPosition: "50% 72%" }}
								sizes="100vw"
							/>
						</figure>
						<div className={styles["day__body"]}>
							<div>
								<p
									className={[
										styles["label"],
										styles["day__meta"],
									].join(" ")}
								>
									Day 06 <span>Thursday 11 February 2027</span>
								</p>
								<h3 id="day-6-h">
									Take the calm <em>with you.</em>
								</h3>
								<p className={styles["day__arc"]}>
									The final day carries the calm home.
								</p>
								<p className={styles["day__blurb"]}>
									Join morning yoga if your departure allows, have
									breakfast, and check out with a farewell.
								</p>
							</div>
							<ul
								className={[
									styles["schedule"],
									styles["schedule--untimed"],
								].join(" ")}
							>
								<li>
									<span>
										Morning yoga<small>Departure permitting</small>
									</span>
								</li>
								<li>
									<span>Breakfast</span>
								</li>
								<li>
									<span>Check-out and farewell</span>
								</li>
								<li>
									<span>
										Airport transfers<small>Additional cost</small>
									</span>
								</li>
							</ul>
						</div>
					</article>
				</Itinerary>

				<div className={styles["wrap"]}>
					<div className={styles["featured"]}>
						<div>
							<p className={styles["label"]}>Featured experience</p>
							<h3>Kerala cooking class</h3>
						</div>
						<p className={styles["muted"]}>
							A Kerala cooking class is part of the retreat. The day will be
							confirmed.
						</p>
					</div>
				</div>
			</section>

			<section
				className={[styles["band"], styles["band--paper"]].join(" ")}
				id="included"
				aria-labelledby="included-h"
			>
				<div className={[styles["wrap"], styles["included__grid"]].join(" ")}>
					<div>
						<h2 id="included-h">
							All-inclusive once you arrive.{" "}
							<em>Nothing to plan or decide.</em>
						</h2>
						<p className={styles["included__intro"]}>
							The starting price covers your stay, every meal, the Ayurvedic
							care, the daily practice and every excursion on the programme.
							There are no add-on decisions once you are there.
						</p>

						<p className={[styles["label"], styles["list-title"]].join(" ")}>
							Included in the price
						</p>
						<ul
							className={[styles["ticks"], styles["ticks--cols"]].join(" ")}
						>
							<li>Shared accommodation for five nights</li>
							<li>All meals of Kerala cuisine</li>
							<li>Doctor consultation</li>
							<li>Ayurvedic therapies</li>
							<li>Daily yoga, pranayama and meditation</li>
							<li>Kayaking</li>
							<li>The Kochi excursion</li>
							<li>Kalaripayattu, Kerala’s martial art</li>
							<li>Guided painting</li>
							<li>Sound bowl meditation</li>
						</ul>

						<p className={[styles["label"], styles["list-title"]].join(" ")}>
							Not included
						</p>
						<ul className={[styles["ticks"], styles["ticks--out"]].join(" ")}>
							<li>
								Travel to and from the retreat. Guests arrange their own.
							</li>
							<li>
								Airport transfers, which are available at additional cost.
							</li>
						</ul>
						<p className={styles["care-note"]}>
							Ayurvedic therapies at TATTVA are wellness care and are not a
							substitute for medical diagnosis or treatment. Please tell the
							doctor about any health condition, injury, pregnancy or
							medication at your consultation.
						</p>
					</div>

					<aside className={styles["price"]} aria-label="Price">
						<p className={styles["label"]}>Starting at</p>
						<p className={styles["price__amount"]}>₹35,000</p>
						<p className={styles["price__unit"]}>
							per person, shared occupancy
						</p>
						<ul className={styles["price__rows"]}>
							<li>Private room available. Price on request.</li>
							<li>6–11 February 2027, Perumpadanna, Kerala</li>
							<li>Limited to 10 participants</li>
						</ul>
						<a
							className={[styles["btn"], styles["btn--cream"]].join(" ")}
							href="#reserve-form"
						>
							Reserve your place
						</a>
						<a
							className={[styles["price__ask"], styles["textlink"]].join(
								" ",
							)}
							href="https://wa.me/919611771434?text=Hi%20Athayog%20Living%2C%20I%27d%20like%20to%20know%20the%20private%20room%20price%20for%20the%20TATTVA%20retreat%20in%20Kerala%20%286%E2%80%9311%20February%202027%29."
							target="_blank"
							rel="noopener noreferrer"
						>
							Ask about a private room on WhatsApp
						</a>
					</aside>
				</div>
			</section>

			<section
				className={[styles["band"], styles["band--paper-deep"]].join(" ")}
				id="hosts"
				aria-labelledby="hosts-h"
			>
				<div className={styles["wrap"]}>
					<h2 id="hosts-h">
						Small by design. <em>Ten guests, two hosts.</em>
					</h2>
					<p className={[styles["lede"], styles["hosts__lede"]].join(" ")}>
						Because only ten people attend, no one is a face in the crowd.
						There is a doctor’s consultation on arrival, therapies chosen for
						the individual, and teachers who know every name. The space is
						held gently, without pressure and without performance, so that
						setting things down feels safe.
					</p>
					<div className={styles["hosts__grid"]}>
						<article className={styles["host"]}>
							<p className={styles["label"]}>
								Yoga, meditation and pranayama
							</p>
							<h3>Athayog Living</h3>
							<p className={styles["muted"]}>
								A yoga studio and teacher-training school in Indiranagar,
								Bengaluru. Athayog Living brings authentic yoga,
								meditation and pranayama to TATTVA, grounded in its
								mission to preserve the legacy of Yog and bring it into
								modern daily life.
							</p>
							<p className={styles["muted"]}>
								Its teacher training is accredited by Yoga Alliance (USA)
								and SVYASA.
							</p>
						</article>
						<article className={styles["host"]}>
							<p className={styles["label"]}>
								Stay, Ayurveda and local experiences
							</p>
							<h3>Nalpamara Retreats</h3>
							<p className={styles["muted"]}>
								Nalpamara Retreats brings the setting, the Ayurvedic care
								and the local culture, under its promise of “Breathe.
								Balance. Restore.”
							</p>
							<p className={styles["muted"]}>
								The retreat is held at its waterfront property in
								Perumpadanna, Kerala.
							</p>
						</article>
					</div>
				</div>
			</section>

			<section
				className={[styles["band"], styles["band--paper"]].join(" ")}
				id="for"
				aria-labelledby="for-h"
			>
				<div className={styles["wrap"]}>
					<h2 id="for-h">
						For people who <em>don’t need more to do.</em>
					</h2>
					<ul className={styles["for__list"]}>
						<li>
							<h3>You are busy, capable and quietly depleted.</h3>
							<p>
								You want a reset that is organised for you, with nothing
								left to arrange once you arrive.
							</p>
						</li>
						<li>
							<h3>You practise, and want to go deeper.</h3>
							<p>
								Athayog students, teacher-training alumni and
								practitioners get a guided immersion with teachers they
								trust.
							</p>
						</li>
						<li>
							<h3>You want a meaningful trip, not a generic holiday.</h3>
							<p>
								Couples, friends and solo travellers are welcome,
								including anyone visiting Kerala around that time.
							</p>
						</li>
					</ul>

					<div className={styles["travel"]} id="travel">
						<h2 className={styles["h2-small"]} id="travel-h">
							Getting to Perumpadanna, Kerala
						</h2>
						<dl className={styles["travel__grid"]}>
							<div>
								<dt>By air</dt>
								<dd>
									Cochin International Airport (COK) is the nearest
									airport, about 15 km from North Paravur. Perumpadanna
									is part of North Paravur.
								</dd>
							</div>
							<div>
								<dt>By train</dt>
								<dd>
									Aluva is the nearest railway station, about 16 km from
									North Paravur.
								</dd>
							</div>
							<div>
								<dt>Airport transfers</dt>
								<dd>
									Transfers can be arranged for you at additional cost.
									Share your arrival time once your place is reserved.
								</dd>
							</div>
							<div>
								<dt>Travelling together</dt>
								<dd>
									Tell us which city you are coming from and we will
									connect you with other guests travelling from the same
									place.
								</dd>
							</div>
						</dl>
						<p
							className={[styles["travel__note"], styles["muted"]].join(
								" ",
							)}
						>
							Travel to and from the retreat is not included in the price.
							We send clear arrival directions once your place is reserved.
						</p>
					</div>
				</div>
			</section>

			<section
				className={[
					styles["band"],
					styles["band--paper-deep"],
					styles["faq"],
				].join(" ")}
				id="faq"
				aria-labelledby="faq-h"
			>
				<div className={[styles["wrap"], styles["faq__grid"]].join(" ")}>
					<div className={styles["faq__head"]}>
						<h2 id="faq-h">
							Questions people ask <em>before they reserve.</em>
						</h2>
					</div>
					<div className={styles["faq__list"]}>
						<details open>
							<summary>What is the TATTVA retreat?</summary>
							<p>
								TATTVA: Back to Yourself is a six-day, five-night yoga,
								Ayurveda and cultural immersion in Perumpadanna, Kerala,
								hosted by Athayog Living and Nalpamara Retreats. Tattva
								means essence, the core of who you are beneath the roles
								and routines.
							</p>
						</details>
						<details>
							<summary>When and where does it take place?</summary>
							<p>
								From Saturday 6 to Thursday 11 February 2027, at Nalpamara
								Retreats’ waterfront property in Perumpadanna, Kerala,
								near Kochi.
							</p>
						</details>
						<details>
							<summary>How much does the retreat cost?</summary>
							<p>
								The price starts at ₹35,000 per person on shared
								occupancy. A private room is available and its price is
								given on request.
							</p>
						</details>
						<details>
							<summary>What does the price cover?</summary>
							<p>
								Shared accommodation for the five nights, all meals of
								Kerala cuisine, the doctor consultation and Ayurvedic
								therapies, daily yoga, pranayama and meditation, kayaking,
								the Kochi excursion, Kalaripayattu, guided painting and
								sound bowl meditation.
							</p>
						</details>
						<details>
							<summary>What is not included?</summary>
							<p>
								Travel to and from the retreat is not included, so guests
								arrange their own. Airport transfers are available at
								additional cost.
							</p>
						</details>
						<details>
							<summary>How many people attend?</summary>
							<p>
								TATTVA is limited to 10 participants. That keeps the
								attention personal: a doctor’s consultation on arrival,
								therapies chosen for the individual, and teachers who know
								every name.
							</p>
						</details>
						<details>
							<summary>What Ayurvedic care is part of the retreat?</summary>
							<p>
								You meet the doctor on the first morning and receive a
								personalised therapy the same day. Wellness therapies
								follow on Day 2 and Day 4, and Day 5 brings a wellness
								review and another personalised therapy. These are
								wellness therapies and are not a substitute for medical
								treatment.
							</p>
						</details>
						<details>
							<summary>Can I come on my own?</summary>
							<p>
								Yes. Solo travellers are welcome, along with couples and
								friends. Tell us which city you are travelling from and we
								will connect you with other guests coming from the same
								place.
							</p>
						</details>
						<details>
							<summary>How do I get to Perumpadanna?</summary>
							<p>
								Perumpadanna is part of North Paravur, near Kochi. Cochin
								International Airport (COK) is the nearest airport, about
								15 km from North Paravur, and Aluva is the nearest railway
								station, about 16 km away. Airport transfers can be
								arranged at additional cost.
							</p>
						</details>
						<details>
							<summary>How do I reserve a place?</summary>
							<p>
								Send your name and WhatsApp number through the form on
								this page, or message Athayog Living on WhatsApp at +91
								96117 71434. You can also call +91 86903 33111. The team
								replies with the next steps.
							</p>
						</details>
					</div>
				</div>
			</section>

			<section
				className={styles["reserve"]}
				id="reserve"
				aria-labelledby="reserve-h"
			>
				<figure className={styles["reserve__sky"]}>
					<Image
						src="/tattva-retreat/reserve.webp"
						alt="Sunset over the water, with a white house and coconut palms on the far bank"
						width={1080}
						height={545}
						sizes="100vw"
					/>
				</figure>
				<div className={[styles["wrap"], styles["reserve__grid"]].join(" ")}>
					<div className={styles["reserve__copy"]}>
						<h2 id="reserve-h">
							A little time away. <em>A deeper connection within.</em>
						</h2>
						<ul className={styles["reserve__facts"]}>
							<li>
								6–11 February 2027
								<small>Saturday to Thursday. 5 nights, 6 days.</small>
							</li>
							<li>Perumpadanna, Kerala</li>
							<li>Limited to 10 participants</li>
							<li>
								From ₹35,000 per person
								<small>Shared occupancy. Private room on request.</small>
							</li>
						</ul>
						<p className={styles["reserve__direct"]}>
							Prefer to talk first? Call{" "}
							<a className={styles["textlink"]} href="tel:+918690333111">
								+91 86903 33111
							</a>{" "}
							or message{" "}
							<a
								className={styles["textlink"]}
								href="https://wa.me/919611771434?text=Hi%20Athayog%20Living%2C%20I%27d%20like%20to%20know%20more%20about%20the%20TATTVA%20retreat%20in%20Kerala%20%286%E2%80%9311%20February%202027%29."
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className={styles["nowrap"]}>+91 96117 71434</span>
							</a>{" "}
							on WhatsApp.
						</p>
					</div>

					<ReservationForm />
				</div>
				<div className={styles["wrap"]}>
					<p className={styles["reserve__signoff"]}>
						Pause. Explore. Reconnect.
					</p>
				</div>
			</section>

			<EnquiryDock>
				<p className={styles["dock__text"]}>
					<strong>TATTVA</strong>, 6–11 February 2027. From ₹35,000 per person.
				</p>
				<a
					className={[
						styles["btn"],
						styles["btn--ghost"],
						styles["btn--call"],
					].join(" ")}
					href="tel:+918690333111"
					aria-label="Call Athayog Living"
				>
					<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
					</svg>
				</a>
				<a
					className={[styles["btn"], styles["btn--ghost"]].join(" ")}
					href="https://wa.me/919611771434?text=Hi%20Athayog%20Living%2C%20I%27d%20like%20to%20know%20more%20about%20the%20TATTVA%20retreat%20in%20Kerala%20%286%E2%80%9311%20February%202027%29."
					target="_blank"
					rel="noopener noreferrer"
				>
					<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
					</svg>
					WhatsApp
				</a>
				<a
					className={[styles["btn"], styles["btn--cream"]].join(" ")}
					href="#reserve-form"
				>
					Reserve your place
				</a>
			</EnquiryDock>
		</main>
	);
}
