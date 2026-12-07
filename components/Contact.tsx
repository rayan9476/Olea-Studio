"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Arrow } from "./Art";
import CustomDropdown, { DropdownOption } from "./CustomDropdown";
import AvailabilityBadge from "./AvailabilityBadge";

const BUDGET_OPTIONS: DropdownOption[] = [
  { value: "", label: "No preference (optional)" },
  { value: "< $10,000", label: "< $10,000" },
  { value: "$10,000 - $25,000", label: "$10,000 – $25,000" },
  { value: "$25,000 - $50,000", label: "$25,000 – $50,000" },
  { value: "$50,000+", label: "$50,000+" },
];

const SERVICE_OPTIONS: ServiceType[] = [
  "Branding & Identity",
  "Web Design",
  "Digital Experiences",
  "Other",
];

const SERVICE_DROPDOWN_OPTIONS: DropdownOption[] = SERVICE_OPTIONS.map((s) => ({
  value: s,
  label: s,
}));
export type ServiceType =
  | "Branding & Identity"
  | "Web Design"
  | "Digital Experiences"
  | "Other";

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  service: ServiceType;
  budget: string;
  message: string;
  _hp: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  company: "",
  service: "Branding & Identity",
  budget: "",
  message: "",
  _hp: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [dropdownOpen]);

  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (loading) return;
    if (!dropdownOpen) {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        e.preventDefault();
        setDropdownOpen(true);
        const curIdx = SERVICE_OPTIONS.indexOf(formData.service);
        setHighlightedIndex(curIdx >= 0 ? curIdx : 0);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setDropdownOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % SERVICE_OPTIONS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + SERVICE_OPTIONS.length) % SERVICE_OPTIONS.length,
      );
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < SERVICE_OPTIONS.length) {
        setFormData((prev) => ({
          ...prev,
          service: SERVICE_OPTIONS[highlightedIndex],
        }));
        setDropdownOpen(false);
        buttonRef.current?.focus();
      }
    } else if (e.key === "Tab") {
      setDropdownOpen(false);
    }
  };

  const selectService = (val: ServiceType) => {
    setFormData((prev) => ({ ...prev, service: val }));
    setDropdownOpen(false);
    buttonRef.current?.focus();
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please provide your name.";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = "Please provide your email address.";
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please share a few details about your project.";
    } else if (formData.message.trim().length < 5) {
      nextErrors.message = "Message must be at least 5 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          service: formData.service,
          budget: formData.budget.trim(),
          message: formData.message.trim(),
          _hp: formData._hp,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again.",
        );
      }

      setStatus({
        ok: true,
        message:
          data.message ||
          "Thank you for reaching out! We've received your brief and will be in touch shortly.",
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Unable to send message.";
      setStatus({ ok: false, message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-head-row rv">
              <div>
                <p className="eyebrow">Start a project</p>
                <h2>Let’s shape something quiet and <span className="tone-clay">enduring</span>.</h2>
              </div>
              <AvailabilityBadge />
            </div>
            <p className="lead rv">
              We collaborate with ambitious founders and teams to craft
              identities, websites, and digital experiences with clarity and
              purpose.
            </p>
            <div className="contact-meta rv">
              <div>
                <span className="meta-label">Direct inquiries</span>
                <a href="mailto:hello@oleastudio.com" className="meta-link link-draw">
                  hello@oleastudio.com
                </a>
              </div>
              <div>
                <span className="meta-label">Response time</span>
                <span className="meta-val">Within 24–48 hours</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap rv">
            <form noValidate onSubmit={handleSubmit} className="contact-form">
              {/* Honeypot field */}
              <input
                type="text"
                name="_hp"
                value={formData._hp}
                onChange={handleChange}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="c-name">
                    Name <span className="req">*</span>
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "c-name-err" : undefined}
                    disabled={loading}
                  />
                  {errors.name && (
                    <span id="c-name-err" className="field-err" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="c-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "c-email-err" : undefined}
                    disabled={loading}
                  />
                  {errors.email && (
                    <span id="c-email-err" className="field-err" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="c-company">Company</label>
                  <input
                    id="c-company"
                    name="company"
                    type="text"
                    placeholder="Company or studio name"
                    value={formData.company}
                    onChange={handleChange}
                    autoComplete="organization"
                    disabled={loading}
                  />
                </div>

                {/* <div className="form-field">
                  <label id="c-service-label" htmlFor="c-service">
                    Service <span className="req">*</span>
                  </label>
                  <div
                    className="custom-dropdown"
                    ref={dropdownRef}
                    onKeyDown={handleDropdownKeyDown}
                  >
                    <button
                      ref={buttonRef}
                      id="c-service"
                      type="button"
                      className={`custom-dropdown-btn ${dropdownOpen ? "open" : ""}`}
                      onClick={() => {
                        if (!loading) {
                          setDropdownOpen((prev) => {
                            const next = !prev;
                            if (next) {
                              const curIdx = SERVICE_OPTIONS.indexOf(formData.service);
                              setHighlightedIndex(curIdx >= 0 ? curIdx : 0);
                            }
                            return next;
                          });
                        }
                      }}
                      disabled={loading}
                      role="combobox"
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                      aria-controls="c-service-listbox"
                      aria-labelledby="c-service-label c-service"
                      aria-activedescendant={
                        dropdownOpen && highlightedIndex >= 0
                          ? `c-service-opt-${highlightedIndex}`
                          : undefined
                      }
                    >
                      <span>{formData.service}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={`custom-dropdown-chevron ${dropdownOpen ? "open" : ""}`}
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <input type="hidden" name="service" value={formData.service} />
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.ul
                          id="c-service-listbox"
                          role="listbox"
                          aria-labelledby="c-service-label"
                          className="custom-dropdown-menu"
                          data-lenis-prevent="true"
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
                        >
                          {SERVICE_OPTIONS.map((opt, idx) => {
                            const isSelected = formData.service === opt;
                            const isHighlighted = highlightedIndex === idx;
                            return (
                              <li
                                key={opt}
                                id={`c-service-opt-${idx}`}
                                role="option"
                                aria-selected={isSelected}
                                className={`custom-dropdown-item ${isSelected ? "selected" : ""} ${
                                  isHighlighted ? "highlighted" : ""
                                }`}
                                onClick={() => selectService(opt)}
                                onMouseEnter={() => setHighlightedIndex(idx)}
                              >
                                <span>{opt}</span>
                                {isSelected && (
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                )}
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div> */}

                <div className="form-field">
                  <label id="c-service-label" htmlFor="c-service">
                    Service <span className="req">*</span>
                  </label>
                  <CustomDropdown
                    id="c-service"
                    name="service"
                    labelId="c-service-label"
                    value={formData.service}
                    options={SERVICE_DROPDOWN_OPTIONS}
                    onChange={(v) => setFormData((p) => ({ ...p, service: v as ServiceType }))}
                    disabled={loading}
                  />
                </div>
              </div>

              {/* <div className="form-field">
                <label htmlFor="c-budget">Estimated Budget</label>
                <div className="select-wrap">
                  <select
                    id="c-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="">Select budget range (optional)</option>
                    <option value="< $10,000">&lt; $10,000</option>
                    <option value="$10,000 - $25,000">$10,000 – $25,000</option>
                    <option value="$25,000 - $50,000">$25,000 – $50,000</option>
                    <option value="$50,000+">$50,000+</option>
                  </select>
                </div>
              </div> */}

              <div className="form-field">
                <label id="c-budget-label" htmlFor="c-budget">
                  Estimated Budget
                </label>
                <CustomDropdown
                  id="c-budget"
                  name="budget"
                  labelId="c-budget-label"
                  value={formData.budget}
                  options={BUDGET_OPTIONS}
                  placeholder="Select budget range (optional)"
                  onChange={(v) => setFormData((p) => ({ ...p, budget: v }))}
                  disabled={loading}
                />
              </div>

              <div className="form-field">
                <label htmlFor="c-message">
                  Project details <span className="req">*</span>
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your brand, goals, scope, and target launch date..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "c-msg-err" : undefined}
                  disabled={loading}
                />
                {errors.message && (
                  <span id="c-msg-err" className="field-err" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn dark submit-btn"
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <span>Sending inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send inquiry</span>
                      <Arrow s={18} />
                    </>
                  )}
                </button>
              </div>

              {status && (
                <div
                  className={`status-banner ${status.ok ? "ok" : "err"}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
