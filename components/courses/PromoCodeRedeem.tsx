"use client";

import React, { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ChevronDown,
  Coins,
  GraduationCap,
  Loader2,
  Ticket,
  Trophy,
} from "lucide-react";

import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import { DomainUrl } from "@/constants/DomainUrl";
import LoginPopup from "@/components/auth/LoginPopup";
import { useUserContext } from "@/contexts/UserDataProvider";
import { revalidateCourse } from "@/services/invalidation/courseInvalidation";
import {
  PromoApplyResult,
  useApplyPromoCode,
} from "@/services/Rquery/PromoQuery";

/**
 * A promo code can grant any resource type, not just this course, so the
 * success dialog is built from what the API says it actually granted.
 * Quiz bundles have no public detail page yet, so they point at the dashboard.
 */
const grantedResourceLink = (result: PromoApplyResult | null) => {
  const { resourceType, redirectId } = result?.data || {};
  switch (resourceType) {
    case "COURSE":
      return {
        href: `${DomainUrl}/courses/${redirectId}`,
        label: "Go to that course",
      };
    case "CHALLENGE_BUNDLES":
      return {
        href: `${DomainUrl}/challenges/${redirectId}`,
        label: "Go to challenge bundle",
      };
    case "QUIZ_BUNDLES":
      return { href: `${DomainUrl}/dashboard`, label: "Go to dashboard" };
    case "COIN":
      return { href: `${DomainUrl}/coins`, label: "View my coins" };
    default:
      return undefined;
  }
};

const grantedResourceIcon = (resourceType?: string) => {
  switch (resourceType) {
    case "CHALLENGE_BUNDLES":
    case "QUIZ_BUNDLES":
      return Trophy;
    case "COIN":
      return Coins;
    case "COURSE":
    default:
      return GraduationCap;
  }
};

