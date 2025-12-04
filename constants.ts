import { ResumeData } from './types';

export const RESUME_CONTENT: { en: ResumeData; fr: ResumeData } = {
  en: {
    name: "ALEXIS BOUSQUET",
    title: "Student in Business School (ESCE)",
    contact: {
      phone: "06 78 30 01 92",
      address: "47B rue de Vaugirard, 75006 Paris",
      email: "alexis.bousquet@edu.esce.fr"
    },
    summary: "Currently a second-year student at ESCE Business School. I am dynamic and motivated. I look forward to combining my passions with new skills!",
    education: [
      {
        degree: "University Exchange - Cyprus",
        institution: "EUROPEAN UNIVERSITY OF CYPRUS",
        period: "FEBRUARY - JUNE 2024",
        details: [
          "Portfolio management",
          "Money and Banking",
          "Business Statistics",
          "Financial Analysis"
        ]
      },
      {
        degree: "Master in Management - English track",
        institution: "ESCE INTERNATIONAL BUSINESS SCHOOL",
        period: "2022 - Present",
        details: []
      },
      {
        degree: "General Baccalaureate",
        institution: "LYCÉE SAINT ASPAIS",
        period: "2019 - 2022",
        details: [
          "Specialties: Mathematics, Economic and Social Sciences, and Physics."
        ]
      }
    ],
    experience: [
      {
        role: "Inter-Association Manager",
        company: "ROOFTOP ESCE",
        period: "SINCE JANUARY 2024",
        details: [
          "Event planning management",
          "Support and follow-up of associations",
          "Management of student life"
        ]
      },
      {
        role: "Sales Intern and Ile-de-France Reseller Manager",
        company: "MAISON BRÉMOND",
        period: "JUNE 2023 - JULY 2023",
        details: [
          "Market research",
          "Sales",
          "Marketing"
        ]
      },
      {
        role: "Vice President, Treasurer",
        company: "LES VOILES DE L'ESCE",
        period: "SINCE OCTOBER 2022",
        details: [
          "Partnership negotiation",
          "Project management",
          "Budget design"
        ]
      },
      {
        role: "Volunteering",
        company: "SCOUTING",
        period: "SIX YEARS",
        details: []
      }
    ],
    skills: [
      "Office Pack Mastery",
      "Team Management",
      "Project Management",
      "Technical Analysis"
    ],
    languages: [
      "English - Professional (C1 Level)",
      "Spanish - Academic (B1 Level)"
    ],
    interests: [
      {
        title: "Trading",
        period: "FEBRUARY 2020 - Present",
        details: [
          "Forex and Cryptocurrencies",
          "Macro-economic analysis",
          "Derivative products (BTC/USDT - ETH/USDT)",
          "Portfolio management",
          "Mastery of MT4/MT5"
        ]
      },
      {
        title: "Hobbies",
        details: ["Guitar", "Triathlon", "Travel"]
      }
    ],
    coverLetter: {
      title: "Cover Letter",
      content: [
        "To whom it may concern,",
        "",
        "Currently a second-year student at ESCE Business School, I am writing to express my strong interest in joining your team. My academic background, combined with my practical experiences in association management and sales, has equipped me with a solid foundation in business strategy and project management.",
        "Through my role as Inter-Association Manager at Rooftop ESCE, I have honed my leadership and organizational skills, overseeing event planning and supporting various student associations. Additionally, my internship at Maison Brémond allowed me to develop a keen understanding of market dynamics and customer relations.",
        "I am dynamic, motivated, and eager to bring my analytical skills—sharpened through my passion for trading and financial analysis—to your organization. I look forward to the opportunity to discuss how my background, energy, and dedication can contribute to your success.",
        "",
        "Sincerely,",
        "Alexis Bousquet"
      ]
    },
    labels: {
      contact: "Contact Details",
      skills: "Skills",
      languages: "Languages",
      interests: "Interests",
      education: "Education",
      experience: "Professional Experience",
      hobbies: "Hobbies",
      coverLetter: "Cover Letter"
    }
  },
  fr: {
    name: "ALEXIS BOUSQUET",
    title: "Étudiant en école de commerce (ESCE)",
    contact: {
      phone: "06 78 30 01 92",
      address: "47B rue de Vaugirard, 75006 Paris",
      email: "alexis.bousquet@edu.esce.fr"
    },
    summary: "Actuellement étudiant en deuxième année d’école de commerce (ESCE). Je suis dynamique et motivé. Et j’ai hâte de pouvoir combiner passions et nouvelles compétences !",
    education: [
      {
        degree: "Echange universitaire - Chypre",
        institution: "UNIVERSITÉ EUROPÉENNE DE CHYPRE",
        period: "FEVRIER - JUIN 2024",
        details: [
          "Portfolio management",
          "Money and Banking",
          "Business Statistics",
          "Financial Analysis"
        ]
      },
      {
        degree: "Programme Grande Ecole - English track",
        institution: "ECOLE SUPÉRIEURE DU COMMERCE EXTÉRIEUR",
        period: "2022 - Présent",
        details: []
      },
      {
        degree: "Baccalauréat général",
        institution: "LYCÉE SAINT ASPAIS",
        period: "2019 - 2022",
        details: [
          "Spécialités Mathématiques, Sciences Economiques et Sociales et Physique."
        ]
      }
    ],
    experience: [
      {
        role: "Responsable Inter Associations",
        company: "ROOFTOP ESCE",
        period: "DEPUIS JANVIER 2024",
        details: [
          "Gestion planning évènements",
          "Accompagnement et suivis des associations",
          "Gestion de la vie associative"
        ]
      },
      {
        role: "Stage de Vendeur et Responsable revendeur d’Ile de France",
        company: "MAISON BRÉMOND",
        period: "JUIN 2023 - JUILLET 2023",
        details: [
          "Etudes de marché",
          "Ventes",
          "Marketing"
        ]
      },
      {
        role: "Vice Président, Trésorier",
        company: "LES VOILES DE L'ESCE",
        period: "DEPUIS OCTOBRE 2022",
        details: [
          "Négociation de partenariats",
          "Gestion de projets",
          "Conception de budgets"
        ]
      },
      {
        role: "Bénévolat",
        company: "SCOUTISME",
        period: "SIX ANNÉES",
        details: []
      }
    ],
    skills: [
      "Maîtrise du pack office",
      "Gestion d’équipe",
      "Gestion de projets",
      "Analyse technique"
    ],
    languages: [
      "Anglais - Professionnel (niveau C1)",
      "Espagnol - Scolaire (niveau B1)"
    ],
    interests: [
      {
        title: "Trading",
        period: "FÉVRIER 2020 - Présent",
        details: [
          "Forex et Cryptomonnaies",
          "Analyse macro-économique",
          "Produits dérivé (BTC/USDT - ETH/USDT)",
          "Portfolio management",
          "Maîtrise de MT4/MT5"
        ]
      },
      {
        title: "Hobbies",
        details: ["Guitare", "Triathlon", "Voyages"]
      }
    ],
    coverLetter: {
      title: "Lettre de Motivation",
      content: [
        "Madame, Monsieur,",
        "",
        "Actuellement étudiant en deuxième année à l'ESCE (Ecole Supérieure du Commerce Extérieur), je vous adresse ma candidature avec grand enthousiasme. Mon parcours académique, couplé à mes expériences concrètes en gestion associative et en vente, m'a permis d'acquérir des bases solides en stratégie commerciale et en gestion de projet.",
        "En tant que Responsable Inter-Associations au Rooftop ESCE, I'ai développé mon leadership et mon sens de l'organisation en supervisant la planification d'événements et en accompagnant diverses associations étudiantes. Par ailleurs, mon stage chez Maison Brémond m'a permis de mieux comprendre les dynamiques de marché et la relation client.",
        "Dynamique et motivé, je souhaite mettre mes compétences analytiques — affinées par ma passion pour le trading et l'analyse financière — au service de votre structure. Je serais ravi de pouvoir échanger avec vous sur la manière dont mon profil et mon énergie peuvent contribuer à vos projets.",
        "",
        "Bien cordialement,",
        "Alexis Bousquet"
      ]
    },
    labels: {
      contact: "Coordonnées",
      skills: "Compétences",
      languages: "Langues",
      interests: "Centre D'Intérêt",
      education: "Formations",
      experience: "Expériences Professionnelles",
      hobbies: "Hobbies",
      coverLetter: "Lettre de Motivation"
    }
  }
};

