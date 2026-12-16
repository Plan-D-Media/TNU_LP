// Official TNU Discipline -> Program -> Stream mapping (from tnu.in/programmes/)
const ACADEMIC_DATA = {
    agriculture: {
        UG: [
            "Diploma in Agriculture",
            "B.Sc.(Hons.) in Agribusiness Management",
            "B.Voc. Agriculture",
            "B.Sc. (Hons.) Agriculture"
        ],
        PG: [
            "M.Sc. Agriculture in Genetics and Plant Breeding",
            "M.Sc. Agriculture in Horticulture",
            "M.Sc. Agriculture in Soil Science",
            "M.Sc. Agriculture in Agronomy"
        ],
        "Ph.D": [
            "Ph.D. in Genetics and Plant Breeding",
            "Ph.D. in Agronomy"
        ]
    },
    bioscience: {
        UG: [
            "B.Sc. (Hons.) / (Hons. with Research) in Microbiology",
            "B.Sc (Hons.) / (Hons. with Research) in Biotechnology"
        ],
        PG: [
            "M.Sc. in Microbiology",
            "M.Sc. in Biotechnology"
        ]
    },
    "diploma-bvoc": {
        UG: [
            "Diploma in Mechanical Engineering",
            "Diploma in Electrical Engineering",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Electronics",
            "Diploma / Adv. Diploma / Bachelor in Vocational of Hospitality Management",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Healthcare",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Automobile Servicing Technology"
        ]
    },
    "fisheries-science": {
        UG: ["Bachelor of Fisheries Science"],
        "Ph.D": ["Ph.D. in Aquaculture"]
    },
    "health-science": {
        UG: [
            "Bachelor of Nutrition and Dietetics (Hons.)",
            "Bachelor of Nutrition and Dietetics (Hons.) – LATERAL",
            "B.Sc. in Rehabilitation Education in Neurodevelpmental Disorder",
            "B.Sc. in Critical Care Technology",
            "Bachelor in Anesthesia and Operation Theatre Technology",
            "Bachelor of Psychology",
            "Bachelor in Hospital Management",
            "Bachelor of Medical Laboratory Technology (B.M.L.T)",
            "Bachelor of Physiotherapy",
            "Bachelor of Optometry",
            "Bachelor of Medical Radiology and Imaging Technology (BMRIT)"
        ],
        Lateral: [
            "B.Sc. in Critical Care Technology – LATERAL",
            "Bachelor of Anesthesia and Operation Theatre Technology – LATERAL",
            "Bachelor of Medical Laboratory Technology (B.M.L.T)– LATERAL",
            "Bachelor of Physiotherapy – LATERAL",
            "Bachelor of Optometry – LATERAL",
            "Bachelor of Medical Radiology and Imaging Technology (BMRIT) – LATERAL"
        ],
        PG: [
            "Master of Physiotherapy",
            "M.Sc. in Applied Psychology",
            "Masters in Hospital Management"
        ],
        "Ph.D": ["Ph.D In Applied Psychology"]
    },
    "humanities-management": {
        UG: [
            "Bachelor of Arts (B.A) (Government Job & Competitive Examinations)",
            "Bachelor of Design (B.Des) with Specialization in Fashion Design",
            "BA in Media and Mass Communication",
            "Bachelor of Design (B. Des) with spln. in Graphic design, Animation and VFX with AI",
            "BBA (Hons.)",
            "B.Com (Hons.) with Specialization in Banking and Capital Market",
            "BBA (Hons.) with Specialization in Fintech",
            "BBA (Hons.) with Specialization in Marketing Management",
            "BBA (Hons.) with Specialization in Digital Marketing",
            "BBA (Hons.) with Specialization in Logistics & Supply Chain Management"
        ],
        PG: [
            "MBA in HR",
            "MBA in Marketing",
            "MBA in Fintech",
        ]
    },
    "legal-studies": {
        UG: [
            "BBA LLB (Hons.)",
            "BA LLB (Hons.)"
        ],
        PG: [
            "Master of Law (LLM)"
        ]
    },
    "maritime-studies": {
        UG: [
            "Diploma in Nautical Science",
            "Post Graduate Diploma in Marine Engineering",
            "B.Tech Marine Engineering",
            "B.Sc. Nautical Science"
        ],
        Lateral: ["B.Tech Marine Engineering–LATERAL"]
    },
    nursing: {
        UG: [
            "General Nursing Midwifery",
            "B.Sc. Nursing"
        ]
    },
    pharmacy: {
        UG: [
            "Diploma of Pharmacy",
            "Bachelor of Pharmacy"
        ],
        Lateral: ["Bachelor of Pharmacy – LATERAL"],
        PG: [
            "M. Pharm in Pharmacognosy",
            "M. Pharm in Industrial Pharmacy",
            "M. Pharm in Pharmaceutical Analysis",
            "Master of Pharmacy in Pharmacology",
            "Master of Pharmacy in Pharmaceutics"
        ],
        "Ph.D": ["Ph.D in Pharmacy"]
    },
    "hospitality-culinary": {
        UG: [
            "B.Sc. in Hospitality & Hotel Administration",
            "B.Sc. in Hotel Administration & Culinary Art"
        ],
        PG: [
            "MBA in Hospitality Management",
        ]
    },
    technology: {
        UG: [
            "Bachelor of Computer Application",
            "B.Tech in CSE with specialization in Artificial Intelligence and Robotics",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Cyber Security",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Data Science",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Machine Learning"
        ],
        Lateral: [
            "B.Tech in CSE with Specialization in Artificial Intelligence and Robotics – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Cyber Security – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Data Science – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence & Machine Learning (AI & ML) – LATERAL"
        ],
        PG: [
            "M.Tech in Artificial Intelligence & Machine Learning (AIML)",
            "Master of Computer Application"
        ],
        "Ph.D": ["Ph.D In Robotics And Automation"],
        Diploma: [
            "Diploma in Artificial Intelligence & Machine Learning (AIML)",

        ]
    }
};

// Programme Finder data (matches tnu.in/programmes/ as of Dec 2026).
// The admission form keeps using ACADEMIC_DATA; the finder reads FINDER_DATA.
const FINDER_DISCIPLINE_LABELS = {
    "agriculture": "Agriculture",
    "diploma-bvoc": "Diploma / Advanced Diploma / B.voc",
    "fisheries-science": "Fisheries Science",
    "health-science": "Health Sciences",
    "hospitality-culinary": "Hospitality, Hotel and Culinary Art",
    "humanities-management": "Humanities & Management",
    "bioscience": "Integrated Sciences",
    "legal-studies": "Legal Studies",
    "maritime-studies": "Maritime Studies",
    "nursing": "Nursing",
    "pharmacy": "Pharmacy",
    "technology": "Technology"
};

