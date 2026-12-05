/** Amulet (Kavacha) content. Prices are intentionally not listed — by enquiry. */

export const amuletIntro = {
  eyebrow: "Amulets",
  title: "Kavacha — a personal protective amulet",
  lead:
    "Authentic yantras from the Pañcarātra tradition, prepared for you by name and awakened through pūjā.",
};

export const amuletTradition = {
  title: "A protection carried for over 1,500 years",
  paragraphs: [
    "A kavacha (yantra) is a sacred geometric diagram inscribed on paper or copper. The practice was refined by Śrī Rāmānujācārya and has been passed down through the teacher–student line to this day.",
    "After the yantra is consecrated, it is sealed into a small sleeve of gold, silver or copper through a further rite. Worn close to the body, it is said to extend its protective influence to both the subtle and the physical self.",
  ],
  benefits:
    "Kavachas are recommended as support on the spiritual path and through difficult phases of life, and to guard and purify the surroundings of family, relationships and work.",
  lineage:
    "The kavachas follow the Narasiṁha Tāpanī Upaniṣad and the Mantrasāra, and are prepared in the Rāmānuja line.",
};

export const kavachas = [
  {
    name: "Śrī Sudarśana Nṛsiṁha Kavaca",
    kind: "Fire amulet",
    text: "Protects and strengthens your personality, and gently eases blockages in personal life.",
    image: "/images/art/narasimha.webp",
  },
  {
    name: "Śrī Aghora Nṛsiṁha Kavaca",
    kind: "Light amulet",
    text: "Guards against negative influences such as curses or black magic, and steadies your personal energy and sense of security.",
    image: "/images/temple/srirangam-hall.jpg",
  },
  {
    name: "Śrī Nṛsiṁha Mahā Mṛtyuñjaya Kavaca",
    kind: "Health amulet",
    text: "A companion for physical and mental wellbeing — supporting inner centre, peace, balance and joy in living.",
    image: "/images/priest/karpura-aarti.jpg",
  },
];

export const makingSteps = [
  {
    title: "Birth details",
    text: "Your birth place, date and time give your nakṣatra (birth star), gaṇa (nature) and doṣas, which guide how the amulet is prepared.",
  },
  {
    title: "Pūjā ritual",
    text: "On an auspicious day the amulet is awakened in a ritual performed for you, and charged with purifying mantras over several days.",
  },
  {
    title: "Sealing",
    text: "The sleeve is filled with the yantra, tulasī leaves, sandalwood and sacred ash from a homa, then sealed.",
  },
  {
    title: "Dispatch",
    text: "Your personal kavacha is sent to you with guidance on how to put it on and wear it.",
  },
];

export const wearing = [
  "Worn on the neck, upper arm (right for men, left for women) or wrist.",
  "Best put on during the waxing moon, on a Thursday or Friday around midday, or on a date advised for you.",
  "Wear it continuously for at least 40 days; most people keep it as a lasting companion.",
  "It is prepared for one person — please do not pass it to others.",
  "When no longer worn or if damaged, offer it respectfully to a river or lake.",
];

export const sleeves = ["Silver", "Gold", "Copper"] as const;