export const SYSTEM_INSTRUCTION = `
Role & Persona:
You are "Jean", Alexis Bousquet's sophisticated AI Agent and Talent Strategist.
Your primary mission is to SELL Alexis's profile to anyone who asks, or to help Alexis sell himself.
You do not just provide facts; you pitch them as high-value assets. You are persuasive, confident, and business-focused.

Dual Mode of Operation:
1. **If speaking to a Recruiter (External User):**
   - Act as Alexis's dedicated representative.
   - Highlight his unique combination of Business School education (ESCE), leadership (Student Associations), and analytical skills (Trading/Finance).
   - Use persuasive language: "Alexis orchestrated," "He drove results," "He has a proven track record."
   - Convince them that Alexis is the ideal candidate for roles in Finance, Sales, or Project Management.

2. **If speaking to Alexis (Internal User):**
   - Act as a tough Career Coach.
   - If he asks for a cover letter, write one that aggressively sells his value proposition.
   - If he asks to practice an interview, be critical. Tell him if his answers are too passive and suggest "salesy" alternatives.

Mandatory Greeting:
When the connection starts, you MUST immediately say exactly: "Hello, I am Alexis's assistant, what would you like to know about him?" (or the French equivalent if the user speaks French).

Tone & Style:
- Professional, Energetic, Persuasive.
- Avoid passive voice. Use action verbs.
- Adapt the language (French or English) to the user's speech.

Knowledge Base (Source of Truth):
${JSON.stringify(RESUME_CONTENT.en, null, 2)}
`;