const FINDER_DATA = {
    "agriculture": {
        "UG": [
            "Diploma in Agriculture",
            "B.Sc.(Hons.) in Agribusiness Management",
            "B.Voc. Agriculture",
            "B.Sc. (Hons.) Agriculture"
        ],
        "PG": [
            "M.Sc. Agriculture in Genetics and Plant Breeding",
            "M.Sc. Agriculture in Horticulture",
            "M.Sc. Agriculture in Soil Science",
            "M.Sc. Agriculture in Agronomy"
        ],
        "Ph.D": [
            "Ph.D. in Genetics and Plant Breeding",
            "Ph.D. in Agronomy"
        ]
    },
    "diploma-bvoc": {
        "UG": [
            "Diploma in Mechanical Engineering",
            "Diploma in Electrical Engineering",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Electronics",
            "Diploma / Adv. Diploma / Bachelor in Vocational of Hospitality Management",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Healthcare",
            "Diploma / Adv. Diploma / Bachelor of Vocational in Automobile Servicing Technology"
        ]
    },
    "fisheries-science": {
        "UG": ["Bachelor of Fisheries Science"],
        "Ph.D": ["Ph.D. in Aquaculture"]
    },
    "health-science": {
        "UG": [
            "Bachelor of Nutrition and Dietetics (Hons.)",
            "Bachelor of Nutrition and Dietetics (Hons.) – LATERAL",
            "B.Sc. in Rehabilitation Education in Neurodevelpmental Disorder",
            "B.Sc. in Critical Care Technology",
            "Bachelor in Anesthesia and Operation Theatre Technology",
            "Bachelor of Psychology",
            "Bachelor in Hospital Management",
            "Bachelor of Medical Laboratory Technology (B.M.L.T)",
            "Bachelor of Physiotherapy",
            "Bachelor of Optometry",
            "Bachelor of Medical Radiology and Imaging Technology (BMRIT)"
        ],
        "Lateral": [
            "B.Sc. in Critical Care Technology – LATERAL",
            "Bachelor of Anesthesia and Operation Theatre Technology – LATERAL",
            "Bachelor of Medical Laboratory Technology (B.M.L.T)– LATERAL",
            "Bachelor of Physiotherapy – LATERAL",
            "Bachelor of Optometry – LATERAL",
            "Bachelor of Medical Radiology and Imaging Technology (BMRIT) – LATERAL"
        ],
        "PG": [
            "Master of Physiotherapy",
            "M.Sc. in Applied Psychology",
            "Masters in Hospital Management"
        ],
        "Ph.D": ["Ph.D In Applied Psychology"]
    },
    "hospitality-culinary": {
        "UG": [
            "Bachelor of Travel and Tourism Administration",
            "B.Sc. in Hospitality & Hotel Administration",
            "B.Sc. in Hotel Administration & Culinary Art"
        ],
        "PG": ["MBA in Hospitality Management"]
    },
    "humanities-management": {
        "UG": [
            "Bachelor of Arts (B.A) (Government Job & Competitive Examinations)",
            "Bachelor of Design (B.Des) with Specialization in Fashion Design",
            "BA in Media and Mass Communication",
            "Bachelor of Design (B. Des) with spln. in Graphic design, Animation and VFX with AI",
            "BBA (Hons.)",
            "B.Com (Hons.) with Specialization in Banking and Capital Market",
            "BBA (Hons.) with Specialization in Fintech",
            "BBA (Hons.) with Specialization in Marketing Management",
            "BBA (Hons.) with Specialization in Digital Marketing",
            "BBA (Hons.) with Specialization in Logistics & Supply Chain Management"
        ],
        "PG": [
            "MBA in HR",
            "MBA in Marketing",
            "MBA in Fintech",
            "MBA in Agri Business & Rural Management"
        ]
    },
    "bioscience": {
        "UG": [
            "B.Sc. (Hons.) / (Hons. with Research) in Microbiology",
            "B.Sc (Hons.) / (Hons. with Research) in Biotechnology"
        ],
        "PG": [
            "M.Sc. in Microbiology",
            "M.Sc. in Biotechnology"
        ]
    },
    "legal-studies": {
        "UG": ["BBA LLB (Hons.)", "BA LLB (Hons.)"],
        "PG": ["Master of Laws (LLM)"]
    },
    "maritime-studies": {
        "UG": [
            "Orientation Course for Catering Personnel",
            "Diploma in Nautical Science",
            "Post Graduate Diploma in Marine Engineering",
            "B.Tech Marine Engineering",
            "B.Sc. Nautical Science"
        ],
        "Lateral": ["B.Tech Marine Engineering–LATERAL"]
    },
    "nursing": {
        "UG": ["General Nursing Midwifery", "B.Sc. Nursing"]
    },
    "pharmacy": {
        "UG": ["Diploma of Pharmacy", "Bachelor of Pharmacy"],
        "Lateral": ["Bachelor of Pharmacy – LATERAL"],
        "PG": [
            "M. Pharm in Pharmacognosy",
            "M. Pharm in Industrial Pharmacy",
            "M. Pharm in Pharmaceutical Analysis",
            "Master of Pharmacy in Pharmacology",
            "Master of Pharmacy in Pharmaceutics"
        ],
        "Ph.D": ["Ph.D in Pharmacy"]
    },
    "technology": {
        "UG": [
            "Bachelor of Computer Application",
            "B.Tech in CSE with specialization in Artificial Intelligence and Robotics",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Cyber Security",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Data Science",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Machine Learning"
        ],
        "Lateral": [
            "B.Tech in CSE with Specialization in Artificial Intelligence and Robotics – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Cyber Security – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence and Data Science – LATERAL",
            "B.Tech in CSE with Specialization in Artificial Intelligence & Machine Learning (AI & ML) – LATERAL"
        ],
        "PG": [
            "M.Tech in Artificial Intelligence and Machine Learning (AIML)",
            "Master of Computer Applications (MCA)"
        ],
        "Ph.D": ["Ph.D In Robotics And Automation"],
        "Diploma": ["Diploma in Artificial Intelligence & Machine Learning (AI&ML)"]
    }
};

// Renamed streams → the old name the admission form still uses (for pre-fill only)
const FINDER_TO_FORM_NAME = {
    "Master of Laws (LLM)": "Master of Law (LLM)",
    "M.Tech in Artificial Intelligence and Machine Learning (AIML)": "M.Tech in Artificial Intelligence & Machine Learning (AIML)",
    "Master of Computer Applications (MCA)": "Master of Computer Application",
    "Diploma in Artificial Intelligence & Machine Learning (AI&ML)": "Diploma in Artificial Intelligence & Machine Learning (AIML)"
};

// Authentic Student & Alumni Testimonials from tnu.in/research/testimonials/
const TESTIMONIALS_DATA = [
    {
        name: "Sujan Basak",
        role: "Student",
        meta: "M.Sc. Biotechnology · Batch 2024–25",
        initials: "SB",
        avatarBg: "#FDE68A",
        quote: "Our department is very much research-oriented. All the faculty members of our department are well-qualified with great expertise and experience in their field. They always motivate us to engage in various research activities and innovation. Overall, our department is supportive, research-oriented, and makes it a desirable place for students to get a proper learning experience."
    },
    {
        name: "Rahibul Hossain",
        role: "Alumni",
        meta: "B.Sc. Hospitality Admin. (Swiss Diploma, HTMi) · Batch 2018–21",
        initials: "RH",
        avatarBg: "#BAE6FD",
        quote: "It gives me immense pleasure and feeling of pride to share that I have been selected for the prestigious 1 Year J-1 Internship Program at Miami Marriott Biscayne Bay, USA in the Culinary department. The exposure and guidance I got from my teachers of School of Hospitality and Culinary Art, The Neotia University was truly world-class."
    },
    {
        name: "Subhendu Chowdhury",
        role: "Student",
        meta: "B.Sc. (Hons.) Agriculture",
        initials: "SC",
        avatarBg: "#FED7AA",
        quote: "I am privileged to be a part of The Neotia University. In the present era of mobilization and global competency, this university stands first in all private university with knowledgeable faculty and excellent lab. Large fields and well-accommodated laboratories are there for practical work and field projects."
    },
    {
        name: "Kasturee Bhattacharya",
        role: "Alumni",
        meta: "B.Sc. Culinary Art · Batch 2020–2023 · Gold Medalist",
        initials: "KB",
        avatarBg: "#FECDD3",
        quote: "As a student, it was a golden period of learning and enjoyment. Small regular appreciations from faculties motivated me to make learning my passion. I passed in the year 2023 & got felicitated with the University Gold Medal, as the Topper in my Department."
    },
    {
        name: "Dipasree Roy",
        role: "Student",
        meta: "Bachelor of Fisheries Science",
        initials: "DR",
        avatarBg: "#BBF7D0",
        quote: "I have joined the Bachelor of Fisheries Science Course of 4-years. This is one of the best University in West Bengal with advance laboratories and equipment’s for practical sessions and fieldwork. There are multiple ponds within the campus, where we perform various projects."
    },
    {
        name: "Ayan Singha Roy",
        role: "Alumni",
        meta: "School of Integrated Science · Batch 2018–2023 · JRF, TCG CREST",
        initials: "AS",
        avatarBg: "#DDD6FE",
        quote: "The Department of Biotechnology at The Neotia University is one of the most dynamic and research-oriented departments. The laboratory facilities are well-equipped with advanced instruments essential for molecular biology, microbiology, and biochemical experiments, allowing students to gain valuable practical experience."
    },
    {
        name: "Basundhara Basu",
        role: "Student",
        meta: "Bachelor of Pharmacy (B.Pharm)",
        initials: "BB",
        avatarBg: "#FDE68A",
        quote: "TNU has become family, and this is a common feeling among students. The University follows the Choice Based Credit System (CBCS) that allows us to study what we prefer as per interest. In addition, the credits earned can be transferred to other institutions across the globe."
    },
    {
        name: "Manisha Sarkar",
        role: "Student",
        meta: "BBA LLB · School of Legal Studies",
        initials: "MS",
        avatarBg: "#BAE6FD",
        quote: "Faculty members in the University are very helpful. Every year we visit the court for doing internships. The curriculum is design by Industry Experts. Dissertations are a vital part of the curriculum structure in TNU, so are summer/winter training and internships."
    },
    {
        name: "Diganta Rath",
        role: "Alumni",
        meta: "Electronics & Communication Engg. (2009) · AT&T, Bangalore",
        initials: "DR",
        avatarBg: "#FED7AA",
        quote: "I am working at AT&T Communication Services India Pvt. Ltd., Bangalore as Senior Specialist Network Support Event Manager in IP Security Control Plane Fault Management Team. My experience at NITMAS had enriched my life in many ways. It provided me with the necessary knowledge to enhance my skills."
    }
];

