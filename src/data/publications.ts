export interface Publication {
  title: string
  authors: string[]
  venue: string
  year: number
  month?: string
  abstract: string
  tags: string[]
  links: { pdf?: string; arxiv?: string; code?: string }
}

export const publications: Publication[] = [
  {
    title:
      "FracAtlas: A Dataset for Fracture Classification, Localization and Segmentation of Musculoskeletal Radiographs",
    authors: ["Abedeen, I.", "Rahman, M. A.", "Prottyasha, F. Z.", "Ahmed, T.", "Chowdhury, T. M.", "Shatabda, S."],
    venue: "Scientific Data, Nature",
    year: 2023,
    month: "August",
    abstract:
      "This paper introduces FracAtlas, a dataset of 4,083 X-Ray images manually annotated for multi-locale bone fracture detection, classification, and segmentation. The dataset is published with COCO, YOLO, and Pascal VOC annotation formats and validated using YOLOv8s and YOLOv8s-seg models, establishing strong baselines for musculoskeletal fracture analysis.",
    tags: ["Computer Vision", "Medical Imaging", "Dataset", "Object Detection"],
    links: {
      pdf: "https://www.nature.com/articles/s41597-023-02432-4",
    },
  },
]
