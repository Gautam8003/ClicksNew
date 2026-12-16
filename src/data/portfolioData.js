const photoUrl = (file) => `${import.meta.env.BASE_URL}photos/${file}`;

export const FEATURED_CATEGORIES = [
  {
    id: "wedding",
    title: "Wedding Photography",
    subtitle: "Sacred rituals, candid emotions, and multi-day family celebrations.",
    image: photoUrl("Wedding.jpg"),
  },
  {
    id: "birthday",
    title: "Birthday Photography",
    subtitle: "Warm family gatherings, milestones, and joyful candid portraits.",
    image: photoUrl("birthday.jpg"),
  },
  {
    id: "puberty",
    title: "Puberty Ceremony Photography",
    subtitle: "Traditional coming-of-age blessings such as Tamil Manjal Neerattu Vizha.",
    image: photoUrl("wedding.png"),
  },
  {
    id: "baby-shower",
    title: "Baby Shower Photography",
    subtitle: "Valaikappu, Seemantham, and Godh Bharai blessings welcoming new life.",
    image: photoUrl("maternity.jpg"),
  },
  {
    id: "other",
    title: "Other Celebrations",
    subtitle: "Engagement, Naming Ceremony, Anniversary, Housewarming, and Family Events.",
    image: photoUrl("travel.jpg"),
  },
];

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "wedding", label: "Wedding" },
  { id: "birthday", label: "Birthday" },
  { id: "puberty", label: "Puberty Ceremony" },
  { id: "baby-shower", label: "Baby Shower" },
  { id: "engagement", label: "Engagement" },
  { id: "naming", label: "Naming Ceremony" },
  { id: "anniversary", label: "Anniversary" },
  { id: "housewarming", label: "Housewarming" },
  { id: "family-events", label: "Family & Traditional" },
];

export const REGIONS = [
  { id: "all", label: "All Regions" },
  { id: "south", label: "South India" },
  { id: "north", label: "North India" },
  { id: "east", label: "East India" },
  { id: "west", label: "West India" },
];

export const PORTFOLIO_PHOTOS = [
  {
    id: 1,
    src: photoUrl("Wedding.jpg"),
    title: "Tamil Muhurtham & Kanjivaram Silk",
    category: "wedding",
    region: "south",
    state: "Tamil Nadu",
    caption: "Sacred wedding vows framed amidst temple garlands and family blessings.",
  },
  {
    id: 2,
    src: photoUrl("wedding.png"),
    title: "Manjal Neerattu Vizha Traditions",
    category: "puberty",
    region: "south",
    state: "Tamil Nadu",
    caption: "Traditional turmeric blessings, floral adornments, and joyful family rituals.",
  },
  {
    id: 3,
    src: photoUrl("maternity.jpg"),
    title: "Kerala Valaikappu Blessings",
    category: "baby-shower",
    region: "south",
    state: "Kerala",
    caption: "Tender moments celebrating motherhood surrounded by elders and loved ones.",
  },
  {
    id: 4,
    src: photoUrl("birthday.jpg"),
    title: "First Birthday Family Celebration",
    category: "birthday",
    region: "south",
    state: "Karnataka",
    caption: "Warm laughter, traditional blessings, and candid childhood memories.",
  },
  {
    id: 5,
    src: photoUrl("birthdays.jpg"),
    title: "Naming Ceremony & Cradle Blessing",
    category: "naming",
    region: "south",
    state: "Telangana",
    caption: "Intimate family prayers and traditional Namakaranam celebrations.",
  },
  {
    id: 6,
    src: photoUrl("Wedding.jpg"),
    title: "Punjabi Anand Karaj & Baraat",
    category: "wedding",
    region: "north",
    state: "Punjab",
    caption: "Vibrant morning prayers, phulkari hues, and spirited family dances.",
  },
  {
    id: 7,
    src: photoUrl("travel.jpg"),
    title: "Rajasthani Heritage Engagement",
    category: "engagement",
    region: "north",
    state: "Rajasthan",
    caption: "Courtyard traditions, folk music, and timeless family portraits.",
  },
  {
    id: 8,
    src: photoUrl("wedding.png"),
    title: "Bengali Shubho Drishti & Sindoor Daan",
    category: "wedding",
    region: "east",
    state: "West Bengal",
    caption: "Expressive rituals, conch shells, and heartfelt emotional exchanges.",
  },
  {
    id: 9,
    src: photoUrl("maternity.jpg"),
    title: "Assamese & Odia Family Gatherings",
    category: "family-events",
    region: "east",
    state: "Assam",
    caption: "Graceful regional attire and shared moments across generations.",
  },
  {
    id: 10,
    src: photoUrl("Wedding.jpg"),
    title: "Gujarati Garba & Maharashtrian Lagn",
    category: "wedding",
    region: "west",
    state: "Maharashtra",
    caption: "Antarpat rituals, mundavalya pearls, and joyous evening festivities.",
  },
  {
    id: 11,
    src: photoUrl("birthday.jpg"),
    title: "Milestone Anniversary Gathering",
    category: "anniversary",
    region: "north",
    state: "Uttar Pradesh",
    caption: "Generations coming together to honor enduring love and family bonds.",
  },
  {
    id: 12,
    src: photoUrl("travel.jpg"),
    title: "Griha Pravesh Housewarming Rituals",
    category: "housewarming",
    region: "west",
    state: "Gujarat",
    caption: "New beginnings blessed with earthen lamps, torans, and close family.",
  },
];

