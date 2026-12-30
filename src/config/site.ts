// Edit this file to change the site's identity and shared text.
export const site = {
  name: "Lakhi Jewellers",
  logo: { image: "/logo/lakhi-jewellers.webp", alt: "Lakhi Jewellers logo" },
  description: "A curated directory of salons and beauty parlours.",
  heroHeading: "A Beautiful Partnership.",
  heroHeadingAccent: "An Exclusive Experience.",
  heroSecondaryHeading: "Bringing Jewellery & Beauty Together.",
  contactEmail: "", // Optional. Add an email to show a contact link in the footer.
  socialLinks: [] as { label: string; url: string }[],
  defaultSort: "asc" as "asc" | "desc",
  listingsPerPage: 10, // Number of salon cards shown before each See more click.
  fonts: {
    serif: 'Georgia, "Times New Roman", serif',
    sans: 'Arial, Helvetica, sans-serif',
  },
  colors: {
    ink: "#17172B",
    muted: "#53566B",
    accent: "#242A85",
    accentDark: "#11145C",
    tint: "#EEF0FA",
    paper: "#FAF8F1",
    surface: "#FFFFFF",
    border: "#DEDCD4",
    borderStrong: "#C8C9D8",
    navy: "#080B35",
    gold: "#D9AD32",
    champagne: "#E8CE83",
    goldText: "#86620C",
    footerText: "#F5F2E8",
    footerMuted: "#C8C9DE",
    artBase: "#E4E7F5",
    artLine: "#737DAE",
    artDeep: "#535F9B",
    artMid: "#B8C0E2",
    artSoft: "#CDD3EC",
    artLight: "#F2F3FA",
    artGold: "#D7BB72",
    artGoldLight: "#EAD9A4",
  },
} as const;

