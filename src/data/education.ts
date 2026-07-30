export type EducationItem = {
  institution: string;
  degree: string;
  field: string;
  dates: string;
  status: string;
  notes: string[];
};

export const education: EducationItem[] = [
  {
    institution: "University of Tuzla, Faculty of Electrical Engineering",
    degree: "Bachelor of Electrical Engineering",
    field: "Telecommunications",
    dates: "Completed in 2026",
    status: "Completed",
    notes: [
      "Built a formal engineering foundation in telecommunications, systems thinking, and signal-oriented technical work.",
      "Supports the broader profile on the site by connecting software engineering with communications and hardware-adjacent problem solving.",
    ],
  },
  {
    institution: "EMIMEP - European Master for Industry in Microwave Electronics and Photonics",
    degree: "International Master's program",
    field: "Microwave electronics and photonics",
    dates: "2026 - 2028",
    status: "Ongoing",
    notes: [
      "Included here as a possible next-step academic direction in microwave electronics and photonics."
    ],
  },
];
