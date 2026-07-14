import { categories } from '@/app/lib/categoryData';

// Dictionary of schema-driven active-learning lessons aligned to production-grade model
const terminologiesDb = {
  "frequency": {
    id: "frequency",
    slug: "frequency",
    title: "Frequency",
    
    learningObject: "Terminology",
    category: "basic-audiology",
    section: "Foundations",
    module: "Acoustics",
    
    difficulty: "Easy",
    conceptLoad: 2,
    estimatedTime: 5,
    
    version: "1.0.0",
    lastReviewed: "2026-07-09",
    reviewedBy: "Dr. Evelyn Pierce, AuD",
    
    quality: {
      status: "reviewed",
      evidenceLevel: "high",
      medicallyVerified: true,
      syllabusVerified: true,
      illustrationComplete: true,
      playgroundComplete: true
    },
    
    learningOutcomes: [
      "Explain the concept of frequency.",
      "Distinguish frequency from intensity.",
      "Interpret frequency on an audiogram.",
      "Apply frequency knowledge to speech acoustics."
    ],
    
    keyTakeaways: [
      "Frequency is measured in Hertz (Hz).",
      "Higher frequency produces higher pitch.",
      "Human hearing ranges roughly from 20 Hz to 20 kHz.",
      "Speech understanding relies heavily on high-frequency sounds."
    ],
    
    examFocus: {
      importance: "Very High",
      previouslyAsked: ["University Question 2023", "DAPT Practical Exam", "SLP Viva Board Favorite"],
      commonExamQuestions: [
        "Define frequency and its physical measurement units.",
        "Explain the physiological mapping of high frequencies in the cochlea.",
        "Differentiate pitch from frequency."
      ]
    },
    
    clinicalConnection: {
      whyItMatters: "Human hearing losses are rarely flat. Understanding frequency bands is key to customizing hearing aid amplification coefficients.",
      whereUsed: "Audiological evaluations, speech-language therapy diagnostic reports.",
      associatedTests: ["Pure Tone Audiometry (PTA)", "Auditory Brainstem Response (ABR)", "ASSR"],
      associatedDisorders: ["Presbycusis", "Noise-Induced Hearing Loss (NIHL)"],
      associatedInstruments: ["Audiometer", "Impedance Bridge"]
    },
    
    connections: {
      prerequisites: ["Sound Waves", "Acoustics Overview"],
      buildsToward: ["Pure Tone Audiometry", "Audiogram Plotting"],
      oftenConfusedWith: ["Pitch", "Intensity"],
      usedIn: ["Tympanometry", "Speech Audiometry"]
    },
    
    interactive: {
      required: true,
      widget: "waveform",
      illustration: "wave_propagation",
      simulation: true,
      audioSamples: true
    },
    
    hero: {
      tagline: "The invisible rhythm behind every sound you hear.",
      intro: "Every sound you've ever heard — from a whispered secret to a thundering waterfall — is defined by how rapidly air molecules vibrate. Frequency is the fundamental property that separates a baby's cry from a bass guitar, and understanding it is the first step to diagnosing how hearing breaks down."
    },
    
    warmup: {
      question: "Before we begin... If a sound wave cycles 1,000 times in exactly one second, what pitch or attribute are we measuring?",
      options: [
        "Loudness (1,000 Decibels)",
        "Frequency (1,000 Hertz)",
        "Velocity (1,000 Meters/second)",
        "Pressure (1,000 Pascals)"
      ],
      correctAnswer: "Frequency (1,000 Hertz)"
    },
    
    content: [
      {
        type: "definition_analogy",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "high", tags: ["theory", "physics"] },
        data: {
          definition: "The number of complete cycles of a sound wave that occur in one second, measured in Hertz (Hz). Physically, it corresponds directly to the rate of vibration of the sound source.",
          analogy: "Think of frequency like the speed of a jumping rope. If you swing the rope slowly, the waves are long and slow (low pitch, like a bass drum). If you swing it incredibly fast, you get many tight waves in a row (high pitch, like a whistle)."
        }
      },
      {
        type: "playground",
        metadata: { difficulty: "medium", estimatedTime: 3, importance: "high", tags: ["tactile", "waveform"] },
        data: {
          playgroundType: "waveform"
        }
      },
      {
        type: "real_life_deck",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "medium", tags: ["audio", "environmental"] },
        data: {
          examples: [
            { name: "Bass Drum (Low pitch)", hz: 80, description: "A deep, booming vibration felt in the chest." },
            { name: "Baby Cry (Mid-high pitch)", hz: 1500, description: "Sitting right in the speech clarity zone." },
            { name: "Violin (High pitch)", hz: 3000, description: "Clear, piercing acoustic string resonance." },
            { name: "Siren (Sweeping pitch)", hz: 4000, description: "Emergency indicator sitting in the high-frequency band." }
          ]
        }
      },
      {
        type: "clinical_significance",
        metadata: { difficulty: "medium", estimatedTime: 2, importance: "high", tags: ["speech", "diagnostics"] },
        data: {
          importance: "Frequency is essential because human hearing loss is rarely flat. Pathologies usually affect specific frequency bands first (e.g., age-related hearing loss targets high frequencies). Diagnosing and treating hearing loss requires testing across the standard clinical range (250 Hz to 8000 Hz).",
          pearl: "Speech clarity resides in the high frequencies (consonants like /s/, /t/, /f/), while speech power resides in the low frequencies (vowels like /a/, /o/, /u/). A patient who complains 'I can hear people talking, but I can't understand them' almost always has high-frequency hearing loss."
        }
      }
    ],
    
    assessment: {
      scenario: "An 8-year-old child struggles to follow directions in school and misses high-frequency consonants like /s/ and /t/. Their audiogram shows normal hearing up to 1000 Hz, but a steep drop-off at 2000 Hz and above. What type of auditory issue are we primarily diagnosing?",
      options: [
        "Flat conductive hearing loss",
        "High-frequency sensorineural hearing loss",
        "Low-frequency auditory processing difficulty",
        "Eustachian tube dysfunction"
      ],
      correctAnswer: "High-frequency sensorineural hearing loss",
      explanation: "A drop-off at 2000 Hz and above affects high-frequency sounds, impairing clarity (consonants like /s/ and /t/) while preserving low-frequency volume. This configuration is classic high-frequency hearing loss."
    },
    
    revision: {
      mnemonic: "Frequency = Fastness. High frequency means the sound wave cycles are 'frequent'. High frequency is high pitch (like a squeaky mouse), and low frequency is low pitch (like a deep growl).",
      mistakes: [
        "Confusing frequency with intensity (loudness). Frequency is pitch (Hz), while intensity is volume (dB). A high-frequency sound can be very quiet, and a low-frequency sound can be deafening.",
        "Thinking human hearing starts at 0 Hz. Our range is actually 20 Hz to 20,000 Hz."
      ]
    },
    
    references: [
      "Martin, F. N., & Clark, J. G. (2019). Introduction to Audiology (13th ed.). Pearson.",
      "ANSI S1.1-2013: Acoustical Terminology."
    ]
  },
  
  "amplitude": {
    id: "amplitude",
    slug: "amplitude",
    title: "Amplitude",
    
    learningObject: "Terminology",
    category: "basic-audiology",
    section: "Foundations",
    module: "Acoustics",
    
    difficulty: "Medium",
    conceptLoad: 3,
    estimatedTime: 6,
    
    version: "1.0.0",
    lastReviewed: "2026-07-09",
    reviewedBy: "Dr. Evelyn Pierce, AuD",
    
    quality: {
      status: "reviewed",
      evidenceLevel: "high",
      medicallyVerified: true,
      syllabusVerified: true,
      illustrationComplete: true,
      playgroundComplete: true
    },
    
    learningOutcomes: [
      "Define amplitude and sound pressure levels.",
      "Convert acoustic pressure ratios to Decibels.",
      "Determine dynamic limits for speech acoustics."
    ],
    
    keyTakeaways: [
      "Amplitude maps to physical wave height.",
      "Logarithmic Decibels express extreme pressure variations simply.",
      "Acoustic exposure over 85 dB damages hair cell membranes."
    ],
    
    examFocus: {
      importance: "High",
      previouslyAsked: ["University Board Quiz 2024", "Audiology Practicum 101"],
      commonExamQuestions: [
        "Explain why the Decibel scale is logarithmic.",
        "Outline the physical relationship between amplitude and sound intensity."
      ]
    },
    
    clinicalConnection: {
      whyItMatters: "Clinicians prescribe hearing aid limits in dBSPL to protect hair cells from damage.",
      whereUsed: "Hearing aid fittings, noise pollution audits.",
      associatedTests: ["Real-Ear Measures (REM)", "Acoustic Reflex Thresholds"],
      associatedDisorders: ["Hyperacusis", "Acoustic Trauma"],
      associatedInstruments: ["Sound Level Meter", "REM Tube Probe"]
    },
    
    connections: {
      prerequisites: ["Frequency Basics", "Acoustic Wavelengths"],
      buildsToward: ["Decibel Conversions", "Hearing Protection Aids"],
      oftenConfusedWith: ["Loudness Perception", "Frequency Pitch"],
      usedIn: ["Impedance Testing", "Speech Reception Thresholds"]
    },
    
    interactive: {
      required: true,
      widget: "amplitude",
      illustration: "wave_propagation",
      simulation: true,
      audioSamples: true
    },
    
    hero: {
      tagline: "How loud is loud? The physics of sound pressure.",
      intro: "Volume isn't just a number on your phone's slider. It's a measure of raw acoustic energy — the physical force that sound waves exert on your eardrum. Understanding amplitude is how audiologists determine the boundary between hearing and silence."
    },
    
    warmup: {
      question: "Which slider change would physically double the wave's peak height without altering its pitch speed?",
      options: [
        "Increasing the Frequency",
        "Decreasing the Wavelength",
        "Increasing the Amplitude",
        "Increasing the Phase Velocity"
      ],
      correctAnswer: "Increasing the Amplitude"
    },
    
    content: [
      {
        type: "definition_analogy",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "high", tags: ["theory", "acoustics"] },
        data: {
          definition: "The maximum displacement or distance moved by a point on a vibrating body or wave measured from its equilibrium position. In acoustics, it corresponds to the amount of acoustic pressure change, measured in decibels (dB).",
          analogy: "If frequency is how fast a swing moves back and forth, amplitude is how high you push it. A small push creates a tiny wave (a quiet sound); a massive push creates a huge wave (a loud sound)."
        }
      },
      {
        type: "playground",
        metadata: { difficulty: "medium", estimatedTime: 3, importance: "high", tags: ["tactile", "waveform"] },
        data: {
          playgroundType: "amplitude"
        }
      },
      {
        type: "real_life_deck",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "medium", tags: ["audio", "logarithmic"] },
        data: {
          examples: [
            { name: "Soft Whisper", db: 20, description: "Gentle acoustic pressure, very low amplitude." },
            { name: "Normal Conversation", db: 60, description: "Comfortable speaking volume." },
            { name: "Traffic Hubbub", db: 80, description: "Moderate risk zone if exposed for 8+ hours." },
            { name: "Thunderclap", db: 110, description: "Massive wave amplitude, immediate ear protection needed." }
          ]
        }
      },
      {
        type: "clinical_significance",
        metadata: { difficulty: "medium", estimatedTime: 2, importance: "high", tags: ["cochlear", "injury"] },
        data: {
          importance: "Audiologists measure hearing thresholds in decibels (dB HL) which represent amplitude. Understanding amplitude allows clinicians to prescribe safe output levels for hearing aids to prevent noise-induced damage while ensuring speech audibility.",
          pearl: "Continuous exposure to amplitudes above 85 dBA can cause permanent damage to the outer hair cells in the cochlea. Always counsel patients on the '60/60 rule' when using headphones: listen at no more than 60% volume for no more than 60 minutes a day."
        }
      }
    ],
    
    assessment: {
      scenario: "A construction foreman reports ringing in their ears (tinnitus) and struggles to hear speech in noisy rooms. An audiological assessment reveals thresholds of 90 dB HL at 4000 Hz. What does this threshold represent in terms of amplitude?",
      options: [
        "The patient requires high frequency sounds to be shifted lower.",
        "The patient's threshold is near the average normal limit.",
        "The patient requires an amplitude of 90 dB HL to barely detect a 4kHz tone.",
        "The patient cannot tolerate sounds of 90 dB amplitude."
      ],
      correctAnswer: "The patient requires an amplitude of 90 dB HL to barely detect a 4kHz tone.",
      explanation: "A hearing threshold is the softest level (amplitude) at which a patient can just barely hear. A 90 dB HL threshold indicates severe hearing loss at that frequency, requiring sound amplification to be audible."
    },
    
    revision: {
      mnemonic: "Amplitude = Amplifier. An amplifier increases the amplitude of a sound, making it louder. Amplifiers push the wave higher.",
      mistakes: [
        "Thinking the decibel scale is linear. It is logarithmic. A sound of 20 dB is not twice as loud as 10 dB; it represents a 10-fold increase in sound pressure, and roughly a doubling in perceived loudness.",
        "Assuming 0 dB means total silence. 0 dB HL represents the average hearing threshold of young, healthy adults, not the absolute physical absence of sound pressure."
      ]
    },
    
    references: [
      "Gelfand, S. A. (2009). Essentials of Audiology. Thieme.",
      "OSHA Occupational Noise Exposure Standards (29 CFR 1910.95)."
    ]
  },

  "tympanometry": {
    id: "tympanometry",
    slug: "tympanometry",
    title: "Tympanometry",
    
    learningObject: "Diagnostic Test",
    category: "diagnostic-audiology",
    section: "Impedance Testing",
    module: "Middle Ear Assessment",
    
    difficulty: "Medium",
    conceptLoad: 4,
    estimatedTime: 6,
    
    version: "1.0.0",
    lastReviewed: "2026-07-09",
    reviewedBy: "Dr. Evelyn Pierce, AuD",
    
    quality: {
      status: "reviewed",
      evidenceLevel: "high",
      medicallyVerified: true,
      syllabusVerified: true,
      illustrationComplete: true,
      playgroundComplete: true
    },
    
    learningOutcomes: [
      "Explain eardrum compliance and mobility under pressure sweeps.",
      "Perform hermetic outer-ear pressure sweeps objectively.",
      "Interpret standard Jerger curve classifications (Type A, As, Ad, B, C)."
    ],
    
    keyTakeaways: [
      "Tympanometry tests physical mobility, not cognitive hearing thresholds.",
      "Type A represents normal compliance, Type B is flat, and Type C is negative pressure.",
      "Failing to check the ear seal will generate false-positive Type B curves."
    ],
    
    examFocus: {
      importance: "Very High",
      previouslyAsked: ["State Licensing Exam 2023", "ASHA CCC-A Boards"],
      commonExamQuestions: [
        "Describe the diagnostic criteria that separate a Type As from a Type Ad tympanogram.",
        "Under what conditions would a Type B tympanogram occur with high ear canal volume?"
      ]
    },
    
    clinicalConnection: {
      whyItMatters: "It distinguishes conductive barriers (like fluid or wax) from sensory inner-ear damage instantly.",
      whereUsed: "ENT clinics, pediatric screenings, geriatric diagnostics.",
      associatedTests: ["Pure Tone Audiometry", "Acoustic Reflex Decay"],
      associatedDisorders: ["Otitis Media with Effusion", "Ossicular Disarticulation", "Otosclerosis"],
      associatedInstruments: ["Tympanometer", "Impedance Bridge"]
    },
    
    connections: {
      prerequisites: ["Eardrum Anatomy", "Outer Ear Otoscopy"],
      buildsToward: ["Middle Ear Diagnostics", "Conductive Loss Analysis"],
      oftenConfusedWith: ["Pure Tone Audiograms", "Acoustic Reflex Testing"],
      usedIn: ["Pediatric Ear Infection Screenings"]
    },
    
    interactive: {
      required: true,
      widget: "tympanometry",
      illustration: "tympanometry_setup",
      simulation: true,
      audioSamples: false
    },
    
    hero: {
      tagline: "Checking the bounce of your body's tiniest drum.",
      intro: "The eardrum is a membrane thinner than a sheet of paper, yet it's responsible for capturing every sound that enters your ear canal. Tympanometry is how we test whether this tiny drum is bouncing the way it should."
    },
    
    warmup: {
      question: "Which of the following describes what tympanometry directly measures?",
      options: [
        "Pitch detection sensitivity (Hz)",
        "Eardrum compliance and mobility under pressure changes",
        "Auditory nerve response latency (ms)",
        "Sound pressure volume tolerance (dB)"
      ],
      correctAnswer: "Eardrum compliance and mobility under pressure changes"
    },
    
    content: [
      {
        type: "definition_analogy",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "high", tags: ["theory", "middle-ear"] },
        data: {
          definition: "An objective test of middle ear function that measures the compliance (mobility) of the tympanic membrane (eardrum) as air pressure is varied in the external ear canal.",
          analogy: "Think of tympanometry like checking the bounce on a trampoline. A healthy eardrum should bounce easily when hit by sound. If there is fluid behind it (like in an ear infection), the eardrum becomes stiff and won't bounce."
        }
      },
      {
        type: "test_details",
        metadata: { difficulty: "advanced", estimatedTime: 3, importance: "high", tags: ["procedure", "protocol"] },
        data: {
          purpose: "To assess eardrum compliance, middle ear pressure, and canal volume.",
          principle: "A probe is inserted into the canal, changing air pressure from +200 to -400 daPa while presenting a 226 Hz probe tone. Reflected sound is measured to map middle ear compliance.",
          procedure: "1. Perform otoscopy to ensure the canal is clear.\n2. Select appropriate probe tip size to obtain an airtight seal.\n3. Run pressure sweep and observe plotted compliance peaks.",
          normalValues: "Adult Compliance: 0.3 to 1.7 cm³. Adult Pressure: -100 to +50 daPa. Ear Canal Volume: 0.6 to 2.0 mL.",
          interpretation: "Type A (Normal), Type As (Stiff), Type Ad (Flaccid/Disarticulation), Type B (Flat/Fluid or Perforated), Type C (Negative middle-ear pressure/Eustachian Tube Dysfunction)."
        }
      },
      {
        type: "playground",
        metadata: { difficulty: "medium", estimatedTime: 4, importance: "high", tags: ["tactile", "tympanometry"] },
        data: {
          playgroundType: "tympanometry"
        }
      },
      {
        type: "clinical_significance",
        metadata: { difficulty: "medium", estimatedTime: 2, importance: "high", tags: ["pathologies", "fluid"] },
        data: {
          importance: "Tympanometry is the definitive quick screening tool for middle ear fluid. It distinguishes conductive hearing loss triggers (like fluid or ear wax) from sensorineural issues, pointing SLPs and doctors to clear treatments.",
          pearl: "A Type Ad tympanogram (extremely high compliance peak) indicates a hyper-mobile eardrum, which is commonly seen in patients with a history of recurrent ear infections (thin eardrum) or ossicular chain disarticulation."
        }
      }
    ],
    
    assessment: {
      scenario: "You perform tympanometry on a 3-year-old child with an active middle-ear infection. The graph output displays a flat compliance line across all pressure points from -400 to +200 daPa. How do you classify this tympanogram type and what pathology does it suggest?",
      options: [
        "Type A; healthy middle ear function",
        "Type B; fluid behind the eardrum (otitis media) or eardrum perforation",
        "Type C; negative middle ear pressure (Eustachian tube dysfunction)",
        "Type As; stiffened ossicles"
      ],
      correctAnswer: "Type B; fluid behind the eardrum (otitis media) or eardrum perforation",
      explanation: "A flat tympanogram with no peak compliance is classified as Type B. It indicates that the eardrum cannot move, which is commonly caused by fluid in the middle ear space or a hole in the drum."
    },
    
    revision: {
      mnemonic: "Tympanometry = Trampoline sweep. Check the eardrum bounce under pressure.",
      mistakes: [
        "Thinking tympanometry measures hearing thresholds. It is not a hearing test; it only evaluates physical middle-ear acoustics.",
        "Failing to check for a canal seal before starting the sweep, resulting in a flat line caused by equipment error rather than ear pathology."
      ]
    },
    
    references: [
      "Jerger, J. (1970). Clinical experience with impedance audiometry.",
      "Wiley, T. L., & Fowler, C. G. (1997). Acoustic Immittance Measures."
    ]
  },



  "vocal-nodules": {
    id: "vocal-nodules",
    slug: "vocal-nodules",
    title: "Vocal Nodules",
    
    learningObject: "Disorder",
    category: "speech-language-disorders",
    section: "Voice Disorders",
    module: "Laryngeal Pathologies",
    
    difficulty: "Medium",
    conceptLoad: 3,
    estimatedTime: 6,
    
    version: "1.0.0",
    lastReviewed: "2026-07-09",
    reviewedBy: "Dr. Evelyn Pierce, AuD",
    
    quality: {
      status: "reviewed",
      evidenceLevel: "high",
      medicallyVerified: true,
      syllabusVerified: true,
      illustrationComplete: true,
      playgroundComplete: true
    },
    
    learningOutcomes: [
      "Outline the mechanical etiology of collision force calluses.",
      "Identify vocal fold strain symptoms during strobe checks.",
      "Formulate first-line SLP vocal hygiene therapy strategies."
    ],
    
    keyTakeaways: [
      "Nodules are benign, bilateral contact lesions.",
      "They typically form at the junction of the anterior 1/3 and posterior 2/3 of the vocal folds.",
      "Behavioral voice therapy is always the first line of defense."
    ],
    
    examFocus: {
      importance: "High",
      previouslyAsked: ["SLP Praxis Board Exam 2024", "University Voice Seminar"],
      commonExamQuestions: [
        "Explain the physiological rationale for the bilateral symmetry of vocal nodules.",
        "Compare the clinical features of vocal nodules with vocal fold cysts."
      ]
    },
    
    clinicalConnection: {
      whyItMatters: "Speech therapy resolves voice friction calluses naturally, preventing surgical scar risks.",
      whereUsed: "Voice therapy programs, pediatric SLP evaluations.",
      associatedTests: ["Videostroboscopy", "Acoustic Laryngeal Analysis"],
      associatedDisorders: ["Muscle Tension Dysphonia (MTD)", "Reflux Laryngitis"],
      associatedInstruments: ["Stroboscope", "Laryngoscope"]
    },
    
    connections: {
      prerequisites: ["Vocal Fold Anatomy", "Phonation Mechanics"],
      buildsToward: ["Hyperfunctional Dysphonia Assessments", "Vocal Hygiene Protocols"],
      oftenConfusedWith: ["Vocal Cysts", "Vocal Polyps"],
      usedIn: ["Voice Disorder Rehab Programs"]
    },
    
    interactive: {
      required: true,
      widget: "vocal_visualizer",
      illustration: "laryngoscopy_diagram",
      simulation: false,
      audioSamples: true
    },
    
    hero: {
      tagline: "The calluses singers and teachers never asked for.",
      intro: "Teachers, coaches, singers, and anyone who uses their voice as a professional instrument knows the feeling — that persistent raspiness that won't go away. Vocal nodules are the body's way of saying your vocal folds have been working overtime."
    },
    
    warmup: {
      question: "Unlike polyps or cysts, vocal nodules are almost always:",
      options: [
        "Unilateral (affecting only one vocal fold)",
        "Bilateral (affecting both vocal folds symmetrically)",
        "Malignant (cancerous growths)",
        "Located on the thyroid cartilage only"
      ],
      correctAnswer: "Bilateral (affecting both vocal folds symmetrically)"
    },
    
    content: [
      {
        type: "definition_analogy",
        metadata: { difficulty: "easy", estimatedTime: 2, importance: "high", tags: ["theory", "voice"] },
        data: {
          definition: "Benign, bilateral calluses that form on the vocal folds (usually at the junction of the anterior one-third and posterior two-thirds) due to chronic vocal abuse or misuse.",
          analogy: "If you wear shoes that don't fit, you get calluses on your feet. Similarly, if you yell, scream, or strain your voice constantly, the friction causes tiny calluses to form on the edges of your vocal cords. This makes your voice sound raspy and breathy."
        }
      },
      {
        type: "disorder_details",
        metadata: { difficulty: "advanced", estimatedTime: 3, importance: "high", tags: ["disorder", "etiology"] },
        data: {
          pathophysiology: "Chronic friction at the point of maximum vocal fold collision (junction of anterior 1/3 and posterior 2/3) leads to localized edema and eventually fibrous callus-like tissue growth.",
          symptoms: "Persistent hoarseness, breathiness, neck tension, loss of pitch range, and throat soreness during speech.",
          diagnosis: "Visual diagnostic check via flexible or rigid video-stroboscopy of vocal fold vibration cycles.",
          management: "Behavioral voice therapy is primary: learning vocal hygiene, reducing muscle tension dysphonia, and modifying speaker habits. Surgical excision is reserved as a last resort."
        }
      },
      {
        type: "clinical_significance",
        metadata: { difficulty: "medium", estimatedTime: 2, importance: "high", tags: ["rehab", "abuse"] },
        data: {
          importance: "Speech-language pathologists treat vocal nodules through voice therapy to modify phonatory behaviors, eliminate vocal abuse, and prevent the need for surgical excision, which is rarely indicated unless behavioral changes fail.",
          pearl: "Nodules always occur bilaterally because it's a contact lesion—one vocal fold slaps against the other, irritating it until calluses grow on both. If a lesion is strictly unilateral, it is likely a polyp or cyst, not a nodule."
        }
      }
    ],
    
    assessment: {
      scenario: "A high school choir teacher complains of hoarseness, vocal fatigue by midday, and breathy voice quality. Visual laryngoscopy reveals two small, symmetrical calluses directly opposite each other on the vocal fold borders. What is the clinical diagnosis and first line of treatment?",
      options: [
        "Unilateral vocal polyp; immediate surgical removal",
        "Bilateral vocal nodules; voice therapy focusing on vocal hygiene and reduction of strain",
        "Spasmodic dysphonia; Botox injections into the larynx",
        "Laryngeal web; surgical web incision"
      ],
      correctAnswer: "Bilateral vocal nodules; voice therapy focusing on vocal hygiene and reduction of strain",
      explanation: "Symmetrical growths opposite each other indicate vocal nodules. Voice therapy is the first-line treatment, aiming to alter abuse behaviors so calluses can naturally reabsorb."
    },
    
    revision: {
      mnemonic: "Nodules = Calluses. Bilateral (always on both sides because they bump into each other).",
      mistakes: [
        "Assuming nodules are cancerous. They are benign and strictly structural responses to trauma.",
        "Thinking surgery is the first line of defense. Surgery without behavioral voice therapy almost always results in the nodules returning."
      ]
    },
    
    references: [
      "Stemple, J. C., Roy, N., & Klaben, B. K. (2018). Clinical Voice Pathology.",
      "Boone, D. R. (2019). The Voice and Voice Therapy."
    ]
  }
};

// Fetch individual terminology data
export function fetchTerminologyData(categorySlug, termSlug) {
  const term = terminologiesDb[termSlug];
  if (term && term.category === categorySlug) {
    return term;
  }
  return null;
}

// Fetch dynamic previous/next terms within the same module
export function fetchPrevNextTerminology(categorySlug, currentTermSlug) {
  const category = categories.find(c => c.id === categorySlug);
  if (!category) return { prev: null, next: null };

  for (const chapter of category.chapters || []) {
    for (const module of chapter.modules || []) {
      const termIndex = module.terminologies?.findIndex(t => t.slug === currentTermSlug);
      if (termIndex !== undefined && termIndex !== -1) {
        const prevTerm = termIndex > 0 ? module.terminologies[termIndex - 1] : null;
        const nextTerm = termIndex < module.terminologies.length - 1 ? module.terminologies[termIndex + 1] : null;
        
        return {
          prev: prevTerm ? { slug: prevTerm.slug, title: prevTerm.title, difficulty: prevTerm.difficulty } : null,
          next: nextTerm ? { slug: nextTerm.slug, title: nextTerm.title, difficulty: nextTerm.difficulty } : null
        };
      }
    }
  }
  return { prev: null, next: null };
}
