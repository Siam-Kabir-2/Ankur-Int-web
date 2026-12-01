"use client";
import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { LockKeyhole } from "lucide-react";
import { useDemo } from "@/providers/demo-provider";
import { Button } from "@/components/ui/button";
import { DemoNotice, Photo } from "@/components/shared/common";
import { money } from "@/domain/rules";
import { projectName } from "@/lib/utils";
import { donationFormSchema, type DonationFormValues } from "./donation-schema";

export function DonationFlow() {
  const { state, repository } = useDemo();
  const params = useSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const pending = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const requested = params.get("project");
  const {
    register,
    control,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      projectId: state.projects.some((p) => p.id === requested)
        ? requested!
        : "general",
      amount: "50",
      frequency: "once",
      name: "",
      email: "",
      country: "United States",
      anonymous: false,
      updates: true,
      dedication: "",
      method: "Card preview",
    },
  });
  const values = useWatch({ control });
  function changeStep(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  async function advance() {
    const fields: (keyof DonationFormValues)[] =
      step === 0
        ? ["amount", "projectId", "frequency"]
        : ["name", "email", "country", "dedication"];
    if (await trigger(fields, { shouldFocus: true })) changeStep(step + 1);
  }
  async function complete(data: DonationFormValues) {
    if (pending.current) return;
    pending.current = true;
    setProcessing(true);
    setSubmitError("");
    try {
      if (
        data.projectId !== "general" &&
        !state.projects.some((p) => p.id === data.projectId)
      )
        throw new Error(
          "This project is no longer available. Please choose another destination.",
        );
      await new Promise((resolve) => setTimeout(resolve, 650));
      const id = `demo-${crypto.randomUUID()}`;
      repository.addDonation({
        id,
        donorId: "demo-donor",
        projectId: data.projectId,
        amountCents: Math.round(Number(data.amount) * 100),
        date: new Date().toISOString(),
        frequency: data.frequency,
        anonymous: data.anonymous,
        updates: data.updates,
        method: data.method,
        status: "Simulated",
      });
      router.push(`/donate/confirmation?id=${id}`);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "The simulation could not be saved. Please try again.",
      );
      pending.current = false;
      setProcessing(false);
    }
  }
  return (
    <div className="donate-layout">
      <div className="donate-story">
        <p className="section-label">Giving demo</p>
        <h1>Give to an initiative</h1>
        <p>
          Choose a project or the General Fund, then review a simulated
          contribution.
        </p>
        <DemoNotice compact>
          No payment is processed. Use sample details to try the form.
        </DemoNotice>
        <Photo
          src="/images/community.jpg"
          alt="A joyful group of children, illustrative stock photograph"
        />
      </div>
      <div className="donation-form">
        <ol className="steps" aria-label="Donation steps">
          {["Amount", "Details", "Review"].map((label, i) => (
            <li
              key={label}
              className={`step ${i === step ? "current" : ""}`}
              aria-current={i === step ? "step" : undefined}
            >
              <span>{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
        <form
          onSubmit={(e) => {
            if (step === 2) void handleSubmit(complete)(e);
            else {
              e.preventDefault();
              void advance();
            }
          }}
          noValidate
        >
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-2xl mb-6 outline-none"
          >
            {
              [
                "Choose a project and amount",
                "Enter sample details",
                "Review your demo contribution.",
              ][step]
            }
          </h2>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0.45, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="form-stack"
            >
              {step === 0 && (
                <>
                  <div
                    className="segmented"
                    aria-label="Contribution frequency"
                  >
                    <button
                      type="button"
                      aria-pressed={values.frequency === "once"}
                      className="flex-1"
                      onClick={() => setValue("frequency", "once")}
                    >
                      One-time
                    </button>
                    <button
                      type="button"
                      aria-pressed={values.frequency === "monthly"}
                      className="flex-1"
                      onClick={() => setValue("frequency", "monthly")}
                    >
                      Monthly
                    </button>
                  </div>
                  <label className="field">
                    Donation destination
                    <select {...register("projectId")}>
                      <option value="general">
                        General Fund · Where it’s needed
                      </option>
                      {state.projects
                        .filter((p) => p.status !== "Archived")
                        .map((p) => (
                          <option value={p.id} key={p.id}>
                            {p.title}
                          </option>
                        ))}
                    </select>
                    <span className="field-help">
                      Zakat eligibility is pending verification; no designation
                      is offered in this demo.
                    </span>
                  </label>
                  <fieldset>
                    <legend className="text-sm font-medium mb-3">
                      Choose your amount (USD)
                    </legend>
                    <div className="amount-options">
                      {[25, 50, 100, 250].map((amount) => (
                        <button
                          type="button"
                          key={amount}
                          aria-pressed={values.amount === String(amount)}
                          onClick={() =>
                            setValue("amount", String(amount), {
                              shouldValidate: true,
                            })
                          }
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="field">
                    Custom amount (USD)
                    <input
                      {...register("amount")}
                      inputMode="decimal"
                      aria-invalid={!!errors.amount}
                      aria-describedby="amount-error"
                    />
                    {errors.amount && (
                      <span id="amount-error" className="field-error">
                        {errors.amount.message}
                      </span>
                    )}
                  </label>
                  <div className="source-note">
                    {projectName(values.projectId ?? "general", state.projects)}
                    <p className="mt-2">
                      {state.projects.find((p) => p.id === values.projectId)
                        ?.summary ??
                        "A flexible contribution destination for Ankur’s humanitarian mission."}
                    </p>
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <p className="field-help">
                    Use sample details for this presentation. Personal input is
                    held only in this form and is not saved.
                  </p>
                  <label className="field">
                    Full name
                    <input
                      {...register("name")}
                      aria-label="Full name"
                      autoComplete="off"
                      placeholder="Sample Supporter"
                      aria-invalid={!!errors.name}
                      aria-describedby="name-error"
                    />
                    {errors.name && (
                      <span id="name-error" className="field-error">
                        {errors.name.message}
                      </span>
                    )}
                  </label>
                  <label className="field">
                    Email address
                    <input
                      {...register("email")}
                      aria-label="Email address"
                      type="email"
                      autoComplete="off"
                      placeholder="supporter@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby="email-error"
                    />
                    {errors.email && (
                      <span id="email-error" className="field-error">
                        {errors.email.message}
                      </span>
                    )}
                  </label>
                  <label className="field">
                    Country
                    <select {...register("country")}>
                      <option>United States</option>
                      <option>Bangladesh</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>Other</option>
                    </select>
                    <span className="field-help">
                      Billing address collection is a planned payment-provider
                      integration.
                    </span>
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" {...register("anonymous")} />
                    Show my contribution as anonymous
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" {...register("updates")} />
                    I’d like to receive project updates
                  </label>
                  <label className="field">
                    A dedication, if you’d like (optional)
                    <textarea
                      {...register("dedication")}
                      placeholder="In honor of someone who inspires you"
                      maxLength={250}
                    />
                  </label>
                </>
              )}
              {step === 2 && (
                <>
                  <DemoNotice compact>
                    No charge, transfer, or recurring subscription will be
                    created.
                  </DemoNotice>
                  <div>
                    <div className="summary-row">
                      <span>Supporting</span>
                      <strong>
                        {projectName(
                          values.projectId ?? "general",
                          state.projects,
                        )}
                      </strong>
                    </div>
                    <div className="summary-row">
                      <span>Amount</span>
                      <strong>
                        {money(Math.round(Number(values.amount ?? 0) * 100))}
                      </strong>
                    </div>
                    <div className="summary-row">
                      <span>Frequency</span>
                      <strong>
                        {values.frequency === "monthly"
                          ? "Monthly simulation"
                          : "One-time simulation"}
                      </strong>
                    </div>
                    <div className="summary-row">
                      <span>Recognition</span>
                      <strong>
                        {values.anonymous ? "Anonymous" : "Named supporter"}
                      </strong>
                    </div>
                    <div className="summary-row">
                      <span>Project updates</span>
                      <strong>
                        {values.updates ? "Requested in demo" : "Not requested"}
                      </strong>
                    </div>
                  </div>
                  <label className="field">
                    Payment integration preview
                    <select {...register("method")}>
                      {[
                        "Card preview",
                        "PayPal preview",
                        "Bank transfer preview",
                        "Zelle preview",
                        "Check preview",
                        "Employer matching preview",
                      ].map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                    <span className="field-help">
                      All methods are planned integration previews. Availability
                      is not asserted.
                    </span>
                  </label>
                  <p className="text-xs muted flex gap-2">
                    <LockKeyhole size={16} className="shrink-0" />
                    No card numbers, bank details, or payment credentials are
                    collected.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          {submitError && (
            <p role="alert" className="field-error mt-5">
              {submitError}
            </p>
          )}
          <div className="form-actions">
            {step > 0 && (
              <Button
                type="button"
                variant="outline"
                disabled={processing}
                onClick={() => changeStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button type="submit" disabled={processing} className="flex-1">
              {processing
                ? "Simulating contribution…"
                : step === 2
                  ? "Complete demo contribution"
                  : "Continue"}
            </Button>
          </div>
          {step === 0 && (
            <p className="text-xs muted mt-4 text-center">
              No account needed. No payment taken.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
