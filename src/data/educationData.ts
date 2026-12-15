import type { EducationItem } from '../types/index.js';

export const currentEducation = {
  degree: "Master’s in Computer Engineering",
  institution: "Beykoz University",
  institutionUrl: "https://www.beykoz.edu.tr/",
  location: "Istanbul, Turkey",
  period: "February 2026 – Present",
  programUrl: "https://www.beykoz.edu.tr/icerik/3047-computer-engineering-withwithout-thesis",
} satisfies EducationItem;

export const educationItems: EducationItem[] = [
  currentEducation,
  {
    degree: "BS in Computer Science",
    institution: "University of Malakand",
    institutionUrl: "https://www.uom.edu.pk/",
    location: "Chakdara, Lower Dir, Pakistan",
    period: "October 2020 – July 2024",
    description: "CGPA 3.38/4.00. Completed a supervised undergraduate thesis.",
  },
  {
    degree: "FSc Pre-Medical",
    institution: "Government Degree College, Mingora",
    institutionUrl: "https://www.facebook.com/gdcmingoraswatofficial/",
    location: "Mingora, Swat, Pakistan",
    period: "August 2017 – June 2018",
  },
  {
    degree: "Matriculation",
    institution: "Khpal Kor Model School & College",
    institutionUrl: "https://khpalkor.org/",
    location: "Mingora, Swat, Pakistan",
    period: "January 2015 – March 2016",
  },
];