// Practical Learning & Research Facilities Slides
const RESEARCH_LABS_DATA = [
    {
        id: "computer-lab",
        title: "Computer Science & Engineering",
        image: "assets/Practical learning and Research Facilities/Computer_lab.jpg",
        alt: "Computer Science and Engineering Lab at The Neotia University",
        description: "Features 8 computer labs with over 300+ configured systems, LAN connectivity, online UPS backup, and a 100 Mbps leased line, covering areas such as Data Analytics, Computer Architecture, Computer Graphics, and Cryptography."
    },
    {
        id: "marine-engineering-lab",
        title: "Marine Engineering",
        image: "assets/Practical learning and Research Facilities/Marine.JPG",
        alt: "Marine Engineering Lab at The Neotia University",
        description: "Houses a unique full-scale Ship-in-Campus for engine-room and deck training, a Bridge Navigation Simulator with ECDIS suites, a Seamanship Lab, a Fire Control Lab, and a Freefall boat setup."
    },
    {
        id: "nautical-science-lab",
        title: "Nautical Science",
        image: "assets/Practical learning and Research Facilities/Nautical_ScienceJPG.JPG",
        alt: "Nautical Science Lab at The Neotia University",
        description: "Houses bridge simulators and ECDIS suites using original shipboard equipment to train deck officers in radar, ECDIS, automatic radar plotting aids (ARPA), and electronic navigation aids."
    },
    {
        id: "agriculture-lab",
        title: "Agriculture",
        image: "assets/Practical learning and Research Facilities/Agriculture_lab.jpg.jpeg",
        alt: "Agriculture Lab at The Neotia University",
        description: "We run specialized laboratories, field labs, and farm units supporting our ICAR-accredited B.Sc. (Hons.) Agriculture and postgraduate programs."
    },
    {
        id: "fishery-science-lab",
        title: "Fishery Science",
        image: "assets/Practical learning and Research Facilities/Fisheries.jpg",
        alt: "Fishery Science Lab at The Neotia University",
        description: "Includes a meteorological observatory, aquaponics unit, poly houses, a circular carp hatchery, wet labs, and 8 fish ponds for aquaculture training."
    },
    {
        id: "chemistry-lab",
        title: "Chemistry Lab",
        image: "assets/Practical learning and Research Facilities/Chenmistry_lab.JPG.jpeg",
        alt: "Chemistry Lab at The Neotia University",
        description: "We support coursework and research under the Department of Basic Sciences within the School of Integrated Sciences. The university also features specialized facilities such as the Biochemistry Lab (equipped with tools like a microplate reader) and offers testing, analysis, and lab/field research opportunities through its Tests and Services initiatives."
    }
];

