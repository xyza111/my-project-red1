"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { EASE_EDITORIAL } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Caption, Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { PRICE_PENDING_LABEL } from "@/lib/format";

type DrawerStep = "selection" | "inquiry" | "confirmed";

interface FormState {
  name: string;
  email: string;
  region: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  region?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryBagDrawer() {
  const {
    items,
    isOpen,
    totalCount,
    updateQuantity,
    removeItem,
    clearBag,
    closeBag,
  } = useInquiryBag();

  const [step, setStep] = useState<DrawerStep>("selection");
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    region: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [referenceId, setReferenceId] = useState<string>("");
  const [submittedCount, setSubmittedCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeBag();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBag]);

  function handleClose() {
    closeBag();
    if (step === "confirmed") {
      setTimeout(() => {
        setStep("selection");
        setErrors({});
      }, 280);
    }
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.region.trim().length < 2) {
      next.region = "Please specify your country or region.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const token = `R1-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    setReferenceId(token);
    setSubmittedCount(totalCount);
    clearBag();
    setForm({ name: "", email: "", region: "", message: "" });
    setErrors({});
    setStep("confirmed");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-bag-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close inquiry selection drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={handleClose}
            className="absolute inset-0 bg-obsidian/45 cursor-pointer"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="relative flex h-full w-full max-w-md flex-col bg-canvas shadow-[var(--shadow-pedestal)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <div className="flex items-center gap-2.5">
                {step === "inquiry" && (
                  <button
                    type="button"
                    onClick={() => setStep("selection")}
                    aria-label="Back to selected formulations"
                    className="flex h-8 w-8 items-center justify-center rounded-[2px] text-ink-secondary hover:bg-surface-muted hover:text-ink cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                )}
                <Eyebrow id="inquiry-bag-title">
                  {step === "selection"
                    ? `Inquiry Selection (${totalCount})`
                    : step === "inquiry"
                      ? "Global Availability Request"
                      : "Inquiry Recorded"}
                </Eyebrow>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close drawer"
                className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline text-ink-secondary transition-colors hover:border-ink hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === "selection" && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                      <ShoppingBag
                        className="h-7 w-7 text-ink-muted/60"
                        strokeWidth={1.25}
                      />
                      <Heading level="h3" className="mt-4">
                        Your selection is empty.
                      </Heading>
                      <Text size="sm" muted className="mt-2 max-w-xs">
                        Add RNW formulations or a curated routine to prepare
                        your global availability inquiry.
                      </Text>
                      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                        <Link href="/products" onClick={handleClose}>
                          <Button variant="primary" size="sm">
                            Browse Catalogue
                          </Button>
                        </Link>
                        <Link href="/routine" onClick={handleClose}>
                          <Button variant="secondary" size="sm">
                            Routine Builder
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <ul className="divide-y divide-hairline border-b border-hairline">
                      {items.map((item) => (
                        <li key={item.key} className="py-5 first:pt-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                              <Caption>{item.line}</Caption>
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={handleClose}
                                className="block font-display text-[20px] font-normal leading-snug text-ink transition-colors hover:text-crimson"
                              >
                                {item.name}
                              </Link>
                              <div className="flex items-center gap-2 pt-0.5">
                                <Badge variant="outline">{item.size}</Badge>
                                <span className="font-mono text-[10px] text-ink-muted">
                                  Upon inquiry
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1.5 text-ink-muted transition-colors hover:text-crimson cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-[2px] border border-hairline-strong bg-surface">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-ink-secondary hover:text-ink cursor-pointer"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.75} />
                              </button>
                              <span className="w-8 text-center tabular-specs text-[12px] text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                aria-label={`Increase quantity of ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-ink-secondary hover:text-ink cursor-pointer"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.75} />
                              </button>
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                              {PRICE_PENDING_LABEL}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === "inquiry" && (
                <form
                  id="global-inquiry-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="rounded-[2px] border border-hairline bg-surface p-4">
                    <Caption className="block">Selected Formulations</Caption>
                    <p className="mt-1 text-[13px] text-ink-secondary">
                      {totalCount} {totalCount === 1 ? "item" : "items"} selected
                      for global availability &amp; USD pricing inquiry.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name"
                      className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3.5 text-[13px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[11px] text-crimson">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Email Address *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@example.com"
                      className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3.5 text-[13px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[11px] text-crimson">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-region"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Country / Region *
                    </label>
                    <input
                      id="inq-region"
                      type="text"
                      value={form.region}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, region: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.region)}
                      placeholder="e.g. United States, United Kingdom, Singapore"
                      className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3.5 text-[13px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.region && (
                      <p className="mt-1.5 text-[11px] text-crimson">
                        {errors.region}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Optional Message
                    </label>
                    <textarea
                      id="inq-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Questions on formulation, sizing, or preferred shipping destination..."
                      className="mt-1.5 w-full resize-none rounded-[2px] border border-hairline-strong bg-surface px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                  </div>

                  <p className="text-[11px] leading-relaxed text-ink-muted">
                    Preview mode: your inquiry is validated locally and no
                    external email is sent.
                  </p>
                </form>
              )}

              {step === "confirmed" && (
                <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-crimson/25 bg-crimson-soft text-crimson">
                    <Check className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <Eyebrow tone="crimson" className="mt-5">
                    Reference · {referenceId}
                  </Eyebrow>
                  <Heading level="h3" className="mt-3">
                    Availability inquiry prepared.
                  </Heading>
                  <Text size="sm" muted className="mt-3 max-w-xs">
                    Your selection of {submittedCount}{" "}
                    {submittedCount === 1 ? "formulation" : "formulations"} has
                    been recorded locally with your reference code.
                  </Text>
                  <Button
                    variant="primary"
                    size="md"
                    className="mt-7"
                    onClick={handleClose}
                  >
                    Return to Catalogue
                  </Button>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {step === "selection" && items.length > 0 && (
              <div className="border-t border-hairline bg-surface p-6">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono uppercase tracking-[0.14em] text-ink-muted">
                    Total Estimate
                  </span>
                  <span className="font-medium text-ink">
                    {PRICE_PENDING_LABEL}
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="mt-4 w-full"
                  onClick={() => setStep("inquiry")}
                >
                  Request Global Availability
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Button>
                <button
                  type="button"
                  onClick={clearBag}
                  className="mt-3 w-full text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-crimson cursor-pointer"
                >
                  Clear Selection
                </button>
              </div>
            )}

            {step === "inquiry" && (
              <div className="border-t border-hairline bg-surface p-6">
                <Button
                  type="submit"
                  form="global-inquiry-form"
                  variant="crimson"
                  size="lg"
                  className="w-full"
                >
                  Submit Inquiry
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

