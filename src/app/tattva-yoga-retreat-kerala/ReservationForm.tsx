"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form-nextjs";
import { FormField } from "@/components/forms/FormField";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { useFormFeedback } from "@/lib/forms/useFormFeedback";
import { zodField } from "@/lib/forms/validate";
import {
	tattvaPartyOptions,
	tattvaReservationSchema,
	tattvaRoomOptions,
} from "@/lib/forms/tattva";
import styles from "@/app/tattva-yoga-retreat-kerala/Tattva.module.css";

const collection = "tattvaRetreat";
const whatsapp = "https://wa.me/919611771434";
const fieldDefinitions = [
	{ name: "party", label: "Who is travelling?", options: tattvaPartyOptions },
	{ name: "room", label: "Room", options: tattvaRoomOptions },
] as const;

export default function ReservationForm() {
	const [whatsappLink, setWhatsappLink] = useState("");
	const [error, setError] = useState("");
	const { notifySuccess, notifyError } = useFormFeedback();
	const form = useForm({
		defaultValues: {
			name: "",
			phone: "",
			city: "",
			party: "Just me",
			room: "Shared",
		},
		onSubmit: async ({ value }) => {
			const data = tattvaReservationSchema.parse(value);
			setError("");

			try {
				const response = await fetch("/api/submit-form", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ collection, data }),
				});
				if (!response.ok) throw new Error("Could not submit the enquiry");
			} catch {
				const message =
					"Your enquiry could not be sent. Please try again or contact us on WhatsApp.";
				setError(message);
				notifyError(message);
				return;
			}

			const lines = [
				"Hi Athayog Living, I'd like to reserve a place at TATTVA (6–11 February 2027, Kerala).",
				`Name: ${data.name}`,
				`WhatsApp: ${data.phone}`,
				`Travelling: ${data.party}`,
				`Room: ${data.room}`,
			];
			if (data.city) lines.push(`Travelling from: ${data.city}`);
			setWhatsappLink(`${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`);
			notifySuccess({ title: "Reservation enquiry received", source: collection });
		},
	});

	const whatsappButton = [styles.btn, styles["btn--forest"]].join(" ");

	return (
		<div className={styles.form} id="reserve-form">
			{whatsappLink ? (
				<div className={styles.form__done}>
					<h3
						tabIndex={-1}
						ref={(heading) => {
							heading?.focus();
						}}
					>
						Thank you.
					</h3>
					<p>
						We received your reservation enquiry. You can also send your
						details on WhatsApp to start a conversation with the Athayog
						Living team.
					</p>
					<a
						className={whatsappButton}
						href={whatsappLink}
						target="_blank"
						rel="noopener noreferrer"
					>
						Continue on WhatsApp
					</a>
				</div>
			) : (
				<form
					onSubmit={(event) => {
						event.preventDefault();
						void form.handleSubmit();
					}}
				>
					<h3>Reserve your place.</h3>
					<p className={styles.form__note}>
						Share your details and the Athayog Living team will reply on
						WhatsApp with the next steps.
					</p>
					<FormField
						form={form}
						name="name"
						label="Your name"
						validators={{
							onSubmit: zodField(tattvaReservationSchema.shape.name),
						}}
					/>
					<FormField
						form={form}
						name="phone"
						label="WhatsApp number"
						type="tel"
						validators={{
							onSubmit: zodField(tattvaReservationSchema.shape.phone),
						}}
					/>
					{fieldDefinitions.map(({ name, label, options }) => (
						<form.Field key={name} name={name}>
							{(field) => (
								<fieldset className={styles.formChoices}>
									<legend>{label}</legend>
									<div className={styles.choiceList}>
										{options.map((option) => (
											<label key={option} className={styles.choice}>
												<input
													type="radio"
													name={field.name}
													value={option}
													checked={field.state.value === option}
													onChange={() =>
														field.handleChange(option)
													}
													onBlur={field.handleBlur}
												/>
												<span>{option}</span>
											</label>
										))}
									</div>
								</fieldset>
							)}
						</form.Field>
					))}
					<FormField
						form={form}
						name="city"
						label="City you will travel from (optional)"
						validators={{
							onSubmit: zodField(tattvaReservationSchema.shape.city),
						}}
					/>
					<form.Subscribe selector={(state) => state.isSubmitting}>
						{(isSubmitting) => (
							<SubmitButton
								className={whatsappButton}
								isSubmitting={isSubmitting}
							>
								Reserve your place
							</SubmitButton>
						)}
					</form.Subscribe>
					{error && <p className={styles["form-error"]}>{error}</p>}
					<p className={styles.form__consent}>
						By sending this, you agree to be contacted by Athayog Living about
						this retreat on WhatsApp or by phone. See our{" "}
						<a className={styles.textlink} href="/privacy-policy">
							privacy policy
						</a>
						.
					</p>
					<noscript>
						<p className={styles.form__consent}>
							Message us on{" "}
							<a className={styles.textlink} href={whatsapp}>
								WhatsApp
							</a>{" "}
							or call{" "}
							<a className={styles.textlink} href="tel:+918690333111">
								+91 86903 33111
							</a>{" "}
							to enquire.
						</p>
					</noscript>
				</form>
			)}
		</div>
	);
}
