"use client";

import { Suspense, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { normal_poppins } from "../lib/fonts";
import Image from "next/image";
import Link from "next/link";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { X } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { API_ENDPOINTS } from "../services/API_ENDPOINTS";
import { useUserContext } from "../contexts/UserDataProvider";

import githubImg from "./github_icon.svg";
import googleImg from "./google_icon.svg";
import { DomainUrl } from "../constants/DomainUrl";

// Discord brand mark (blurple), inline so the popup stays self-contained.
const DiscordIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#5865F2"
      d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
    />
  </svg>
);

interface FormDataProps {
  email: string;
  password: string;
}

interface LoginPopupProps {
  /** Anything rendered here becomes the dialog trigger — a button, link, div, etc. */
  trigger?: React.ReactNode;
  /** Optional controlled mode: open the popup from code (e.g. when a guest clicks Run). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const LoginPopup: React.FC<LoginPopupProps> = ({
  trigger,
  open: controlledOpen,
  onOpenChange,
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const [formData, setFormData] = useState<FormDataProps>({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useUserContext();
  const router = useRouter();

  // Persist the current page so the OAuth callback can return the user here.
  function saveRedirectPath() {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "redirect",
        window.location.pathname + window.location.search,
      );
    }
  }

  async function handleSubmission(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.password || !formData.email) {
      toast.error("Please fill up all the fields");
      return;
    }

    await onLogin(formData.email, formData.password);
  }

  async function onLogin(email: string, password: string) {
    let ipData = null;
    try {
      const ipInfo = await fetch("https://ipinfo.io/json", {
        headers: { "Content-Type": "application/json" },
      });
      ipData = await ipInfo.json();
    } catch (err) {
      console.log(err);
    }

    try {
      const res = await fetch(API_ENDPOINTS.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          loginContext: "web",
          ip: ipData?.ip || "",
          location: ipData?.loc || "",
          isp: ipData?.org || "",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        toast.success("Login Successful");
        await login(data.token);
        setOpen(false);

        setTimeout(() => {
          const redirect = localStorage.getItem("redirect");
          if (redirect) {
            router.push(redirect);
            localStorage.removeItem("redirect");
          }
          window.location.reload();
        }, 250);
      } else {
        toast.error("Invalid email or password");
      }
    } catch {
      toast.error("An error occurred. Please try again later");
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* ── Trigger — whatever the caller passes in ── */}
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}

      {/* ── Portal renders outside the DOM tree so z-index is never an issue ── */}
      <Dialog.Portal>
        {/* Backdrop */}
        <Dialog.Overlay className="login-dialog-overlay" />

        {/* Panel */}
        <Dialog.Content
          className={`login-dialog-content ${normal_poppins.className}`}
          aria-describedby={undefined}
        >
          <Dialog.Title className="login-dialog-title">
            Login to your account
          </Dialog.Title>

          {/* Close button */}
          <Dialog.Close className="login-dialog-close" aria-label="Close">
            <X size={18} />
          </Dialog.Close>

          <Suspense
            fallback={<div className="login-dialog-loading">Loading…</div>}
          >
            <form
              method="POST"
              onSubmit={handleSubmission}
              className="login-dialog-form"
            >
              {/* OAuth row */}
              <div className="login-dialog-oauth">
                <button
                  type="button"
                  className="login-dialog-oauth-btn"
                  onClick={() => {
                    saveRedirectPath();
                    window.location.href = API_ENDPOINTS.GithubAuth;
                  }}
                >
                  <Image src={githubImg} alt="github" width={18} height={18} />
                  <span className="opacity-70">GitHub</span>
                </button>
                <button
                  type="button"
                  className="login-dialog-oauth-btn"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      const currentPath = window.location.pathname + window.location.search;
                      localStorage.setItem("redirect", currentPath);
                      window.location.href = API_ENDPOINTS.GmailAuth(currentPath);
                    }
                  }}
                >
                  <Image src={googleImg} alt="google" width={18} height={18} />
                  <span className="opacity-70">Google</span>
                </button>
                <button
                  type="button"
                  className="login-dialog-oauth-btn"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      const currentPath = window.location.pathname + window.location.search;
                      localStorage.setItem("redirect", currentPath);
                      window.location.href = API_ENDPOINTS.DiscordAuth(currentPath);
                    }
                  }}
                >
                  <DiscordIcon />
                  <span className="opacity-70">Discord</span>
                </button>
              </div>

              {/* Divider */}
              <div className="login-dialog-divider">
                <div className="login-dialog-divider-line" />
                <span className="login-dialog-divider-label">
                  Or continue with
                </span>
                <div className="login-dialog-divider-line" />
              </div>

              {/* Email */}
              <label className="login-dialog-label">
                Email
                <input
                  className="login-dialog-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </label>

              {/* Password */}
              <label className="login-dialog-label">
                <div className="login-dialog-pw-header">
                  <span>Password</span>
                  <span
                    onClick={() => {
                      setOpen(false);
                      router.push("/login/forgot-password");
                    }}
                    className="login-dialog-forgot"
                  >
                    Forgot password?
                  </span>
                </div>
                <div className="login-dialog-pw-wrap">
                  <input
                    className="login-dialog-input login-dialog-input-pw w-full"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    className="login-dialog-eye"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FaRegEyeSlash style={{ color: "#757575" }} />
                    ) : (
                      <FaRegEye style={{ color: "#757575" }} />
                    )}
                  </button>
                </div>
              </label>

              {/* Actions */}
              <div className="login-dialog-actions">
                {/* Sign In — animated like the original */}
                <button
                  type="submit"
                  className="login-dialog-btn login-dialog-btn--primary"
                >
                  <span className="login-dialog-btn-text login-dialog-btn-text--out">
                    Sign In
                  </span>
                  <span className="login-dialog-btn-text login-dialog-btn-text--in">
                    Sign In
                  </span>
                </button>

                <Link
                  href={`${DomainUrl}/signup`}
                  className="login-dialog-btn login-dialog-btn--outline"
                >
                  <span className="login-dialog-btn-text login-dialog-btn-text--out">
                    Sign Up
                  </span>
                  <span className="login-dialog-btn-text login-dialog-btn-text--in">
                    Sign Up
                  </span>
                </Link>
              </div>
            </form>
          </Suspense>
        </Dialog.Content>
      </Dialog.Portal>

      {/* ── Scoped styles — no extra CSS file needed ── */}
      <style>{`
        /* Overlay */
        .login-dialog-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(3px);
          z-index: 50;
          animation: loginOverlayIn 180ms ease;
        }
        @keyframes loginOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* Panel */
        .login-dialog-content {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 51;
          background: #faf9f6;
          border-radius: 12px;
          padding: 2rem;
          width: min(480px, calc(100vw - 2rem));
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.18);
          animation: loginPanelIn 220ms cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
        }
        @keyframes loginPanelIn {
          from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
          to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }

        /* Title */
        .login-dialog-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.25rem;
          padding-right: 1.5rem; /* keep away from close btn */
        }

        /* Close */
        .login-dialog-close {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #757575;
          display: grid;
          place-items: center;
          padding: 4px;
          border-radius: 4px;
          transition: color 150ms, background 150ms;
        }
        .login-dialog-close:hover {
          color: #000;
          background: #f0eeea;
        }

        /* Form */
        .login-dialog-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        /* OAuth row */
        .login-dialog-oauth {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .login-dialog-oauth-btn {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          min-width: 0;
          padding: 0.375rem 0.75rem;
          border: 1.5px solid #000;
          border-radius: 6px;
          text-decoration: none;
          color: inherit;
          font-size: 0.875rem;
          transition: background 150ms;
        }
        .login-dialog-oauth-btn:hover { background: #f0eeea; }

        /* Divider */
        .login-dialog-divider {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #757575;
          font-size: 0.75rem;
          margin: 0.25rem 0;
        }
        .login-dialog-divider-line {
          flex: 1;
          height: 1px;
          background: #757575;
        }
        .login-dialog-divider-label { white-space: nowrap; }

        /* Label + input */
        .login-dialog-label {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-size: 1rem;
        }
        .login-dialog-input {
          padding: 0.375rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          background: transparent;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 150ms;
        }
        .login-dialog-input:focus { border-color: #000; }

        /* Password row */
        .login-dialog-pw-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .login-dialog-forgot {
          font-size: 0.75rem;
          color: #757575;
          cursor: pointer;
          font-weight: 300;
        }
        .login-dialog-forgot:hover { text-decoration: underline; }
        .login-dialog-pw-wrap { position: relative; }
        .login-dialog-eye {
          position: absolute;
          top: 50%;
          right: 0.75rem;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          cursor: pointer;
          display: grid;
          place-items: center;
          z-index: 10;
        }
        .login-dialog-input-pw {
          padding-right: 2.5rem;
        }

        /* Loading fallback */
        .login-dialog-loading {
          padding: 2rem;
          text-align: center;
          color: #757575;
        }

        /* Action buttons — same slide animation as the original */
        .login-dialog-actions {
          display: flex;
          gap: 1rem;
          margin-top: 0.25rem;
        }
        .login-dialog-btn {
          position: relative;
          display: grid;
          place-items: center;
          flex: 1;
          height: 37px;
          border-radius: 5px;
          overflow: hidden;
          font-size: 0.875rem;
          cursor: pointer;
          text-decoration: none;
        }
        .login-dialog-btn--primary {
          background: #000;
          color: #fff;
          border: none;
        }
        .login-dialog-btn--outline {
          background: transparent;
          color: #000;
          border: 1.5px solid #000;
        }

        /* Animated text layers */
        .login-dialog-btn-text {
          pointer-events: none;
          position: absolute;
          transition: transform 500ms, skew 500ms;
        }
        .login-dialog-btn-text--out {
          transform: translateY(0) skewY(0deg);
        }
        .login-dialog-btn:hover .login-dialog-btn-text--out {
          transform: translateY(-300%) skewY(35deg);
        }
        .login-dialog-btn-text--in {
          transform: translateY(250%) skewY(25deg);
        }
        .login-dialog-btn:hover .login-dialog-btn-text--in {
          transform: translateY(-5%) skewY(0deg);
        }

        /* Dark mode (follows the site's .dark class on <html>) */
        .dark .login-dialog-content { background: #1f1f1f; color: #f5f5f5; border: 1px solid #454545; }
        .dark .login-dialog-overlay { background: rgba(0, 0, 0, 0.65); }
        .dark .login-dialog-close { color: rgba(255, 255, 255, 0.6); }
        .dark .login-dialog-close:hover { color: #f5f5f5; background: #262626; }
        .dark .login-dialog-oauth-btn { border-color: #f5f5f5; color: #f5f5f5; background: transparent; }
        .dark .login-dialog-oauth-btn:hover { background: #262626; }
        .dark .login-dialog-oauth-btn img[alt="github"] { filter: invert(1); }
        .dark .login-dialog-divider, .dark .login-dialog-forgot, .dark .login-dialog-loading { color: rgba(255, 255, 255, 0.6); }
        .dark .login-dialog-divider-line { background: #454545; }
        .dark .login-dialog-input { border-color: rgba(255, 255, 255, 0.5); color: #f5f5f5; }
        .dark .login-dialog-input::placeholder { color: rgba(255, 255, 255, 0.65); }
        .dark .login-dialog-input:focus { border-color: #f5f5f5; }
        .dark .login-dialog-eye { color: rgba(255, 255, 255, 0.7); }
        .dark .login-dialog-btn--primary { background: #f5f5f5; color: #000; }
        .dark .login-dialog-btn--outline { color: #f5f5f5; border-color: #f5f5f5; }
      `}</style>
    </Dialog.Root>
  );
};

export default LoginPopup;
