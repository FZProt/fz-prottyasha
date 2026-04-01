export interface Project {
  title: string
  description: string
  tech: string[]
  category: "research" | "software"
  links: { github?: string; demo?: string; paper?: string }
  year: number
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: "Probabilistic Forecasting of Dengue Fever Outbreaks",
    description:
      "Developed a probabilistic model to predict weekly dengue cases using environmental drivers and spatio-temporal statistical modeling. Built a city-specific weighted ensemble of Negative Binomial GLM and XGBoost models, refined through PCA-based feature reduction.",
    tech: ["Python", "XGBoost", "Scikit-learn", "Pandas", "PCA"],
    category: "research",
    links: {},
    year: 2025,
    featured: true,
  },
  {
    title: "Mars Terrain Segmentation with Deep Learning",
    description:
      "Developed a custom encoder-decoder architecture to segment real Mars terrain into Soil, Bedrock, Sand, and other classes. Optimized using mIoU and data augmentation to handle noisy infrared/grayscale terrain data.",
    tech: ["TensorFlow", "Python", "Numpy", "Pandas"],
    category: "research",
    links: {},
    year: 2024,
    featured: true,
  },
  {
    title: "Gait Recognition Using Skeletal Data",
    description:
      "Building a robust Gait Recognition System using Graph Convolutional Networks (GCN) with context awareness for improved efficiency and accuracy. Implemented Gait Analysis based on skeletal joint data from video streams.",
    tech: ["Python", "OpenCV", "GCN", "Kinect V2"],
    category: "research",
    links: {},
    year: 2021,
  },
  {
    title: "Code Quality Analysis of Open-Source JavaScript Projects",
    description:
      "Analysis of the relation between code quality and aspects like project scale, common pitfalls of novice developers, and language conventions across open-source GitHub repositories.",
    tech: ["JavaScript", "GitHub API", "Python"],
    category: "research",
    links: {},
    year: 2022,
  },
  {
    title: "BuildR — Class Routine Generator",
    description:
      "A web application for generating class schedules that considers custom constraints and clash detection, designed for university departments.",
    tech: ["Angular", "ASP.NET", "PostgreSQL"],
    category: "software",
    links: {},
    year: 2022,
  },
  {
    title: "Blog App",
    description:
      "A mobile blog application for movies where users can share reviews and ratings.",
    tech: ["React Native", "JavaScript", "Firebase"],
    category: "software",
    links: {},
    year: 2021,
  },
  {
    title: "Age of Villagers",
    description:
      "A game application for creating and managing villages with customizable components.",
    tech: ["C#", "ASP.NET", "Visual Studio"],
    category: "software",
    links: {},
    year: 2021,
  },
  {
    title: "Time-tracker",
    description:
      "A time tracking desktop application for employees working from home, built during an internship at Streams Tech Ltd.",
    tech: ["Angular", "ASP.NET"],
    category: "software",
    links: {},
    year: 2021,
  },
]
