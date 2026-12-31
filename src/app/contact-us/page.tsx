"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form-nextjs";
import { z } from "zod";
import { MapPin, Phone, Mail } from "lucide-react";
import { FormField } from "@/components/forms/FormField";
import FormStatus from "@/components/forms/FormStatus";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { zodField } from "@/lib/forms/validate";
import { useFormFeedback } from "@/lib/forms/useFormFeedback";
import { strings } from "@/lib/forms/schemas";
import styles from "@/app/contact-us/ContactUs.module.css";

const contactSchema = z.object({
	name: strings.name,
	email: strings.email,
	phone: strings.phone,
	message: strings.message,
});

export default function ContactUsPage() {
	const [submitted, setSubmitted] = useState(false);
	const [formError, setFormError] = useState<string | null>(null);
	const { notifySuccess, notifyError } = useFormFeedback();

	const form = useForm({
		defaultValues: { name: "", email: "", phone: "", message: "" },
		onSubmit: async ({ value }) => {
			setFormError(null);
			try {
				const res = await fetch("/api/submit-form", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						collection: "contactMessages",
						data: value,
						email: {
							to: "info@athayogliving.com",
							subject: `New Contact Message: ${value.name}`,
						},
					}),
				});
				if (!res.ok) {
					const body = await res.json().catch(() => ({}));
					throw new Error(body.error || "Failed to submit");
				}
				setSubmitted(true);
				notifySuccess({
					title: "Message sent",
					source: "contactMessages",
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

	return (
		<main className={styles.page}>
			<div className="wrap">
				<FormStatus
					submitted={submitted}
					titleAs="h1"
					title="Message Sent"
					message="We've received your message and will get back to you within 24 hours."
				/>
				{!submitted && (
					<>
						<div className={styles.grid}>
							<div className={styles.left}>
								<div>
									<span className="eyebrow">Get In Touch</span>
									<h1>Let&apos;s talk with us</h1>
									<p className="lead">
										Join AthaYog&apos;s exclusive contact sessions
										tailored, one-on-one guidance to deepen your
										practice and achieve personalised yoga goals.
										Connect with our experts today!
									</p>
								</div>

								<div className={styles.contactList}>
									<div className={styles.contactItem}>
										<MapPin className={styles.icon} />
										<span>
											No.3293, 1st floor, 12th main, HAL 2nd stage,
											Indiranagar, Bengaluru, Karnataka - 560038
										</span>
									</div>

									<div className={styles.contactItem}>
										<Phone className={styles.icon} />
										<a href="tel:+918690333111">+91 86903 33111</a>
									</div>

									<div className={styles.contactItem}>
										<Mail className={styles.icon} />
										<a href="mailto:info@athayogliving.com">
											info@athayogliving.com
										</a>
									</div>
								</div>
							</div>

							<div className={styles.formCard}>
								<h3>Send a Message</h3>

								{formError && (
									<div className={styles.errorBanner}>{formError}</div>
								)}

								<form
									onSubmit={(e) => {
										e.preventDefault();
										e.stopPropagation();
										form.handleSubmit();
									}}
								>
									<FormField
										form={form}
										name="name"
										label="Name"
										validators={{
											onChange: zodField(contactSchema.shape.name),
										}}
									/>

									<FormField
										form={form}
										name="email"
										label="Email"
										type="email"
										validators={{
											onChange: zodField(contactSchema.shape.email),
										}}
									/>

									<FormField
										form={form}
										name="phone"
										label="Phone Number"
										type="tel"
										hint="We will not spam you"
										validators={{
											onChange: zodField(contactSchema.shape.phone),
										}}
									/>

									<FormField
										form={form}
										name="message"
										label="Message"
										as="textarea"
										validators={{
											onChange: zodField(
												contactSchema.shape.message,
											),
										}}
									/>

									<div className={styles.submitRow}>
										<form.Subscribe selector={(s) => s.isSubmitting}>
											{(isSubmitting) => (
												<SubmitButton isSubmitting={isSubmitting}>
													Send Details
												</SubmitButton>
											)}
										</form.Subscribe>
									</div>
								</form>
							</div>
						</div>
					</>
				)}
			</div>
		</main>
	);
}
