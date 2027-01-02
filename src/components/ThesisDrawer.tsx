import { X } from "lucide-react";

interface ThesisDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ThesisDrawer({ open, onClose }: ThesisDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#1A1916]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="thesis-drawer-title"
        className="relative w-full max-w-[580px] bg-[#FAF7F0] h-full overflow-y-auto border-l border-[#D6CFC2] shadow-2xl px-6 md:px-10 py-8 animate-acrostic-in"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D6CFC2]">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#5C574F] font-medium">
              Science, Psychology &amp; Ad Economics
            </p>
            <h2
              id="thesis-drawer-title"
              className="font-display font-bold text-[28px] leading-[1.15] text-[#1A1916] mt-2"
            >
              The Fourth Pillar of Digital Advertising
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manifesto drawer"
            className="p-2 text-[#5C574F] hover:text-[#1A1916] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-7 font-editorial text-[16px] leading-[1.68] text-[#1A1916]">
          <p className="text-[17.5px] leading-[1.58] text-[#1A1916]">
            In the twenty-first century, Google proved that intent-aligned
            advertising is the greatest engine ever built for funding free
            journalism, independent creators, and universal access to knowledge.
            Acrostic Labs extends that legacy into the generative era—grounded
            in documented cognitive science, visual physics, and brand theory.
          </p>

          {/* The Four Historical Pillars */}
          <div className="divide-y divide-[#D6CFC2] border-y border-[#D6CFC2]">
            <div className="py-3.5">
              <div className="text-[11.5px] uppercase tracking-[0.12em] text-[#5C574F] font-ui font-medium">
                01. Google Search Ads
              </div>
              <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.58]">
                Monetized explicit curiosity—matching a reader&apos;s question
                with useful options at the exact moment of intent.
              </p>
            </div>
            <div className="py-3.5">
              <div className="text-[11.5px] uppercase tracking-[0.12em] text-[#5C574F] font-ui font-medium">
                02. Google AdSense
              </div>
              <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.58]">
                Democratized open web publishing, letting specialist sites and
                local reporters earn revenue without erecting paywalls.
              </p>
            </div>
            <div className="py-3.5">
              <div className="text-[11.5px] uppercase tracking-[0.12em] text-[#5C574F] font-ui font-medium">
                03. Google AdMob
              </div>
              <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.58]">
                Carried the open economic engine into smartphones, funding
                millions of free applications across the globe.
              </p>
            </div>
            <div className="py-3.5 bg-[#F3EFE5]/70 -mx-6 md:-mx-10 px-6 md:px-10">
              <div className="text-[11.5px] uppercase tracking-[0.12em] text-[#0F1E36] font-ui font-semibold">
                04. Acrostic Labs — The Generative Era
              </div>
              <p className="mt-1 text-[15px] text-[#1A1916] leading-[1.58]">
                Zero-click summaries and ad blockers broke legacy banner
                economics. Acrostic Labs weaves a brand word or phrase directly
                into the initial letters of prose—preserving 100% of reporting
                facts while working natively across broadsheets, conversational
                AI, and social networks.
              </p>
            </div>
          </div>

          {/* Cognitive Science & Visual Physics */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-[22px] text-[#1A1916]">
              Why Acrostic Typography Works in the Human Brain
            </h3>

            <div className="space-y-4">
              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  1. Foveal Reading Physics (Defeating Banner Blindness)
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  High-acuity human reading occurs inside the central ~2° of
                  vision (the fovea). Eye-tracking studies on{" "}
                  <em>banner blindness</em> show readers reflexively filter out
                  sidebar boxes and pop-ups sitting outside that axis. Every
                  left-to-right eye saccade returns automatically to the{" "}
                  <strong>left margin anchor</strong>—the exact path where
                  Acrostic letters live.
                </p>
              </div>

              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  2. Gestalt Law of Proximity &amp; Prägnanz (Wertheimer, 1923)
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  The visual cortex groups elements that are close together into
                  a single object before conscious reading even begins. Keeping
                  letters within a word separated by just{" "}
                  <span className="font-telemetry text-[13px] text-[#1A1916]">
                    2px
                  </span>{" "}
                  (with continuous stretched height across wrapped lines) while
                  separating distinct phrase words by{" "}
                  <span className="font-telemetry text-[13px] text-[#1A1916]">
                    12px
                  </span>{" "}
                  enforces a{" "}
                  <span className="font-telemetry text-[13px] text-[#1A1916]">
                    6×
                  </span>{" "}
                  grouping ratio—so phrases like <strong>DREAM</strong> and{" "}
                  <strong>BIG</strong> or <strong>PURE</strong> and{" "}
                  <strong>JOY</strong> snap into instant recognition.
                </p>
              </div>

              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  3. The Von Restorff Effect &amp; Dual-Coding Memory
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  Hedwig von Restorff (1933) showed that a distinct visual
                  element inside homogeneous text is remembered significantly
                  better than uniform surroundings. Paired with Allan
                  Paivio&apos;s <em>Dual-Coding Theory</em>, embedding a styled
                  initial tile (visual code) directly inside meaningful prose
                  (verbal code) activates two parallel memory pathways.
                </p>
              </div>

              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  4. Mnemonic First-Letter Encoding
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  First-letter acrostics are among the oldest verified memory
                  aids in human history—from navigation acronyms to music theory.
                  When an emotional signal spells out vertically along real
                  facts, the story itself becomes a durable mnemonic anchor
                  instead of an annoying interruption.
                </p>
              </div>

              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  5. The Commercial Aircraft Livery Effect
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  Look at the world&apos;s leading commercial aircraft: their
                  fuselages rarely display flashing discounts or crowded sales
                  copy. They paint one clean, authoritative wordmark across a
                  minimal canvas—signaling permanence, trust, and global scale
                  every time millions of eyes pass by. Acrostic Labs brings that
                  same restrained, high-trust branding discipline to digital
                  prose.
                </p>
              </div>

              <div>
                <h4 className="font-ui text-[13.5px] font-semibold text-[#1A1916]">
                  6. The Gmail Inbox Proof: Words Outperform Banners
                </h4>
                <p className="mt-1 text-[15px] text-[#3C3832] leading-[1.6]">
                  <strong>Google Gmail</strong> proved for decades that compact,
                  word-first AdWords placed calmly inside an email inbox drive
                  extraordinary trust, clicks, and revenue—without oversized
                  images or flashing pop-ups competing for attention. Words are
                  worth a thousand photos when there are no distracting banners
                  in the way.
                </p>
              </div>

              <div className="bg-[#F3EFE5]/85 border-l-2 border-[#0F1E36] pl-4 py-3 pr-3 rounded-r-[2px]">
                <h4 className="font-ui text-[13.5px] font-semibold text-[#0F1E36]">
                  7. Sell the Emotion, Not the Commodity
                </h4>
                <p className="mt-1 text-[14.5px] text-[#1A1916] leading-[1.6]">
                  The most beloved Super Bowl commercials rarely shout a spec
                  sheet or ask you to buy a generic item—they sell{" "}
                  <strong>BELIEVE</strong>, <strong>COURAGE</strong>,{" "}
                  <strong>HOPE</strong>, <strong>BELONG</strong>,{" "}
                  <strong>FREEDOM</strong>, and <strong>TOGETHER</strong>. By
                  weaving pure emotional signals straight into news, AI answers,
                  and social feeds, Acrostic Labs turns everyday reading into
                  high-recall, high-trust brand moments that audiences genuinely
                  respect.
                </p>
              </div>
            </div>
          </div>

          {/* Measurable Structural Comparison */}
          <div className="bg-[#F3EFE5] border border-[#D6CFC2] rounded-[3px] p-4 space-y-3">
            <div className="font-ui text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
              Structural Comparison · Key Ratios
            </div>
            <dl className="grid grid-cols-2 gap-3 text-[13px]">
              <div>
                <dt className="text-[#5C574F] font-ui text-[11.5px]">
                  Gestalt Grouping Ratio
                </dt>
                <dd className="font-telemetry text-[15px] font-medium text-[#1A1916] mt-0.5">
                  d_inter / d_intra = 6×
                </dd>
              </div>
              <div>
                <dt className="text-[#5C574F] font-ui text-[11.5px]">
                  Layout Shift (CLS)
                </dt>
                <dd className="font-telemetry text-[15px] font-medium text-[#143D30] mt-0.5">
                  0.00 (inline prose)
                </dd>
              </div>
              <div>
                <dt className="text-[#5C574F] font-ui text-[11.5px]">
                  Third-Party Cookies
                </dt>
                <dd className="font-telemetry text-[15px] font-medium text-[#143D30] mt-0.5">
                  0 (tap-attributed)
                </dd>
              </div>
              <div>
                <dt className="text-[#5C574F] font-ui text-[11.5px]">
                  Fact Retention
                </dt>
                <dd className="font-telemetry text-[15px] font-medium text-[#1A1916] mt-0.5">
                  Dates &amp; times locked
                </dd>
              </div>
            </dl>
            <p className="font-ui text-[12.5px] leading-[1.55] text-[#45413B] pt-1 border-t border-[#D6CFC2]">
              <strong>Why it scales into a major revenue pillar:</strong> Pure
              typography resists script-based ad blockers, never hurts Core Web
              Vitals, scales globally through multi-word phrases rather than
              exhaustible single keywords, and restores publisher revenue
              directly inside AI summaries and social feeds where display
              banners no longer fit.
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-[#D6CFC2] flex items-center justify-between text-[12px] text-[#5C574F]">
          <span>Acrostic Labs Manifesto · 2027</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#1A1916] text-[#FAF7F0] text-[12.5px] font-medium rounded-[3px] hover:bg-[#2E2C27] transition-colors cursor-pointer"
          >
            Return to Live Demo
          </button>
        </div>
      </aside>
    </div>
  );
}
