/**
 * Research faculty of Anvesana Research Labs, as listed on the official S-VYASA page
 * (https://www.svyasa.edu.in/research-faculty.php). Photos are local copies in
 * src/assets/research-faculty, cropped square for round frames.
 */
const photos = import.meta.glob<string>("/src/assets/research-faculty/*.webp", { eager: true, import: "default" });
const photo = (id: string) => photos[`/src/assets/research-faculty/${id}.webp`];

export type ResearchFacultySection = "leadership" | "staff" | "project";

/** A block of profile text: a paragraph or one bullet point. */
export interface ProfileBlock {
  kind: "p" | "li";
  text: string;
}

export interface ResearchFacultyMember {
  id: string;
  section: ResearchFacultySection;
  name: string;
  designation: string;
  photo: string;
  qualifications: string[];
  bio?: string;
  /** Achievements, Area of Expertise, Research, Publications… in the official order. */
  sections: { title: string; blocks: ProfileBlock[] }[];
}

export const researchFacultySections: { id: ResearchFacultySection; label: string; title: string }[] = [
  { id: "leadership", label: "Section 01", title: "Academic Leadership Board" },
  { id: "staff", label: "Section 02", title: "Faculty and Staff" },
  { id: "project", label: "Section 03", title: "Project Staff" },
];

