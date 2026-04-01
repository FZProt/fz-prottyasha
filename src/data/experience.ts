export interface TimelineEntry {
  type: "education" | "work" | "teaching" | "research"
  role: string
  institution: string
  period: string
  location: string
  bullets: string[]
  gpa?: string
}

export const experience: TimelineEntry[] = [
  {
    type: "work",
    role: "Lecturer, CSE",
    institution: "Southeast University",
    period: "Jul 2022 – Present",
    location: "Dhaka, Bangladesh",
    bullets: [
      "Courses taught: Web Development, Structured Programming, Data Structures, Operating Systems, and their respective labs.",
      "Supervising research teams.",
      "Advising and counselling students.",
      "Developing course curriculum and materials.",
    ],
  },
  {
    type: "work",
    role: "Software Engineer Intern",
    institution: "Streams Tech Ltd",
    period: "Mar 2021 – Jun 2021",
    location: "Dhaka, Bangladesh",
    bullets: [
      "Developed an in-house time-tracking system using Angular and .NET, improving internal project management.",
      "Debugged and optimized legacy modules for an international client project, reducing load times.",
    ],
  },
  {
    type: "education",
    role: "BSc. in Software Engineering",
    institution: "Islamic University of Technology",
    period: "2018 – 2022",
    location: "Dhaka, Bangladesh",
    bullets: [
      "CGPA: 3.76 / 4.00",
      "First class with honors",
    ],
    gpa: "3.76 / 4.00",
  },
]

export const awards = [
  {
    title: "Government Scholarship — General Category",
    issuer: "Education Board, Bangladesh",
    year: 2017,
    description: "Awarded for performance in the Higher Secondary School Certificate (HSC) examination.",
  },
  {
    title: "Government Scholarship — Talent Pool Category",
    issuer: "Education Board, Bangladesh",
    year: 2009,
    description: "Awarded for performance in the Primary School Certificate examination (5th grade).",
  },
]

export const skills = {
  "Programming Languages": ["Python", "JavaScript/TypeScript", "C", "C#", "Java", "PHP", "PL/SQL", "C++"],
  "ML / Data Science": ["PyTorch", "TensorFlow", "Scikit-learn", "Numpy", "Pandas", "Matplotlib", "Jupyter"],
  "Web & Mobile": ["React Native", "Angular", "Node.js", "ASP.NET / .NET Core", "HTML/CSS"],
  "Databases": ["PostgreSQL", "MySQL", "Oracle", "Firebase", "CloudFirestore"],
  "Tools": ["Git", "Figma", "LaTeX", "Postman", "Google Colab", "VS Code", "Docker"],
}
