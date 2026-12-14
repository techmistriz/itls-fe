"use client";

import Image from "next/image";
import { DotsRow } from "@/src/components/ui/DotsRow";
import MouseParallax from "../ui/MouseParallax";
import { useEvents } from "@/src/hooks/useEvents";
import { EVENT_CONFIG } from "@/src/config/event";
import Link from "next/link";
import { formatDateWithOrdinal } from "@/src/utils/date";

const BANNER_BG = "#2E2E2E";
const BANNER_LOGO = "/Concept-3.jpg";

export default function Banner() {
  const { events, loading } = useEvents();

  const event = events?.[0];

  const getText = (value: unknown): string => {
    if (typeof value === "string") return value;
    if (typeof value === "number") return String(value);

    if (value && typeof value === "object") {
      const item = value as Record<string, unknown>;

      if (typeof item.name === "string") return item.name;
      if (typeof item.title === "string") return item.title;
      if (typeof item.address === "string") return item.address;
    }

    return "";
  };

  const venue = getText(event?.venue);
  const city = getText(event?.city);

  const location = [venue, city].filter(Boolean).join(", ").toUpperCase();

  const handleNavigationClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#") || window.location.pathname !== "/") {
      return;
    }

    const sectionId = href.split("#")[1];
    const target = document.getElementById(sectionId);

    if (!target) return;

    event.preventDefault();

    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, "", href);
    }

    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 88;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  const buttonClass =
    "group inline-flex h-[54px] w-full max-w-[200px] items-center justify-center gap-2 rounded-[6px] border border-transparent bg-[#c9060a] px-3 font-archivo text-[14px] font-bold uppercase text-white shadow-sm transition-all duration-300 hover:border-[#c9060a] hover:bg-white hover:text-[#c9060a] hover:shadow-lg sm:h-[60px] sm:w-auto sm:max-w-none sm:px-6 sm:text-[14px]";

  return (
    <section
      style={{ backgroundColor: BANNER_BG }}
      className="relative mt-[78px] flex min-h-[664px] w-full items-center justify-center overflow-hidden max-lg:min-h-[620px] max-md:min-h-[680px] max-md:py-[60px] max-sm:min-h-[700px] max-sm:py-[50px]"
    >
      {/* Corner Blob */}
      <svg
        aria-hidden="true"
        viewBox="0 0 312 300"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-0 top-0 z-[2] h-auto w-[312px] min-[768px]:max-[1499px]:w-[260px] max-lg:w-[220px] max-md:hidden"
      >
        <path
          d="M0,0 H312 C285,45 230,78 180,80 C140,82 108,95 108,140 C108,210 70,290 0,300 Z"
          fill="white"
          fillOpacity="0.05"
        />
      </svg>
      {/* Circle */}
      <div className="absolute left-[12.3%] top-[2%] z-[1] h-[218px] w-[218px] overflow-hidden rounded-full opacity-[0.6] min-[768px]:max-[1499px]:left-[9.3%] max-lg:top-[5%] max-md:left-[40px] max-md:top-[4%] max-md:h-[150px] max-md:w-[150px] max-sm:left-[-55px] max-sm:top-[3%] max-sm:h-[130px] max-sm:w-[130px]">
        <Image
          src="/images/red-circle-shape.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      {/* Mouse Parallax */}
      <MouseParallax
        strength={30}
        className="absolute left-[13.4%] top-[38%] z-[2] text-[48px] font-light text-white/20 max-lg:left-[8%] max-lg:top-[45%] max-md:left-[5%] max-md:top-[42%] max-md:text-[30px] max-sm:left-[4%] max-sm:top-[39%] max-sm:text-[26px]"
      >
        ×
      </MouseParallax>

      {/* Pulsing Circle */}
      <div className="absolute right-[18%] top-[28%] z-[2] h-[22px] w-[22px] opacity-60 max-lg:right-[6%] max-lg:top-[14%] max-lg:h-[64px] max-lg:w-[64px] max-md:right-[4%] max-md:top-[10%] max-md:h-[48px] max-md:w-[48px] max-sm:right-[2%] max-sm:top-[8%] max-sm:h-[40px] max-sm:w-[40px]">
        <div className="animate-circle-breathe relative h-full w-full">
          <Image
            src="/images/circle-shape-light.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Rotating Triangle */}
      <div className="absolute bottom-[18%] right-[22%] z-[2] animate-spin opacity-30 [animation-duration:12s] max-lg:right-[6%] max-md:bottom-[12%] max-md:right-[4%] max-sm:bottom-[8%] max-sm:right-[2%]">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 max-md:h-7 max-md:w-7"
        >
          <polygon
            points="20,4 36,36 4,36"
            stroke="white"
            strokeWidth="2"
            strokeOpacity="0.3"
            fill="white"
            fillOpacity="0.3"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto   flex w-full max-w-[1170px] flex-col items-center px-2  text-center max-md:px-3 max-sm:px-3">
        {/* Main Logo */}
        <div className="mb-6 flex h-[260px] w-full shrink-0 items-center justify-center max-md:mb-5 max-md:h-[230px] max-sm:h-[210px]">
          <Image
            src={BANNER_LOGO}
            alt={event?.title || "Pharma Legal & Compliance Summit 2026"}
            width={1536}
            height={1088}
            priority
            className="h-auto w-[342px] max-w-full rounded-b-3xl"
          />
        </div>
        {/* Dynamic Content - Fixed Height */}
        <div className="flex min-h-[330px] w-full shrink-0 flex-col items-center">
          {/* Title */}
          <div className="flex h-[106px] w-full shrink-0 items-center justify-center sm:mt-4 max-md:mt-8 max-sm:mb-8">
            {!loading && event && (
              <h1 className=" max-w-295 font-poppins text-[48px] font-extrabold leading-[1.18] tracking-[-1px] text-white max-lg:text-[42px] max-md:max-w-175 max-md:text-[36px] max-md:leading-[1.2] max-md:tracking-[-0.5px] max-sm:max-w-full max-sm:text-[36px] max-sm:leading-[1.2] max-sm:tracking-[-0.3px] ">
                {event.title}
              </h1>
            )}
          </div>

          {/* Date + Venue */}
          <div className="flex h-auto min-h-[62px] w-full shrink-0 items-center justify-center max-sm:mb-4">
            {!loading && event && (
              <p className=" mt-8 font-poppins text-[24px] font-medium uppercase leading-[39px] text-white max-lg:mt-7 max-lg:text-[21px] max-md:mt-6 max-md:max-w-[650px] max-md:text-[19px] max-md:leading-[1.35] max-sm:mt-5 max-sm:max-w-[330px] max-sm:text-[18px] max-sm:leading-[1.5] ">
                {event.date ? formatDateWithOrdinal(event.date) : ""},{" "}
                {location}
              </p>
            )}
          </div>

          {/* Description */}
          {!EVENT_CONFIG.registrationOpen && (
            <div className="flex h-auto min-h-[100px] w-full shrink-0 items-center justify-center max-sm:mb-4">
              {!loading && event && (
                <p className="mt-12 max-w-[720px] font-archivo text-[16px] font-normal leading-[1.65] text-white max-lg:mt-10 max-md:mt-8 max-md:max-w-[650px] max-md:text-[15px] max-sm:mt-7 max-sm:max-w-[340px] max-sm:text-[16px] max-sm:leading-[1.7]">
                  The 2026 Edition was a massive success and we now look forward
                  to the 2027 Edition.
                  <br />
                  In case you wish to participate in the future editions, please
                  get in touch with us.
                </p>
              )}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 px-2 max-sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-4 sm:px-0">
            {!loading && event && EVENT_CONFIG.registrationOpen && (
              <>
                <Link
                  href="/#delegate-plans"
                  onClick={(e) => handleNavigationClick(e, "/#delegate-plans")}
                  className={buttonClass}
                >
                  <span>Register Now</span>
                </Link>

                <Link
                  href="/#agenda"
                  onClick={(e) => handleNavigationClick(e, "/#agenda")}
                  className={buttonClass}
                >
                  <span>Agenda</span>
                </Link>
              </>
            )}

            <Link href="/contact" className={buttonClass}>
              <i
                aria-hidden="true"
                className="fas fa-download shrink-0 text-[20px]"
              />
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Dots */}
          <div className="dots-group mt-4 hidden translate-x-[8px] sm:translate-x-[12px] md:block md:translate-x-[55px]">
            <DotsRow className="mt-4 max-md:mt-3 max-sm:mt-6" />
            <DotsRow className="mt-3 max-sm:mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
