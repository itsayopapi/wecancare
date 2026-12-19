export const groups = [
  {
    title: "Our services",
    path: "our-services",
    items: [
      "End of life care at home",
      "Disability care agency",
      "Elder care agency",
      "Overnight support",
      "Recovery care",
      "Personal care assistants",
      "Jewish care",
    ],
  },
  {
    title: "Conditions we care for",
    path: "conditions",
    items: [
      "Mental health care",
      "Cancer care",
      "Dementia care",
      "Alzheimer's care",
      "Injury care options",
      "Spinal injury home care",
      "Parkinson's disease home care",
    ],
  },
  {
    title: "Locations",
    path: "locations",
    items: ["London home care locations", "Home care in Finchley"],
  },
  {
    title: "About us",
    path: "about-us",
    items: ["Our story", "Care guide", "FAQs", "Costs", "Request a brochure", "Get Matt on Radio"],
  },
];

export const services = groups[0].items.map((title, i) => ({
  title,
  path: groups[0].path,
  icon: ["sun", "home", "heart", "moon"][i],
  label: ["0" + (i + 1)],
}));

export const btn =
  "inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-[#274c3c] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#173728] focus-visible:ring-2 focus-visible:ring-[#b65b45] focus-visible:ring-offset-4";

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

export const faqs = [
  [
    "How do we get started?",
    "Start with a no-obligation conversation about what matters to you. We can then discuss an assessment, your preferences and a personalised support plan.",
  ],
  [
    "Can care change as our needs change?",
    "Yes. A care plan should be reviewed regularly with you and, where appropriate, your family and healthcare professionals. Tell us when your circumstances change.",
  ],
  [
    "How much does home care cost?",
    "Costs depend on the type of support, visit duration, location and frequency. Ask for an individual written quote before agreeing to a care arrangement.",
  ],
  [
    "Can you support someone living with dementia?",
    "Our proposed dementia support focuses on familiar routines, meaningful activities and a person-centred plan. Discuss specific requirements with the team before arranging care.",
  ],
];

export const photos = {
  home: ["/images/care-at-home.png", "A carer and an older woman sharing a happy moment at home"],
  kitchen: [
    "/images/daily-living.png",
    "An older man and his carer preparing fresh vegetables together",
  ],
  garden: [
    "/images/garden-companionship.png",
    "An older woman enjoying a garden walk with her carer",
  ],
  memories: [
    "/images/shared-memories.png",
    "Looking through family photographs together over a cup of tea",
  ],
  woodland: ["/images/woodland.jpg", "Sunlight falling through a peaceful green woodland"],
  interior: ["/images/home-interior.jpg", "A light-filled, welcoming home interior"],
  flowers: ["/images/flowers.jpg", "Flowers bringing a gentle touch of colour to the day"],
  london: ["/images/london.jpg", "A view across London and its familiar landmarks"],
  planning: ["/images/care-planning.jpg", "Writing down thoughts and plans in a notebook"],
} as const;

export type PhotoKey = keyof typeof photos;

export const pagePhotos: Record<string, PhotoKey> = {
  "our-services": "kitchen",
  conditions: "memories",
  "about-us": "garden",
  "our-story": "kitchen",
  "end-of-life-care-at-home": "flowers",
  "disability-care-agency": "garden",
  "elder-care-agency": "home",
  "overnight-support": "interior",
  "recovery-care": "garden",
  "personal-care-assistants": "kitchen",
  "jewish-care": "memories",
  "mental-health-care": "woodland",
  "cancer-care": "flowers",
  "dementia-care": "memories",
  "alzheimers-care": "home",
  "injury-care-options": "garden",
  "spinal-injury-home-care": "interior",
  "parkinsons-disease-home-care": "kitchen",
  "domiciliary-care": "kitchen",
  "live-in-care": "interior",
  locations: "london",
  "london-home-care-locations": "london",
  "home-care-in-finchley": "garden",
  "care-guide": "planning",
  costs: "planning",
  faqs: "flowers",
  "contact-us": "garden",
  "request-a-brochure": "planning",
  "get-matt-on-radio": "memories",
};

export const details: Record<string, [string, string, string]> = {
  "end-of-life-care-at-home": [
    "End of life care at home",
    "Comfort, dignity and familiar surroundings.",
    "Sensitive support for you and those closest to you, working alongside your healthcare team to respect your wishes at every stage.",
  ],
  "disability-care-agency": [
    "Disability care",
    "Your independence. Your possibilities.",
    "Practical, person-centred assistance that respects your choices and helps you enjoy everyday life in your own way.",
  ],
  "elder-care-agency": [
    "Elderly care",
    "A helping hand for a fuller life.",
    "From a little companionship to daily personal care, explore reassuring support that adapts with you.",
  ],
};
