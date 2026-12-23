"use client";

import React, { useEffect, useId } from "react";
import Link from "next/link";
import { useLinkStatus } from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { setLinkPending } from "@/components/ui/NavigationProgress";

type SpinnerProps = {
  size?: number;
  className?: string;
};

export function Spinner({ size = 14, className }: SpinnerProps) {
  return (
    <Loader2
      size={size}
      aria-hidden="true"
      className={cn("animate-spin flex-shrink-0", className)}
    />
  );
}

type PendingLinkContentProps = {
  children: React.ReactNode;
  pendingText?: string;
  showSpinner?: boolean;
  spinnerSize?: number;
  spinnerClassName?: string;
  trailingIcon?: React.ReactNode;
};

function PendingLinkContent({
  children,
  pendingText,
  showSpinner = true,
  spinnerSize = 14,
  spinnerClassName,
  trailingIcon,
}: PendingLinkContentProps) {
  const { pending } = useLinkStatus();
  const id = useId();

  useEffect(() => {
    setLinkPending(id, pending);
    return () => setLinkPending(id, false);
  }, [id, pending]);

  if (pending && showSpinner) {
    return (
      <span
        data-pending="true"
        className="inline-flex items-center justify-center gap-1.5 opacity-90 cursor-wait"
      >
        <Spinner size={spinnerSize} className={spinnerClassName} />
        {pendingText ? <span>{pendingText}</span> : children}
      </span>
    );
  }

  return (
    <>
      {children}
      {trailingIcon}
    </>
  );
}

export type PendingLinkProps = React.ComponentProps<typeof Link> & {
  pendingText?: string;
  showSpinner?: boolean;
  spinnerSize?: number;
  spinnerClassName?: string;
  trailingIcon?: React.ReactNode;
};

/**
 * Drop-in replacement for Next.js <Link> that uses `useLinkStatus()` to render
 * an inline spinner on the clicked button/link and trigger the top progress bar
 * while a route transition is pending.
 */
export function PendingLink({
  children,
  pendingText,
  showSpinner = true,
  spinnerSize = 14,
  spinnerClassName,
  trailingIcon,
  ...linkProps
}: PendingLinkProps) {
  return (
    <Link {...linkProps}>
      <PendingLinkContent
        pendingText={pendingText}
        showSpinner={showSpinner}
        spinnerSize={spinnerSize}
        spinnerClassName={spinnerClassName}
        trailingIcon={trailingIcon}
      >
        {children}
      </PendingLinkContent>
    </Link>
  );
}

/**
 * Renders a centered frosted spinner overlay inside a card/image <Link>
 * when navigation from that <Link> is pending.
 */
export function ImageLinkPendingOverlay() {
  const { pending } = useLinkStatus();
  const id = useId();

  useEffect(() => {
    setLinkPending(id, pending);
    return () => setLinkPending(id, false);
  }, [id, pending]);

  if (!pending) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-20 flex items-center justify-center bg-[#040316]/25 backdrop-blur-[2px] transition-opacity"
    >
      <div className="w-10 h-10 rounded-full bg-[#040316]/85 border border-white/15 flex items-center justify-center shadow-lg">
        <Loader2 size={18} className="animate-spin text-[#ffeb20]" />
      </div>
    </div>
  );
}

/**
 * Renders a small inline spinner inside a text <Link> when navigation is pending.
 */
export function InlineLinkSpinner({
  size = 13,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const { pending } = useLinkStatus();
  const id = useId();

  useEffect(() => {
    setLinkPending(id, pending);
    return () => setLinkPending(id, false);
  }, [id, pending]);

  if (!pending) return null;

  return (
    <Loader2
      size={size}
      aria-hidden="true"
      className={cn("animate-spin inline-block ml-1.5 align-middle", className)}
    />
  );
}

/**
 * Reusable wrapper for any `<Link>` card/slot where you want to swap a static
 * icon for a spinner while navigation is pending (e.g., category cards or sidebar links).
 */
export function LinkPendingIconSlot({
  idleIcon,
  spinnerSize = 14,
  spinnerClassName,
}: {
  idleIcon: React.ReactNode;
  spinnerSize?: number;
  spinnerClassName?: string;
}) {
  const { pending } = useLinkStatus();
  const id = useId();

  useEffect(() => {
    setLinkPending(id, pending);
    return () => setLinkPending(id, false);
  }, [id, pending]);

  if (pending) {
    return <Spinner size={spinnerSize} className={spinnerClassName} />;
  }

  return <>{idleIcon}</>;
}

export type LoadingButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingText?: string;
  spinnerSize?: number;
  spinnerClassName?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
};

/**
 * Reusable button component that automatically disables, sets `aria-busy`,
 * and swaps its icon for a spinning loader while an async action is running.
 */
export function LoadingButton({
  loading = false,
  loadingText,
  spinnerSize = 15,
  spinnerClassName,
  icon,
  iconPosition = "left",
  children,
  disabled,
  className,
  type = "button",
  ...props
}: LoadingButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed",
        loading && "cursor-wait",
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <Spinner size={spinnerSize} className={spinnerClassName} />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        <>
          {icon && iconPosition === "left" && icon}
          {children}
          {icon && iconPosition === "right" && icon}
        </>
      )}
    </button>
  );
}
