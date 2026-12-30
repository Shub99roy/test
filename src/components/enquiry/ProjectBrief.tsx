"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  createContext,
  useContext,
  useCallback,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { studio, sectors, dial, services } from "@/content/practice";
import { Arrow } from "@/components/ui/Arrow";
import { Label } from "@/components/ui/Label";

type Interest = { sector?: string; service?: string; study?: string };
const Brief = createContext<(interest?: Interest) => void>(() => {});
type ProjectButtonProps = Pick<
  ComponentPropsWithoutRef<"button">,
  "children" | "className" | "onClick" | "type" | "aria-haspopup"
>;

export function StartProject({
  children,
  className = "",
  interest,
  beforeOpen,
  renderButton,
}: {
  children: ReactNode;
  className?: string;
  interest?: Interest;
  beforeOpen?: () => void;
  renderButton?: (props: ProjectButtonProps) => ReactNode;
}) {
  const begin = useContext(Brief);
  const props: ProjectButtonProps = {
    type: "button",
    "aria-haspopup": "dialog",
    className,
    children,
    onClick: () => {
      beforeOpen?.();
      begin(interest);
    },
  };
  return renderButton ? renderButton(props) : <button {...props} />;
}

const blank = {
  sector: "",
  service: "",
  site: "",
  name: "",
  phone: "",
  note: "",
  study: "",
};
const field =
  "mt-2 block w-full bg-white text-[16px] font-medium border border-neutral-300 focus:border-clay h-12 px-3 rounded-none text-ink";
export function ProjectBrief({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  useEffect(() => { dialog.current?.close(); }, [pathname]);
  const [values, setValues] = useState(blank);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [nameError, setNameError] = useState(false);
  const [status, setStatus] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const text = useRef<HTMLTextAreaElement>(null);
  const open = useCallback((interest: Interest = {}) => {
    setStep(1);
    setNameError(false);
    setStatus("");
    setValues((v) => ({ ...v, study: "", ...interest }));
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, []);
  const bind = (key: keyof typeof blank) => ({
    value: values[key],
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });
  const message = [
    "Hello Chakrabarti Group,",
    "",
    "I’d like to discuss a project with your team.",
    values.sector && "Project type: " + values.sector,
    values.service && "Service: " + values.service,
    values.site.trim() && "Location: " + values.site.trim(),
    values.study && "Design reference: " + values.study,
    values.note.trim() && "\n" + values.note.trim(),
    "\nPlease let me know a convenient time to speak.",
    "\n" + values.name.trim(),
    values.phone.trim(),
  ]
    .filter(Boolean)
    .join("\n");
  const email =
    "mailto:" +
    studio.email +
    "?subject=" +
    encodeURIComponent((values.sector || "Project") + " enquiry") +
    "&body=" +
    encodeURIComponent(message);
  const show = (next: 1 | 2 | 3) => {
    setStatus("");
    setStep(next);
    dialog.current?.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied. Paste the brief into your email.");
    } catch {
      text.current?.select();
      setStatus("The message is selected. Use your device’s Copy command.");
    }
  }
  return (
    <Brief.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="brief-title"
        className="brief m-auto mr-0 w-[min(100%,610px)] h-dvh bg-white text-ink backdrop:bg-black/50 overscroll-contain"
      >
        <div className="px-5 sm:px-12 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between gap-2 mb-5">
            <Label>{`Project enquiry · ${step} of 3`}</Label>
            <button
              className="size-11 text-3xl font-light hover:text-clay"
              aria-label="Close enquiry"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <h2
            className="font-serif text-[clamp(2.4rem,4.3vw,3.3rem)] tracking-[-.045em] leading-none focus:outline-none"
            id="brief-title"
            ref={title}
            tabIndex={-1}
          >
            {step === 1 ? "What are you planning?" : step === 2 ? "Tell us about your project." : "Review your email"}
          </h2>
          {step === 3 ? (
            <>
              <p className="my-5 leading-relaxed">
                Your brief is ready for{" "}
                <strong className="break-all">{studio.email}</strong>. Open your
                email app to send it, or copy the message below.
              </p>
              <textarea
                ref={text}
                className="p-4 w-full border border-line leading-relaxed"
                readOnly
                rows={11}
                aria-label="Enquiry text"
                value={message}
              />
              <div className="mt-5 flex flex-wrap gap-5 items-center">
                <a href={email} className="action-solid">
                  Open email app <Arrow className="size-5 -rotate-45" />
                </a>
                <button
                  className="text-link text-sm font-semibold min-h-11"
                  onClick={copy}
                >
                  Copy message
                </button>
              </div>
              <p className="text-sm my-4" role="status">
                {status}
              </p>
              <button
                className="text-link font-semibold text-sm"
                onClick={() => show(2)}
              >
                Edit details
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step === 1) { show(2); return; }
                if (!values.name.trim()) {
                  setNameError(true);
                  e.currentTarget.querySelector<HTMLInputElement>("#brief-name")?.focus();
                  return;
                }
                show(3);
              }}
              noValidate
              className="mt-4"
            >
              <p className="leading-relaxed mb-5">
                Share what you know so far. You can review the brief before
                sending it from your email app.
              </p>
              {values.study && (
                <p className="text-clay font-semibold mb-4">
                  Inspired by {values.study.toLowerCase()}
                </p>
              )}
              <div className="grid gap-4 text-sm font-bold sm:grid-cols-2">
                {step === 1 ? <>
                <label>
                  Project type
                  <select {...bind("sector")} className={field}>
                    <option value="">Still deciding</option>
                    {sectors.map(([name]) => (
                      <option key={name}>{name}</option>
                    ))}
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Service
                  <select {...bind("service")} className={field}>
                    <option value="">I need guidance</option>
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                  </select>
                </label>
                <label className="sm:col-span-2">
                  Site location <span className="font-normal">(optional)</span>
                  <input
                    {...bind("site")}
                    className={field}
                    maxLength={65}
                    placeholder="City or locality"
                  />
                </label>
                </> : <>
                <label className="sm:col-span-2">
                  Project description{" "}
                  <span className="font-normal">(optional)</span>
                  <textarea
                    {...bind("note")}
                    className={field + " h-auto! py-3"}
                    maxLength={320}
                    rows={2}
                    placeholder="A new building, an interior, a renovation…"
                  />
                </label>
                <label>
                  Your name
                  <input
                    required
                    id="brief-name"
                    aria-invalid={nameError && !values.name.trim()}
                    aria-describedby={nameError && !values.name.trim() ? "brief-name-error" : undefined}
                    maxLength={60}
                    autoComplete="name"
                    {...bind("name")}
                    className={field}
                  />
                  {nameError && !values.name.trim() && <span id="brief-name-error" className="text-clay" role="alert">Enter your name so the studio knows who to reply to.</span>}
                </label>
                <label>
                  Phone <span className="font-normal">(optional)</span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    maxLength={24}
                    {...bind("phone")}
                    className={field}
                  />
                </label>
                </>}
              </div>
              {step === 2 && <button type="button" className="text-link mt-4 min-h-11" onClick={() => show(1)}>Back to project details</button>}
              <button type="submit" className="action-solid mt-5 w-full">
                {step === 1 ? "Continue" : "Review enquiry"} <Arrow className="size-5" />
              </button>
            </form>
          )}
          <p className="mt-5 border-t border-line pt-4 text-sm leading-loose">
            Prefer to talk?{" "}
            <a className="text-link font-bold" href={"tel:" + dial}>
              Call {studio.phone}
            </a>
          </p>
        </div>
      </dialog>
    </Brief.Provider>
  );
}
