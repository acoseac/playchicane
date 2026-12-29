/**
 * One place for the facts the site repeats. Change them here, not in a page —
 * a support address that disagrees with itself across two pages is the bug
 * this file exists to prevent.
 */
export const site = {
  name: "Chicane: Racing Manager",
  shortName: "Chicane",
  url: "https://playchicane.com",
  supportEmail: "support@playchicane.com",
  privacyEmail: "privacy@playchicane.com",
  platform: "iOS 26 or later",
  developer: "Arsenie Coseac",
  /** Last substantive edit to the privacy policy. The app shows the same date
      (Chicane/Help/HelpText.swift). Move both when the text moves. */
  privacyUpdated: "25 December 2026",
  /** The App Store page. Empty until there is one; every button and the
      structured data follow it. */
  appStoreURL: "https://apps.apple.com/app/id6852847709",
} as const;
