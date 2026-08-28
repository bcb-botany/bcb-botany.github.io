/* =============================================================
   faculty.js — Faculty data, card rendering, filtering, modal
   Department of Botany, Bareilly College, Bareilly
   -------------------------------------------------------------
   HOW TO UPDATE THIS PAGE
   Edit only the FACULTY array below. Every card and profile on
   the website is generated from it.

   Each entry accepts:
     id             unique number
     name           full name, as printed by the College
     designation    printed on the card, e.g. "Professor"
     category       "professor" | "associate-professor" | "assistant-professor"
     qualification  academic qualifications
     specialization area of specialization
     email          official email address
     phone          contact number
     image          path to the photograph, or "" to show initials instead
     bio            profile / biographical note

   These further fields are all OPTIONAL. Each one renders as its own
   block in the View Profile window, and is skipped entirely when absent,
   so a short entry and a full one both look right:

     education      [ { degree, institution, year, detail } ]
     research       [ "paragraph", ... ]   research interests, in prose
     teaching       [ "paragraph", ... ]   teaching experience and courses
     awards         [ "Award name, awarding body (year)", ... ]
     service        [ "Public / University service or consulting", ... ]
     activities     [ { label, value } ]   publication / activity counts
     books          [ { year, title, publisher, isbn, coauthors } ]
     publications   [ { year, title, journal, issn, coauthors } ]
     presentations  [ "Seminar / conference paper or attendance", ... ]

   Dr. (Mrs.) Shalini Saxena (entry 6) and Dr. Vinay Kumar Singh (entry 10)
   are filled in from the faculty profile forms they supplied (both received
   2026-08-28); their photographs are their own, at full resolution. Use
   either entry as the model when the other members send theirs in. Their
   residential addresses and landlines are on those forms but are
   deliberately NOT published here.

   -------------------------------------------------------------
   WHERE THIS DATA CAME FROM

   [1] Department of Botany page, official College website
       https://bcb.ac.in/botany/
       — names, designations, phone numbers, e-mail addresses and the
         six photographs now in assets/images/faculty/.
   [2] Faculty of Science page, official College website
       https://bcb.ac.in/faculty-of-science/
       — "Dr. Alok Kumar Khare — Incharge (Professor), Botany Department".
   [3] Research Supervisors directory, Directorate of Research,
       M.J.P. Rohilkhand University, Bareilly (mjprudor.ac.in)
       — recognition as Ph.D. research supervisor and the supervisor
         IDs quoted in the bios.
   [4] Faculty profile forms supplied by the members themselves
       — Dr. (Mrs.) Shalini Saxena and Dr. Vinay Kumar Singh.

   STILL AWAITING OFFICIAL DEPARTMENTAL DATA
   Qualification and specialization are published nowhere in the sources
   above, so they remain in [brackets] for everyone who has not returned
   a profile form. Nothing has been invented.

   Three members are still listed by the College as "Shri", with no
   photograph and no contact details; those fields are left bracketed.
   The University supervisor directory [3] lists one of them with a
   doctorate and with contact details the College page does not carry.
   These are recorded here as a comment so the Department can reconcile
   them, rather than published on the site as fact:
       Gaurav Kumar — "Dr.", 9958947893, gauravkumar.bhu@gmail.com
   Vinay Kumar Singh was in that position too until his own profile form
   [4] confirmed the doctorate, the mobile number and the e-mail address,
   so entry 10 now carries them.
   The same directory also shows different numbers for two members
   (Shalini Saxena 8006865859; Neeraj Pal Malik 7017980402) and a
   rediffmail address for Rajeev Kumar Yadav. The College page has been
   treated as authoritative throughout.
   ============================================================= */

