import hasmukh from "@/assets/alumni-hasmukh-adhia.jpg";
import pranav from "@/assets/alumni/pranav.jpg";
import shriloy from "@/assets/alumni/shriloy-mohanty.jpg";
import reshma from "@/assets/alumni/reshma.jpg";
import nishita from "@/assets/alumni/nishita.jpg";
import pranab from "@/assets/alumni/pranab.jpg";
import bhavit from "@/assets/alumni/bhavit.jpg";
import aniruddha from "@/assets/alumni/aniruddha.jpg";
import goutham from "@/assets/alumni/goutham.jpg";

export type Alumnus = {
  id: string;
  name: string;
  degrees: string;
  role: string;
  field: string;
  image: string;
  achievement: string;
  /** Shown in the large card above the grid. */
  featured?: boolean;
};

export const alumni: Alumnus[] = [
  {
    id: "hasmukh-adhia",
    name: "Hasmukh Adhia",
    degrees: "PhD",
    role: "Former Finance Secretary, Government of India",
    field: "Public Administration",
    image: hasmukh,
    achievement:
      "PhD from S-VYASA. Served as Finance Secretary of India and played a pivotal role in landmark economic reforms including GST implementation.",
    featured: true,
  },
  // Alumni and photos from svyasa.edu.in/alumni-members.php
  {
    id: "pranav-khawale",
    name: "Dr Pranav Khawale",
    degrees: "BNYS",
    role: "Assistant Professor, National Institute of Naturopathy, Ministry of AYUSH, Pune",
    field: "Naturopathy & Yoga",
    image: pranav,
    achievement:
      "S-VYASA graduate (BNYS). Now teaching at the National Institute of Naturopathy, Ministry of AYUSH, Pune, Maharashtra.",
  },
  {
    id: "shriloy-mohanty",
    name: "Dr Shriloy Mohanty",
    degrees: "BNYS, PhD",
    role: "Senior Medical Officer & Public Relation Officer, Dept of AYUSH, AIIMS Rishikesh",
    field: "Integrative Medicine",
    image: shriloy,
    achievement:
      "S-VYASA graduate (BNYS, PhD). Now Senior Medical Officer and Public Relation Officer in the Department of AYUSH at AIIMS Rishikesh.",
  },
  {
    id: "reshma",
    name: "Dr Reshma",
    degrees: "BNYS, M.Sc. Yoga, PhD scholar",
    role: "Assistant Professor, National Institute of Naturopathy, Ministry of AYUSH, Pune",
    field: "Naturopathy & Yoga",
    image: reshma,
    achievement:
      "S-VYASA graduate (BNYS, M.Sc. Yoga) and PhD scholar. Now Assistant Professor at the National Institute of Naturopathy, Ministry of AYUSH, Pune.",
  },
  {
    id: "nishita-jasti",
    name: "Dr Nishita Jasti",
    degrees: "BNYS, M.Sc. Yoga, PhD scholar",
    role: "Research Associate, Department of Integrative Medicine, NIMHANS, Bengaluru",
    field: "Integrative Medicine Research",
    image: nishita,
    achievement:
      "S-VYASA graduate (BNYS, M.Sc. Yoga) and PhD scholar. Now a Research Associate in the Department of Integrative Medicine at NIMHANS, Bengaluru.",
  },
  {
    id: "pranab-das",
    name: "Dr Pranab Das",
    degrees: "BNYS, M.Sc. Yoga",
    role: "Medical Officer, Dept of AYUSH, AIIMS Bathinda",
    field: "Clinical AYUSH",
    image: pranab,
    achievement: "S-VYASA graduate (BNYS, M.Sc. Yoga). Now Medical Officer in the Department of AYUSH at AIIMS Bathinda.",
  },
  {
    id: "bhavit-bansal",
    name: "Dr Bhavit Bansal",
    degrees: "BNYS",
    role: "Senior Research Fellow, Central Council for Research in Yoga & Naturopathy, New Delhi",
    field: "Yoga Research",
    image: bhavit,
    achievement:
      "S-VYASA graduate (BNYS). Now a Senior Research Fellow at the Central Council for Research in Yoga & Naturopathy, New Delhi.",
  },
  {
    id: "aniruddha-arya",
    name: "Dr Aniruddha Arya",
    degrees: "BNYS, M.Sc. Musculoskeletal Sport Science (UK)",
    role: "PhD Scholar, Sri Ramachandra Centre for Sports Science, SRIHER",
    field: "Sports Science",
    image: aniruddha,
    achievement:
      "S-VYASA graduate (BNYS), with an M.Sc. in Musculoskeletal Sport Science (UK). Now a PhD scholar at the Sri Ramachandra Centre for Sports Science.",
  },
  {
    id: "s-goutham",
    name: "Dr S Goutham",
    degrees: "BNYS, M.Sc. Yoga Therapy",
    role: "PhD Scholar in Integrative Medicine, NIMHANS, Bengaluru",
    field: "Integrative Medicine",
    image: goutham,
    achievement:
      "S-VYASA graduate (BNYS, M.Sc. Yoga Therapy). Now pursuing a PhD in Integrative Medicine at NIMHANS, Bengaluru.",
  },
];
