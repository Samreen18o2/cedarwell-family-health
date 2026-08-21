"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="cw-section" aria-labelledby="contact-heading">
      <Container>
        <div className="cw-form-layout">
          <div className="cw-form-copy space-y-6">
            <div>
              <p className="section-eyebrow">{copy.contact.eyebrow}</p>
              <h2 id="contact-heading">{copy.contact.title}</h2>
              <p className="text-lead mt-4">{copy.contact.lead}</p>
            </div>

            <ul className="space-y-1">
              <li>
                <a href={site.phoneHref} className="cw-contact-row group">
                  <span className="cw-contact-icon">
                    <Phone size={16} aria-hidden />
                  </span>
                  <span>
                    <span className="cw-contact-label">{copy.contact.phoneLabel}</span>
                    <span className="cw-contact-value">{site.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="cw-contact-row group">
                  <span className="cw-contact-icon">
                    <Mail size={16} aria-hidden />
                  </span>
                  <span>
                    <span className="cw-contact-label">{copy.contact.emailLabel}</span>
                    <span className="cw-contact-value">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <div className="cw-contact-row">
                  <span className="cw-contact-icon">
                    <MapPin size={16} aria-hidden />
                  </span>
                  <span>
                    <span className="cw-contact-label">{copy.contact.addressLabel}</span>
                    <span className="cw-contact-value">
                      {site.address}
                      <br />
                      {site.city}
                    </span>
                  </span>
                </div>
              </li>
              <li>
                <div className="cw-contact-row">
                  <span className="cw-contact-icon">
                    <Clock size={16} aria-hidden />
                  </span>
                  <span>
                    <span className="cw-contact-label">{copy.contact.hoursLabel}</span>
                    <ul className="mt-1 space-y-0.5">
                      {site.hours.map((row) => (
                        <li key={row.day} className="text-sm text-cedar-slate">
                          <span className="font-medium text-cedar-charcoal">{row.day}:</span>{" "}
                          {row.time}
                        </li>
                      ))}
                    </ul>
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="cw-form-shell">
            {submitted ? (
              <div className="cw-form-success">
                <CheckCircle2 size={40} className="text-cedar-primary" aria-hidden />
                <p className="mt-4 font-display text-xl font-semibold">
                  {copy.contact.form.success}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="appt-name" className="cw-form-label">
                      {copy.contact.form.name}
                    </label>
                    <input id="appt-name" name="name" type="text" required className="cw-field" />
                  </div>
                  <div>
                    <label htmlFor="appt-phone" className="cw-form-label">
                      {copy.contact.form.phone}
                    </label>
                    <input id="appt-phone" name="phone" type="tel" required className="cw-field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="appt-email" className="cw-form-label">
                    {copy.contact.form.email}
                  </label>
                  <input id="appt-email" name="email" type="email" required className="cw-field" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="appt-provider" className="cw-form-label">
                      {copy.contact.form.provider}
                    </label>
                    <select id="appt-provider" name="provider" className="cw-field" defaultValue="">
                      <option value="" disabled>
                        Select provider
                      </option>
                      {copy.contact.form.providers.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="appt-visit" className="cw-form-label">
                      {copy.contact.form.visitType}
                    </label>
                    <select id="appt-visit" name="visitType" required className="cw-field" defaultValue="">
                      <option value="" disabled>
                        Select type
                      </option>
                      {copy.contact.form.visitTypes.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="appt-date" className="cw-form-label">
                    {copy.contact.form.date}
                  </label>
                  <input id="appt-date" name="date" type="date" className="cw-field" />
                </div>
                <div>
                  <label htmlFor="appt-message" className="cw-form-label">
                    {copy.contact.form.message}
                  </label>
                  <textarea id="appt-message" name="message" rows={4} className="cw-field resize-y" />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  {copy.contact.form.submit}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
