"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form-nextjs";
import { z } from "zod";
import FormStatus from "@/components/forms/FormStatus";
import { useFormFeedback } from "@/lib/forms/useFormFeedback";
import { zodField } from "@/lib/forms/validate";
import { strings } from "@/lib/forms/schemas";
import styles from "@/app/aerial-yoga-indiranagar/AerialYoga.module.css";

const magnetSchema = z.object({
	name: strings.name,
	phone: strings.phone,
	preferredTime: z.string().min(1, "Please enter your preferred slot"),
});

export default function MagnetForm() {
	const [submitted, setSubmitted] = useState(false);
	const [formError, setFormError] = useState<string | null>(null);
	const { notifySuccess, notifyError } = useFormFeedback();

	const form = useForm({
		defaultValues: { name: "", phone: "", preferredTime: "" },
		onSubmit: async ({ value }) => {
			setFormError(null);
			try {
				const res = await fetch("/api/submit-form", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						collection: "aerialTrial",
						data: value,
						email: {
							to: "info@athayogliving.com",
							subject: `New Aerial Yoga Booking: ${value.name}`,
						},
					}),
				});
				if (!res.ok) {
					const body = await res.json().catch(() => ({}));
					throw new Error(body.error || "Failed to submit");
				}
				setSubmitted(true);
				notifySuccess({
					title: "Slot reserved",
					message:
						"We'll contact you within 24 hours to confirm your aerial yoga session at our Indiranagar studio.",
					source: "aerialTrial",
				});
			} catch (err) {
				const message =
					err instanceof Error
						? err.message
						: "Something went wrong. Please try again.";
				setFormError(message);
				notifyError(message);
			}
		},
	});

	if (submitted) {
		return (
			<FormStatus
				submitted={submitted}
				title="Slot Reserved"
				message="We'll contact you within 24 hours to confirm your aerial yoga session at our Indiranagar studio."
				tone="onDark"
			/>
		);
	}

	return (
		<form
			className={styles.lmForm}
			onSubmit={(e) => {
				e.preventDefault();
				e.stopPropagation();
				form.handleSubmit();
			}}
		>
			{formError && (
				<div
					style={{
						background: "rgba(176,115,74,0.3)",
						color: "#f5f3ea",
						padding: "10px 14px",
						borderRadius: 2,
						fontSize: "0.85rem",
					}}
				>
					{formError}
				</div>
			)}

			<form.Field
				name="name"
				validators={{ onChange: zodField(magnetSchema.shape.name) }}
			>
				{(field) => (
					<div>
						<input
							type="text"
							placeholder="Your name"
							aria-label="Your name"
							className={
								field.state.meta.errors?.length
									? styles.lmInputError
									: styles.lmInput
							}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
							onBlur={field.handleBlur}
						/>
						{field.state.meta.errors?.length > 0 && (
							<span
								style={{
									fontSize: "0.78rem",
									color: "#f5f3ea",
									marginTop: 2,
								}}
							>
								{field.state.meta.errors.join(", ")}
							</span>
						)}
					</div>
				)}
			</form.Field>

			<form.Field
				name="phone"
				validators={{ onChange: zodField(magnetSchema.shape.phone) }}
			>
				{(field) => (
					<div>
						<input
							type="tel"
							placeholder="WhatsApp / phone number"
							aria-label="Phone number"
							className={
								field.state.meta.errors?.length
									? styles.lmInputError
									: styles.lmInput
							}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
							onBlur={field.handleBlur}
						/>
						{field.state.meta.errors?.length > 0 && (
							<span
								style={{
									fontSize: "0.78rem",
									color: "#f5f3ea",
									marginTop: 2,
								}}
							>
								{field.state.meta.errors.join(", ")}
							</span>
						)}
					</div>
				)}
			</form.Field>

			<form.Field
				name="preferredTime"
				validators={{
					onChange: zodField(magnetSchema.shape.preferredTime),
				}}
			>
				{(field) => (
					<div>
						<input
							type="text"
							placeholder="Preferred slot (Mon–Sat 8:00 PM / Sun 10:00 AM)"
							aria-label="Preferred slot"
							className={
								field.state.meta.errors?.length
									? styles.lmInputError
									: styles.lmInput
							}
							value={field.state.value}
							onChange={(e) => field.handleChange(e.target.value)}
							onBlur={field.handleBlur}
						/>
						{field.state.meta.errors?.length > 0 && (
							<span
								style={{
									fontSize: "0.78rem",
									color: "#f5f3ea",
									marginTop: 2,
								}}
							>
								{field.state.meta.errors.join(", ")}
							</span>
						)}
					</div>
				)}
			</form.Field>

			<form.Subscribe selector={(s) => s.isSubmitting}>
				{(isSubmitting) => (
					<button
						type="submit"
						className="btn btn-cream"
						disabled={isSubmitting}
						aria-busy={isSubmitting}
						style={{ justifyContent: "center" }}
					>
						{isSubmitting ? (
							<>
								<span className="btnSpinner" aria-hidden="true" />
								Submitting…
							</>
						) : (
							"Reserve My Slot"
						)}
					</button>
				)}
			</form.Subscribe>
			<span className={styles.lmMini}>
				Or call / WhatsApp <strong>86903 33111</strong>, and we&apos;ll confirm
				right away.
			</span>
		</form>
	);
}