const people: Omit<ResearchFacultyMember, "photo">[] = [
  {
    "id": "h-r-nagendra",
    "section": "leadership",
    "name": "Dr. H R Nagendra",
    "designation": "President, S-VYASA Society",
    "qualifications": [
      "ME, PhD (Mech. Eng)"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "p",
            "text": "Dr HR Nagendra holds PhD in Mechanical Engineering from IISc, Bangalore. After receiving his doctorate in 1968, he served as faculty of IISc in Department of Mechanical Engineering. Then, he went to Canada as Post Doctoral Research Fellow in the University of British Columbia, Canada in 1970. From there, he moved to NASA Marshall Space Flight Centre, USA as Post-Doctoral Research Associate in 1971 and moved to Engineering Science Laboratory, Harvard University, USA as a Consultant in 1972. He served as Visiting Staff at Imperial College of Science and Technology, London later. In 1975, he joined Vivekananda Kendra, a service mission as a whole-time worker. Director of Training Centre, Vivekanandapuram, Kanyakumari. Between 1975 and 1993, he served as the All India Secretary, Yoga Shiksha Vibhag, Vivekanand Kendra, Kanyakumari. He is the founder and President of Vivekananda Yoga Anusandhana Samsthana, Bengaluru."
          },
          {
            "kind": "p",
            "text": "As the Chancellor of Swami Vivekananda Yoga Anusandhana Samsthana, a Yoga University in Bengaluru, he guided the institution from 2013 to 2025. Presently, he is serving as the President of the S-VYASA society. He is also Chairman of Task force of AYUSH, Govt, of India, New Delhi. He has published 30 Research Papers in Engineering and more than 200 research papers on Yoga. He has authored and co-authored 40 books on Yoga. He has received several awards for his life time achievement in the field of yoga including Padma Shri award by Govt. of India in 2016."
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Mechanical Engineering"
          }
        ]
      }
    ]
  },
  {
    "id": "r-nagarathna",
    "section": "leadership",
    "name": "Dr R Nagarathna",
    "designation": "Director & Chief consultant, Arogyadhama",
    "qualifications": [
      "MBBS, MD, FRCP"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Scientific and Industrial Research Organization (SIRO), as certified by the Department of Scientific and Industrial Research, Ministry of Science and Technology, Govt. of India, New Delhi (No. 14/43/1988-TU-V). – 1988"
          },
          {
            "kind": "li",
            "text": "“Deemed to be University”, as declared by the Ministry of Human Resource Development, Government of India, New Delhi, through the University Grants Commission (No. F. 9-45/ 2001. U.3)."
          },
          {
            "kind": "li",
            "text": "“DST-FIST” sponsored department i.e., Dept. of Science and Technology, Govt. of India."
          },
          {
            "kind": "li",
            "text": "“Centre of Excellence” recognized by the Department of AYUSH, Ministry of Health and Family Welfare, Govt. of India, New Delhi."
          },
          {
            "kind": "li",
            "text": "“Centre for Advanced Research in Yoga and Neurophysiology” (ICMR CAR Y&N) recognized by the Indian Council of Medical Research, New Delhi for the period 2007 – 2012."
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "field of yoga by Indian Systems of Medicine and homoeopathy (ISM & H)"
          }
        ]
      }
    ]
  },
  {
    "id": "manjunatha-nandi-krishnamurthy",
    "section": "leadership",
    "name": "Dr. Manjunatha Nandi Krishnamurthy",
    "designation": "Vice-Chancellor, S-VYASA",
    "qualifications": [
      "B.N.Y.S., Ph.D., D.Sc."
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "In recognition of his significant contributions to Yoga research, he has been awarded an honorary Doctor of Science (D.Sc.) degree by S-VYASA University."
          },
          {
            "kind": "li",
            "text": "Has delivered lectures on evidence-based Yoga therapy and conducted workshops on traditional and integrative medicine at leading institutions worldwide, including Harvard Medical School (USA), Monash University (Australia), the Royal College of Medicine (London), Shanghai University of Sports (China), and Pharma University (Italy)."
          },
          {
            "kind": "li",
            "text": "He is actively involved in various national and international committees, such as the Scientific Advisory Committee of the Department of Science and Technology, the Research Advisory Committee for the Integrative Medicine Initiative of NITI Aayog, and the Core Committee for Yoga Accreditation in Higher Education under NAAC, Government of India."
          },
          {
            "kind": "li",
            "text": "He is also a member of the Steering Committee for Yoga Programs and Accreditation at Yunnan Minzu University in China and an expert committee member for the development of Yoga training benchmarks at the World Health Organization (WHO), Switzerland."
          },
          {
            "kind": "li",
            "text": "Dr. Manjunath is the Vice President of Vivekananda Yoga University in California, USA, and the Asian Yoga Therapy Association in Singapore."
          },
          {
            "kind": "li",
            "text": "He is the Founding Director of Vivekananda Health Global, a global chain of integrative medicine clinics and hospitals."
          },
          {
            "kind": "li",
            "text": "prestigious awards such as the Bharat Gaurav Award at the House of Commons, British Parliament, London; the IASTAM Yoga Forum Munich Patanjali Award; and the Indigenous Knowledge and Peace Education Award by The World Peace Congress at India International Centre, New Delhi."
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Yoga research"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "p",
            "text": "Dr. Manjunatha has published more than 100 research papers in international journals indexed in major bibliographic databases. His primary research interests include"
          },
          {
            "kind": "li",
            "text": "the psychophysiology of Yoga."
          },
          {
            "kind": "li",
            "text": "neural correlates of meditation, aging, and rehabilitation."
          },
          {
            "kind": "p",
            "text": "He has guided numerous Ph.D., M.D., and M.Sc. students and serves as the Editor of the International Journal of Yoga (IJOY) and as a reviewer for several international journals."
          }
        ]
      }
    ]
  },
  {
    "id": "ramesh-m-n",
    "section": "leadership",
    "name": "Dr. Ramesh M N",
    "designation": "Director, Anvesana Research Labs",
    "qualifications": [
      "MSc, PhD (Biochemistry) from School of Engineering and Science, Jacobs University, Bremen, Germany."
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Max Plack Fellowhship, 2002."
          },
          {
            "kind": "li",
            "text": "UGC Research Award, 2016"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "MOLECULAR BIOLOGY:"
          },
          {
            "kind": "p",
            "text": "Microarray hybridization and data analysis, DNA Foot-printing (DNase and potassium permanganate), in vitro transcription assays & primer extension, Southern and Northern blotting, High resolution chloroquine gels for DNA topology, RT-PCR, Transformation and transfection, Primer design, Cloning and other commonly used molecular biology techniques"
          },
          {
            "kind": "p",
            "text": "PROTEOMICS:"
          },
          {
            "kind": "p",
            "text": "Protein purification using affinity, ion exchange and gel filtration chromatography, Protein crystallization, Biomolecular interaction using Fluorescence polarization, Biacore and Isothermal titration calorimetry (ITC), SDS-PAGE, Native PAGE, Isoelectric focusing and 2D electrophoresis, Western blot, ELISA"
          },
          {
            "kind": "p",
            "text": "ENZYMOLOGY:"
          },
          {
            "kind": "p",
            "text": "Enzyme reconstitution, Fluorescent enzyme assays using micro-titer plate and stopped flow apparatus, Kinetic analysis for determining catalytic efficiency (Kcat/Km), Dissociation constant (Kd), Kobs and other kinetic parameters."
          },
          {
            "kind": "p",
            "text": "CULTURE AND OTHER TECHNIQUES:"
          },
          {
            "kind": "p",
            "text": "Bacterial culture, Drosophila S2 cell culture & Plant tissue culture, Fly genetics, UV fluorescent microscope, IR and Atomic emission spectroscopy"
          },
          {
            "kind": "p",
            "text": "SOFTWARE:"
          },
          {
            "kind": "p",
            "text": "Microarray image & data analysis software - Genespring, TM4, ANOVA (Jackson’s lab), Cluster & SCANALYZE (Eisen lab), SAM (significance analysis of microarrays) and several other online tools, Database (Microsoft Access), Software for enzyme kinetics like DELA, PRISM & KGraph, Software for primer design, plasmid construction & manipulation and sequence alignment and analysis software."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Establishment of a Comprehensive Platform for Sustained Delivery of Yoga Therapy for Sickle Cell Anemia in Rural and Remote Tribal Pocket in India, T Neeraja, RN Mavathur, HA Shukla, M Gharote, International Journal of Yoga 17 (3), 182-194, 2024"
          },
          {
            "kind": "li",
            "text": "Yoga Module Development and Validation for Sickle Cell Disease. SZH Zaidi, MV Mithila, RN Mavathur, R Nagarathna, A Thulasi, International Journal of Yoga 16 (3), 219-225, 2023"
          },
          {
            "kind": "li",
            "text": "Effect of yoga on reducing glycaemic variability in individuals with type 2 diabetes: a randomised controlled trial. V Vijayakumar, R Mavathur, S Kannan, M Sharma, N Raguram, Diabetes & Metabolism, 101457-101457, 2023"
          },
          {
            "kind": "li",
            "text": "Effect of yoga on reducing glycemic variability in individuals with type 2 diabetes: A randomised controlled trial. V Vijayakumar, R Mavathur, N Raguram, R Harish, RM Anjana, V Mohan. DIABETIC MEDICINE 39, 2022"
          },
          {
            "kind": "li",
            "text": "Role of yoga and its plausible mechanism in the mitigation of DNA damage in type-2 diabetes: A randomized clinical trial. RG Nair, MM Vasudev, R Mavathur. Annals of Behavioral Medicine 56 (3), 235-244, 2022"
          },
          {
            "kind": "li",
            "text": "Effect of yoga on plasma glucose, lipid profile, blood pressure and insulin requirement in a patient with type 1 diabetes mellitus. J Kurian, V Vijayakumar, A Mooventhan, R Mavathur. Journal of Complementary and Integrative Medicine 18 (3), 649-651, 2021"
          },
          {
            "kind": "li",
            "text": "Study protocol for yoga-based lifestyle intervention for healthy ageing phenotype in the older adults (yHAP): a two-armed, waitlist randomised controlled trial with multiple. V Majumdar, A Snigdha, NK Manjunath, R Nagarathna, R Mavathur, BMJ open 11 (9), e051209, 2021"
          },
          {
            "kind": "li",
            "text": "Does yoga reduce the risk of conversion from prediabetes to diabetes by improving acute phase insulin release? An Observation from an RCT. R Nagarathna Sr, J Kurian, V Vijayakumar, HR Nagendra. Diabetes 70 (Supplement_1), 1160-P, 2021"
          },
          {
            "kind": "li",
            "text": "Designing and validation of a yoga-based module for obesity with metabolic comorbidities MP Chobe, RM Nanjundaiah, S Chobe. Journal of Complementary and Integrative Medicine 18 (1), 159-163, 2021"
          },
          {
            "kind": "li",
            "text": "Potential role of yoga in management of the ominous octet: Adding a new facet to type 2 diabetes management and prevention. V Vijayakumar, R Mavathur, N Raguram, H Ranjani, RM Anjana, V Mohan. Journal of Diabetology 12 (1), 10-1, 2021"
          },
          {
            "kind": "li",
            "text": "Designing and validation of a yoga-based module for obesity with metabolic comorbidities. MP Chobe, RM Nanjundaiah, S Chobe. Journal of complementary & integrative medicine 18 (1), 159-163, 2020"
          },
          {
            "kind": "li",
            "text": "Design and validation of Integrated Yoga Therapy module for Antarctic expeditioners R Balakrishnan, RM Nanjundaiah, M Nirwan, MK Sharma, L Ganju. Journal of Ayurveda and integrative medicine 11 (2), 97-100, 2020"
          },
          {
            "kind": "li",
            "text": "Lang B, Blot N, Bouffartigues E, Buckle M, Geertz M, Gualerzi CO, Mavathur R, Muskhelishvili G, Pon CL, Rimsky S, Stella S, Babu MM, Travers A. (2007) High-affinity DNA binding sites for H-NS provide a molecular basis for selective silencing within proteobacterial genomes. Nucleic Acids Res.; 35(18): 6330-7."
          },
          {
            "kind": "li",
            "text": "Chandrashekara S, Jayashree K, Veeranna HB, Vadiraj HS, Ramesh MN, Shobha A, Sarvanan Y, Vikram YK (2007) Effects of anxiety on TNF-alpha levels during psychological stress. J Psychosom Res. Jul;63(1):65-9."
          },
          {
            "kind": "li",
            "text": "Blot N, Mavathur R, Geertz M, Travers A, Muskhelishvili G. (2006) Homeostatic regulation of supercoiling sensitivity coordinates transcription of the bacterial genome. EMBO Rep. Jul;7(7):710-5."
          },
          {
            "kind": "li",
            "text": "Auner H, Buckle M, Deufel A, Kutateladze T, Lazarus L, Mavathur R, Muskhelishvili G, Pemberton I, Schneider R, Travers A. (2003) Mechanism of transcriptional activation by FIS: role of core promoter structure and DNA topology. J Mol Biol. Aug 8;331(2):331-44."
          }
        ]
      }
    ]
  },
  {
    "id": "vijaya-majumdar",
    "section": "staff",
    "name": "Dr Vijaya Majumdar",
    "designation": "Prof. HOD, Molecular Bioscience and Geroscience Lab, ANVESANA Lab",
    "qualifications": [
      "MSc, PhD (Neurochemistry)"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "DBT-BioCare Women Scientist-2013"
          },
          {
            "kind": "li",
            "text": "FENS-IBRO/PERC travel grant to participate to the FENS Forum 2016 in Copenhagen (2-6 July 2016) and present the poster entitled: Neuroprotective potential of Klotho against Serum Glucose Deprivation in PC12 cells."
          },
          {
            "kind": "li",
            "text": "MSc Gold Medal -2003, School of biotechnology Banaras Hindu University"
          },
          {
            "kind": "li",
            "text": "Qualified Graduate Aptitude Test in Engineering in year 2003 with percentile score of 99.3 and 24th All over India rank."
          },
          {
            "kind": "li",
            "text": "Qualified CSIR (Council of Scientific and Industrial Research, India)- National Eligibility Test for Junior Research Fellowship in the year 2003."
          },
          {
            "kind": "li",
            "text": "Qualified CSIR Junior research fellowship in June 2003 in Life Sciences."
          },
          {
            "kind": "li",
            "text": "Coauthored the American Diabetes Association’s Vivian Fonseca and Nagendran Family Diabetes Research Awarded abstract entitled, “Diabetes through Yoga-Based Lifestyle–A Pan India Randomized Controlled Trial.”"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Over the years of her research experience in NIMHANS, she has developed a deep understanding of basic and clinical neuroscience research aspects. Dr. Majumdar has attained expertise as a researcher in molecular biology, gene expression studies, and mammalian cell culture techniques. She has contributed significantly to the dissection of genetic aetiology of the most prevalent cardiovascular diseases and risk factors like Type 2 diabetes, metabolic syndrome and ischemic stroke in the South Indian population. As a project investigator, she has received several grants from the government of India under various schemes, like DBT-Bio CARE, DST SATYAM, and DST-CSRI. Dr. Majumdar’s research has been published in numerous international journals of merit, including publications."
          },
          {
            "kind": "p",
            "text": "Dr. Majumdar has presented her work at international levels orally as well. She has been a reviewer for several prestigious publishing groups, like Nature, BMJ, BMC, Taylor and Francis, and Sage. She is also the guest associate and review editor for the Frontiers group of publications. Dr Majumdar’s primary research interest lies in establishing the role of Yoga in the human system’s biology concerning the process of ageing. Dr. Majumdar is interested in research in clinical geroscience; she has been working on “Healthy Aging” and biological ageing”. In an ongoing project funded by DST-SATYAM (DST/SATYAM/2020/310), her lab is exploring the effectiveness of yoga for biological age phenotypes using an array of ageing hallmarks. The outcomes of her research lab have been published in ageing-related journals including, BMC Geriatrics, and Geroscience. Dr. Majumdar is also working on genetic associations entailing cognitive sub phenotypes in schizophrenia, and has recently completed a project on the genetic association between Klotho and cognitive phenotypes in schizophrenia."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Snigdha A, Majumdar V, Manjunath NK, Jose A. Yoga-based lifestyle intervention for healthy ageing in older adults: a two-armed, waitlist randomized controlled trial with multiple primary outcomes. Geroscience. 2024;46(6):6039-6054. doi:10.1007/s11357-024-01149-5"
          },
          {
            "kind": "li",
            "text": "Majumdar V, Snigdha A, Manjunath NK, et al. Study protocol for yoga-based lifestyle intervention for healthy ageing phenotype in the older adults (yHAP): a two-armed, waitlist randomised controlled trial with multiple primary outcomes. BMJ Open. 2021;11(9):e051209. Published 2021 Sep 16. doi:10.1136/bmjopen-2021-051209"
          },
          {
            "kind": "li",
            "text": "Majumdar V, Manjunath NK, Snigdha A, Chakraborty P, Majumdar R. Study protocol on effectiveness of yoga practice on composite biomarker age predictors (yBioAge) in an elderly Indian cohort- two-armed open label randomized controlled trial. BMC Geriatr. 2023;23(1):864. Published 2023 Dec 15. doi:10.1186/s12877-023-04517-6"
          },
          {
            "kind": "li",
            "text": "Some P, Majumdar V, N. K. M, Shetty K, Snigdha A. A Longitudinal Two-Armed Randomized Controlled Trial Protocol to Evaluate the Efficacy of Yoga on Progression of Disease in Early Parkinson’s Disease. Ann Neurosci. Published online November 7, 2023:09727531231198298. doi:10.1177/09727531231198298"
          },
          {
            "kind": "li",
            "text": "Singh M, Majumdar V. Design and Rationale of a Two-Armed Randomized Controlled Trial on Yoga/Brisk Walking-Based Lifestyle Modification on Dementia Risk Reduction, and Influence of ApoE Genotypes on the Intervention. JAR Life. 2024;13:33-42. Published 2024 May 15. doi:10.14283/jarlife.2024.5"
          },
          {
            "kind": "li",
            "text": "Ramaprasad S, Manjunath Sharma NK, Majumdar V. Protocol for single case experimental design for yoga and sleep quality and inflammation: A two-hit model of sleep intervention. Contemp Clin Trials Commun. 2022;30:101028. Published 2022 Oct 31. doi:10.1016/j.conctc.2022.101028. IF 1.4"
          },
          {
            "kind": "li",
            "text": "Maity K, Lal P, Jyoti S, et al. Humanistic and Holistic Strategies for Combating Mental Health Sequelae in the Elderly During the Post-COVID Era. Ann Neurosci. Published online January 18, 2024. doi:10.1177/09727531231208292"
          },
          {
            "kind": "li",
            "text": "Majumdar V, Nagaraja D, Christopher R. Association of the functional KL-VS variant of Klotho gene with early-onset ischemic stroke. Biochem Biophys Res Commun. 2010;403(3-4):412-416. doi:10.1016/j.bbrc.2010.11.045"
          },
          {
            "kind": "li",
            "text": "Majumdar V, Jose D, Christopher R. Influence of Klotho genotypes on plasma NO(x) levels in South Indian population. Thromb Res. 2011;128(3):251-255. doi:10.1016/j.thromres.2011.04.002"
          },
          {
            "kind": "li",
            "text": "Majumdar V, Christopher R. Association of exonic variants of Klotho with metabolic syndrome in Asian Indians. Clin Chim Acta. 2011;412(11-12):1116-1121. doi:10.1016/j.cca.2011.02.034"
          }
        ]
      }
    ]
  },
  {
    "id": "mithila-m-v",
    "section": "staff",
    "name": "Dr Mithila M V",
    "designation": "Associate Professor",
    "qualifications": [
      "M.Sc., and Ph.D. in Biochemistry"
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Clinical research scientist and an academician interested in the field of Yoga and Diabetes, understanding the molecular mechanism of Yoga in non-communicable diseases, Metabolic Syndrome, Yogic breathing, oxidative stress, Migraine, and nutrition"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research projects:"
          },
          {
            "kind": "li",
            "text": "Clinical trial on Yoga based lifestyle enabling sustained remission in Type-2 Diabetes. The project aims to assess the role adherence to lifestyle interventions in the glycaemic and other quality of life related outcomes."
          },
          {
            "kind": "li",
            "text": "Effect of 12-week yogic breathing in modulating the conventional and atypical risk factors of CVD in Adults with metabolic syndrome: a Randomised Controlled trial. This study evaluates the effect of yogic breathing on conventional and atypical cardiovascular risk factors (CRF) – oxidative, inflammatory, metabolic; in adults with Metabolic Syndrome."
          },
          {
            "kind": "li",
            "text": "Evaluating the additive effects of yoga to Conventional treatment on migraine outcomes in adult Women: a randomized control trial. This study investigates the changes in the levels of molecular and biochemical blood markers in response to the add-on yoga intervention with medicine. And assess the effect of yoga on the frequency of migraine attacks in female patients."
          },
          {
            "kind": "p",
            "text": "Research Guidance: Presently guiding 6 PhD scholars"
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "p",
            "text": "Research project on ‘Effect of Yoga on oxidative DNA damage and repair in Type-2-Diabetes patients’ was conducted. In this randomized clinical trial involving 10 weeks of yoga intervention for T2D patients compared to a control group with routine exercises, Yoga group showed a significant reduction in DNA damage, consistent improvement observed in causative parameters like blood sugar, lipid levels, and oxidative DNA damage (8-OHdG) observed in the Yoga group, though the improvement observed in the antioxidant status (TAC) was not significant. Improvements in biochemical and anthropometric measures in the Yoga group compared to the Control"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Nair, Rajesh G., Mithila M. Vasudev, and Ramesh Mavathur. \"Role of Yoga and Its Plausible Mechanism in the Mitigation of DNA Damage in Type-2 Diabetes: A Randomized Clinical Trial.\" Annals of Behavioral Medicine (2021)."
          },
          {
            "kind": "li",
            "text": "Zaidi, S. Z. H., Mithila, M. V., Mavathur, R. N., Nagarathna, R., Thulasi, A., Ramsahaye, A. Y., ... & Shukla, H. A. (2023). Yoga Module Development and Validation for Sickle Cell Disease. International Journal of Yoga, 16(3), 219-225."
          },
          {
            "kind": "li",
            "text": "Mithila, M. V., and Farhath Khanum. \"Effectual comparison of quinoa and amaranth supplemented diets in controlling appetite; a biochemical study in rats.\" Journal of Food Science and Technology (2015)"
          },
          {
            "kind": "li",
            "text": "Mithila, M. V., and Farhath Khanum. \"The Appetite Regulatory Effect of Guggulsterones in Rats: A Repertoire of Plasma Hormones and Neurotransmitters.\" Journal of dietary supplements 11.3 (2014)"
          }
        ]
      }
    ]
  },
  {
    "id": "rajesh-nair",
    "section": "staff",
    "name": "Dr Rajesh Nair",
    "designation": "Assistant Professor",
    "qualifications": [
      "MS, PhD (Yoga)"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Best scientific article award"
          },
          {
            "kind": "li",
            "text": "Best thesis award"
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Application research of Yoga for human wellbeing and lifestyle modification"
          },
          {
            "kind": "li",
            "text": "Developing deeper understanding of philosophical texts"
          }
        ]
      },
      {
        "title": "Responsibility",
        "blocks": [
          {
            "kind": "li",
            "text": "Course coordinator for SWAYAM learning: Yoga for Stress Management"
          },
          {
            "kind": "li",
            "text": "Conduct lectures on subjects like Research Methodology, Statistics, Yoga Philosophy, and Hathayoga for Post-Graduate and PhD scholars."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project(s):"
          },
          {
            "kind": "p",
            "text": "Molecular basis of the effect of yoga on chronic kidney disease"
          },
          {
            "kind": "p",
            "text": "Objectives:"
          },
          {
            "kind": "li",
            "text": "Effect of yoga on oxidative stress, antioxidant and molecular markers"
          },
          {
            "kind": "li",
            "text": "Effect of yoga on kidney functions"
          },
          {
            "kind": "p",
            "text": "Research Guidance:"
          },
          {
            "kind": "li",
            "text": "Presently supervising and guiding MD (2), M.Sc. (8), PhD (2) students on various projects"
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "p",
            "text": "Role of yoga and its mechanism involved in Type 2 Diabetes Mellitus related DNA damage and repair - A RCT"
          },
          {
            "kind": "p",
            "text": "Objectives:"
          },
          {
            "kind": "li",
            "text": "To assess the effect of yoga practices on DNA damage & repair in patients with T2D"
          },
          {
            "kind": "li",
            "text": "To investigate the mechanism of action involved in the effect of yoga practices on DNA damage & repair in patients with T2D"
          },
          {
            "kind": "p",
            "text": "Major findings:"
          },
          {
            "kind": "p",
            "text": "DNA damage found to be reduced by 16% the group that practiced yoga. Mediation analysis indicated that changes in oxidative DNA damage and DNA repair together played a mediatory role (97.5%) in carrying the effect of yoga, towards which, individually they contributed (70.9%) and (26.6%) respectively."
          },
          {
            "kind": "p",
            "text": "Implication of Research findings:"
          },
          {
            "kind": "p",
            "text": "Yoga practices can conserve genomic integrity by limiting oxidative stress induced DNA damages and enhancing DNA damage response mechanism in T2D patients, thereby ameliorating related complications and hence can be considered as a potential adjuvant therapeutic approach for T2D management."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Nair, R. G., Vasudev, M. M., & Mavathur, R. (2021). Role of Yoga and Its Plausible Mechanism in the Mitigation of DNA Damage in Type-2 Diabetes: A Randomized Clinical Trial. Annals of Behavioral Medicine."
          }
        ]
      }
    ]
  },
  {
    "id": "deepshikha-srivastava",
    "section": "staff",
    "name": "Dr Deepshikha Srivastava",
    "designation": "Assistant Professor",
    "qualifications": [
      "M. Sc., Ph.D. (Biotechnology), Postdoc"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Women Scientist Award (Grant of Rs 23, 10,000) from Department of Science and Technology, 2012."
          },
          {
            "kind": "li",
            "text": "International Travel Grant Scholarship to attend the EAACI Congress in Barcelona, Spain from the European Academy of Allergy Asthma and Immunology, 2008."
          },
          {
            "kind": "li",
            "text": "Senior Research Fellowship (SRF) from Council of Scientific and Industrial Research (CSIR), and Indian Council for Medical Research (ICMR), New Delhi, April 2008."
          },
          {
            "kind": "li",
            "text": "Senior Research Fellowship (SRF) from Department of Science and Technology, New Delhi, April 2006."
          },
          {
            "kind": "li",
            "text": "Jaipur research grant for oral presentation at the 39th annual convention of Indian College of Allergy and Immunology, Jaipur, 2005."
          },
          {
            "kind": "li",
            "text": "Monthly scholarship from Department of Biotechnology (DBT), New Delhi during M.Sc. Biotechnology course, 2001."
          },
          {
            "kind": "p",
            "text": "other relevant info"
          },
          {
            "kind": "li",
            "text": "Postdoc fellow at St John’s Research Institute － Bangalore, India."
          },
          {
            "kind": "li",
            "text": "Senior Research Associate at Bangalore Allergy Centre － Bangalore, India"
          },
          {
            "kind": "li",
            "text": "Industrial Postdoc at ReaMetrix － Bangalore, India."
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "My research focuses on exploring the fundamental biological mechanisms underlying therapeutic benefits of Yoga. By leveraging advanced instrumentation and cutting-edge technologies, I aim to address key research questions that link yoga therapy to molecular biology. My goal is to uncover how yoga influences physiologically significant protein molecules, shedding light on the biochemical pathways and changes triggered by this ancient practice."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Is NAD+-SIRT1 Axis a key regulator for DNA Repair and metabolic regulation following Yoga?"
          },
          {
            "kind": "p",
            "text": "Objectives -"
          },
          {
            "kind": "li",
            "text": "Whether yoga practice leads to an overall reduction in DNA damage or also stimulates active DNA repair mechanisms contributing to reduced DNA damage."
          },
          {
            "kind": "li",
            "text": "To identify specific genes and proteins activated by yoga that play a role in enhancing DNA repair processes."
          },
          {
            "kind": "p",
            "text": "Research Guidance"
          },
          {
            "kind": "p",
            "text": "Presently supervising and guiding Ph.D (5), M.Sc (4) students."
          },
          {
            "kind": "p",
            "text": "Research projects done"
          },
          {
            "kind": "p",
            "text": "Identification, characterization, and quantification of glutathionylated proteins in cerebrospinal fluid using mass spectrometric-based proteomics in patients with multiple sclerosis. (Published in Anal Biochem 2019 Jan 1;564-565:108-115. ISSN No. - 0003-269)."
          },
          {
            "kind": "p",
            "text": "Major findings: Eight glutathionylated proteins in the cerebrospinal fluid (CSF) of multiple sclerosis (MS) patients were identified during relapse, with specific cysteine residues modified. Using a nano-LC/ESI-MS and modified proteomics approach, residue-specific characterization of S-glutathionylation was performed. Key proteins, including ECSOD, A1AT, and PLTP, were found to be glutathionylated at functionally important cysteine residues, suggesting a potential impact on their roles in MS pathology and highlighting oxidative stress as a key factor in disease progression."
          },
          {
            "kind": "p",
            "text": "Implication of the Research findings - These research findings could lead to the development of novel biomarkers for diagnosing and monitoring MS, as well as uncover potential therapeutic targets to mitigate oxidative damage and neuro-inflammation"
          },
          {
            "kind": "p",
            "text": "Assessment of Cysteine Reactivity of Human Hemoglobin at Its Residue Level. (Published in Hemoglobin. 2017 6:1-6. doi: 10.1080/03630269.2017.1399905. ISSN No. - 1532-432X)."
          },
          {
            "kind": "p",
            "text": "Major findings: It was found that cysteine residues in human hemoglobin exhibit varying reactivities based on their surface accessibility in the protein’s structure. Using MALDI mass spectrometry, the residue-specific insights into cysteine alkylation kinetics was provided, surpassing the limitations of traditional methods"
          },
          {
            "kind": "p",
            "text": "Implication of the Research findings - The approach is effective for analysing both normal and sickle cell haemoglobin, showcasing its utility in studying haemoglobin variants and their biochemical properties./p>"
          },
          {
            "kind": "p",
            "text": "Ferric pyrophosphate nanoparticles: Feasibility, bioavailability, and toxicity assessments. (Published in RSC Advances 2015, 5: 61678-61687. ISSN No. - 2046-2069)."
          },
          {
            "kind": "p",
            "text": "Major findings: The study evaluated the feasibility, bioavailability, and toxicity of ferric pyrophosphate nanoparticles, using proteomic profiling of rat plasma to identify potential toxicity biomarkers. The analysis revealed changes in specific plasma proteins linked to oxidative stress, inflammation, and metabolic regulation, providing insights into the nanoparticle’s safety profile."
          },
          {
            "kind": "p",
            "text": "Implication of the Research findings - The research findings contribute to understanding the biological impact of ferric pyrophosphate nanoparticles and their potential applications in medical and nutritional fields."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Deepsikha Srivastava, Gosala Raja Kukkuta Sarma, Delon Snehal Dsouza Monita Muralidharan, Krishnamachari Srinivasan, Amit Kumar Mandal. Anal Biochem 2019 Jan 1;564-565:108-115. IF – 2.275, ISSN No. - 0003-269."
          },
          {
            "kind": "li",
            "text": "Mitra A, Muralidharan M, Srivastava D, Das R, Bhat V, Mandal AK. Hemoglobin. 2017 6:1-6. doi: 10.1080/03630269.2017.1399905. ISSNNo. - 1532-432X."
          },
          {
            "kind": "li",
            "text": "Bindu YS, Mitra G, Muralidharan M, Srivastava D, Pinto J, Thankachan P, Suresh S, Shet A, Rao S, Ravikumar G, Thomas TS, Kurpad AV and Mandal AK. RSC Advances 2015, 5: 61678-61687. IF - 3.8, ISSN No. - 2046-2069."
          },
          {
            "kind": "li",
            "text": "Srivastava D, Gaur SN, Arora N, Singh BP. Eur J Clin Invest. 2011; 41: 879-88. IF - 3.01, ISSN No. - 1365-2362."
          },
          {
            "kind": "li",
            "text": "Srivastava D, Mehta AK, Arora N, Gaur SN, Singh BP. J of Clin Immunol. 2010, 30: 426-34. IF - 3.32, ISSN No. - 1573-2592."
          },
          {
            "kind": "li",
            "text": "Srivastava D, Singh BP, Arora N, Gaur SN. J of Clin Immunol. 2009, 29: 665-673. IF - 3.58, ISSN No. - 1573-2592."
          },
          {
            "kind": "li",
            "text": "Srivastava D, Arora N, Singh BP. Inflammation Research 2009, 58: 523-536. IF - 1.58, ISSN No. - 1420-908X."
          },
          {
            "kind": "li",
            "text": "Srivastava D, Singh BP, Sudha VT, Arora N, Gaur SN. Annals of Allergy asthma and Immunology 2007, 99: 273-280. IF - 2.22, ISSN No. - 1534-4436."
          },
          {
            "kind": "li",
            "text": "Sudha VT, Srivastava D, Arora N, Gaur SN, Singh BP. J of Clin. Immunol 2007, 27: 294-301. IF - 2.88, ISSN No. - 1573-2592."
          }
        ]
      }
    ]
  },
  {
    "id": "krishna-dwivedi",
    "section": "staff",
    "name": "Dr Krishna Dwivedi",
    "designation": "Assistant Professor",
    "qualifications": [
      "M.Sc., and Ph.D. in Yoga from Swami Vivekananda Yoga Anusandhana Samasthana (S-VYASA), Bengaluru."
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Exploring the neurophysiology, Cognitive Sciences, psychophysiology, and mental health of various forms of yoga practices."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "li",
            "text": "Title: Working on conscious inhalation on attention process. The aim is to explore how conscious inhalation influences the attention span."
          },
          {
            "kind": "li",
            "text": "Title: The effect of Bhastrika Pranayama facilitates executive functions. The aim is to investigate how Bhastrika Pranyama facilitates the executive functions."
          },
          {
            "kind": "p",
            "text": "Research Guidance:"
          },
          {
            "kind": "li",
            "text": "Currently guiding three PhD scholars as their primary supervisor and two PhD scholars as their co- supervisor."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Dwivedi Krishna, Deepeshwar Singh, Manjunath NK (2025). Determining the Depth of Meditation Through Frontal Alpha Asymmetry. Frontiers in Human Neuroscience."
          },
          {
            "kind": "li",
            "text": "Dwivedi Krishna, Amit Kanthi, Mangesh Pandey (2025). An Alternative Perspective on Heart-Brain Information Processing: A Narrative Review. International Journal of Community Medicine and Public Health."
          },
          {
            "kind": "li",
            "text": "Dwivedi Krishna, Prasanna Krishna, Deepeshwar Singh (2025). Neural Correlates of Impulsivity and Frontal Electroencephalogram Oscillations in Heartfulness Meditators: A Cross-Sectional Study. Alternative therapies in health and medicine."
          },
          {
            "kind": "li",
            "text": "Dwivedi Krishna (2025). A New Perspective of Focused Inhalation on Cognitive Functions. Journal of Family Medicine & Community Health."
          },
          {
            "kind": "li",
            "text": "Mohanty Sushanta, Kumar, Singh Amit, Kumar, Mohanty Subarna, Surajita, Dwivedi Krishna, Nagaratana Raghuram, Nagendra , Hongasandra, Ramarao, Singh d Deepeshwar (2025). Effect of Mind Sound Resonance Technique (MSRT) on Cognitive and Psychophysiological Functions in College Students: A Randomised Controlled Study. Annals of Neurosciences."
          },
          {
            "kind": "li",
            "text": "Pandey Mangesh, Dwivedi Krishna, Behera Narayan (2025) Self-Esteem Mediates the Effect of Yoga- Induced Mindfulness on Adolescents’ Emotional and Behavioral Problems and Pro-Social Behavior. Youth & Society"
          },
          {
            "kind": "li",
            "text": "Vidyashree Mahadevappa, Kaligal Chidanand, Kanthi Amit, Dwivedi Krishna, Deepeshwar Singh (2025). Cerebro-Haemodynamic Changes in Type 2 Diabetes Mellitus Following Yoga Intervention: A Pilot Study. Advances in mind-body medicine"
          },
          {
            "kind": "li",
            "text": "Dwivedi Krishna, Nilesh Saurav, Amit Kanthi (2024). Neurobiological Correlates of Breathing Practices on Cognitive Functions: A Narrative Review. Biospectra."
          },
          {
            "kind": "li",
            "text": "Mohanty Sushanta, Singh Deepeshwar, Singh Amit, Dwivedi Krishna, Mohanty Subarana, Vinchurkar Suhas (2024). Improving Prefrontal Oxygenation and Cardiac Autonomic Activity Following Meditation: A Functional Near-Infrared Spectroscopy (fNIRS) Study. Cureus"
          },
          {
            "kind": "li",
            "text": "Amit Kanthi, Singh Deepeshwar, Kaligal Chidananda, Mahadevappa Vidyashree, Dwivedi Krishna (2024). Event-Related Potential Changes Following 12-week Yoga Practice in T2DM Patients: A Randomized Controlled Trial. Clinical EEG and Neuroscience."
          }
        ]
      }
    ]
  },
  {
    "id": "k-s-dhamodhini",
    "section": "staff",
    "name": "Dr K S Dhamodhini",
    "designation": "Assistant Professor",
    "qualifications": [
      "BNYS, M.D (Yoga), PhD"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Worked with a Startup IT company in developing a Mobile Yoga App (AVISHADA Yoga App) with a validated Yoga E-module and have submitted for patent"
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Development and evaluation of an E-Yoga protocol for managing mental health disorders like anxiety."
          },
          {
            "kind": "li",
            "text": "Exploring the effects of Yoga Nidra on mental health and cognition through autonomic function tests (AFT), psychological assessments, and cognitive measures, in both healthy individuals and patients with Major Affective Disorders (MAD)."
          },
          {
            "kind": "li",
            "text": "Investigating genetic changes induced by yoga interventions, specifically in relation to change in telomerase length and body composition."
          },
          {
            "kind": "li",
            "text": "Examining physiological effects of magnetotherapy and chromotherapy, particularly changes in autonomic function (AFT/HRV) and body composition following treatment."
          },
          {
            "kind": "li",
            "text": "Comparative analysis of different pranayama on heart rate variability (HRV) at different practice stages (pre-, during, and post-practice)."
          },
          {
            "kind": "li",
            "text": "Studying the effects of yoga interventions on sleep disorder patients."
          },
          {
            "kind": "li",
            "text": "Examining autonomic function among individuals with Vitamin D deficiency, with further exploration into anemia-related autonomic functions."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Research projects completed and major findings:"
          },
          {
            "kind": "p",
            "text": "Evaluation of Effect of Structured Yoga Intervention on Neurocognitive and Stress Markers in Patients with Anxiety and Depression"
          },
          {
            "kind": "p",
            "text": "Funded by the DST-SATYAM (Department of Science and Technology under the SATYAM program), this project examined the therapeutic effects of a structured yoga protocol on neurocognitive function and stress markers among patients diagnosed with anxiety and depression. Key findings highlighted a significant improvement in both neurocognitive performance and reductions in stress markers, supporting yoga as an effective complementary therapy for mental health conditions."
          },
          {
            "kind": "p",
            "text": "Validation of an E-Module of Yoga Protocol for Patients with Anxiety and Depression"
          },
          {
            "kind": "p",
            "text": "Another DST-SATYAM funded project, this study aimed to validate the effectiveness of a digital yoga module tailored for individuals with anxiety and depression. The results demonstrated the efficacy of the e-module in alleviating anxiety and depressive symptoms, validating its potential as a scalable intervention for broader accessibility and mental health support."
          },
          {
            "kind": "p",
            "text": "Levels of Stress, Anxiety, and Sleep Quality among Medical Students due to COVID-19 and Its effects on Learning Behaviour"
          },
          {
            "kind": "p",
            "text": "This research focused on assessing the impact of the COVID-19 pandemic on medical students’ mental health, particularly their stress, anxiety, and sleep quality. Findings revealed elevated stress and anxiety levels, along with impaired sleep quality, which collectively impacted learning behaviour and academic performance. The study underscored the need for targeted mental health support for medical students during crises."
          },
          {
            "kind": "p",
            "text": "Assessment of Stress Level, Sleep Quality and Heart Rate Variability (HRV) in Individuals with Symptoms of Depression"
          },
          {
            "kind": "p",
            "text": "This project investigated the relationship between stress levels, sleep quality, and autonomic function, as measured by HRV, in individuals exhibiting symptoms of depression. The findings indicated that higher stress and poorer sleep quality were associated with decreased HRV, suggesting reduced autonomic regulation in depressive individuals. These results highlighted HRV as a useful biomarker for assessing autonomic dysfunction in depression."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "p",
            "text": "Development and Validation of Yoga Protocol for Patients with Depression"
          },
          {
            "kind": "p",
            "text": "Dhamodhini KS, Maheshkumar K, Silambanan S, Kantipudi SJ, Sathianathan R, Padmavathi R. Annals of Neurosciences. 2023 Apr; 30(2):96-9. Published in a Scopus and PubMed-indexed journal with an impact factor of 2.3, this paper presents the development and validation of an E-yoga protocol tailored for patients with depression. The study contributes to evidence-based approaches in integrative mental health care."
          },
          {
            "kind": "p",
            "text": "Role of Yoga in Stress Management and Implications in Major Depressive Disorder"
          },
          {
            "kind": "p",
            "text": "Padmavathi R, Kumar AP, Dhamodhini KS, Venugopal V, Silambanan S, Maheshkumar K, Shah P. Journal of Ayurveda and Integrative Medicine. 2023 Sep 1; 14(5):100767. Indexed in Scopus and PubMed with an impact factor of 2.4, this paper explores yoga’s role in stress management, specifically its therapeutic implications for individuals with major depressive disorder, underscoring the physiological and psychological benefits of yoga practices."
          },
          {
            "kind": "p",
            "text": "Letter to the Editor: Need for E-Module Based Validated Yoga Protocol"
          },
          {
            "kind": "p",
            "text": "Dhamodhini KS, Maheshkumar K, Kantipudi SJ, Sathianathan R, Silambanan S, Padmavathi R. Annals of Neurosciences. 2023. This letter, published in Annals of Neurosciences (Impact factor: 2.3, indexed in Scopus and PubMed), discusses the importance of a validated, e-module-based yoga protocol, highlighting the potential for digital health solutions in yoga therapy."
          },
          {
            "kind": "p",
            "text": "Comparison of Arterial Stiffness among Prehypertensive and Normotensive Subjects Using Photo Pulse Plethysmography: A Pilot Study"
          },
          {
            "kind": "p",
            "text": "Jeyashree, Dilara K, Maruthi K, Dhamodhini KS. Journal of Clinical & Diagnostic Research. 2024 Mar 1; 18(3). This pilot study, published in a Scopus, PubMed, and Web of Science-indexed journal with an impact factor of 1.148, investigates arterial stiffness in prehypertensive versus normotensive individuals using photo pulse plethysmography, providing insights into cardiovascular health markers."
          }
        ]
      }
    ]
  },
  {
    "id": "murugesh-k",
    "section": "staff",
    "name": "Mr. Murugesh K",
    "designation": "Clinical Psychologist",
    "qualifications": [
      "MSc"
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Research on depression, suicidality, tobacco cessation, schizophrenia, cognitive psychology, neuropsychology."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "li",
            "text": "A study of functional connectivity in brain associated with cognitive impairment in ect for depression"
          },
          {
            "kind": "li",
            "text": "Multi centric randomized controlled trail to evaluate the efficacy of telephone based psychosocial interventions on future suicide risk in suicide attempters"
          },
          {
            "kind": "li",
            "text": "Improving Outcomes in Mental and Physical Multimorbidity and Developing Research Capacity (IMPACT) in South Asia"
          },
          {
            "kind": "li",
            "text": "Exploring the molecular links between Klotho and Kynurenic acid, the two important molecules in cognition"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Majumdar, V., Kumar, P. B., Arasappa, R., Hegde, S., Manjunath, N. K., Chakrobarty, P., Murugesh, K., Palanisamy, A., & Jose, A. (2025). The mediating influence of serum Klotho levels and the KL-VS heterozygosity on telomere shortening in schizophrenia. Schizophrenia Research, 282, 166–175. https://doi.org/10.1016/j.schres.2025.06.013"
          },
          {
            "kind": "li",
            "text": "Majumdar, V., Chakrobarty, P., Arasappa, R., Murugesh, K., Hegde, S., Jose, A., Manjunath, N. K., & Dharmappa, A. (2025). Associations between Klotho levels, and KL-VS heterozygosity and cognition in schizophrenia. Schizophrenia Bulletin Open, 6(1), sgae030. https://doi.org/10.1093/schizbullopen/sgae030"
          },
          {
            "kind": "li",
            "text": "Beniwal, R. P., Bhatia, T., Chari, U., Smitha, T. S., Murugesh, K., Bhasin, S. K., Vidhya Shree, S. V., Sreedaran, P., & Deshpande, S. N. (2025). Telephone-based outreach and interventions for persons with suicide attempts: A randomized controlled trial. Indian Journal of Psychiatry. Advance online publication. https://doi.org/10.4103/indianjpsychiatry.indianjpsychiatry_366_24"
          },
          {
            "kind": "li",
            "text": "Sreedaran, P., Smitha, T. S., Murugesh, K., Vidhya Shree, S. V., Bhatia, T., & Deshpande, S. N. (2025). A qualitative exploration of the lived experiences and views of users of mental health services after self- harm. Indian Journal of Psychiatry. Advance online publication. https://doi.org/10.4103/indianjpsychiatry.indianjpsychiatry_791_24"
          }
        ]
      }
    ]
  },
  {
    "id": "satya-prakash-sharma",
    "section": "staff",
    "name": "Mr. Satya Prakash Sharma",
    "designation": "Statistician",
    "qualifications": [
      "MSc"
    ],
    "sections": []
  },
  {
    "id": "basavaraj",
    "section": "staff",
    "name": "Mr. Basavaraj",
    "designation": "Section Officer",
    "qualifications": [
      "MSc"
    ],
    "sections": [
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Kishore, D. M., Manjunath, N. K., Metri, K., Babu, N., & Basavaraj, A. (2020). Depression, Anxiety and Stress among Nurses Working in a Tertiary Care Centre in Southern India. Asian Journal of Medicine and Health, 18(9):147-152."
          },
          {
            "kind": "li",
            "text": "Budhi, B. R., Deepeshwar, S., & Basavaraj, A. (2022). Comparative Cross-sectional Study on Phasic Heart Rate Variability and Working Memory Among Young Adults. Advances in Mind-body Medicine, 36(4), 12-19."
          },
          {
            "kind": "li",
            "text": "Krishna, D., Prasanna, K., Basavaraj, A., Singh, B. K., Anurag, S., & Deepeshwar, S. (2022). Heartfulness meditation alters electroencephalogram oscillations: An electroencephalogram study. International Journal of Yoga, 15(3), 205-214."
          },
          {
            "kind": "li",
            "text": "Mohan Kishore D, Kousthubha J, Basavaraj A., & Manjunath N.K. (2024) The Concept of Alignment, Stability and Proficiency in Yoga Asanas-Collating Eastern and Western Perspectives. Advances in Complementary & Alternative Medicine. Volume 8 - Issue 2, 824-830. DOI: 10.31031/ACAM.2024.08.000683"
          }
        ]
      }
    ]
  },
  {
    "id": "sandeep-n",
    "section": "staff",
    "name": "Mr. Sandeep N",
    "designation": "Data Entry Operator",
    "qualifications": [],
    "sections": []
  },
  {
    "id": "devaraja-s",
    "section": "staff",
    "name": "Mr. Devaraja S",
    "designation": "Office Assistant",
    "qualifications": [],
    "sections": []
  },
  {
    "id": "rajesh-n-j",
    "section": "staff",
    "name": "Mr. Rajesh N J",
    "designation": "Office Assistant",
    "qualifications": [],
    "sections": []
  },
  {
    "id": "amit-somnath-kanthi",
    "section": "project",
    "name": "Dr Amit Somnath Kanthi",
    "designation": "Assistant Professor",
    "qualifications": [
      "M.A. (Yoga Science)",
      "Ph.D. (Yoga)"
    ],
    "bio": "Dr. Amit Kanthi is an accomplished academician and researcher with a strong foundation in Yoga, holding graduation, post-graduation, and a Ph.D. in the field. His expertise lies in integrating ancient yogic practices with modern scientific methodologies to unravel their physiological and neurological mechanisms. Dr. Kanthi has significant experience in employing advanced neuroscience tools such as EEG (Electroencephalography) and ERP (Event-Related Potential) techniques to study the brain’s response to yogic practices.",
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "p",
            "text": "Awards received :UGC-NET JRF"
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Exploring the neurophysiology of meditation techniques."
          },
          {
            "kind": "li",
            "text": "Deciphering different meditative states from a neuroscience perspective."
          },
          {
            "kind": "li",
            "text": "Studying neural and physiological biomarkers of meditative states."
          },
          {
            "kind": "li",
            "text": "Understanding the physiological mechanisms of various pranayama techniques."
          },
          {
            "kind": "li",
            "text": "Investigating the impact of yoga practices on cognitive functions and mental health."
          },
          {
            "kind": "p",
            "text": "Dr. Kanthi’s work reflects a commitment to advancing evidence-based research in yoga, contributing to a deeper understanding of its transformative potential on the human mind and body."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "li",
            "text": "Decoding the Neuroscience of Meditation Stages This project aims to explore how different meditation techniques elicit unique stages and transitions during practice, seeking to map these stages using advanced neurophysiological tools."
          },
          {
            "kind": "li",
            "text": "Physiological effects of breath modulation This project investigates how controlled breathing patterns influence various physiological parameters, including heart rate, blood pressure, and autonomic nervous system activity. The findings aim to deepen the scientific understanding of pranayama’s role in promoting health and well-being."
          },
          {
            "kind": "li",
            "text": "Research projects done His doctoral research involved investigating the neural correlates of cognitive performance in patients with Type 2 Diabetes following a 12-week yoga intervention. The study focused on the changes in event-related potential (ERP) components, particularly the N200, which is associated with conflict monitoring and cognitive control. The findings revealed a significant enhancement in the amplitude of the N200 ERP component post-intervention, indicating improved conflict monitoring ability. This research underscores the potential of yoga to positively influence cognitive functions in individuals with Type 2 Diabetes, offering a non-pharmacological approach to improving brain health in this population."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Kanthi, A., Deepeshwar, S., Chidananda, K., Vidyashree, 1. M., & Krishna, D., (2024). Event-Related potential changes following 12-week yoga practice in T2DM patients: A randomzied controlled trial. Clinical EEG and Neurosceince, 15500594249511."
          },
          {
            "kind": "li",
            "text": "Vidyashree, M., Deepeshwar, S., Manjunath, N. K., Kaligal, C., Kanthi, A., Krishna, D., ... & Sharma, V. K. (2024). Cerebral Haemodynamic Changes in Type 2 Diabetes Mellitus Following a Three-Month Yoga Intervention: A Randomized Controlled Trial. Cureus, 16(1)."
          },
          {
            "kind": "li",
            "text": "Kaligal, C., Kanthi, A., Vidyashree, M., Krishna, D., Raghuram, N., Hongasandra Ramarao, N., & Deepeshwar, S. (2023). Prefrontal oxygenation and working memory in patients with type 2 diabetes mellitus following integrated yoga: a randomized controlled trial. Acta Diabetologica, 60(7), 951-961."
          },
          {
            "kind": "li",
            "text": "Kanthi, A., Deepeshwar, S., Kaligal, C., Vidyashree, M., Krishna, D. (2023). Changes in Heart Rate Variability and Executive Function following yoga practice in type 2 Diabetes Mellitus Patients: A Pilot Study. Advances in Mind body Medicine, 37(1).4-10."
          },
          {
            "kind": "li",
            "text": "Vidyashree, M., Deepeshwar, S., Nagarathna, R., Manjunath, N. K., Kaligal, C., Kanthi, A., Nagendra, H. R., Bathala, L., & Sharma, V. K. (2022). Transcranial Doppler studies in Type 2 diabetes mellitus: A systematic review. Diabetes research and clinical practice, 186, 109808. https://doi.org/10.1016/j.diabres.2022.109808"
          },
          {
            "kind": "li",
            "text": "Kanthi, A., Singh, D., Manjunath, N. K., & Nagarathna, R. (2022). Changes in Electrical Activities of the Brain Associated with Cognitive Functions in Type 2 Diabetes Mellitus: A Systematic Review. Clinical EEG and neuroscience, 15500594221089106. Advance online publication. htttps://doi.org/10.1177/15500594221089106"
          }
        ]
      }
    ]
  },
  {
    "id": "pradeep-s-r",
    "section": "project",
    "name": "Dr Pradeep S R",
    "designation": "Assistant Professor",
    "qualifications": [
      "Ph.D (Biochemistry)"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "SERB National Post-Doctoral Fellowship award from Science and Engineering Research Board (2019)."
          },
          {
            "kind": "li",
            "text": "CSIR-SRF award from Govt. Of India (2012)."
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Diabetes, Cardiovascular Diseases, Molecular Nutrition, Food Biochemistry, Yoga"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project(s):"
          },
          {
            "kind": "li",
            "text": "Role of Yoga Based Lifestyle Intervention in Enabling Sustained Remission of Type 2 Diabetes – A Prospective Open-Labelled, Clinical Trial"
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "li",
            "text": "Redox regulation of ischemic heart diseases"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Pradeep, S. R., Thirunavukkarasu, M., Accorsi, D., Swaminathan, S., Lim, S. T., Cernuda, B., ... & Maulik, N. (2024). Novel approaches to determine the functional role of cardiomyocyte specific E3 ligase, Pellino-1 following myocardial infarction. Biochimica et Biophysica Acta (BBA)-Molecular Basis of Disease, 1870(1), 166899."
          },
          {
            "kind": "li",
            "text": "Thirunavukkarasu, M., Swaminathan, S., Kemerley, A., Pradeep, S.R., Lim, S.T., Accorsi, D., Wilson, R., Campbell, J., Saad, I., Yee, S-P., Palesty, J.A., McFadden, D.W., Maulik, N. (2023). Role of Pellino-1 in Inflammation and Cardio protection following Severe Sepsis: A Novel Mechanism in a Murine Severe Sepsis Model. Cells, 12(11), 1527."
          },
          {
            "kind": "li",
            "text": "Khanam, A., Hithamani, G., Naveen, J., Pradeep, S. R., Barman, S., & Srinivasan, K. (2023). Management of Invasive Infections in Diabetes Mellitus: A Comprehensive Review. Biologics, 3(1), 40-71."
          },
          {
            "kind": "li",
            "text": "Ghatak, S., Khanna, S., Roy, S., Thirunavukkarasu, M., Pradeep, S. R., Wulff, B. C., ... & Sen, C. K. (2022). Driving adult tissue repair via re-engagement of a pathway required for fetal healing. Molecular Therapy, 31(2), 454-470."
          },
          {
            "kind": "li",
            "text": "Pradeep, S. R., Lim, S. T., Thirunavukkarasu, M., Joshi, M., Cernuda, B., Palesty, J. A., & Maulik, N. (2022). Protective Effect of Cardiomyocyte-Specific Prolyl-4-Hydroxylase 2 Inhibition on Ischemic Injury in a Mouse MI Model. Journal of the American College of Surgeons, 235(2), 240-254."
          }
        ]
      }
    ]
  },
  {
    "id": "shilpa-m",
    "section": "project",
    "name": "Dr Shilpa M",
    "designation": "Senior Research Fellow",
    "qualifications": [
      "Ph.D. in Microbiology"
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Gut microbiome, Microbial culture, Next generation sequencing, product development using probiotics, prebiotics and symbiotics."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project(s):"
          },
          {
            "kind": "p",
            "text": "Influence of yoga intervention on emerging risk markers of dyslipidaemia and cardiovascular health."
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "li",
            "text": "“Analysis of microbial diversity from water sample by PCR-RFLP” from CFTRI, Mysuru"
          },
          {
            "kind": "li",
            "text": "“Microbial Enzymatic Production of Prebiotic Galactooligosaccharides and its in-vivo Evaluation” from DFRL, Mysuru"
          },
          {
            "kind": "p",
            "text": "The possible specific benefit for prebiotic GOS includes developing a synbiotic product which is a combination of both probiotics and prebiotics. The beneficial properties of prebiotics and probiotics offer a new dimension for the development of functional foods. Prebiotics are substances that can promote the growth of beneficial microorganisms, mainly in the intestinal tract and will modify the colonic microbiota. The health benefits attributed to prebiotics includes relief from poor digestion of lactose, multidrug resistance, increased resistance to bacterial infection, better immune response and possible protection against cancer, reduction of the risk of diseases such as intestinal disease, cardiovascular disease, non-insulin dependent diabetes, obesity and osteoporosis."
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Shilpa Mahadevaiah, Renuka Basavaiah, Manmohan Parida, Harsh Vardhan Batra(2020). Optimal production of β-Galactosidase from Lactobacillus fermentum for the synthesis of prebiotic galactooligosaccharides (GOS). Journal of Pure and Applied Microbiology, Vol. 14, Issue December 4"
          },
          {
            "kind": "li",
            "text": "Shilpa Mahadevaiah, Batra Harsh Vardhan (2020). Statistical Optimization of Physical Parameters by Response Surface Methodology for Enhanced Production of β-Galactosidase by Lactobacillus fermentum MT468249 isolated from Kefir. Research Journal of Biotechnology, Vol. 15, Issue August 8."
          }
        ]
      }
    ]
  },
  {
    "id": "prosenjeet-chakraborty",
    "section": "project",
    "name": "Mr Prosenjeet Chakraborty",
    "designation": "Research Fellow",
    "qualifications": [
      "Master of Science in GENETICS"
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Genetics in AGEING"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project:"
          },
          {
            "kind": "li",
            "text": "Effectiveness of yoga practice on composite biomarkers, age predictors (yBIOAGE) in elderly Indian cohorts – Two-arm open level randomized control trial."
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "li",
            "text": "Gene Expression, Gene Amplification and Mutation Study of Gall bladder Cancer Patient from Eastern India Population"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "Epidermal Growth Factor Receptor (EGFR) and SMAD4 negatively correlated in the progression of gallbladder cancer in Eastern Indian patients"
          },
          {
            "kind": "li",
            "text": "BMC Gastroenterology volume 24, Article number: 446 (2024) https://doi.org/10.1186/s12876-024-03485-4"
          },
          {
            "kind": "li",
            "text": "“Associations between Klotho levels, and KL-VS Heterozygosity and Cognition in Schizophrenia” Schizophrenia Bulletin Open, sgae030, https://doi.org/10.1093/schizbullopen/sgae030"
          },
          {
            "kind": "li",
            "text": "Studies on the effect of commercial and formulated probiotic application in the growth performance and Intestinal microbial flora of the cat fish. ISSN: 2455-698X Impact Factor: RJIF 5.22"
          },
          {
            "kind": "li",
            "text": "Emerging role of non-invasive and liquid biopsy biomarkers in pancreatic cancer . World J Gastroenterology 2023; 29(15): 2241-2260 [PMID: 37124888 DOI: 10.3748/wjg.v29.i15.2241]"
          }
        ]
      }
    ]
  },
  {
    "id": "anbarasi-p",
    "section": "project",
    "name": "Ms Anbarasi P",
    "designation": "Senior Research Fellow",
    "qualifications": [
      "M.Sc in Public Health Entomology - ICMR-Vector Control Research Centre, Puducherry",
      "B.Tech in Bioinformatics - Tamil Nadu Agricultural University, Coimbatore"
    ],
    "sections": [
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Molecular Biology and Disease Mechanisms: Delving into the molecular underpinnings of diseases to find practical health solutions."
          },
          {
            "kind": "li",
            "text": "Genomics and Bioinformatics: Using bioinformatics tools to analyze complex genomic data, revealing hidden patterns."
          },
          {
            "kind": "li",
            "text": "Genetics and Environment: Investigating genetic variations that influence disease susceptibility and progression."
          },
          {
            "kind": "li",
            "text": "Precision Medicine: Exploring personalized medical interventions based on genetic makeup."
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project(s):"
          },
          {
            "kind": "li",
            "text": "Senior Research Fellow - Influence of Yoga-based Lifestyle Intervention on Emerging Risk Markers of Dyslipidaemia and Cardiovascular Health"
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "li",
            "text": "Infectious Diseases Sepsis Nanopore Sequencing Technical officer “Lab Operations” in HaystackAnalytics, IIT Bombay."
          },
          {
            "kind": "li",
            "text": "DBT-BIRAC Clinical Trial Network project act as a Clinical Trial Coordinator ICMR-DIAMOnDS project Molecular Diagnosis Cachar Cancer Hospital and Research Centre, Assam"
          },
          {
            "kind": "li",
            "text": "Contributed to the accurate diagnosis of COVID-19 through RT-PCR testing. Managed sample collection, processing, and analysis. Ensured strict adherence to biosecurity protocols and quality control measures. Processed high volumes of samples, aiding in effective patient management during the pandemic. Gained valuable experience in molecular diagnostics and lab management under high-pressure conditions- ICMR-VCRC,Puducherry"
          },
          {
            "kind": "li",
            "text": "Exploration of the Elongation Factor-1 alpha gene (EF-1α) for phylogenetic analysis of phlebotomus argentipes s.l.- ICMR-VCRC Field station Kottayam"
          },
          {
            "kind": "li",
            "text": "DBT-BCIL Comparative analysis of database for gene and protein properties. (Shodhaka Life Science Private Limited, Bangalore"
          },
          {
            "kind": "li",
            "text": "Sequence analysis & modeling of glycerol-3-phosphate transporter. Saha Institute of Nuclear Physics, Kolkata"
          },
          {
            "kind": "li",
            "text": "Geneset enrichment analysis of human cells in microgravity: A systems biology approach. Saha Institute of Nuclear Physics, Kolkata"
          }
        ]
      },
      {
        "title": "Publications",
        "blocks": [
          {
            "kind": "li",
            "text": "A systems biology pipeline identifies new immune and disease related molecular signatures and networks in human cells during microgravity exposure. Sayak Mukhopadhyay, Rohini Saha, Anbarasi Palanisamy, Madhurima Ghosh, Anupriya Biswas, Saheli Roy, Arijit Pal, Kathakali Sarkar and Sangram Bagh. Scientific Reports. 2016 May;6:25975. DOI: 10.1038/srep25975. PMID: 27185415; PMCID: PMC4868995"
          },
          {
            "kind": "li",
            "text": "NCBI GenBank Submission: Anbarasi, P., Saini, P., Pradeep Kumar, N., Joji, A., Ajithlal, P.M., and Kumar, A. (2021). EF-1 alpha gene sequences of sandflies in India, partial cds. GenBank, NCBI. [Accession Number or PopSet ID: 1982306254]"
          }
        ]
      }
    ]
  },
  {
    "id": "riya-dutta",
    "section": "project",
    "name": "Ms Riya Dutta",
    "designation": "Junior Research Fellow",
    "qualifications": [
      "M.Sc. in Microbiology"
    ],
    "sections": [
      {
        "title": "Achievements",
        "blocks": [
          {
            "kind": "li",
            "text": "Certificate from HARVARD MEDICAL SCHOOL for Mental Health Effects of the COVID-19 Pandemic"
          },
          {
            "kind": "li",
            "text": "Certificate from Microbiology Society of India for Food Fermentation Technology and its application"
          }
        ]
      },
      {
        "title": "Area of Expertise",
        "blocks": [
          {
            "kind": "li",
            "text": "Molecular Biology work, Genetics, Microbial Culture, Next Generation Sequencing, Immunology"
          }
        ]
      },
      {
        "title": "Research",
        "blocks": [
          {
            "kind": "p",
            "text": "Present Research project:"
          },
          {
            "kind": "li",
            "text": "Influence of Yoga Intervention on emerging risk markers of Dyslipidemia and Cardiovascular Disease"
          },
          {
            "kind": "p",
            "text": "Research projects done:"
          },
          {
            "kind": "li",
            "text": "Summer internship from CHITTARANJAN NATIONAL CANCER INSTITUTE about Biomarker Profiling Gallbladder Carcinoma in East India Patient"
          }
        ]
      }
    ]
  },
  {
    "id": "ananya-b-s",
    "section": "project",
    "name": "Dr. Ananya B S",
    "designation": "BNYS Yoga Trainer",
    "qualifications": [
      "BNYS"
    ],
    "sections": []
  }
];

export const researchFaculty: ResearchFacultyMember[] = people.map((p) => ({ ...p, photo: photo(p.id) }));
