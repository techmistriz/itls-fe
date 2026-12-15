import Image from "next/image";

import { GalleryIcon } from "@/src/components/icons/GalleryIcon";
import { EVENT_CONFIG } from "@/src/config/event";
import Link from "next/link";

const ABOUT_IMAGE = "/itsummit-section-2.jpg";

const buttonClass =
  "group inline-flex h-[68px] items-center justify-center gap-2 rounded-[6px] border-2 border-[#C62027] bg-[#C62027] px-[28px] font-archivo text-[16px] font-bold uppercase text-white transition-all duration-300 hover:bg-transparent hover:text-[#C62027] hover:shadow-lg max-md:h-[56px] max-md:px-5 max-md:text-[14px] max-sm:w-full max-sm:max-w-[240px] max-sm:h-[52px] max-sm:px-4 max-sm:text-[13px]";

export default function AboutSummit() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[40px] max-md:py-[32px] max-sm:py-[24px]">
      {/* Top pattern background */}
      <div className="absolute left-0 top-0 w-full">
        <Image
          src="/images/about_section_top_bg.png"
          alt=""
          width={1920}
          height={800}
          className="h-auto w-full"
        />
      </div>

      <div className="relative mx-auto max-w-[1170px] px-5 max-md:px-5 max-sm:px-4">
        <div className="relative">
          {/* Grey offset block behind the card */}
          <div className="absolute -right-[20px] bottom-[36px] top-[36px] hidden w-[50%] rounded-[10px] bg-[#dcdce3] lg:block" />

          <div className="relative grid overflow-hidden rounded-[10px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] lg:grid-cols-2">
            {/* Image */}
            <div className="relative min-h-[320px] w-full max-lg:aspect-[16/11] max-md:aspect-[16/10] max-sm:aspect-[4/3] max-sm:min-h-0 lg:min-h-[540px]">
              <Image
                src={ABOUT_IMAGE}
                alt="Real Estate & Construction Legal Summit 2026"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center bg-white px-[38px] py-[20px] max-lg:px-8 max-md:px-7 max-md:py-9 max-sm:px-5 max-sm:py-7">
              <p className="font-archivo text-[27px] font-bold leading-[1.25] text-[#d52f39] max-lg:text-[24px] max-md:text-[22px] max-sm:text-[19px]">
                Rewriting the Rules of the Tech Economy
              </p>

              <h2 className="mt-3 font-poppins text-[42px] font-bold leading-[1.1] tracking-[-0.4px] text-[#008dd2] max-xl:text-[32px] max-md:text-[30px] max-md:leading-[1.2] max-sm:mt-2 max-sm:text-[25px] max-sm:leading-[1.25]">
                A Summit Designed for the New Legal Reality
              </h2>

              <span className="mt-4 block h-[3px] w-[135px] bg-[#C62027] max-sm:mt-3 max-sm:w-[100px]" />

              <p className="mt-5 font-archivo text-[17px] leading-[1.55] text-[#333] max-md:mt-4 max-md:text-[16px] max-sm:mt-4 max-sm:text-[14px] max-sm:leading-[1.65]">
                As technology businesses evolve into complex, globally
                distributed ecosystems, the role of law is undergoing a
                fundamental shift - from reactive compliance to proactive
                enterprise strategy.
              </p>

              <p className="mt-5 font-archivo text-[17px] leading-[1.55] text-[#333] max-md:mt-4 max-md:text-[16px] max-sm:mt-4 max-sm:text-[14px] max-sm:leading-[1.65]">
                <span className="text-[#008dd2] font-bold">
                  The Lex Witness 11th Annual IT Legal Summit 2026
                </span>{" "}
                is built around this transformation.
              </p>

              <p className="mt-5 font-archivo text-[17px] leading-[1.55] text-[#333] max-md:mt-4 max-md:text-[16px] max-sm:mt-4 max-sm:text-[14px] max-sm:leading-[1.65]">
                This year, the conversation moves decisively into the{" "}
                <span className="font-bold">
                  boardroom - where legal teams are shaping decisions around AI
                  adoption, cross-border expansion, digital infrastructure, and
                  high-stake transactions.
                </span>{" "}
                The focus is not just on understanding regulation, but on using
                legal frameworks to drive control, resilience, and long-term
                value in tech-driven enterprises.
              </p>

              {/* CTA Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-4 max-md:mt-6 max-md:gap-3 max-sm:mt-6 max-sm:flex-col max-sm:items-center max-sm:gap-3">
                {EVENT_CONFIG.registrationOpen && (
                  <Link href="/#delegate-plans" className={buttonClass}>
                    <span>Register Now</span>
                  </Link>
                )}

                <Link href="/#gallery" className={buttonClass}>
                  <GalleryIcon className="shrink-0 text-white transition-colors duration-300 group-hover:text-[#c9060a]" />
                  <span>Summit Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
