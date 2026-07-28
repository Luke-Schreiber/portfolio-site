export type CompanyData = {
  id: string
  name: string
  roles: {
    title: string
    period: string
    description: string[]
  }[]
}

export const companies: CompanyData[] = [
  {
    id: "sci",
    name: "Scientific Computing and Imaging Institute",
    roles: [
      {
        title: "Software Developer",
        period: "Feb 2025 - Present • Salt Lake City, UT",
        description: [
          "Hired to continue full-stack development of cancer cell visualization software for Huntsman Cancer Institute",
          "Designing impactful typescript components researchers rely on to analyze and preprocess patient cell data",
          "This visualization research won Best Paper Award at IEEE Vis 2024 - Top 5 from 557 Papers",
        ],
      },
      {
        title: "Software Development Internship",
        period: "May 2024 - Jan 2025 • Salt Lake City, UT",
        description: [
          "Developing a cutting-edge cancer cell visualization software actively used by Huntsman Cancer Institute",
          "Implemented scalable cross-filtering tool enabling researchers to filter on millions of cell data points",
          "Chosen from highly competitive pool of 60+ applicants nationwide",
        ],
      },
    ],
  },
  {
    id: "uit",
    name: "UIT Digital Learning Technologies",
    roles: [
      {
        title: "Audio Visual Technician",
        period: "Mar 2023 - May 2024 • Salt Lake City, UT",
        description: ["Guided hundreds of staff with on-call IT support, AV setup, troubleshooting and repairs"],
      },
    ],
  },
]

