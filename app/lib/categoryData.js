import React from 'react';
import { 
  BookOpen, Activity, Clock, Sparkles, 
  MessageSquare, Wind, BarChart, Brain, Ear 
} from 'lucide-react';

const ACCENT = '#00d2ff';

export const categories = [
  {
    id: "basic-audiology",
    title: "Basic Audiology",
    description: "Master the fundamental physics of sound, human auditory anatomy, and the clinical foundations of hearing science.",
    heroImage: <Ear size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "cochlea",
    breadcrumbs: ["Learn", "Terminologies", "Basic Audiology"],
    stats: [
      { icon: <BookOpen size={14} />, text: "1,240 Terminologies" },
      { icon: <Activity size={14} />, text: "94 Modules" },
      { icon: <Clock size={14} />, text: "32 Hours" },
      { icon: <Sparkles size={14} />, text: "Beginner Friendly" }
    ],
    chapters: [
      {
        id: "ch-01",
        number: "01",
        title: "Introduction to Audiology",
        description: "Learn the foundations of hearing science, communication and the profession.",
        moduleCount: 2,
        termCount: 156,
        readTime: "3 Hours",
        progress: 72,
        modules: [
          {
            id: "m1",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Communication Process",
            description: "Understand the communication chain from sender to receiver in various environments.",
            termCount: 18,
            readTime: "20 mins",
            status: "in-progress",
            progress: 35,
            terminologies: [
              { slug: "definition", title: "Definition of Communication", difficulty: "● Easy", time: "2 min", status: "completed" },
              { slug: "sender", title: "Sender", difficulty: "● Easy", time: "3 min", status: "completed" },
              { slug: "receiver", title: "Receiver", difficulty: "● Easy", time: "2 min", status: "completed" },
              { slug: "encoding", title: "Encoding", difficulty: "▲ Medium", time: "4 min", status: "reading" },
              { slug: "decoding", title: "Decoding", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
            ]
          },
          {
            id: "m2",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Speech Mechanism",
            description: "The anatomical systems responsible for producing human speech.",
            termCount: 15,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "respiration", title: "Respiration", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "phonation", title: "Phonation", difficulty: "◆ Advanced", time: "8 min", status: "not-started" },
            ]
          }
        ]
      },
      {
        id: "ch-02",
        number: "02",
        title: "Hearing Science & Acoustics",
        description: "Dive into the physics of sound waves and auditory interpretation.",
        moduleCount: 4,
        termCount: 210,
        readTime: "5 Hours",
        progress: 10,
        modules: [
          {
            id: "m3",
            icon: <BarChart size={22} color={ACCENT} />,
            title: "Acoustics Basics",
            description: "Physical properties of sound in various mediums.",
            termCount: 22,
            readTime: "60 mins",
            status: "completed",
            progress: 100,
            terminologies: [
              { slug: "frequency", title: "Frequency", difficulty: "● Easy", time: "3 min", status: "completed" },
              { slug: "amplitude", title: "Amplitude", difficulty: "▲ Medium", time: "4 min", status: "completed" },
            ]
          }
        ]
      }
    ]
  },
  {
    id: "speech-language-disorders",
    title: "Speech & Language Disorders",
    description: "Explore the neurological and anatomical foundations of articulation, fluency, voice, and language disorders.",
    heroImage: <Brain size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "speech-language-disorders",
    breadcrumbs: ["Learn", "Terminologies", "Speech & Language Disorders"],
    stats: [
      { icon: <BookOpen size={14} />, text: "45 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "24 Hours" },
      { icon: <Sparkles size={14} />, text: "Intermediate" }
    ],
    chapters: [
      {
        id: "ch-sld-01",
        number: "01",
        title: "Fluency & Voice",
        description: "Understanding stuttering, cluttering, and vocal fold pathologies.",
        moduleCount: 2,
        termCount: 12,
        readTime: "4 Hours",
        progress: 0,
        modules: [
          {
            id: "m-sld-1",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Fluency Disorders",
            description: "Core behaviors and secondary characteristics of stuttering.",
            termCount: 4,
            readTime: "30 min",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "stuttering", title: "Stuttering", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "prolongations", title: "Prolongations", difficulty: "● Easy", time: "2 min", status: "not-started" },
              { slug: "blocks", title: "Blocks", difficulty: "▲ Medium", time: "3 min", status: "not-started" },
              { slug: "cluttering", title: "Cluttering", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          },
          {
            id: "m-sld-2",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Voice Disorders",
            description: "Vocal nodules, polyps, and paralysis.",
            termCount: 4,
            readTime: "45 min",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "vocal-nodules", title: "Vocal Nodules", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "vocal-polyps", title: "Vocal Polyps", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "spasmodic-dysphonia", title: "Spasmodic Dysphonia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "laryngitis", title: "Laryngitis", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-sld-02",
        number: "02",
        title: "Language & Cognition",
        description: "Aphasia, developmental language disorder, and apraxia.",
        moduleCount: 1,
        termCount: 4,
        readTime: "3 Hours",
        progress: 0,
        modules: [
          {
            id: "m-sld-3",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Language Disorders",
            description: "Expressive and receptive language deficits.",
            termCount: 4,
            readTime: "45 min",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "aphasia", title: "Aphasia", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "apraxia-of-speech", title: "Apraxia of Speech", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "dysarthria", title: "Dysarthria", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "expressive-language-disorder", title: "Expressive Language Disorder", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "hearing-disorders",
    title: "Hearing Disorders",
    description: "Explore the pathology, etiology, and clinical manifestations of auditory system disorders.",
    heroImage: <Activity size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "ear-pathology",
    breadcrumbs: ["Learn", "Terminologies", "Hearing Disorders"],
    stats: [
      { icon: <BookOpen size={14} />, text: "13 Terminologies" },
      { icon: <Activity size={14} />, text: "4 Modules" },
      { icon: <Clock size={14} />, text: "12 Hours" },
      { icon: <Sparkles size={14} />, text: "Intermediate" }
    ],
    chapters: [
      {
        id: "ch-hd-01",
        number: "01",
        title: "Introduction",
        description: "Basic concepts of hearing disorders and impairment.",
        moduleCount: 1,
        termCount: 3,
        readTime: "1 Hour",
        progress: 0,
        modules: [
          {
            id: "m-hd-1",
            icon: <Activity size={22} color={ACCENT} />,
            title: "General Concepts",
            description: "Fundamental terms defining hearing issues.",
            termCount: 3,
            readTime: "20 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "hearing-disorder", title: "Hearing Disorder", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "hearing-loss", title: "Hearing Loss", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "hearing-impairment", title: "Hearing Impairment", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-hd-02",
        number: "02",
        title: "Types of Hearing Loss",
        description: "Classification of hearing loss based on the site of lesion.",
        moduleCount: 1,
        termCount: 3,
        readTime: "2 Hours",
        progress: 0,
        modules: [
          {
            id: "m-hd-2",
            icon: <BookOpen size={22} color={ACCENT} />,
            title: "Classifications",
            description: "Conductive, sensorineural, and mixed classifications.",
            termCount: 3,
            readTime: "30 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "conductive-hearing-loss", title: "Conductive Hearing Loss", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "sensorineural-hearing-loss", title: "Sensorineural Hearing Loss", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "mixed-hearing-loss", title: "Mixed Hearing Loss", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-hd-03",
        number: "03",
        title: "Middle Ear Disorders",
        description: "Pathologies affecting the tympanic membrane and ossicular chain.",
        moduleCount: 1,
        termCount: 4,
        readTime: "3 Hours",
        progress: 0,
        modules: [
          {
            id: "m-hd-3",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Common Pathologies",
            description: "Otitis media, otosclerosis, and other middle ear conditions.",
            termCount: 4,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "otitis-media", title: "Otitis Media", difficulty: "▲ Medium", time: "6 min", status: "not-started" },
              { slug: "cholesteatoma", title: "Cholesteatoma", difficulty: "◆ Advanced", time: "8 min", status: "not-started" },
              { slug: "otosclerosis", title: "Otosclerosis", difficulty: "▲ Medium", time: "7 min", status: "not-started" },
              { slug: "eustachian-tube-disorders", title: "Eustachian Tube Disorders", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-hd-04",
        number: "04",
        title: "Inner Ear Disorders",
        description: "Pathologies affecting the cochlea and vestibular system.",
        moduleCount: 1,
        termCount: 3,
        readTime: "3 Hours",
        progress: 0,
        modules: [
          {
            id: "m-hd-4",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Cochlear & Vestibular Conditions",
            description: "Presbycusis, Ménière's Disease, and labyrinthitis.",
            termCount: 3,
            readTime: "40 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "presbycusis", title: "Presbycusis", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "menieres-disease", title: "Ménière's Disease", difficulty: "◆ Advanced", time: "8 min", status: "not-started" },
              { slug: "labyrinthitis", title: "Labyrinthitis", difficulty: "▲ Medium", time: "6 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "diagnostic-audiology",
    title: "Diagnostic Audiology",
    description: "Master the clinical workflow, test batteries, and differential diagnosis of auditory disorders.",
    heroImage: <BarChart size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "diagnostic-audiology",
    breadcrumbs: ["Learn", "Terminologies", "Diagnostic Audiology"],
    stats: [
      { icon: <BookOpen size={14} />, text: "42 Terminologies" },
      { icon: <Activity size={14} />, text: "8 Modules" },
      { icon: <Clock size={14} />, text: "16 Hours" },
      { icon: <Sparkles size={14} />, text: "Advanced" }
    ],
    chapters: [
      {
        id: "ch-da-01",
        number: "01",
        title: "Clinical Workflow & History",
        description: "Foundations of patient intake, case history, and initial clinical reasoning.",
        moduleCount: 1,
        termCount: 4,
        readTime: "2 Hours",
        progress: 0,
        modules: [
          {
            id: "m-da-1",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Case History",
            description: "Gathering and interpreting patient history for differential diagnosis.",
            termCount: 4,
            readTime: "30 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "case-history", title: "Case History", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "differential-diagnosis", title: "Differential Diagnosis", difficulty: "▲ Medium", time: "6 min", status: "not-started" },
              { slug: "chief-complaint", title: "Chief Complaint", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "otoscopy", title: "Otoscopy", difficulty: "● Easy", time: "5 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-da-02",
        number: "02",
        title: "Pure-Tone Audiometry",
        description: "Threshold measurement, masking principles, and audiogram interpretation.",
        moduleCount: 2,
        termCount: 8,
        readTime: "5 Hours",
        progress: 0,
        modules: [
          {
            id: "m-da-2",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Threshold Testing",
            description: "Air and bone conduction testing procedures.",
            termCount: 4,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "air-conduction", title: "Air Conduction", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "bone-conduction", title: "Bone Conduction", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "pure-tone-average", title: "Pure-Tone Average", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "audiogram", title: "Audiogram", difficulty: "● Easy", time: "6 min", status: "not-started" }
            ]
          },
          {
            id: "m-da-3",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Clinical Masking",
            description: "Principles of interaural attenuation and masking.",
            termCount: 4,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "clinical-masking", title: "Clinical Masking", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "interaural-attenuation", title: "Interaural Attenuation", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "crossover", title: "Crossover", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "masking-dilemma", title: "Masking Dilemma", difficulty: "◆ Advanced", time: "5 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-da-03",
        number: "03",
        title: "Objective Measures",
        description: "Immittance testing, otoacoustic emissions, and ABR.",
        moduleCount: 1,
        termCount: 4,
        readTime: "4 Hours",
        progress: 0,
        modules: [
          {
            id: "m-da-4",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Immittance & Emissions",
            description: "Tympanometry, acoustic reflexes, and OAEs.",
            termCount: 4,
            readTime: "50 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "tympanometry", title: "Tympanometry", difficulty: "▲ Medium", time: "6 min", status: "not-started" },
              { slug: "acoustic-reflex", title: "Acoustic Reflex", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "otoacoustic-emissions", title: "Otoacoustic Emissions", difficulty: "◆ Advanced", time: "8 min", status: "not-started" },
              { slug: "auditory-brainstem-response", title: "Auditory Brainstem Response", difficulty: "◆ Advanced", time: "10 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "amplification-rehabilitation",
    title: "Amplification & Rehabilitation",
    description: "Explore hearing aid technology, implantable devices, and aural rehabilitation strategies.",
    heroImage: <Sparkles size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "amplification-rehabilitation",
    breadcrumbs: ["Learn", "Terminologies", "Amplification & Rehabilitation"],
    stats: [
      { icon: <BookOpen size={14} />, text: "35 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "14 Hours" },
      { icon: <Sparkles size={14} />, text: "Advanced" }
    ],
    chapters: [
      {
        id: "ch-ar-01",
        number: "01",
        title: "Hearing Aids & Technology",
        description: "Components, acoustics, and fitting of hearing aids.",
        moduleCount: 2,
        termCount: 12,
        readTime: "4 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ar-1",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Hearing Aid Components",
            description: "Microphones, amplifiers, receivers, and power sources.",
            termCount: 5,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "microphone", title: "Microphone", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "amplifier", title: "Amplifier", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "receiver", title: "Receiver", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "telecoil", title: "Telecoil", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "digital-signal-processing", title: "Digital Signal Processing", difficulty: "◆ Advanced", time: "8 min", status: "not-started" }
            ]
          },
          {
            id: "m-ar-2",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Electroacoustics & Fitting",
            description: "Gain, output, compression, and real-ear measurements.",
            termCount: 5,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "gain", title: "Gain", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "compression", title: "Compression", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "real-ear-measurement", title: "Real-Ear Measurement", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "feedback", title: "Feedback", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "directional-microphone", title: "Directional Microphone", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ar-02",
        number: "02",
        title: "Implantable Devices",
        description: "Cochlear implants, bone-anchored systems, and middle ear implants.",
        moduleCount: 1,
        termCount: 5,
        readTime: "3 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ar-3",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Cochlear Implants",
            description: "Candidacy, mapping, and internal/external components.",
            termCount: 5,
            readTime: "50 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "cochlear-implant", title: "Cochlear Implant", difficulty: "▲ Medium", time: "6 min", status: "not-started" },
              { slug: "electrode-array", title: "Electrode Array", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "speech-processor", title: "Speech Processor", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "mapping", title: "Mapping", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "bimodal-hearing", title: "Bimodal Hearing", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ar-03",
        number: "03",
        title: "Aural Rehabilitation",
        description: "Communication strategies, auditory training, and counseling.",
        moduleCount: 1,
        termCount: 4,
        readTime: "3 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ar-4",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Rehabilitation Strategies",
            description: "Lipreading, counseling, and environmental modifications.",
            termCount: 4,
            readTime: "40 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "aural-rehabilitation", title: "Aural Rehabilitation", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "speechreading", title: "Speechreading", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "auditory-training", title: "Auditory Training", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "clear-speech", title: "Clear Speech", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "voice-fluency-swallowing",
    title: "Voice, Fluency & Swallowing",
    description: "Explore the physiological mechanisms, assessment, and management of vocal production, speech rhythm, and dysphagia.",
    heroImage: <Wind size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "voice-fluency-swallowing",
    breadcrumbs: ["Learn", "Terminologies", "Voice, Fluency & Swallowing"],
    stats: [
      { icon: <BookOpen size={14} />, text: "38 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "18 Hours" },
      { icon: <Sparkles size={14} />, text: "Advanced" }
    ],
    chapters: [
      {
        id: "ch-vfs-01",
        number: "01",
        title: "Voice Production",
        description: "Anatomy of the larynx and vocal pathologies.",
        moduleCount: 2,
        termCount: 12,
        readTime: "6 Hours",
        progress: 0,
        modules: [
          {
            id: "m-vfs-1",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Laryngeal Mechanics",
            description: "Structures and muscles involved in phonation.",
            termCount: 6,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "phonation", title: "Phonation", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "vocal-folds", title: "Vocal Folds", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "glottis", title: "Glottis", difficulty: "▲ Medium", time: "3 min", status: "not-started" },
              { slug: "pitch", title: "Pitch", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "resonance", title: "Resonance", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "larynx", title: "Larynx", difficulty: "● Easy", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-vfs-2",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Vocal Pathologies",
            description: "Common organic and functional voice disorders.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "muscle-tension-dysphonia", title: "Muscle Tension Dysphonia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "vocal-fold-paralysis", title: "Vocal Fold Paralysis", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "presbyphonia", title: "Presbyphonia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "diplophonia", title: "Diplophonia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "vocal-hygiene", title: "Vocal Hygiene", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "stroboscopy", title: "Stroboscopy", difficulty: "◆ Advanced", time: "7 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-vfs-02",
        number: "02",
        title: "Fluency & Rhythm",
        description: "Characteristics, assessment, and treatment of fluency disorders.",
        moduleCount: 2,
        termCount: 10,
        readTime: "5 Hours",
        progress: 0,
        modules: [
          {
            id: "m-vfs-3",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Stuttering Characteristics",
            description: "Core behaviors and secondary manifestations.",
            termCount: 5,
            readTime: "40 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "developmental-stuttering", title: "Developmental Stuttering", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "neurogenic-stuttering", title: "Neurogenic Stuttering", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "repetitions", title: "Repetitions", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "secondary-behaviors", title: "Secondary Behaviors", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "avoidance", title: "Avoidance", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-vfs-4",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Fluency Shaping",
            description: "Therapeutic approaches for managing stuttering.",
            termCount: 5,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "fluency-shaping", title: "Fluency Shaping", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "stuttering-modification", title: "Stuttering Modification", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "easy-onset", title: "Easy Onset", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "light-articulatory-contact", title: "Light Articulatory Contact", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "cancellation", title: "Cancellation", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-vfs-03",
        number: "03",
        title: "Swallowing Disorders",
        description: "Phases of swallowing and assessment of dysphagia.",
        moduleCount: 2,
        termCount: 16,
        readTime: "7 Hours",
        progress: 0,
        modules: [
          {
            id: "m-vfs-5",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Deglutition Mechanics",
            description: "Normal phases of the swallow mechanism.",
            termCount: 6,
            readTime: "55 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "deglutition", title: "Deglutition", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "oral-phase", title: "Oral Phase", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "pharyngeal-phase", title: "Pharyngeal Phase", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "esophageal-phase", title: "Esophageal Phase", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "epiglottis", title: "Epiglottis", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "peristalsis", title: "Peristalsis", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-vfs-6",
            icon: <BookOpen size={22} color={ACCENT} />,
            title: "Dysphagia & Assessment",
            description: "Pathophysiology and instrumental evaluations of swallowing.",
            termCount: 10,
            readTime: "75 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "dysphagia", title: "Dysphagia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "aspiration", title: "Aspiration", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "penetration", title: "Penetration", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "silent-aspiration", title: "Silent Aspiration", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "fees", title: "FEES", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "videofluoroscopy", title: "Videofluoroscopy", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "modified-barium-swallow", title: "Modified Barium Swallow", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "bolus", title: "Bolus", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "mendelsohn-maneuver", title: "Mendelsohn Maneuver", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "supraglottic-swallow", title: "Supraglottic Swallow", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "neurogenic-communication-disorders",
    title: "Neurogenic Communication Disorders",
    description: "Study the neural basis of language, cognitive-communication, and motor speech disorders in adult and pediatric populations.",
    heroImage: <Brain size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "neurogenic-communication-disorders",
    breadcrumbs: ["Learn", "Terminologies", "Neurogenic Communication Disorders"],
    stats: [
      { icon: <BookOpen size={14} />, text: "42 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "22 Hours" },
      { icon: <Sparkles size={14} />, text: "Expert" }
    ],
    chapters: [
      {
        id: "ch-ncd-01",
        number: "01",
        title: "Aphasia & Language",
        description: "Acquired language disorders resulting from focal brain lesions.",
        moduleCount: 2,
        termCount: 14,
        readTime: "7 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ncd-1",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Cortical Syndromes",
            description: "Classical aphasia subtypes and their lesion localizations.",
            termCount: 7,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "aphasia", title: "Aphasia", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "brocas-aphasia", title: "Broca's Aphasia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "wernickes-aphasia", title: "Wernicke's Aphasia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "global-aphasia", title: "Global Aphasia", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "conduction-aphasia", title: "Conduction Aphasia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "anomic-aphasia", title: "Anomic Aphasia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "transcortical-aphasias", title: "Transcortical Aphasias", difficulty: "◆ Advanced", time: "7 min", status: "not-started" }
            ]
          },
          {
            id: "m-ncd-2",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Linguistic Deficits",
            description: "Core symptoms of language breakdown.",
            termCount: 7,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "anomia", title: "Anomia", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "paraphasia", title: "Paraphasia", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "neologism", title: "Neologism", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "agrammatism", title: "Agrammatism", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "alexia", title: "Alexia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "agraphia", title: "Agraphia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "perseveration", title: "Perseveration", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ncd-02",
        number: "02",
        title: "Motor Speech Disorders",
        description: "Neurologic speech disorders involving motor planning and execution.",
        moduleCount: 2,
        termCount: 14,
        readTime: "8 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ncd-3",
            icon: <Wind size={22} color={ACCENT} />,
            title: "The Dysarthrias",
            description: "Speech disorders resulting from neuromuscular weakness or incoordination.",
            termCount: 8,
            readTime: "75 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "dysarthria", title: "Dysarthria", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "flaccid-dysarthria", title: "Flaccid Dysarthria", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "spastic-dysarthria", title: "Spastic Dysarthria", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "ataxic-dysarthria", title: "Ataxic Dysarthria", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "hypokinetic-dysarthria", title: "Hypokinetic Dysarthria", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "hyperkinetic-dysarthria", title: "Hyperkinetic Dysarthria", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "unilateral-umn-dysarthria", title: "UUMN Dysarthria", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "mixed-dysarthria", title: "Mixed Dysarthria", difficulty: "◆ Advanced", time: "5 min", status: "not-started" }
            ]
          },
          {
            id: "m-ncd-4",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Apraxia of Speech",
            description: "Disorders of motor speech programming and planning.",
            termCount: 6,
            readTime: "50 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "apraxia-of-speech", title: "Apraxia of Speech", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "childhood-apraxia", title: "Childhood Apraxia (CAS)", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "articulatory-groping", title: "Articulatory Groping", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "motor-programming", title: "Motor Programming", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "prosodic-disturbances", title: "Prosodic Disturbances", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "oral-apraxia", title: "Oral Apraxia", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ncd-03",
        number: "03",
        title: "Cognitive-Communication",
        description: "Communication deficits associated with generalized or non-focal brain damage.",
        moduleCount: 2,
        termCount: 14,
        readTime: "7 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ncd-5",
            icon: <BookOpen size={22} color={ACCENT} />,
            title: "Traumatic Brain Injury",
            description: "Cognitive and communicative effects of TBI and Right Hemisphere Disorders.",
            termCount: 7,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "tbi", title: "Traumatic Brain Injury", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "right-hemisphere-disorder", title: "Right Hemisphere Disorder", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "executive-functions", title: "Executive Functions", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "anosognosia", title: "Anosognosia", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "pragmatic-deficits", title: "Pragmatic Deficits", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "attention", title: "Attention", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "memory-impairments", title: "Memory Impairments", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          },
          {
            id: "m-ncd-6",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Dementia & Degenerative",
            description: "Progressive neurological conditions impacting communication.",
            termCount: 7,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "dementia", title: "Dementia", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "alzheimers-disease", title: "Alzheimer's Disease", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "primary-progressive-aphasia", title: "Primary Progressive Aphasia", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "parkinsons-disease", title: "Parkinson's Disease", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "als", title: "ALS", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "huntingtons-disease", title: "Huntington's Disease", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "aac", title: "Augmentative & Alternative Comm.", difficulty: "▲ Medium", time: "6 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "pediatric-aslp",
    title: "Pediatric ASLP",
    description: "Explore childhood speech, language, hearing, and feeding development, including assessment and intervention strategies.",
    heroImage: <Sparkles size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "pediatric-aslp",
    breadcrumbs: ["Learn", "Terminologies", "Pediatric ASLP"],
    stats: [
      { icon: <BookOpen size={14} />, text: "35 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "20 Hours" },
      { icon: <Sparkles size={14} />, text: "Intermediate" }
    ],
    chapters: [
      {
        id: "ch-ped-01",
        number: "01",
        title: "Early Childhood Development",
        description: "Milestones in speech, language, and hearing from birth to preschool.",
        moduleCount: 2,
        termCount: 12,
        readTime: "6 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ped-1",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Prelinguistic Communication",
            description: "Foundational skills for language acquisition.",
            termCount: 6,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "joint-attention", title: "Joint Attention", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "babbling", title: "Babbling", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "jargon", title: "Jargon", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "vocal-play", title: "Vocal Play", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "intentional-communication", title: "Intentional Communication", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "protowords", title: "Protowords", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-ped-2",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Language Milestones",
            description: "Typical acquisition of expressive and receptive language.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "expressive-language", title: "Expressive Language", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "receptive-language", title: "Receptive Language", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "morphology-development", title: "Morphology Development", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "syntax-acquisition", title: "Syntax Acquisition", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "vocabulary-spurt", title: "Vocabulary Spurt", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "pragmatic-development", title: "Pragmatic Development", difficulty: "▲ Medium", time: "5 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ped-02",
        number: "02",
        title: "Pediatric Speech & Language",
        description: "Disorders of articulation, phonology, and language in children.",
        moduleCount: 2,
        termCount: 12,
        readTime: "7 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ped-3",
            icon: <Wind size={22} color={ACCENT} />,
            title: "Speech Sound Disorders",
            description: "Articulation and phonological processing errors.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "articulation-disorder", title: "Articulation Disorder", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "phonological-disorder", title: "Phonological Disorder", difficulty: "▲ Medium", time: "6 min", status: "not-started" },
              { slug: "phonological-processes", title: "Phonological Processes", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "fronting", title: "Fronting", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "stopping", title: "Stopping", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "cluster-reduction", title: "Cluster Reduction", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          },
          {
            id: "m-ped-4",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Language Delays & Disorders",
            description: "Conditions impacting pediatric language acquisition.",
            termCount: 6,
            readTime: "55 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "specific-language-impairment", title: "Specific Language Impairment (SLI)", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "autism-spectrum-disorder", title: "Autism Spectrum Disorder", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "late-talkers", title: "Late Talkers", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "echolalia", title: "Echolalia", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "social-communication-disorder", title: "Social Communication Disorder", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "auditory-processing-disorder", title: "Auditory Processing Disorder", difficulty: "◆ Advanced", time: "6 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-ped-03",
        number: "03",
        title: "Pediatric Feeding & Swallowing",
        description: "Development of feeding skills and pediatric dysphagia.",
        moduleCount: 2,
        termCount: 11,
        readTime: "7 Hours",
        progress: 0,
        modules: [
          {
            id: "m-ped-5",
            icon: <BookOpen size={22} color={ACCENT} />,
            title: "Feeding Development",
            description: "Progression from suckling to mature chewing.",
            termCount: 5,
            readTime: "45 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "suck-swallow-breathe", title: "Suck-Swallow-Breathe", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "rooting-reflex", title: "Rooting Reflex", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "non-nutritive-sucking", title: "Non-nutritive Sucking", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "munching", title: "Munching", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "rotary-chewing", title: "Rotary Chewing", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-ped-6",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Pediatric Dysphagia",
            description: "Feeding and swallowing disorders in infants and children.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "pediatric-dysphagia", title: "Pediatric Dysphagia", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "cleft-lip-palate", title: "Cleft Lip and Palate", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "failure-to-thrive", title: "Failure to Thrive", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "sensory-food-aversions", title: "Sensory Food Aversions", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "tongue-tie", title: "Tongue Tie (Ankyloglossia)", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "tube-feeding", title: "Tube Feeding Transitions", difficulty: "◆ Advanced", time: "6 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "clinical-practice-research",
    title: "Clinical Practice & Research",
    description: "Master evidence-based practice, clinical reasoning, professional ethics, and research methodology in speech and hearing sciences.",
    heroImage: <Sparkles size={80} color="rgba(255,255,255,0.9)" strokeWidth={1} />,
    illustration: "clinical-practice-research",
    breadcrumbs: ["Learn", "Terminologies", "Clinical Practice & Research"],
    stats: [
      { icon: <BookOpen size={14} />, text: "35 Terminologies" },
      { icon: <Activity size={14} />, text: "6 Modules" },
      { icon: <Clock size={14} />, text: "25 Hours" },
      { icon: <Sparkles size={14} />, text: "Advanced" }
    ],
    chapters: [
      {
        id: "ch-clin-01",
        number: "01",
        title: "Evidence-Based Practice",
        description: "Integration of clinical expertise, patient values, and the best research evidence into the decision making process for patient care.",
        moduleCount: 2,
        termCount: 12,
        readTime: "8 Hours",
        progress: 0,
        modules: [
          {
            id: "m-clin-1",
            icon: <BookOpen size={22} color={ACCENT} />,
            title: "Research Methodology",
            description: "Study design, data analysis, and the scientific method.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "randomized-controlled-trial", title: "Randomized Controlled Trial", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "systematic-review", title: "Systematic Review", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "meta-analysis", title: "Meta-Analysis", difficulty: "◆ Advanced", time: "7 min", status: "not-started" },
              { slug: "cohort-study", title: "Cohort Study", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "qualitative-research", title: "Qualitative Research", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "p-value", title: "Statistical Significance (P-Value)", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-clin-2",
            icon: <Activity size={22} color={ACCENT} />,
            title: "Critical Appraisal",
            description: "Evaluating the validity and clinical relevance of research.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "internal-validity", title: "Internal Validity", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "external-validity", title: "External Validity", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "selection-bias", title: "Selection Bias", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "clinical-significance", title: "Clinical Significance vs Statistical Significance", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "levels-of-evidence", title: "Levels of Evidence", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "peer-review", title: "Peer Review Process", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-clin-02",
        number: "02",
        title: "Clinical Ethics & Leadership",
        description: "Professional standards, patient advocacy, and ethical decision-making.",
        moduleCount: 2,
        termCount: 12,
        readTime: "9 Hours",
        progress: 0,
        modules: [
          {
            id: "m-clin-3",
            icon: <MessageSquare size={22} color={ACCENT} />,
            title: "Professional Ethics",
            description: "Moral principles governing clinical practice.",
            termCount: 6,
            readTime: "65 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "autonomy", title: "Patient Autonomy", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "beneficence", title: "Beneficence & Nonmaleficence", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "informed-consent", title: "Informed Consent", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "confidentiality-hipaa", title: "Confidentiality (HIPAA)", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "conflict-of-interest", title: "Conflict of Interest", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "scope-of-practice", title: "Scope of Practice", difficulty: "● Easy", time: "3 min", status: "not-started" }
            ]
          },
          {
            id: "m-clin-4",
            icon: <Brain size={22} color={ACCENT} />,
            title: "Counseling & Advocacy",
            description: "Supporting patients and families through clinical processes.",
            termCount: 6,
            readTime: "55 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "informational-counseling", title: "Informational Counseling", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "personal-adjustment-counseling", title: "Personal Adjustment Counseling", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "active-listening", title: "Active Listening", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "empathy", title: "Clinical Empathy", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "cultural-competence", title: "Cultural Competence", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "health-literacy", title: "Health Literacy", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      },
      {
        id: "ch-clin-03",
        number: "03",
        title: "Advanced Clinical Technologies",
        description: "Innovation, artificial intelligence, and the future of clinical practice.",
        moduleCount: 2,
        termCount: 11,
        readTime: "8 Hours",
        progress: 0,
        modules: [
          {
            id: "m-clin-5",
            icon: <Sparkles size={22} color={ACCENT} />,
            title: "Telehealth & Remote Care",
            description: "Delivering clinical services at a distance.",
            termCount: 5,
            readTime: "50 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "telepractice", title: "Telepractice", difficulty: "● Easy", time: "4 min", status: "not-started" },
              { slug: "synchronous-telehealth", title: "Synchronous Telehealth", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "asynchronous-telehealth", title: "Asynchronous Telehealth", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "remote-patient-monitoring", title: "Remote Patient Monitoring", difficulty: "▲ Medium", time: "4 min", status: "not-started" },
              { slug: "telehealth-accessibility", title: "Telehealth Accessibility", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          },
          {
            id: "m-clin-6",
            icon: <Activity size={22} color={ACCENT} />,
            title: "AI & Innovation in Healthcare",
            description: "The role of artificial intelligence and machine learning in modern diagnostics.",
            termCount: 6,
            readTime: "60 mins",
            status: "not-started",
            progress: 0,
            terminologies: [
              { slug: "artificial-intelligence-diagnostics", title: "AI in Diagnostics", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "machine-learning", title: "Machine Learning (Clinical Apps)", difficulty: "◆ Advanced", time: "6 min", status: "not-started" },
              { slug: "natural-language-processing", title: "Natural Language Processing (NLP)", difficulty: "◆ Advanced", time: "5 min", status: "not-started" },
              { slug: "predictive-analytics", title: "Predictive Analytics", difficulty: "▲ Medium", time: "5 min", status: "not-started" },
              { slug: "electronic-health-records", title: "Electronic Health Records (EHR)", difficulty: "● Easy", time: "3 min", status: "not-started" },
              { slug: "wearable-technology", title: "Clinical Wearable Technology", difficulty: "▲ Medium", time: "4 min", status: "not-started" }
            ]
          }
        ]
      }
    ]
  }
];