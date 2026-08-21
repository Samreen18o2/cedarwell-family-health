"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { copy } from "@/content/copy";
import { Container } from "./ui/Container";

type SurveyData = {
  who: string;
  reasons: string[];
  visitType: string;
  timing: string;
  insurance: string;
  name: string;
  email: string;
  phone: string;
};

const initialData: SurveyData = {
  who: "",
  reasons: [],
  visitType: "",
  timing: "",
  insurance: "",
  name: "",
  email: "",
  phone: "",
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export function HealthSurvey() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<SurveyData>(initialData);

  const total = copy.survey.steps.length;
  const isLast = step === total - 1;

  const toggleReason = (reason: string) => {
    setData((prev) => ({
      ...prev,
      reasons: prev.reasons.includes(reason)
        ? prev.reasons.filter((r) => r !== reason)
        : [...prev.reasons, reason],
    }));
  };

  const canContinue = () => {
    if (step === 0) return Boolean(data.who);
    if (step === 1) return data.reasons.length > 0;
    if (step === 2) return Boolean(data.visitType && data.timing && data.insurance);
    if (step === 3) return Boolean(data.name && data.email && data.phone);
    return false;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canContinue()) return;
    setDone(true);
  };

  const stepContent = [
    <div key="who" className="cw-form-step">
      <fieldset className="cw-option-grid">
        <legend className="sr-only">{copy.survey.steps[0].title}</legend>
        {copy.survey.whoOptions.map((option) => (
          <label key={option} className={`cw-option ${data.who === option ? "is-selected" : ""}`}>
            <input
              type="radio"
              name="who"
              value={option}
              checked={data.who === option}
              onChange={() => setData((p) => ({ ...p, who: option }))}
            />
            {option}
          </label>
        ))}
      </fieldset>
    </div>,
    <div key="reasons" className="cw-form-step">
      <fieldset className="cw-option-grid cw-option-grid-check">
        <legend className="sr-only">{copy.survey.steps[1].title}</legend>
        {copy.survey.reasonOptions.map((option) => (
          <label
            key={option}
            className={`cw-option ${data.reasons.includes(option) ? "is-selected" : ""}`}
          >
            <input
              type="checkbox"
              checked={data.reasons.includes(option)}
              onChange={() => toggleReason(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
    </div>,
    <div key="prefs" className="cw-form-step space-y-5">
      <div>
        <p className="cw-form-label">Visit type</p>
        <div className="cw-option-grid">
          {copy.survey.visitTypes.map((option) => (
            <label
              key={option}
              className={`cw-option ${data.visitType === option ? "is-selected" : ""}`}
            >
              <input
                type="radio"
                name="visitType"
                checked={data.visitType === option}
                onChange={() => setData((p) => ({ ...p, visitType: option }))}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="cw-form-label">Preferred timing</p>
        <div className="cw-option-grid">
          {copy.survey.timeOptions.map((option) => (
            <label
              key={option}
              className={`cw-option ${data.timing === option ? "is-selected" : ""}`}
            >
              <input
                type="radio"
                name="timing"
                checked={data.timing === option}
                onChange={() => setData((p) => ({ ...p, timing: option }))}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="survey-insurance" className="cw-form-label">
          Insurance
        </label>
        <select
          id="survey-insurance"
          className="cw-field"
          value={data.insurance}
          onChange={(e) => setData((p) => ({ ...p, insurance: e.target.value }))}
        >
          <option value="">Select your carrier</option>
          {copy.survey.insuranceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    </div>,
    <div key="contact" className="cw-form-step space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="survey-name" className="cw-form-label">
            Full name
          </label>
          <input
            id="survey-name"
            type="text"
            required
            className="cw-field"
            value={data.name}
            onChange={(e) => setData((p) => ({ ...p, name: e.target.value }))}
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="survey-phone" className="cw-form-label">
            Phone
          </label>
          <input
            id="survey-phone"
            type="tel"
            required
            className="cw-field"
            value={data.phone}
            onChange={(e) => setData((p) => ({ ...p, phone: e.target.value }))}
            placeholder="(303) 555-0100"
          />
        </div>
      </div>
      <div>
        <label htmlFor="survey-email" className="cw-form-label">
          Email
        </label>
        <input
          id="survey-email"
          type="email"
          required
          className="cw-field"
          value={data.email}
          onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))}
          placeholder="you@email.com"
        />
      </div>
    </div>,
  ];

  return (
    <section id="survey" className="cw-section cw-section-alt" aria-labelledby="survey-heading">
      <Container>
        <div className="cw-form-layout">
          <div className="cw-form-copy">
            <p className="section-eyebrow">{copy.survey.eyebrow}</p>
            <h2 id="survey-heading">{copy.survey.title}</h2>
            <p className="text-lead mt-4">{copy.survey.lead}</p>
            <ol className="cw-survey-steps-list" aria-label="Survey progress">
              {copy.survey.steps.map((s, i) => (
                <li key={s.title} className={i <= step ? "is-active" : ""}>
                  <span className="cw-survey-step-num">{i + 1}</span>
                  <span>{s.title}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="cw-form-shell">
            {done ? (
              <div className="cw-form-success">
                <CheckCircle2 size={40} className="text-cedar-primary" aria-hidden />
                <p className="mt-4 font-display text-xl font-semibold">{copy.survey.successTitle}</p>
                <p className="mt-2 text-sm text-cedar-slate">{copy.survey.successBody}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="cw-form-progress" aria-hidden>
                  <div
                    className="cw-form-progress-bar"
                    style={{ width: `${((step + 1) / total) * 100}%` }}
                  />
                </div>
                <p className="cw-form-step-label">
                  Step {step + 1} of {total}
                </p>
                <h3 className="cw-form-step-title">{copy.survey.steps[step].title}</h3>
                <p className="cw-form-step-sub">{copy.survey.steps[step].subtitle}</p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={reduce ? false : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -16 }}
                    transition={{ duration: 0.3, ease: easeOut }}
                    className="mt-6"
                  >
                    {stepContent[step]}
                  </motion.div>
                </AnimatePresence>

                <div className="cw-form-actions">
                  {step > 0 ? (
                    <button
                      type="button"
                      className="cw-form-back"
                      onClick={() => setStep((s) => s - 1)}
                    >
                      <ArrowLeft size={16} aria-hidden />
                      {copy.survey.back}
                    </button>
                  ) : (
                    <span />
                  )}
                  {isLast ? (
                    <button type="submit" className="btn-primary" disabled={!canContinue()}>
                      {copy.survey.submit}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={!canContinue()}
                      onClick={() => setStep((s) => s + 1)}
                    >
                      {copy.survey.next}
                      <ArrowRight size={16} aria-hidden />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
