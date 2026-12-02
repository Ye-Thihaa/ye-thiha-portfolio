import { getIntroTiming } from "../src/lib/portfolio-intro";

/** Embed the same timings before paint without a request for another script. */
export function injectIntroTiming(html: string, speed?: number) {
  return html.replace("__PORTFOLIO_INTRO_TIMING__", JSON.stringify(getIntroTiming(speed)));
}