const PromoCodeRedeem = ({
  courseId,
  courseName,
  slug,
}: {
  courseId: string;
  courseName?: string;
  slug: string;
}) => {
  const router = useRouter();
  const { refetchUserData, looksLoggedIn: isLoggedIn } = useUserContext();
  const { mutateAsync: applyPromoCode, isPending } = useApplyPromoCode();

  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Success is confirmed in a dialog; failures stay inline next to the input.
  const [result, setResult] = useState<PromoApplyResult | null>(null);
  const [successOpen, setSuccessOpen] = useState(false);

  const granted = result?.data;
  const enrolledInThisCourse =
    granted?.resourceType === "COURSE" &&
    (granted?.redirectId === slug || granted?.redirectId === courseId);

  const handleApply = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = code.trim();
    if (!trimmed) {
      setError("Please enter a promo code.");
      return;
    }

    setError(null);

    try {
      let applied: PromoApplyResult;
      try {
        applied = await applyPromoCode(trimmed);
      } catch (err: any) {
        // Codes are matched exactly, but people type them in lower case.
        // A miss creates nothing server-side, so retrying upper case is safe.
        const upper = trimmed.toUpperCase();
        if (err?.response?.status === 404 && upper !== trimmed) {
          applied = await applyPromoCode(upper);
        } else {
          throw err;
        }
      }

      if (applied?.success === false) {
        setError(applied?.message || "Couldn't apply this promo code.");
        return;
      }

      refetchUserData?.();
      setCode("");
      setResult(applied);
      setSuccessOpen(true);
      toast.success(applied?.message || "Promo code applied successfully");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Couldn't apply this promo code. Please check it and try again.",
      );
    }
  };

  // Deferred until the dialog closes: refreshing while it's open would unmount
  // this whole block (the page switches to the enrolled view) and kill the dialog.
  const handleSuccessClose = (nextOpen: boolean) => {
    setSuccessOpen(nextOpen);
    if (nextOpen || !enrolledInThisCourse) return;

    startTransition(() => {
      revalidateCourse(slug);
    });
    router.refresh();
  };

  const ResourceIcon = grantedResourceIcon(granted?.resourceType);
  const link = grantedResourceLink(result);

  const successHeadline = enrolledInThisCourse
    ? "You're enrolled!"
    : granted?.resourceType === "COIN"
      ? "Coins added to your account!"
      : "Promo code applied!";

  const successDetail = enrolledInThisCourse
    ? `Your promo code unlocked ${courseName ? `"${courseName}"` : "this course"} for free. You now have full access to every lesson.`
    : granted?.resourceType === "COIN"
      ? granted?.transaction?.amount != null
        ? `${granted.transaction.amount} coins have been credited to your balance.`
        : "Coins have been credited to your balance."
      : granted?.resourceName
        ? `This code unlocked "${granted.resourceName}" rather than this course.`
        : "This code unlocked a different resource.";

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="course-promo-panel"
        className="inline-flex items-center gap-1.5 rounded-md py-1 text-[13px] font-medium text-black/60 dark:text-[rgba(255,255,255,0.6)] transition-colors duration-200 cursor-pointer hover:text-black focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2 dark:hover:text-[#f5f5f5]"
      >
        <Ticket size={15} className="text-[#F8971C]" aria-hidden="true" />
        Have a promo code?
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={cn(
            "transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div
          id="course-promo-panel"
          className="mt-2 space-y-2 rounded-[14px] border border-black/10 dark:border-[#454545] bg-[#FAFAFA] p-3 dark:bg-[#1f1f1f]"
        >
          <form onSubmit={handleApply} className="space-y-2">
            <label
              htmlFor="course-promo-code"
              className="block text-[11px] font-medium uppercase tracking-wide text-black/50 dark:text-[rgba(255,255,255,0.6)]"
            >
              Promo code
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="course-promo-code"
                name="promoCode"
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError(null);
                }}
                autoComplete="off"
                spellCheck={false}
                placeholder="e.g. CODYNN50"
                disabled={isPending}
                aria-describedby="course-promo-status"
                aria-invalid={Boolean(error)}
                className="h-11 min-w-[8rem] flex-1 rounded-[12px] border border-[#9D9D9D]/60 bg-white dark:bg-[#1f1f1f] px-3 text-[13px] tracking-wide text-black dark:text-[#f5f5f5] transition-colors duration-200 placeholder:text-black/30 focus:border-black focus-visible:ring-2 focus-visible:ring-black/20 disabled:opacity-60 dark:focus:border-[#f5f5f5]"
              />
              {isLoggedIn ? (
                <Button
                  type="submit"
                  disabled={isPending || !code.trim()}
                  className="h-11 rounded-[12px] px-5 text-[12px] cursor-pointer"
                >
                  {isPending ? (
                    <>
                      <Loader2
                        size={14}
                        className="mr-1.5 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      Applying
                    </>
                  ) : (
                    "Apply"
                  )}
                </Button>
              ) : (
                <LoginPopup
                  trigger={
                    <Button
                      type="button"
                      className="h-11 rounded-[12px] px-5 text-[12px] cursor-pointer"
                    >
                      Login to Apply
                    </Button>
                  }
                />
              )}
            </div>
          </form>

          {/* Reserved live region so the panel doesn't jump when a message lands. */}
          <p
            id="course-promo-status"
            aria-live="polite"
            className={cn(
              "min-h-[1.15rem] text-[12px] leading-tight",
              error ? "text-[#D13A3A]" : "text-black/45 dark:text-[rgba(255,255,255,0.6)]",
            )}
          >
            {error || "Redeem a code to unlock this course for free."}
          </p>
        </div>
      )}

      <Dialog open={successOpen} onOpenChange={handleSuccessClose}>
        <DialogContent
          className={cn("bg-white dark:bg-[#1f1f1f] sm:max-w-[420px]", poppins.className)}
        >
          <DialogHeader className="text-center sm:text-center">
            <div
              className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#0d9f00]/10"
              aria-hidden="true"
            >
              <ResourceIcon size={28} className="text-[#0d9f00]" />
            </div>
            <DialogTitle className="pt-2 text-center text-xl font-semibold">
              {successHeadline}
            </DialogTitle>
            <DialogDescription className="text-center text-[13px] leading-relaxed text-black/60 dark:text-[rgba(255,255,255,0.6)]">
              {successDetail}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-stretch gap-2 pt-1">
            {enrolledInThisCourse ? (
              <Button
                type="button"
                onClick={() => handleSuccessClose(false)}
                className="h-11 rounded-[14px] text-[13px] cursor-pointer"
              >
                Start learning
              </Button>
            ) : (
              <>
                {link && (
                  <a
                    href={link.href}
                    className="inline-flex h-11 items-center justify-center rounded-[14px] bg-primary px-5 text-[13px] font-medium text-primary-foreground transition-colors duration-200 cursor-pointer hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleSuccessClose(false)}
                  className="h-11 rounded-[14px] border border-black/15 text-[13px] font-medium text-black/70 transition-colors duration-200 cursor-pointer hover:bg-black/5 dark:border-[#454545] dark:text-[rgba(255,255,255,0.8)]"
                >
                  Stay on this page
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PromoCodeRedeem;