export const CULTURAL_REGIONS = [
  {
    id: "south",
    name: "South India",
    states: [
      {
        state: "Tamil Nadu",
        traditions: "Manjal Neerattu Vizha, Tamil temple & mandapam weddings, Seemantham",
        image: photoUrl("Wedding.jpg"),
      },
      {
        state: "Kerala",
        traditions: "Valaikappu ceremonies, Kasavu saree weddings, Sadya family gatherings",
        image: photoUrl("maternity.jpg"),
      },
      {
        state: "Andhra Pradesh & Telangana",
        traditions: "Telugu Pellikuturu, Jeelakarra Bellam, and Namakaranam celebrations",
        image: photoUrl("wedding.png"),
      },
      {
        state: "Karnataka",
        traditions: "Kannada Dhare Heredu, Kashi Yatre, and heritage family milestones",
        image: photoUrl("birthday.jpg"),
      },
    ],
  },
  {
    id: "north",
    name: "North India",
    states: [
      {
        state: "Punjab",
        traditions: "Anand Karaj, Chooda ceremony, and energetic Sangeet celebrations",
        image: photoUrl("Wedding.jpg"),
      },
      {
        state: "Rajasthan",
        traditions: "Royal courtyard weddings, Haldi rituals, and vibrant traditional attire",
        image: photoUrl("travel.jpg"),
      },
      {
        state: "Uttar Pradesh & Himachal Pradesh",
        traditions: "Intimate Pahadi customs, Jaimala moments, and family anniversaries",
        image: photoUrl("birthdays.jpg"),
      },
    ],
  },
  {
    id: "east",
    name: "East India",
    states: [
      {
        state: "West Bengal",
        traditions: "Shubho Drishti, Saat Paak, and Sindoor Daan ceremonies",
        image: photoUrl("wedding.png"),
      },
      {
        state: "Assam & Odisha",
        traditions: "Biya traditions, silk weaves, and sacred regional family rituals",
        image: photoUrl("maternity.jpg"),
      },
    ],
  },
  {
    id: "west",
    name: "West India",
    states: [
      {
        state: "Gujarat",
        traditions: "Garba nights, Pithi ceremonies, and Griha Pravesh celebrations",
        image: photoUrl("travel.jpg"),
      },
      {
        state: "Maharashtra",
        traditions: "Antarpat, Mangalashtak, and traditional Maharashtrian family events",
        image: photoUrl("Wedding.jpg"),
      },
    ],
  },
];

export const EMOTIONAL_STORIES = [
  {
    id: "story-1",
    title: "Quiet Blessings Before the Vows",
    occasion: "Family & Wedding Rituals",
    caption:
      "A parent's silent tear, an elder's blessing, and the warmth of generations gathered in one room.",
    image: photoUrl("Wedding.jpg"),
  },
  {
    id: "story-2",
    title: "Celebrations of Becoming & New Life",
    occasion: "Baby Showers & Naming Ceremonies",
    caption:
      "Honoring gentle traditions from Valaikappu to first cradle songs with patience and care.",
    image: photoUrl("maternity.jpg"),
  },
  {
    id: "story-3",
    title: "Joy That Lives in Shared Laughter",
    occasion: "Birthdays & Family Milestones",
    caption:
      "Unscripted smiles between cousins, grandparents, and children that families revisit for decades.",
    image: photoUrl("birthday.jpg"),
  },
];