const faculty = [
    {
        id: 1,
        name: "Dr. Alok Kumar Khare",
        designation: "Professor & Incharge",
        category: "professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "dralokkhare@gmail.com",
        phone: "+91 941 219 3273",
        image: "assets/images/faculty/khare.jpg",
        bio: "Professor of Botany and Incharge of the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 20SUP0186)."
    },
    {
        id: 2,
        name: "Dr. (Mrs.) Asha Rani",
        designation: "Associate Professor",
        category: "associate-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "asha.alig@gmail.com",
        phone: "+91 941 100 9595",
        image: "assets/images/faculty/asha-rani.jpg",
        bio: "Associate Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0467)."
    },
    {
        id: 3,
        name: "Dr. Rajeev Kumar Yadav",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "rajeevbotany@yahoo.com",
        phone: "+91 941 260 2716",
        image: "assets/images/faculty/rajeev-yadav.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0471)."
    },
    {
        id: 4,
        name: "Dr. Neeraj Pal Malik",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "mrjmalik80@gmail.com",
        phone: "+91 975 928 7188",
        image: "assets/images/faculty/neeraj-malik.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0538)."
    },
    {
        id: 5,
        name: "Dr. Narendra Pal Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "narendrapalsingh529@gmail.com",
        phone: "+91 959 943 5770",
        image: "assets/images/faculty/narendra-singh.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 6,
        name: "Dr. (Mrs.) Shalini Saxena",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "M.Sc. (Botany), Ph.D., CSIR-NET (JRF)",
        specialization: "Cytogenetics & Molecular Biology",
        email: "2126shalini@gmail.com",
        phone: "+91 9719677151",
        image: "assets/images/faculty/shalini-saxena.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly, since 2004. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 22SUP0611).",
        education: [
            {
                degree: "Ph.D.",
                institution: "Bareilly College, Bareilly",
                year: "2006",
                detail: "Thesis: An Evaluation of Cytotoxicity of Some Common Spices on Plant Chromosomes"
            },
            {
                degree: "CSIR–NET (JRF)",
                institution: "Life Sciences",
                year: "2002"
            },
            {
                degree: "M.Sc. (Botany)",
                institution: "Bareilly College, Bareilly",
                year: "2001"
            }
        ],
        research: [
            "My research interest lies in cytogenetics and molecular biology, with a focus on understanding chromosome structure, organization, and behaviour at the cellular level. I am particularly interested in studying gene structure, expression, and regulation, and how these genetic processes influence the growth, development, and adaptation of organisms.",
            "I aim to explore how genetic variations and chromosomal changes occur under different environmental conditions, and how these changes affect overall biological functions. Through integrating cytogenetic techniques with molecular approaches, I seek to contribute to a better understanding of genetic stability, biodiversity, and the role of genes in environmental response and sustainability."
        ],
        teaching: [
            "22 years of undergraduate and 18 years of postgraduate teaching experience in Botany since 2004.",
            "In accordance with NEP guidelines, teaches Phycology, Mycology, Bryology, Genetics, Cytology, Plant Breeding, Plant Physiology, Biochemistry, Plant Taxonomy, Anatomy and Embryology.",
            "Teaching approach emphasises conceptual clarity, practical understanding and interdisciplinary learning, engaging students through updated curricula while fostering critical thinking and scientific aptitude."
        ],
        awards: [
            "Shrimati Bitoli Devi Award, S.R.B.S. Shahjahanpur (2023)"
        ],
        activities: [
            { label: "Papers in international journals", value: 28 },
            { label: "Chapters in edited books", value: 8 },
            { label: "Books & monographs (single author)", value: 2 },
            { label: "Books (co-authored)", value: 3 },
            { label: "Papers presented at seminars", value: 15 },
            { label: "Seminars / conferences attended", value: 33 },
            { label: "Seminars / conferences organised", value: 2 },
            { label: "Workshops organised", value: 2 },
            { label: "Resource lectures delivered", value: 6 },
            { label: "Research projects (ongoing)", value: 1 },
            { label: "Professional body memberships", value: 4 }
        ],
        publications: [
            { year: "2025", title: "Urbanisation and Erosion of Cultural Identity: Challenges and Pathway of Preservation", journal: "International Journal of Innovative Research in Technology", issn: "2349-6002", coauthors: "Tayyaba Khan" },
            { year: "2025", title: "Phytolectins — Wonder Biomolecules for the Benefit of Mankind", journal: "Indian Journal of Advanced Botany", issn: "2582-9475" },
            { year: "2025", title: "Water Security — A Need of the 21st Century", journal: "International Journal of Environmental and Ecology Research", issn: "2664-7117" },
            { year: "2025", title: "Quantitative Analysis of Ethnomedicinal Plants of Bareilly District", journal: "International Journal of Botany Studies", issn: "2455-541X" },
            { year: "2025", title: "Role of Machine Learning in Drug Discovery from Medicinal Plants", journal: "International Journal of Advanced Research in Engineering Technology and Science", issn: "2349-2819" },
            { year: "2024", title: "Purification and Characterization of a Lectin from Cucurbita moschata", journal: "International Journal of Research and Analytical Reviews", issn: "2348-1269" },
            { year: "2023", title: "Cytotoxic and Genotoxic Potential of Some Commonly Used Food Colours", journal: "Journal of Plant Development Sciences", issn: "0974-6382" },
            { year: "2023", title: "A Case Study on Fossil Plants (Exceptional Preservation of Plant Fossils)", journal: "International Journal of Multidisciplinary Research and Innovation", issn: "2583-083X" },
            { year: "2023", title: "Hazardous Effects of Synthetic Food Colours", journal: "Plant Archives", issn: "0972-5210" },
            { year: "2022", title: "Chromosomal Aberrations in Plant Bioassay", journal: "Plant Archives", issn: "0972-5210" },
            { year: "2022", title: "Status of Wetlands in Uttar Pradesh and their Conservation, Management and Restoration Strategies", journal: "International Journal of Ecology and Environmental Sciences", issn: "2664-7125" },
            { year: "2022", title: "The Role of the Molecular Clock in Tracking the Evolutionary History of Viruses", journal: "International Journal of Research and Analytical Reviews", issn: "2348-1269" },
            { year: "2022", title: "Role of Alkaloids in Biological Systems", journal: "IOSR Journal of Pharmacy and Biological Sciences", issn: "2278-3008" },
            { year: "2022", title: "In Vitro Culture of Plants Under Different Conditions", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "In Vitro Micropropagation of Some Ornamental Potted Plants", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Importance of Plant Growth Promoting Rhizobacteria in Sustainable Vegetable Production", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Secondary Metabolites in Plants", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Machine Learning Models for Early Detection of Plant Diseases Using Leaf Image Analysis", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7359" },
            { year: "2020", title: "An Evaluation of Cytotoxic Potential of Trigonella foenum-graecum Using Allium cepa Root Meristem", journal: "Journal of Plant Development Sciences", issn: "0974-6382" },
            { year: "2020", title: "Cultivation and Identification of Pathogens for Plant Disease Diagnosis", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2020", title: "An Assessment of the Impact of Ground Water Irrigation on Seed Viability of Paddy Crop (Oryza sativa L.)", journal: "Journal of Plant Development Sciences", issn: "0974-6382", coauthors: "Shivi Saxena" },
            { year: "2019", title: "Role of RNA-Based Signalling in Plant Defence Against Viruses", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2019", title: "Fluorescence In Situ Hybridisation (FISH) in Plant Chromosome Mapping: A Review", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "Forensic Botany's Contributions and Contemporary Trends in Crime Scene Investigation", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "To Combat Food Fraud, Use Plant Physiological Stable Oxygen Isotope Models", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "Paleobotanical Evidence for the Evolution of Land Plants: A Statistical and Analytical Study", journal: "International Journal of All Research Education and Scientific Methods", issn: "2455-6211" },
            { year: "2017", title: "Influence of Microplastics on Root Morphology and Rhizosphere Soil Microbiology", journal: "Eduzone Research Journal", issn: "2319-5045" },
            { year: "2006", title: "Studies on the Somatic Chromosomal Lesions of Vicia faba Induced by Curry Leaf Powder", journal: "Advances in Plant Sciences", issn: "0970-3586" }
        ]
    },
    {
        id: 7,
        name: "Shri Sanjay Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 8,
        name: "Shri Gaurav Kumar",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 23SUP0768)."
    },
    {
        id: 9,
        name: "Shri Ragib Hussain",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 10,
        name: "Dr. Vinay Kumar Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "M.Sc. (Botany), Ph.D., UGC–CSIR NET (JRF & Lectureship)",
        specialization: "Plant Taxonomy & Systematics",
        email: "singh.vinayks@gmail.com",
        phone: "+91 9628114215",
        image: "assets/images/faculty/vinay-singh.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly, since June 2022. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 25SUP0053).",
        education: [
            {
                degree: "Ph.D.",
                institution: "Banaras Hindu University, Uttar Pradesh",
                year: "2023",
                detail: "Thesis: Eudicot Flora of Chandraprabha Wildlife Sanctuary including Barcoding of family Fabaceae"
            },
            {
                degree: "UGC–CSIR NET (JRF & Lectureship)",
                institution: "Life Science",
                year: "2016"
            },
            {
                degree: "M.Sc. (Botany)",
                institution: "Banaras Hindu University, Uttar Pradesh",
                year: "2016"
            },
            {
                degree: "B.Sc.",
                institution: "Munishwar Dutt Snatkottar Mahavidyalaya, Pratapgarh (affiliated to Dr. Ram Manohar Lohia Avadh University, Ayodhya)",
                year: "2014",
                detail: "Botany, Zoology, Chemistry"
            }
        ],
        research: [
            "Plant taxonomy and systematics; floristic diversity and biodiversity assessment; angiosperm taxonomy, with special reference to Northern India; invasive plant biology; ethnobotany and medicinal plants; climbers and plant diversity studies; molecular phylogeny and DNA-based taxonomy; conservation biology."
        ],
        teaching: [
            "Teaching undergraduate and postgraduate courses in Botany at Bareilly College since 10 June 2022.",
            "Departmental duties cover teaching, practical training, evaluation and academic responsibilities."
        ],
        service: [
            "Invited Member, Board of Studies (Botany), Mahatma Jyotiba Phule Rohilkhand University, Bareilly (2023) — contributed to the development of the M.Sc. Botany syllabus in accordance with NEP 2020."
        ],
        activities: [
            { label: "Papers in international journals", value: 3 },
            { label: "Papers in other journals", value: 9 },
            { label: "Chapters in edited books", value: 8 },
            { label: "Books (co-authored)", value: 5 },
            { label: "Papers presented at seminars", value: 3 },
            { label: "Seminars / conferences attended", value: 5 }
        ],
        books: [
            { year: "2026", title: "The Nexus of Climate Change, Displacement, and Systemic Vulnerability in India", publisher: "Crown Publishing", isbn: "978-93-7424-078-6", coauthors: "Nilam" },
            { year: "2025", title: "Cadmium: Uptake, Toxicity, and Tolerance in Crop Plants and Management of Cd-Contaminated Soil", publisher: "Springer", isbn: "978-981-96-6098-8", coauthors: "Sharfa Naaz, Ragib Husain, Swati Sachdev, Pransu Srivastava & Mohammad Israil Ansari" },
            { year: "2025", title: "Objective Botany: Learn Botany through MCQs (4th ed.)", publisher: "Agam Publishers", isbn: "978-93-3431-067-2", coauthors: "Jaswinder Kaur" },
            { year: "2024", title: "Genomic Modifications for Optimal Crop Health: Characteristics, Techniques and Consequences", publisher: "Neel Kamal Prakashan", isbn: "978-93-93248-87-9", coauthors: "Gaurav Kumar, Sanjay Singh, Ragib Husain" },
            { year: "2024", title: "Emerging Trends in Ecology: New Approaches and Future Research", publisher: "Neel Kamal Prakashan", isbn: "978-93-93248-87-9", coauthors: "Ragib Husain, Sharfa Naaz, Sanjay Singh, Gaurav Kumar" },
            { year: "2024", title: "Environmental Degradation in an Era of Climate Change: Threats to Sustainability and Human Life", publisher: "Book Saga Publications", isbn: "978-81-968885-0-3", coauthors: "Ragib Husain, Sharfa Naaz, Sanjay Singh, Gaurav Kumar" },
            { year: "2024", title: "Climate Change", publisher: "Book Saga Publications", isbn: "978-81-968885-0-3", coauthors: "Anshul Jaiswal" },
            { year: "2024", title: "Cultivating Tomorrow: Shaping the Future of Agriculture, Nourishing the Future with Agriculture", publisher: "Book Saga Publications", isbn: "978-81-968885-0-3", coauthors: "Ragib Husain, Sanjay Singh, Gaurav Kumar" },
            { year: "2024", title: "Paramylon Marvels: Enhancing Plant Productivity and Resilience", publisher: "Academic Press", isbn: "978-0-443-15884-1", coauthors: "Sharfa Naaz, Abdul Raheem, Mohammad Amir, Puhpanjali Yadav, Ragib Husain, Mohammad Israil Ansari" },
            { year: "2023", title: "NTA CUET-PG Botany [M.Sc. Botany Entrance Exam MCQ Book] with Detailed Answer and Explanation", publisher: "Agam Publishers", isbn: "978-93-6038-982-6", coauthors: "Jaswinder Kaur" },
            { year: "2022", title: "Objective Botany: Learn Botany through MCQs (3rd ed.)", publisher: "Agam Publishers", isbn: "978-93-5717-881-5", coauthors: "Jaswinder Kaur, Santhosh Kumar" },
            { year: "2021", title: "Objective Botany: Learn Botany through MCQs (2nd ed.)", publisher: "Agam Publishers", isbn: "978-93-5566-269-9", coauthors: "Jaswinder Kaur, Santhosh Kumar" },
            { year: "2021", title: "Banaras Hindu University: Topic Wise Solved Question Papers [2008–2020]", publisher: "Agam Publishers", isbn: "978-93-5526-193-9", coauthors: "Jaswinder Kaur" }
        ],
        publications: [
            { year: "2024", title: "Phyllanthus rheedei (Phyllanthaceae): A New Record for the Flora of Uttar Pradesh, India", journal: "Indian Journal of Forestry", issn: "0971-9431", coauthors: "Raghvendra Singh, Ragib Husain, Neeraj Pal Malik" },
            { year: "2024", title: "Muntingia calabura (Muntingiaceae): A New Generic Record to the Flora of Uttar Pradesh, India", journal: "Plant Archives", issn: "0972-5210", coauthors: "Balmukund Chaurasia, Raghvendra Singh, Shailendra Kumar Gupta" },
            { year: "2024", title: "Twinner and Tendrillar Climber Wealth of Varanasi District, Uttar Pradesh, India, with Special Emphasis on Climber-Based Antimicrobials", journal: "Plant Archives", issn: "0972-5210", coauthors: "Soumyadeep Rajwar, Raghvendra Singh, Balmukund Chaurasia" },
            { year: "2023", title: "Additions to the Flora of Chandra Prabha Wildlife Sanctuary, Uttar Pradesh, India", journal: "Indian Forester", issn: "0019-4816", coauthors: "Soumyadeep Rajwar, Raghvendra Singh" },
            { year: "2022", title: "Neokamalomyces indicus gen. nov., sp. nov. (Mycosphaerellaceae) — A Septoria-like Genus from India", journal: "Phytotaxa", issn: "1179-3155", coauthors: "Sanjay Yadav, Sanjeet Kumar Verma, Raghvendra Singh, Balmukund Chaurasia, Paras Nath Singh, Shambhu Kumar" },
            { year: "2021", title: "First Record of Lindernia dubia (Linderniaceae) from Uttar Pradesh, India", journal: "Indian Journal of Forestry", issn: "0971-9431", coauthors: "Soumyadeep Rajwar, Shreya Chaudhury, Raghvendra Singh" },
            { year: "2021", title: "Physalis pruinosa L., a Highly Invasive Species: New Distributional Records from Uttar Pradesh, India", journal: "Plant Archives", issn: "0972-5210", coauthors: "Raghvendra Singh" },
            { year: "2021", title: "Morphology and Phylogeny of a New Species, Pseudocercospora haldinae (Mycosphaerellaceae) on Haldina cordifolia from India", journal: "Phytotaxa", issn: "1179-3155", coauthors: "Sanjay Yadav, Sanjeet Kumar Verma, Raghvendra Singh, Archana Singh, Shambhu Kumar" },
            { year: "2020", title: "Hewittia malabarica (Convolvulaceae): A New Record for the Flora of Uttar Pradesh, India", journal: "Indian Journal of Forestry", issn: "0971-9431", coauthors: "Balmukund Chaurasia, Shreya Chaudhury, Raghvendra Singh" },
            { year: "2020", title: "A New Species of Podosphaera sect. Sphaerotheca subsect. Magnicellulatae from India and a Key to All Species Reported on Fabaceae", journal: "Phytotaxa", issn: "1179-3155", coauthors: "Sanjay Yadav, Sanjeet Kumar Verma, Raghvendra Singh, Prakash Kushwaha" },
            { year: "2018", title: "Morpho-plasticity in Rhododendron lepidotum Wall. ex G. Don (Ericaceae) along Altitudinal Gradients and Comments on Species Complex", journal: "Pleione", issn: "0973-9467", coauthors: "Debabrata Maity" },
            { year: "2018", title: "Basilicum polystachyon (L.) Moench (Lamiaceae): A Rare Medicinal Plant and Its Addition to the Flora of Haryana and Uttarakhand", journal: "Journal of Economy, Environment and Society", coauthors: "Shreya Chaudhuri, G. G. Maiti, Manasi Mandal" }
        ],
        presentations: [
            "Presented an oral paper, “Intellectual Property Rights (IPR)”, at the National Workshop & Exhibition on Intellectual Property Rights (IPR 2025), sponsored by the Council of Science and Technology, Uttar Pradesh (UPCST) and organised by the Department of Zoology, Bareilly College, Bareilly, 26 March 2025.",
            "Participated in the one-day International Webinar on Plant Nomenclature, organised by the Department of Botany with the IQAC, Arts, Commerce and Science College, Nandgaon, Nashik, Maharashtra, 15 December 2021.",
            "Participated in the International Webinar on Dynamics of Microbes and Plants (WDMP-2021), organised by the Centre of Advanced Study in Botany, Institute of Science, Banaras Hindu University, Varanasi, 22–23 February 2021.",
            "Participated in the International Webinar on Prospects of Natural Products on Human Health in the Current Scenario, organised by the Department of Botany, Mahila Mahavidyalaya, Banaras Hindu University, Varanasi, 24 June 2020.",
            "Participated in the Workshop on Taxonomy of Vascular Plants: Principles & Practices, organised by CAS, Department of Botany, University of Calcutta, Kolkata, 5–12 March 2018.",
            "Attended the National Seminar on Recent Advancement in Cryptogamic Botany and the 16th Probir Chatterjee Memorial Lecture, organised by the Probir Chatterjee Research Foundation and CAS, Department of Botany, University of Calcutta, Kolkata, 2 February 2018.",
            "Presented a poster, “Morphological Variations of Rhododendron lepidotum Wall. ex G. Don (Ericaceae) and Comments on the Names Used under the Species”, at the XXVII Annual Conference of the Indian Association for Angiosperm Taxonomy and the International Symposium on Plant Systematics: Priorities and Challenges, organised by the Department of Botany, University of Delhi, 10–12 November 2017.",
            "Presented a poster, “Impact of DNA Sequence Data on the Taxonomy of Fungi”, at the National Conference on Emerging Trends in Fungal Biology and Plant Protection (ETFFPP-2016) and the 42nd Annual Meeting of the Mycological Society of India, organised by the Centre of Advanced Study in Botany, Institute of Science, Banaras Hindu University, Varanasi, 16–18 February 2016."
        ]
    }
];

/* ------------------------------------------------------------
   Rendering, filtering and the profile modal
------------------------------------------------------------ */
(() => {
    'use strict';

    const grid    = document.getElementById('facultyGrid');
    const empty   = document.getElementById('facultyEmpty');
    const filters = document.getElementById('facultyFilters');
    const modal   = document.getElementById('facultyModal');
    const panel   = document.getElementById('modalPanel');

    if (!grid) return;

    const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    let lastFocused = null;

    /* -- helpers ------------------------------------------- */

    // Escape any value before it is placed in markup.
    const esc = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    // Values still wrapped in [brackets] are marked as awaiting official data.
    const isPlaceholder = (value = '') => /^\s*\[.*\]\s*$/.test(String(value));
    const field = (value) => isPlaceholder(value)
        ? `<span class="placeholder">${esc(value)}</span>`
        : esc(value);

    // A real address becomes a mailto: link; a placeholder does not.
    const emailField = (value) => isPlaceholder(value) || !String(value).includes('@')
        ? field(value)
        : `<a href="mailto:${esc(value)}">${esc(value)}</a>`;

    // A real number becomes a tel: link; a placeholder does not.
    const phoneField = (value) => isPlaceholder(value) || !/\d/.test(String(value))
        ? field(value)
        : `<a href="tel:${esc(String(value).replace(/[^\d+]/g, ''))}">${esc(value)}</a>`;

    // Initials shown when the College publishes no photograph. Honorifics
    // ("Dr.", "Shri") and bracketed forms ("(Mrs.)") are skipped.
    const HONORIFIC = /^(dr|prof|shri|smt|mr|mrs|ms|sri)\.?$/i;
    const initials = (name = '') => String(name)
        .replace(/\([^)]*\)/g, ' ')
        .split(/\s+/)
        .filter((word) => word && !HONORIFIC.test(word))
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

    // If a photograph fails to load, fall back to the initials mark
    // instead of leaving a broken image on the page.
    const watchImage = (img) => {
        if (!img) return;
        const flag = () => {
            const holder = img.closest('[data-media]');
            if (holder) holder.classList.add('is-missing');
        };
        img.addEventListener('error', flag);
        if (img.complete && img.naturalWidth === 0) flag();
    };

    // The College publishes 90x90 portraits, so they are shown as a
    // compact circular mark rather than stretched into a large frame.
    const avatarMarkup = (person, size) => person.image
        ? `<div class="portrait-avatar" data-media>
               <img src="${esc(person.image)}" alt="Photograph of ${esc(person.name)}, ${esc(person.designation)}"
                    width="${size}" height="${size}" loading="lazy" decoding="async">
               <span class="portrait-initials" aria-hidden="true">${esc(initials(person.name))}</span>
           </div>`
        : `<div class="portrait-avatar is-missing" data-media>
               <span class="portrait-initials" aria-hidden="true">${esc(initials(person.name))}</span>
               <span class="visually-hidden">No photograph published for ${esc(person.name)}</span>
           </div>`;

    /* -- optional profile blocks --------------------------- */

    // Each block is emitted only when the member has that field, so a
    // sparse entry simply produces a shorter profile window.
    const block = (title, body) => body
        ? `<section class="profile-block">
               <h3 class="modal-subhead">${esc(title)}</h3>
               ${body}
           </section>`
        : '';

    const paragraphs = (list) => Array.isArray(list) && list.length
        ? list.map((text) => `<p>${esc(text)}</p>`).join('')
        : '';

    const bullets = (list) => Array.isArray(list) && list.length
        ? `<ul class="profile-list">${list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
        : '';

    const educationList = (list) => Array.isArray(list) && list.length
        ? `<ul class="profile-timeline">${list.map((item) => `
               <li>
                   <span class="timeline-year">${esc(item.year)}</span>
                   <span class="timeline-body">
                       <strong>${esc(item.degree)}</strong>
                       ${item.institution ? `<span class="timeline-meta">${esc(item.institution)}</span>` : ''}
                       ${item.detail ? `<span class="timeline-detail">${esc(item.detail)}</span>` : ''}
                   </span>
               </li>`).join('')}</ul>`
        : '';

    const activityGrid = (list) => Array.isArray(list) && list.length
        ? `<dl class="activity-grid">${list.map((item) => `
               <div class="activity-item">
                   <dt>${esc(item.label)}</dt>
                   <dd>${esc(item.value)}</dd>
               </div>`).join('')}</dl>`
        : '';

    // Books and papers share one citation layout; only the source of
    // publication and the identifier printed after it differ.
    const citationList = (list, sourceKey, idKey, idLabel) => Array.isArray(list) && list.length
        ? `<ol class="publication-list">${list.map((item) => `
               <li>
                   <span class="publication-year">${esc(item.year)}</span>
                   <span class="publication-body">
                       <span class="publication-title">${esc(item.title)}</span>
                       <span class="publication-meta">
                           ${esc(item[sourceKey])}${item[idKey] ? ` &middot; ${idLabel} ${esc(item[idKey])}` : ''}
                           ${item.coauthors ? ` &middot; with ${esc(item.coauthors)}` : ''}
                       </span>
                   </span>
               </li>`).join('')}</ol>`
        : '';

    const publicationList = (list) => citationList(list, 'journal', 'issn', 'ISSN');
    const bookList        = (list) => citationList(list, 'publisher', 'isbn', 'ISBN');

    // A count is appended to the two long lists so the reader knows the
    // size of the section before scrolling it.
    const counted = (title, list) =>
        `${title}${Array.isArray(list) ? ` (${list.length})` : ''}`;

    const extraMarkup = (person) => [
        block('Education', educationList(person.education)),
        block('Research Interests', paragraphs(person.research)),
        block('Teaching', paragraphs(person.teaching)),
        block('Honours & Awards', bullets(person.awards)),
        block('Public & University Service', bullets(person.service)),
        block('Publications & Academic Activities', activityGrid(person.activities)),
        block(counted('Books & Chapters', person.books), bookList(person.books)),
        block(counted('Published Papers', person.publications), publicationList(person.publications)),
        block('Seminars & Conferences', bullets(person.presentations))
    ].join('');

    /* -- cards --------------------------------------------- */

    const cardMarkup = (person) => `
        <article class="faculty-card" data-category="${esc(person.category)}">
            <div class="faculty-card-head">
                ${avatarMarkup(person, 240)}
            </div>
            <div class="faculty-card-body">
                <h3 class="faculty-card-name">${field(person.name)}</h3>
                <p class="faculty-card-designation">${esc(person.designation)}</p>
                <p class="faculty-card-spec">
                    <span class="label">Specialization</span>
                    ${field(person.specialization)}
                </p>
                <button class="profile-link" type="button" data-profile="${esc(person.id)}"
                        aria-label="View profile of ${esc(person.name)}">
                    View Profile
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h13M13 6l6 6-6 6"/>
                    </svg>
                </button>
            </div>
        </article>`;

    const render = (category = 'all') => {
        const list = category === 'all'
            ? faculty
            : faculty.filter((person) => person.category === category);

        grid.innerHTML = list.map(cardMarkup).join('');
        grid.querySelectorAll('img').forEach(watchImage);

        if (empty) empty.hidden = list.length > 0;
    };

    /* -- filtering ----------------------------------------- */

    if (filters) {
        filters.addEventListener('click', (event) => {
            const button = event.target.closest('.filter');
            if (!button) return;

            filters.querySelectorAll('.filter').forEach((btn) => {
                const active = btn === button;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            render(button.dataset.filter);
        });
    }

    /* -- profile modal ------------------------------------- */

    const openModal = (person, trigger) => {
        if (!modal || !person) return;
        lastFocused = trigger || document.activeElement;

        const holder = document.getElementById('modalPortrait');
        holder.innerHTML = avatarMarkup(person, 240);
        holder.querySelectorAll('img').forEach(watchImage);

        document.getElementById('modalDesignation').textContent = person.designation;
        document.getElementById('modalName').innerHTML             = field(person.name);
        document.getElementById('modalQualification').innerHTML    = field(person.qualification);
        document.getElementById('modalSpecialization').innerHTML   = field(person.specialization);
        document.getElementById('modalEmail').innerHTML            = emailField(person.email);
        document.getElementById('modalPhone').innerHTML            = phoneField(person.phone);
        document.getElementById('modalBio').innerHTML              = field(person.bio);
        document.getElementById('modalExtra').innerHTML            = extraMarkup(person);

        modal.hidden = false;
        document.body.classList.add('is-locked');
        // Next frame, so the opening transition is applied.
        requestAnimationFrame(() => {
            modal.classList.add('is-open');
            panel.scrollTop = 0;
            panel.focus();
        });
    };

    const closeModal = () => {
        if (!modal || modal.hidden) return;
        modal.classList.remove('is-open');
        document.body.classList.remove('is-locked');

        const finish = () => { modal.hidden = true; };
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        reduced ? finish() : window.setTimeout(finish, 300);

        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
    };

    // Keep Tab inside the dialog while it is open.
    const trapFocus = (event) => {
        const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (!items.length) { event.preventDefault(); panel.focus(); return; }

        const first = items[0];
        const last  = items[items.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || active === panel)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    };

    grid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-profile]');
        if (!trigger) return;
        const person = faculty.find((item) => String(item.id) === trigger.dataset.profile);
        openModal(person, trigger);
    });

    if (modal) {
        // Close button and backdrop.
        modal.addEventListener('click', (event) => {
            if (event.target.closest('[data-modal-close]')) closeModal();
        });

        document.addEventListener('keydown', (event) => {
            if (modal.hidden) return;
            if (event.key === 'Escape') { event.preventDefault(); closeModal(); }
            if (event.key === 'Tab') trapFocus(event);
        });
    }

    render('all');
})();
