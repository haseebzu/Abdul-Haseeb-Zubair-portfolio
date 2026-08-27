"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect, useRef, useState } from "react";
import { CAL_BOOKING } from "@/lib/cal";

type BookCallButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export function BookCallButton({
  children,
  className = ""
}: BookCallButtonProps) {
  const calRef = useRef<Awaited<ReturnType<typeof getCalApi>> | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const cal = await getCalApi({
          namespace: CAL_BOOKING.namespace
        });

        cal("ui", {
          hideEventTypeDetails: false,
          layout: "month_view"
        });

        if (!isMounted) return;
        calRef.current = cal;
        setIsReady(true);
      } catch (error) {
        console.error("Failed to initialize Cal.com embed", error);
        if (isMounted) {
          setIsReady(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleClick = async () => {
    try {
      const cal =
        calRef.current ??
        (await getCalApi({
          namespace: CAL_BOOKING.namespace
        }));

      calRef.current = cal;

      cal("modal", {
        calLink: CAL_BOOKING.link,
        config: {
          layout: "month_view"
        }
      });
    } catch (error) {
      console.error("Failed to open Cal.com modal, using fallback", error);
      window.open(CAL_BOOKING.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      data-cal-namespace={CAL_BOOKING.namespace}
      data-cal-link={CAL_BOOKING.link}
      data-cal-config='{"layout":"month_view"}'
      aria-label="Book a 30 minute discovery call"
      title="Book a 30 minute discovery call"
    >
      {children}
      <span className="sr-only">
        {isReady ? " Opens booking popup" : " Opens booking page in a new tab if popup is unavailable"}
      </span>
    </button>
  );
}
