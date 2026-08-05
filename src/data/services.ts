import massage from "@/assets/massage.jpg";
import deeptissue from "@/assets/deeptissue.jpg";
import facial from "@/assets/facial.jpg";
import scrub from "@/assets/scrub.jpg";

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "swedish-massage",
    name: "Swedish Massage",
    tagline: "Long, flowing strokes for full-body calm",
    description:
      "Our signature relaxation massage uses gliding effleurage and gentle kneading to soften tension, ease headaches, and quiet a busy mind. Warm cedarwood oil and a personal consultation before every appointment keep the pressure exactly where you want it.",
    duration: "60 / 90 min",
    price: "from $115",
    image: massage,
    includes: ["Warm cedar oil", "Aromatherapy inhalation", "Scalp finish"],
  },
  {
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    tagline: "Focused pressure for stubborn tension",
    description:
      "Slow, deliberate work through the deeper layers of muscle and fascia. Ideal for chronic tightness in the neck, shoulders, and lower back — the aches that stress leaves behind. Your therapist targets specific problem areas and finishes with restorative stretching.",
    duration: "60 / 90 min",
    price: "from $135",
    image: deeptissue,
    includes: ["Trigger point work", "Heated compress", "Assisted stretching"],
  },
  {
    slug: "facials",
    name: "Botanical Facials",
    tagline: "Custom skincare, rooted in plants",
    description:
      "Every facial begins with a skin analysis, then a customized treatment built from botanical clays, enzymes, and cold-pressed oils. Cleanse, exfoliate, extract, mask, and massage — you leave refreshed, hydrated, and visibly glowing.",
    duration: "50 / 75 min",
    price: "from $125",
    image: facial,
    includes: ["Skin consultation", "Enzyme exfoliation", "Lymphatic massage"],
  },
  {
    slug: "body-scrubs",
    name: "Body Scrubs",
    tagline: "Polished, softened, renewed",
    description:
      "A mineral sea-salt and herb polish sweeps away dull skin before a nourishing application of shea and jojoba butter. Circulation-boosting and deeply softening, it pairs beautifully with any massage for a half-day of full restoration.",
    duration: "45 min",
    price: "from $95",
    image: scrub,
    includes: ["Sea salt & herb polish", "Rain shower rinse", "Butter wrap"],
  },
];