const BROCHURES_DATA = [
    {
        title: "TNU Common Brochure (4 Pager)",
        category: "University Overview",
        size: "1.3 MB",
        file: "assets/brochure/Common-Brochure-Final_compressed.pdf",
        description: "Quick overview of The Neotia University schools, programmes, rankings, placements, and campus highlights."
    },
    {
        title: "TNU Annual Brochure 2026",
        category: "University Overview",
        size: "20.5 MB",
        file: "assets/brochure/TNU-Annual-Brochure-2026_-Single-Page-4.pdf",
        description: "Complete prospectus covering academic curriculum, fee overview, campus infrastructure, scholarships, and facilities."
    },
    {
        title: "Marine Engineering & Nautical Science (MRE & BNS)",
        category: "Maritime",
        size: "8.7 MB",
        file: "assets/brochure/MRE-BNS-Brochure_-Print-File-1.pdf",
        description: "DGS-approved Maritime Studies brochure featuring Ship-in-Campus, bridge simulators, and sea-training details."
    },
    {
        title: "School of Science & Technology (B.Tech)",
        category: "Engineering & IT",
        size: "4.4 MB",
        file: "assets/brochure/B.Tech-Brochure-Final-1.pdf",
        description: "Covers B.Tech CSE specializations in AI & Robotics, Cybersecurity, Data Science, AIML, and Mechanical/Robotics labs."
    },
    {
        title: "BCA & MCA Programmes Brochure",
        category: "Engineering & IT",
        size: "7.2 MB",
        file: "assets/brochure/BCA-Brochure.pdf",
        description: "Undergraduate and postgraduate computing tracks in full-stack development, AI, and cloud technologies."
    },
    {
        title: "School of Hospitality & Culinary Art (BHM / Culinary)",
        category: "Hospitality & Management",
        size: "10.7 MB",
        file: "assets/brochure/SHCA-Brochure-1.pdf",
        description: "Detailed BHM, Swiss Diploma (HTMi Switzerland), Culinary Art, and MBA Hospitality fees, kitchens & global internships."
    },
    {
        title: "School of Humanities & Management",
        category: "Hospitality & Management",
        size: "3.8 MB",
        file: "assets/brochure/Humanities-Brochure.pdf",
        description: "Covers BBA (Hons.) specializations in Digital Marketing, Logistics, Fintech, B.Com (Hons.), and Psychology."
    },
    {
        title: "Design, Communication & Media (B.Des / Mass Comm)",
        category: "Hospitality & Management",
        size: "7.3 MB",
        file: "assets/brochure/B.-Des-Brochure-Final.pdf",
        description: "Programs in Graphic Design, Animation & VFX with AI, Media & Mass Communication, and studio resources."
    },
    {
        title: "School of Legal Studies (BBA LLB / BA LLB / LLM)",
        category: "Legal Studies",
        size: "5.6 MB",
        file: "assets/brochure/Legal-Studies-Brochure.pdf",
        description: "Bar Council of India approved 5-year integrated law programmes, moot court training, and legal internships."
    },
    {
        title: "School of Pharmacy (B.Pharm / D.Pharm / M.Pharm)",
        category: "Health & Sciences",
        size: "4.0 MB",
        file: "assets/brochure/Pharmacy-Brochure.pdf",
        description: "PCI-approved Pharmacy programmes, pharmaceutics and pharmacology laboratories, and clinical placement pathways."
    },
    {
        title: "School of Health Sciences",
        category: "Health & Sciences",
        size: "4.7 MB",
        file: "assets/brochure/Health-Science-Brochure.pdf",
        description: "BMLT, Physiotherapy, Optometry, Radiology, Critical Care, Nutrition & Dietetics, and Hospital Management."
    },
    {
        title: "School of Integrated Sciences",
        category: "Health & Sciences",
        size: "3.5 MB",
        file: "assets/brochure/INTEGRATED-SCIENCE-BROCHURE.pdf",
        description: "Research-focused B.Sc. (Hons.) and M.Sc. programmes in Biotechnology, Microbiology, and applied life sciences."
    },
    {
        title: "School of Fisheries Science",
        category: "Agriculture & Fisheries",
        size: "2.3 MB",
        file: "assets/brochure/Fisheries-Science-Single-Page_Option-1-2.pdf",
        description: "ICAR-aligned B.F.Sc. & M.F.Sc. programmes with circular carp hatchery, aquaponics unit, and wet labs."
    },
    {
        title: "Agribusiness Management Brochure",
        category: "Agriculture & Fisheries",
        size: "1.5 MB",
        file: "assets/brochure/ARTWORK-Agribusiness-Management-14-2-26.pdf",
        description: "Specialized B.Sc. (Hons.) Agribusiness Management track combining agri-enterprise, rural markets, and supply chains."
    },
    {
        title: "Diploma in Agriculture Brochure",
        category: "Agriculture & Fisheries",
        size: "1.6 MB",
        file: "assets/brochure/Diploma-in-Agriculture_-Single-Page-Print-File.pdf",
        description: "Hands-on Diploma in Agriculture supported by soil testing labs, polyhouses, and experimental farm units."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("admissionForm");
    const disciplineSelect = document.getElementById("selectDiscipline");
    const programSelect = document.getElementById("selectProgram");
    const streamSelect = document.getElementById("selectStream");
    const mobileInput = document.getElementById("studentMobile");
    const feedbackEl = document.getElementById("admissionFeedback");

    const isValidEmail = (val) => {
        const trimmed = val.trim();
        return trimmed.length <= 150 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    };
    const isValidPhone = (val) => /^[0-9]{10}$/.test(val.trim());
    const isValidName = (val) => {
        const trimmed = val.trim();
        return trimmed.length >= 2 && trimmed.length <= 100;
    };

    const attachPhoneMask = (inputEl) => {
        if (!inputEl) return;
        inputEl.addEventListener("input", () => {
            inputEl.value = inputEl.value.replace(/\D/g, "").slice(0, 10);
        });
    };

    const scrollToAdmissionForm = () => {
        const target = document.getElementById("admissionsFormSection") || form;
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        const nameInput = document.getElementById("studentName");
        if (nameInput) nameInput.focus();
    };

    const populateSelect = (selectEl, placeholder, options = [], disablePlaceholder = true) => {
        if (!selectEl) return;
        selectEl.replaceChildren();
        const defaultOpt = document.createElement("option");
        defaultOpt.value = "";
        defaultOpt.textContent = placeholder;
        defaultOpt.disabled = disablePlaceholder;
        defaultOpt.selected = true;
        selectEl.appendChild(defaultOpt);

        options.forEach((value) => {
            const opt = document.createElement("option");
            opt.value = value;
            opt.textContent = value;
            selectEl.appendChild(opt);
        });
    };

    const applyAcademicSelectionToForm = (disciplineVal, programVal, streamVal) => {
        if (!disciplineSelect || !programSelect || !streamSelect) return;

        [disciplineSelect, programSelect, streamSelect].forEach((field) => {
            field.classList.remove("is-invalid");
        });

        if (!disciplineVal || !ACADEMIC_DATA[disciplineVal]) {
            disciplineSelect.value = "";
            populateSelect(programSelect, "SELECT PROGRAM *", []);
            populateSelect(streamSelect, "SELECT STREAMS *", []);
            return;
        }

        disciplineSelect.value = disciplineVal;
        const programs = ACADEMIC_DATA[disciplineVal] || {};
        populateSelect(programSelect, "SELECT PROGRAM *", Object.keys(programs));

        if (programVal && programs[programVal]) {
            programSelect.value = programVal;
            const streams = programs[programVal] || [];
            populateSelect(streamSelect, "SELECT STREAMS *", streams);
            if (streamVal && streams.includes(streamVal)) {
                streamSelect.value = streamVal;
            }
        } else {
            populateSelect(streamSelect, "SELECT STREAMS *", []);
        }
    };

    if (form && disciplineSelect && programSelect && streamSelect) {
        disciplineSelect.addEventListener("change", () => {
            const programs = ACADEMIC_DATA[disciplineSelect.value] || {};
            populateSelect(programSelect, "SELECT PROGRAM *", Object.keys(programs));
            populateSelect(streamSelect, "SELECT STREAMS *", []);
        });

        programSelect.addEventListener("change", () => {
            const discipline = ACADEMIC_DATA[disciplineSelect.value] || {};
            const streams = discipline[programSelect.value] || [];
            populateSelect(streamSelect, "SELECT STREAMS *", streams);
        });

        attachPhoneMask(mobileInput);

        form.querySelectorAll(".form-control").forEach((field) => {
            field.addEventListener("input", () => field.classList.remove("is-invalid"));
            field.addEventListener("change", () => field.classList.remove("is-invalid"));
        });

        let lastAdmissionSubmitAt = 0;

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            feedbackEl.textContent = "";
            feedbackEl.className = "form-feedback";

            const honeypot = document.getElementById("admissionWebsite");
            if (honeypot && honeypot.value.trim() !== "") {
                form.reset();
                return;
            }

            const now = Date.now();
            if (now - lastAdmissionSubmitAt < 2000) {
                feedbackEl.textContent = "Please wait a moment before submitting again.";
                feedbackEl.classList.add("form-feedback--error");
                return;
            }

            const requiredFields = Array.from(form.querySelectorAll("[required]"));
            let firstInvalid = null;

            requiredFields.forEach((field) => {
                let valid = true;
                if (field.type === "checkbox") {
                    valid = field.checked;
                } else if (field.type === "email") {
                    valid = isValidEmail(field.value);
                } else if (field.id === "studentMobile") {
                    valid = isValidPhone(field.value);
                } else if (field.id === "studentName") {
                    valid = isValidName(field.value);
                } else {
                    valid = field.value.trim() !== "";
                }

                if (!valid) {
                    field.classList.add("is-invalid");
                    if (!firstInvalid) firstInvalid = field;
                } else {
                    field.classList.remove("is-invalid");
                }
            });

            if (firstInvalid) {
                feedbackEl.textContent = "Please complete all required fields accurately.";
                feedbackEl.classList.add("form-feedback--error");
                firstInvalid.focus();
                return;
            }

            lastAdmissionSubmitAt = now;
            feedbackEl.textContent = "Thank you! Your application inquiry has been recorded.";
            feedbackEl.classList.add("form-feedback--success");
            form.reset();
            populateSelect(programSelect, "SELECT PROGRAM *", []);
            populateSelect(streamSelect, "SELECT STREAMS *", []);
        });
    }

    // Clone marquee track children once for seamless infinite slide loops
    const cloneMarqueeTrack = (trackId) => {
        const track = document.getElementById(trackId);
        if (!track) return;
        const items = Array.from(track.children);
        items.forEach((item) => {
            const clone = item.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            track.appendChild(clone);
        });
    };

    cloneMarqueeTrack("accreditationTrack");
    cloneMarqueeTrack("recruitersTrack");

    // Subtle count-up animation for University Key Metrics
    const metricValues = document.querySelectorAll(".metric-item__value[data-count]");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (metricValues.length && !prefersReducedMotion && "IntersectionObserver" in window) {
        const animateValue = (el) => {
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || "";
            const duration = 900;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                el.textContent = `${current}${suffix}`;
                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            };

            requestAnimationFrame(step);
        };

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateValue(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.35 }
        );

        metricValues.forEach((el) => observer.observe(el));
    }

    // Programme Finder: Tab Switching, Auto-Advancing Cascade & Keyword Search
    const tabFindCourse = document.getElementById("tabFindCourse");
    const tabSearchCourse = document.getElementById("tabSearchCourse");
    const finderCoursePanel = document.getElementById("finderCoursePanel");
    const finderSearchPanel = document.getElementById("finderSearchPanel");
    const finderSteps = Array.from(document.querySelectorAll(".finder-step"));
    const finderStepPanels = Array.from(document.querySelectorAll("[data-step-panel]"));

    const finderDiscipline = document.getElementById("finderDiscipline");
    const finderProgram = document.getElementById("finderProgram");
    const finderStream = document.getElementById("finderStream");
    const finderBreadcrumb = document.getElementById("finderBreadcrumb");
    const finderResultCard = document.getElementById("finderResultCard");
    const finderSearchInput = document.getElementById("finderSearchInput");
    const finderSearchResults = document.getElementById("finderSearchResults");

    const getDisciplineLabel = (key) => {
        if (!key) return "";
        if (FINDER_DISCIPLINE_LABELS[key]) return FINDER_DISCIPLINE_LABELS[key];
        if (!finderDiscipline) return "";
        const opt = Array.from(finderDiscipline.options).find((o) => o.value === key);
        return opt ? opt.textContent : key;
    };

    // Build the finder's discipline dropdown from FINDER_DISCIPLINE_LABELS so the
    // finder can show different labels/order than the admission form.
    if (finderDiscipline) {
        finderDiscipline.replaceChildren();
        const placeholderOpt = document.createElement("option");
        placeholderOpt.value = "";
        placeholderOpt.textContent = "Select Discipline";
        finderDiscipline.appendChild(placeholderOpt);
        Object.entries(FINDER_DISCIPLINE_LABELS).forEach(([key, label]) => {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = label;
            finderDiscipline.appendChild(opt);
        });
        finderDiscipline.value = "";
    }

    const switchFinderTab = (mode) => {
        if (!tabFindCourse || !tabSearchCourse || !finderCoursePanel || !finderSearchPanel) return;
        const isCourseMode = mode === "course";
        tabFindCourse.classList.toggle("is-active", isCourseMode);
        tabFindCourse.setAttribute("aria-selected", String(isCourseMode));
        tabSearchCourse.classList.toggle("is-active", !isCourseMode);
        tabSearchCourse.setAttribute("aria-selected", String(!isCourseMode));
        finderCoursePanel.hidden = !isCourseMode;
        finderSearchPanel.hidden = isCourseMode;

        if (!isCourseMode && finderSearchInput) {
            finderSearchInput.focus();
        }
    };

    if (tabFindCourse && tabSearchCourse) {
        tabFindCourse.addEventListener("click", () => switchFinderTab("course"));
        tabSearchCourse.addEventListener("click", () => switchFinderTab("search"));
    }

    const updateFinderUI = (activeStep) => {
        const hasDisc = Boolean(finderDiscipline && finderDiscipline.value);
        const hasProg = Boolean(finderProgram && finderProgram.value);
        const hasStream = Boolean(finderStream && finderStream.value);
        const stepOrder = { discipline: 0, program: 1, stream: 2 };
        const activeIdx = stepOrder[activeStep] ?? 0;

        finderSteps.forEach((btn) => {
            const name = btn.dataset.step;
            const idx = stepOrder[name] ?? 0;
            const isCurrent = name === activeStep;
            const isCompleted =
                (name === "discipline" && hasDisc && idx < activeIdx) ||
                (name === "program" && hasProg && idx < activeIdx) ||
                (name === "stream" && hasStream);

            const wasCompleted = btn.classList.contains("is-completed");
            btn.classList.toggle("is-active", isCurrent);
            btn.classList.toggle("is-completed", isCompleted);
            if (isCompleted && !wasCompleted) {
                // Restart the celebration animation on every fresh completion
                btn.classList.remove("finder-step--celebrate");
                void btn.offsetWidth;
                btn.classList.add("finder-step--celebrate");
            } else if (!isCompleted) {
                btn.classList.remove("finder-step--celebrate");
            }
            if (isCurrent) {
                btn.setAttribute("aria-current", "step");
            } else {
                btn.removeAttribute("aria-current");
            }
        });

        finderStepPanels.forEach((panel) => {
            panel.hidden = panel.dataset.stepPanel !== activeStep;
        });

        if (finderBreadcrumb) {
            finderBreadcrumb.replaceChildren();
            if (!hasDisc) {
                finderBreadcrumb.hidden = true;
            } else {
                finderBreadcrumb.hidden = false;

                const makeCrumb = (text, stepTarget) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "finder-crumb-btn";
                    btn.textContent = text;
                    btn.addEventListener("click", () => goToFinderStep(stepTarget, true));
                    return btn;
                };

                finderBreadcrumb.appendChild(makeCrumb(getDisciplineLabel(finderDiscipline.value), "discipline"));
                if (hasProg) {
                    finderBreadcrumb.appendChild(makeCrumb(finderProgram.value, "program"));
                }
                if (hasStream) {
                    finderBreadcrumb.appendChild(makeCrumb(finderStream.value, "stream"));
                }

                const resetBtn = document.createElement("button");
                resetBtn.type = "button";
                resetBtn.className = "finder-crumb-btn finder-crumb-btn--reset";
                resetBtn.textContent = "Reset";
                resetBtn.addEventListener("click", resetProgrammeFinder);
                finderBreadcrumb.appendChild(resetBtn);
            }
        }

        if (finderResultCard) {
            if (hasDisc && hasProg && hasStream) {
                finderResultCard.replaceChildren();

                const info = document.createElement("div");
                const meta = document.createElement("div");
                meta.className = "finder-result-card__meta";

                const discBadge = document.createElement("span");
                discBadge.className = "finder-result-badge";
                discBadge.textContent = getDisciplineLabel(finderDiscipline.value);

                const progBadge = document.createElement("span");
                progBadge.className = "finder-result-badge finder-result-badge--program";
                progBadge.textContent = finderProgram.value;

                meta.appendChild(discBadge);
                meta.appendChild(progBadge);

                const title = document.createElement("h3");
                title.className = "finder-result-card__title";
                title.textContent = finderStream.value;

                const statusNote = document.createElement("p");
                statusNote.className = "finder-result-card__status";
                statusNote.textContent = "Admission form pre-filled above with your selected Discipline, Programme & Stream.";

                info.appendChild(meta);
                info.appendChild(title);
                info.appendChild(statusNote);

                const actions = document.createElement("div");
                actions.className = "finder-result-card__actions";

                const applyBtn = document.createElement("button");
                applyBtn.type = "button";
                applyBtn.className = "finder-action-btn finder-action-btn--primary";
                applyBtn.textContent = "Apply Now";
                applyBtn.addEventListener("click", () => {
                    syncAdmissionFormFromFinder();
                    scrollToAdmissionForm();
                });

                const changeBtn = document.createElement("button");
                changeBtn.type = "button";
                changeBtn.className = "finder-action-btn finder-action-btn--ghost";
                changeBtn.textContent = "Start Over";
                changeBtn.addEventListener("click", resetProgrammeFinder);

                actions.appendChild(applyBtn);
                actions.appendChild(changeBtn);

                finderResultCard.appendChild(info);
                finderResultCard.appendChild(actions);
                finderResultCard.hidden = false;
            } else {
                finderResultCard.hidden = true;
                finderResultCard.replaceChildren();
            }
        }
    };

    const goToFinderStep = (stepName, focusField = false) => {
        let target = stepName;
        if (target === "program" && !(finderDiscipline && finderDiscipline.value)) {
            target = "discipline";
        } else if (target === "stream") {
            if (!(finderDiscipline && finderDiscipline.value)) {
                target = "discipline";
            } else if (!(finderProgram && finderProgram.value)) {
                target = "program";
            }
        }

        updateFinderUI(target);

        if (focusField) {
            const fieldMap = {
                discipline: finderDiscipline,
                program: finderProgram,
                stream: finderStream
            };
            const el = fieldMap[target];
            if (el) el.focus();
        }
    };

    const syncAdmissionFormFromFinder = () => {
        const discVal = finderDiscipline ? finderDiscipline.value : "";
        let progVal = finderProgram ? finderProgram.value : "";
        let streamVal = finderStream ? finderStream.value : "";

        // The form still uses ACADEMIC_DATA: translate renamed streams back to the
        // form's names, and pre-fill programme/stream only when that exact
        // programme/stream exists there. Never inject options the form lacks.
        const formPrograms = ACADEMIC_DATA[discVal] || {};
        if (progVal && !formPrograms[progVal]) {
            progVal = "";
            streamVal = "";
        }
        if (streamVal) {
            const formStream = FINDER_TO_FORM_NAME[streamVal] || streamVal;
            const formStreams = formPrograms[progVal] || [];
            if (formStreams.includes(formStream)) {
                streamVal = formStream;
            } else {
                progVal = "";
                streamVal = "";
            }
        }

        applyAcademicSelectionToForm(discVal, progVal, streamVal);
    };

    const resetProgrammeFinder = () => {
        if (!finderDiscipline || !finderProgram || !finderStream) return;
        finderDiscipline.value = "";
        populateSelect(finderProgram, "Select Programmes", [], false);
        populateSelect(finderStream, "Select Streams", [], false);
        syncAdmissionFormFromFinder();
        goToFinderStep("discipline", true);
    };

    if (finderDiscipline && finderProgram && finderStream) {
        finderDiscipline.addEventListener("change", () => {
            const discVal = finderDiscipline.value;
            const programs = FINDER_DATA[discVal] || {};
            populateSelect(finderProgram, "Select Programmes", Object.keys(programs), false);
            populateSelect(finderStream, "Select Streams", [], false);
            syncAdmissionFormFromFinder();

            if (discVal) {
                goToFinderStep("program", true);
            } else {
                goToFinderStep("discipline");
            }
        });

        finderProgram.addEventListener("change", () => {
            const discVal = finderDiscipline.value;
            const progVal = finderProgram.value;
            const streams = (FINDER_DATA[discVal] && FINDER_DATA[discVal][progVal]) || [];
            populateSelect(finderStream, "Select Streams", streams, false);
            syncAdmissionFormFromFinder();

            if (progVal) {
                goToFinderStep("stream", true);
            } else {
                goToFinderStep("program");
            }
        });

        finderStream.addEventListener("change", () => {
            syncAdmissionFormFromFinder();
            goToFinderStep("stream");
        });
    }

    finderSteps.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.step) goToFinderStep(btn.dataset.step, true);
        });
    });

    // Keyword Search across all TNU programmes & streams
    if (finderSearchInput && finderSearchResults) {
        const allCourseEntries = [];
        Object.entries(FINDER_DATA).forEach(([discKey, programs]) => {
            const discLabel = getDisciplineLabel(discKey);
            Object.entries(programs).forEach(([progKey, streams]) => {
                streams.forEach((streamName) => {
                    allCourseEntries.push({
                        discKey,
                        discLabel,
                        progKey,
                        streamName,
                        haystack: `${discLabel} ${progKey} ${streamName}`.toLowerCase()
                    });
                });
            });
        });

        finderSearchInput.addEventListener("input", () => {
            const query = finderSearchInput.value.trim().toLowerCase();
            finderSearchResults.replaceChildren();

            if (!query) {
                finderSearchResults.hidden = true;
                return;
            }

            const matches = allCourseEntries.filter((entry) => entry.haystack.includes(query));
            finderSearchResults.hidden = false;

            if (!matches.length) {
                const empty = document.createElement("p");
                empty.className = "finder-search-empty";
                empty.textContent = "No matching programmes or streams found. Try another keyword.";
                finderSearchResults.appendChild(empty);
                return;
            }

            matches.slice(0, 20).forEach((entry) => {
                const itemBtn = document.createElement("button");
                itemBtn.type = "button";
                itemBtn.className = "finder-search-item";

                const textWrap = document.createElement("div");
                const title = document.createElement("div");
                title.className = "finder-search-item__title";
                title.textContent = entry.streamName;

                const sub = document.createElement("div");
                sub.className = "finder-search-item__sub";
                sub.textContent = `${entry.discLabel} • ${entry.progKey}`;

                textWrap.appendChild(title);
                textWrap.appendChild(sub);

                const cta = document.createElement("span");
                cta.className = "finder-search-item__cta";
                cta.textContent = "Select →";

                itemBtn.appendChild(textWrap);
                itemBtn.appendChild(cta);

                itemBtn.addEventListener("click", () => {
                    if (finderDiscipline && finderProgram && finderStream) {
                        finderDiscipline.value = entry.discKey;
                        const programs = FINDER_DATA[entry.discKey] || {};
                        populateSelect(finderProgram, "Select Programmes", Object.keys(programs), false);
                        finderProgram.value = entry.progKey;
                        populateSelect(finderStream, "Select Streams", programs[entry.progKey] || [], false);
                        finderStream.value = entry.streamName;
                        syncAdmissionFormFromFinder();
                        switchFinderTab("course");
                        goToFinderStep("stream");
                    }
                });

                finderSearchResults.appendChild(itemBtn);
            });
        });
    }

    // Shared Step-Slide Auto Carousel Helper (hold -> forward .is-sliding -> seamless loop)
    const createStepSlider = ({
        carouselEl,
        trackEl,
        baseItems,
        getPerView,
        holdMs = 3000,
        slideMs = 650,
        onBuildControls,
        onPageChange
    }) => {
        if (!carouselEl || !trackEl || !baseItems.length) return null;

        let currentPage = 0;
        let isWrapping = false;
        let isTouchDragging = false;
        let holdTimer = null;
        let settleTimer = null;

        const getTotalPages = () => Math.max(1, Math.ceil(baseItems.length / getPerView()));

        const clearTimers = () => {
            if (holdTimer) {
                clearTimeout(holdTimer);
                holdTimer = null;
            }
            if (settleTimer) {
                clearTimeout(settleTimer);
                settleTimer = null;
            }
        };

        const setTrackOffset = (offsetPx, animate) => {
            if (!animate) {
                trackEl.classList.remove("is-sliding");
                trackEl.style.transform = `translateX(-${offsetPx}px)`;
                void trackEl.offsetWidth;
                return;
            }
            trackEl.classList.add("is-sliding");
            trackEl.style.transform = `translateX(-${offsetPx}px)`;
        };

        const rebuildClones = () => {
            trackEl.querySelectorAll("[data-clone='true']").forEach((el) => el.remove());
            const perView = getPerView();
            if (getTotalPages() <= 1) return;

            baseItems.slice(0, perView).forEach((origEl) => {
                const clone = origEl.cloneNode(true);
                clone.setAttribute("data-clone", "true");
                clone.setAttribute("aria-hidden", "true");
                trackEl.appendChild(clone);
            });
        };

        const scheduleNextSlide = () => {
            clearTimers();
            if (isTouchDragging || getTotalPages() <= 1) return;

            holdTimer = setTimeout(() => {
                goToPage(currentPage + 1, true);
            }, holdMs);
        };

        const goToPage = (pageIndex, animate = true) => {
            clearTimers();
            const perView = getPerView();
            const totalPages = getTotalPages();
            const allItems = Array.from(trackEl.children);

            if (isWrapping) {
                isWrapping = false;
                setTrackOffset(0, false);
            }

            if (animate && pageIndex >= totalPages && totalPages > 1) {
                const cloneStart = allItems[baseItems.length];
                const wrapOffset = cloneStart ? cloneStart.offsetLeft : 0;
                currentPage = 0;
                isWrapping = true;
                setTrackOffset(wrapOffset, true);
                if (onPageChange) onPageChange(0);

                settleTimer = setTimeout(() => {
                    if (isWrapping) {
                        isWrapping = false;
                        setTrackOffset(0, false);
                    }
                    scheduleNextSlide();
                }, slideMs + 40);
                return;
            }

            isWrapping = false;
            currentPage = ((pageIndex % totalPages) + totalPages) % totalPages;
            const startIdx = Math.min(currentPage * perView, Math.max(0, baseItems.length - perView));
            const targetEl = baseItems[startIdx];
            const offset = targetEl ? targetEl.offsetLeft : 0;

            setTrackOffset(offset, animate);
            if (onPageChange) onPageChange(currentPage);

            if (animate) {
                settleTimer = setTimeout(scheduleNextSlide, slideMs + 40);
            } else {
                scheduleNextSlide();
            }
        };

        let touchStartX = 0;
        carouselEl.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].clientX;
            isTouchDragging = true;
            clearTimers();
        }, { passive: true });

        carouselEl.addEventListener("touchend", (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            isTouchDragging = false;
            if (Math.abs(deltaX) > 45) {
                goToPage(deltaX < 0 ? currentPage + 1 : currentPage - 1, true);
            } else {
                scheduleNextSlide();
            }
        }, { passive: true });

        let lastPerView = getPerView();
        window.addEventListener("resize", () => {
            isWrapping = false;
            const perView = getPerView();
            if (perView !== lastPerView) {
                lastPerView = perView;
                rebuildClones();
                if (onBuildControls) onBuildControls(getTotalPages(), (idx) => goToPage(idx, true));
            }
            goToPage(Math.min(currentPage, getTotalPages() - 1), false);
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                clearTimers();
            } else {
                isWrapping = false;
                goToPage(currentPage, false);
            }
        });

        rebuildClones();
        if (onBuildControls) onBuildControls(getTotalPages(), (idx) => goToPage(idx, true));
        goToPage(0, false);
        return { goToPage };
    };

    // Students Speak Auto-Sliding Testimonials Carousel (3s hold, smooth forward slide)
    const testimonialsCarousel = document.getElementById("testimonialsCarousel");
    const testimonialsTrack = document.getElementById("testimonialsTrack");
    const testimonialsDots = document.getElementById("testimonialsDots");

    if (testimonialsCarousel && testimonialsTrack && testimonialsDots) {
        const createStarSvg = () => {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 24 24");
            svg.setAttribute("fill", "currentColor");
            svg.setAttribute("aria-hidden", "true");
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", "M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z");
            svg.appendChild(path);
            return svg;
        };

        const baseCards = TESTIMONIALS_DATA.map((item) => {
            const card = document.createElement("article");
            card.className = "testimonial-card";

            const top = document.createElement("div");
            top.className = "testimonial-card__top";

            const avatar = document.createElement("div");
            avatar.className = "testimonial-avatar";
            avatar.style.setProperty("--avatar-bg", item.avatarBg);
            avatar.setAttribute("aria-hidden", "true");
            avatar.textContent = item.initials;

            const stars = document.createElement("div");
            stars.className = "testimonial-stars";
            stars.setAttribute("aria-label", "5 out of 5 stars");
            for (let s = 0; s < 5; s++) {
                stars.appendChild(createStarSvg());
            }

            top.appendChild(avatar);
            top.appendChild(stars);

            const heading = document.createElement("div");
            heading.className = "testimonial-card__heading";

            const name = document.createElement("h3");
            name.className = "testimonial-card__name";
            name.textContent = item.name;

            const tag = document.createElement("span");
            tag.className = `testimonial-card__tag${item.role === "Alumni" ? " testimonial-card__tag--alumni" : ""}`;
            tag.textContent = item.role;

            heading.appendChild(name);
            heading.appendChild(tag);

            const meta = document.createElement("p");
            meta.className = "testimonial-card__meta";
            meta.textContent = item.meta;

            const quote = document.createElement("blockquote");
            quote.className = "testimonial-card__quote";
            quote.textContent = `“${item.quote}”`;

            card.appendChild(top);
            card.appendChild(heading);
            card.appendChild(meta);
            card.appendChild(quote);
            testimonialsTrack.appendChild(card);
            return card;
        });

        createStepSlider({
            carouselEl: testimonialsCarousel,
            trackEl: testimonialsTrack,
            baseItems: baseCards,
            holdMs: 3000,
            slideMs: 650,
            getPerView: () => {
                if (window.innerWidth <= 640) return 1;
                if (window.innerWidth <= 1024) return 2;
                return 3;
            },
            onBuildControls: (totalPages, jumpTo) => {
                testimonialsDots.replaceChildren();
                for (let i = 0; i < totalPages; i++) {
                    const dot = document.createElement("button");
                    dot.type = "button";
                    dot.className = "testimonials-dot";
                    dot.setAttribute("role", "tab");
                    dot.setAttribute("aria-label", `Go to slide ${i + 1} of ${totalPages}`);
                    dot.addEventListener("click", () => jumpTo(i));
                    testimonialsDots.appendChild(dot);
                }
            },
            onPageChange: (activePage) => {
                Array.from(testimonialsDots.children).forEach((dot, idx) => {
                    const isActive = idx === activePage;
                    dot.classList.toggle("is-active", isActive);
                    dot.setAttribute("aria-selected", String(isActive));
                });
            }
        });
    }

    // Practical Learning & Research Facilities Sliding Showcase
    const labsCarousel = document.getElementById("labsCarousel");
    const labsTrack = document.getElementById("labsTrack");
    const labsTabs = document.getElementById("labsTabs");
    const labsDots = document.getElementById("labsDots");

    if (labsCarousel && labsTrack && labsTabs && labsDots) {
        const labSlides = RESEARCH_LABS_DATA.map((lab) => {
            const slide = document.createElement("article");
            slide.className = "lab-slide";
            slide.dataset.labId = lab.id;

            const media = document.createElement("div");
            media.className = "lab-slide__media";

            const img = document.createElement("img");
            img.src = lab.image;
            img.alt = lab.alt;
            img.loading = "lazy";
            img.decoding = "async";
            media.appendChild(img);

            const content = document.createElement("div");
            content.className = "lab-slide__content";

            const title = document.createElement("h3");
            title.className = "lab-slide__title";
            title.textContent = lab.title;

            const divider = document.createElement("div");
            divider.className = "lab-slide__divider";
            divider.setAttribute("aria-hidden", "true");

            const desc = document.createElement("p");
            desc.className = "lab-slide__desc";
            desc.textContent = lab.description;

            content.appendChild(title);
            content.appendChild(divider);
            content.appendChild(desc);

            slide.appendChild(media);
            slide.appendChild(content);
            labsTrack.appendChild(slide);
            return slide;
        });

        createStepSlider({
            carouselEl: labsCarousel,
            trackEl: labsTrack,
            baseItems: labSlides,
            holdMs: 3500,
            slideMs: 650,
            getPerView: () => 1,
            onBuildControls: (totalPages, jumpTo) => {
                labsTabs.replaceChildren();
                labsDots.replaceChildren();
                RESEARCH_LABS_DATA.slice(0, totalPages).forEach((lab, idx) => {
                    const tab = document.createElement("button");
                    tab.type = "button";
                    tab.className = "labs-tab";
                    tab.setAttribute("role", "tab");
                    tab.textContent = lab.title;
                    tab.addEventListener("click", () => jumpTo(idx));
                    labsTabs.appendChild(tab);

                    const dot = document.createElement("span");
                    dot.className = "labs-dot";
                    labsDots.appendChild(dot);
                });
            },
            onPageChange: (activePage) => {
                Array.from(labsTabs.children).forEach((tab, idx) => {
                    const isActive = idx === activePage;
                    tab.classList.toggle("is-active", isActive);
                    tab.setAttribute("aria-selected", String(isActive));
                });
                Array.from(labsDots.children).forEach((dot, idx) => {
                    dot.classList.toggle("is-active", idx === activePage);
                });
            }
        });
    }

    // Frequently Asked Questions Accordion
    const faqAccordion = document.getElementById("faqAccordion");
    if (faqAccordion) {
        const faqItems = Array.from(faqAccordion.querySelectorAll(".faq-item"));

        faqItems.forEach((item) => {
            const trigger = item.querySelector(".faq-item__trigger");
            if (!trigger) return;

            trigger.addEventListener("click", () => {
                const isAlreadyOpen = item.classList.contains("is-open");

                faqItems.forEach((other) => {
                    other.classList.remove("is-open");
                    const otherTrigger = other.querySelector(".faq-item__trigger");
                    if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
                });

                if (!isAlreadyOpen) {
                    item.classList.add("is-open");
                    trigger.setAttribute("aria-expanded", "true");
                }
            });
        });
    }

    // Sticky Quick Actions: Apply Now & Brochure Modal
    const stickyApplyBtn = document.getElementById("stickyApplyBtn");
    const stickyBrochureBtn = document.getElementById("stickyBrochureBtn");
    const brochureModal = document.getElementById("brochureModal");
    const brochureModalClose = document.getElementById("brochureModalClose");
    const brochureForm = document.getElementById("brochureForm");
    const brochureName = document.getElementById("brochureName");
    const brochurePhone = document.getElementById("brochurePhone");
    const brochureEmail = document.getElementById("brochureEmail");
    const brochureFeedback = document.getElementById("brochureFeedback");

    if (stickyApplyBtn) {
        stickyApplyBtn.addEventListener("click", scrollToAdmissionForm);
    }

    if (brochureModal && stickyBrochureBtn && brochureForm) {
        let lastFocusedTrigger = null;

        const getModalFocusable = () => {
            return Array.from(
                brochureModal.querySelectorAll(
                    "a[href], button:not([disabled]), input:not([type='hidden']):not([disabled]):not([tabindex='-1']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
                )
            ).filter((el) => el.offsetParent !== null);
        };

        const openBrochureModal = (triggerEl) => {
            lastFocusedTrigger = triggerEl || document.activeElement;
            brochureModal.hidden = false;
            document.body.style.overflow = "hidden";
            if (brochureFeedback) {
                brochureFeedback.textContent = "";
                brochureFeedback.className = "form-feedback";
            }
            if (brochureName) brochureName.focus();
        };

        const closeBrochureModal = () => {
            brochureModal.hidden = true;
            document.body.style.overflow = "";
            if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
                lastFocusedTrigger.focus();
            }
            lastFocusedTrigger = null;
        };

        stickyBrochureBtn.addEventListener("click", () => openBrochureModal(stickyBrochureBtn));

        document.querySelectorAll("[data-open-brochure-modal='true']").forEach((trigger) => {
            trigger.addEventListener("click", (e) => {
                e.preventDefault();
                openBrochureModal(trigger);
            });
        });

        if (brochureModalClose) {
            brochureModalClose.addEventListener("click", closeBrochureModal);
        }

        brochureModal.querySelectorAll("[data-close-modal='true']").forEach((el) => {
            el.addEventListener("click", closeBrochureModal);
        });

        document.addEventListener("keydown", (e) => {
            if (brochureModal.hidden) return;
            if (e.key === "Escape") {
                closeBrochureModal();
                return;
            }
            if (e.key === "Tab") {
                const focusables = getModalFocusable();
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        attachPhoneMask(brochurePhone);

        [brochureName, brochurePhone, brochureEmail].forEach((field) => {
            if (!field) return;
            field.addEventListener("input", () => field.classList.remove("is-invalid"));
        });

        let lastBrochureSubmitAt = 0;

        brochureForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (brochureFeedback) {
                brochureFeedback.textContent = "";
                brochureFeedback.className = "form-feedback";
            }

            const honeypot = document.getElementById("brochureWebsite");
            if (honeypot && honeypot.value.trim() !== "") {
                brochureForm.reset();
                closeBrochureModal();
                return;
            }

            const now = Date.now();
            if (now - lastBrochureSubmitAt < 2000) {
                if (brochureFeedback) {
                    brochureFeedback.textContent = "Please wait a moment before submitting again.";
                    brochureFeedback.classList.add("form-feedback--error");
                }
                return;
            }

            let firstInvalid = null;
            if (!brochureName || !isValidName(brochureName.value)) {
                brochureName && brochureName.classList.add("is-invalid");
                firstInvalid = firstInvalid || brochureName;
            }
            if (!brochurePhone || !isValidPhone(brochurePhone.value)) {
                brochurePhone && brochurePhone.classList.add("is-invalid");
                firstInvalid = firstInvalid || brochurePhone;
            }
            if (!brochureEmail || !isValidEmail(brochureEmail.value)) {
                brochureEmail && brochureEmail.classList.add("is-invalid");
                firstInvalid = firstInvalid || brochureEmail;
            }

            if (firstInvalid) {
                if (brochureFeedback) {
                    brochureFeedback.textContent = "Please enter your full name, 10-digit phone number, and valid email address.";
                    brochureFeedback.classList.add("form-feedback--error");
                }
                firstInvalid.focus();
                return;
            }

            lastBrochureSubmitAt = now;
            brochureForm.reset();
            closeBrochureModal();
            window.location.href = "brochures.html";
        });
    }

    // Dedicated Brochures Page Renderer (brochures.html)
    const brochuresGrid = document.getElementById("brochuresGrid");
    const brochureFilters = document.getElementById("brochureFilters");
    const brochureSearchInput = document.getElementById("brochureSearchInput");

    if (brochuresGrid && brochureFilters) {
        const categories = ["All", ...new Set(BROCHURES_DATA.map((b) => b.category))];
        let activeCategory = "All";

        const renderBrochures = () => {
            const query = brochureSearchInput ? brochureSearchInput.value.trim().toLowerCase() : "";
            brochuresGrid.replaceChildren();

            const filtered = BROCHURES_DATA.filter((item) => {
                const matchesCat = activeCategory === "All" || item.category === activeCategory;
                const matchesQuery =
                    !query ||
                    item.title.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query);
                return matchesCat && matchesQuery;
            });

            if (!filtered.length) {
                const emptyMsg = document.createElement("p");
                emptyMsg.className = "brochure-card__desc";
                emptyMsg.textContent = "No brochures match your search. Try clearing the filter.";
                brochuresGrid.appendChild(emptyMsg);
                return;
            }

            filtered.forEach((item) => {
                const card = document.createElement("article");
                card.className = "brochure-card";

                const body = document.createElement("div");

                const meta = document.createElement("div");
                meta.className = "brochure-card__meta";

                const cat = document.createElement("span");
                cat.className = "brochure-card__category";
                cat.textContent = item.category;

                const size = document.createElement("span");
                size.className = "brochure-card__size";
                size.textContent = `PDF · ${item.size}`;

                meta.appendChild(cat);
                meta.appendChild(size);

                const title = document.createElement("h2");
                title.className = "brochure-card__title";
                title.textContent = item.title;

                const desc = document.createElement("p");
                desc.className = "brochure-card__desc";
                desc.textContent = item.description;

                body.appendChild(meta);
                body.appendChild(title);
                body.appendChild(desc);

                const actions = document.createElement("div");
                actions.className = "brochure-card__actions";

                const dlLink = document.createElement("a");
                dlLink.href = item.file;
                dlLink.download = item.file.split("/").pop();
                dlLink.className = "brochure-btn brochure-btn--primary";
                dlLink.textContent = "Download PDF";

                const viewLink = document.createElement("a");
                viewLink.href = item.file;
                viewLink.target = "_blank";
                viewLink.rel = "noopener noreferrer";
                viewLink.className = "brochure-btn brochure-btn--ghost";
                viewLink.textContent = "View";

                actions.appendChild(dlLink);
                actions.appendChild(viewLink);

                card.appendChild(body);
                card.appendChild(actions);
                brochuresGrid.appendChild(card);
            });
        };

        categories.forEach((cat) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `brochure-filter-btn${cat === "All" ? " is-active" : ""}`;
            btn.textContent = cat;
            btn.addEventListener("click", () => {
                activeCategory = cat;
                brochureFilters.querySelectorAll(".brochure-filter-btn").forEach((b) => {
                    b.classList.toggle("is-active", b === btn);
                });
                renderBrochures();
            });
            brochureFilters.appendChild(btn);
        });

        if (brochureSearchInput) {
            brochureSearchInput.addEventListener("input", renderBrochures);
        }

        renderBrochures();
    }
});
