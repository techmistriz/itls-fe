import Image from "next/image";

import { GalleryIcon } from "@/src/components/icons/GalleryIcon";
import { EVENT_CONFIG } from "@/src/config/event";
import Link from "next/link";

// Change this to the path of the image shown in the screenshot
const ABOUT_IMAGE = "/Concept-2.jpg";

const buttonClass =
  "group inline-flex h-[68px] items-center justify-center gap-2 rounded-[6px] border-2 border-[#C62027] bg-[#C62027] px-[28px] font-archivo text-[16px] font-bold uppercase text-white transition-all duration-300 hover:bg-transparent hover:text-[#C62027] hover:shadow-lg max-md:h-[60px] max-md:text-[15px]";

export default function AboutSummit() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[40px] max-md:py-[32px] max-sm:py-[28px]">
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

      <div className="relative mx-auto max-w-[1170px] px-5 max-md:px-6 max-sm:px-4">
        <div className="relative">
          {/* Grey offset block behind the card */}
          <div className="absolute -right-[20px] bottom-[36px] top-[36px] hidden w-[50%] rounded-[10px] bg-[#dcdce3] lg:block" />

          <div className="relative grid overflow-hidden rounded-[10px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] lg:grid-cols-2">
            {/* Image */}
            <div className="relative min-h-[320px] w-full max-lg:aspect-[16/11] lg:min-h-[540px]">
              <Image
                src={ABOUT_IMAGE}
                alt="Real Estate & Construction Legal Summit 2026"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center bg-white px-[40px] py-[20px] max-lg:px-8 max-sm:px-5 max-sm:py-8">
              <p className="font-archivo text-[27px] font-bold leading-[1.25] text-[#d52f39] max-lg:text-[24px] max-sm:text-[22px]">
                Content. Commerce. Code.
              </p>

              <h2 className="mt-3 font-poppins text-[46px] font-bold leading-[1.1] tracking-[-0.5px] text-[#1a1a1a] max-xl:text-[32px] max-md:text-[28px] max-sm:text-[26px]">
                Right from Laws to Rules.
              </h2>

              <span className="mt-4 block h-[3px] w-[135px] bg-[#C62027]" />

              <p className="mt-5 font-archivo text-[17px] leading-[1.55] text-[#333] max-sm:text-[16px]">
                India’s media and entertainment economy is entering a new
                regulatory era. AI is challenging ownership. Platforms are
                reshaping distribution. Gaming is searching for new models.
                Advertising is under greater scrutiny. And the boundaries
                between television, OTT, social media and the creator economy
                are disappearing.
              </p>
              <p className="mt-5 font-archivo text-[17px] leading-[1.55] text-[#333] max-sm:text-[16px]">
                MAELS 2026 brings together industry leaders, policymakers and
                leading legal minds to confront the questions behind this
                transformation — from broadcasting and content regulation to AI
                and copyright, platform liability, advertising, data and
                monetisation. 4 provocative conversations. 1 rapidly converging
                industry. And a rulebook that is still being written.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 max-sm:justify-center">
                {EVENT_CONFIG.registrationOpen && (
                  <Link href="/#delegate-plans" className={buttonClass}>
                    <span>Register Now</span>
                  </Link>
                )}
                <Link href="/#gallery" className={buttonClass}>
                  <GalleryIcon className="shrink-0 text-white transition-colors duration-300 group-hover:text-[#C62027]" />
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
