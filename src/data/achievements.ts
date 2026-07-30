export type AchievementItem = {
  title: string;
  award: string;
  year: string;
  summary: string;
  impact: string;
  context: string;
  tags: string[];
  imageAlt: string;
  imageCaption: string;
  youtubeEmbedUrl: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

export const achievements: AchievementItem[] = [
  {
    title: "Plastehnik Smart Greenhouse",
    award: "1st Place - Innovation Nation 2022",
    year: "2022",
    summary:
      "Student startup project focused on a smart greenhouse concept designed to automate crop-growing conditions and reduce manual agricultural workload.",
    impact:
      "The team won first place in Bosnia and Herzegovina's Innovation Nation 2022 program and received 9,000 BAM in prize funding.",
    context:
      "This program was one of the best experiences for me personally and our entire team. We learned how to think critically and develop ideas, test/validate them and most importantly how to effectively work in a team. These are things that we were never taught at university. I highly recommend this program to other young people who want to develop and innovative and entrepreneurial mindset",
    tags: [
      "Innovation Nation",
      "Startup pre-accelerator",
      "Smart greenhouse",
      "Automation",
      "Engineering teamwork",
    ],
    imageAlt:
      "Innovation Nation 2022 team photo connected to the Plastehnik smart greenhouse project.",
    imageCaption:
      "Innovation Nation 2022: team presentation and project recognition for the Plastehnik concept.",
    youtubeEmbedUrl: "https://www.youtube.com/embed/tUGztNksIZ8",
    links: [
      {
        label: "Innovation Nation winners",
        href: "https://www.bhfuturesfoundation.org/news/2022/12/17/2022-innovation-nation-winners",
      },
      {
        label: "Project coverage",
        href: "https://studomat.ba/studenti-iz-bih-osmislili-pametni-plastenik-pomogao-bi-poljoprivrednicima-da-budu-konkurentniji-na-trzistu/155269/",
      },
    ],
  },
];
