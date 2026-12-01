import type { Education, Experience, Localized } from './types'

/** Professional experience, newest first. */
export const EXPERIENCES: Experience[] = [
  {
    slug: 'spash-tennis',
    company: 'SPASH',
    role: {
      fr: "Ingénieur IA — stage de fin d'études",
      en: 'AI engineer — end-of-studies internship',
    },
    place: { fr: 'Lyon', en: 'Lyon, France' },
    period: { fr: 'fév. → août 2026', en: 'Feb → Aug 2026' },
    summary: {
      fr: "Pipeline de vision par ordinateur pour analyser des matchs de tennis à partir d'une seule caméra fisheye : tracking des joueurs et de la balle, homographie, événements et moteur de statistiques.",
      en: 'Computer vision pipeline analysing tennis matches from a single fisheye camera: player and ball tracking, homography, events and a statistics engine.',
    },
    stack: ['PyTorch', 'Ultralytics', 'BoT-SORT', 'TrackNetV3', 'MLflow', 'Pydantic'],
    thumb: 'court',
    caseStudy: {
      highlights: {
        problem: {
          fr: 'Étendre au tennis une technologie de statistiques pensée pour le padel.',
          en: 'Extend a statistics technology built for padel to tennis.',
        },
        did: {
          fr: 'Un pipeline complet : tracking, homographie, événements, 19 modules de stats.',
          en: 'A full pipeline: tracking, homography, events, 19 statistics modules.',
        },
        result: {
          fr: '94 % de F1 sur les joueurs, 88 % sur la balle, moins de 15 min pour 1 h de match.',
          en: '94% F1 on players, 88% on the ball, under 15 min per 1-hour match.',
        },
      },
      context: {
        fr: "SPASH, start-up de la Sports Tech, produit des statistiques de padel à partir de vidéo. Mon stage de fin d'études consistait à étendre cette technologie au tennis, avec une contrainte contractuelle forte : traiter une heure de match en moins de 15 minutes. Le résultat est un POC intégré au pipeline global.",
        en: 'SPASH, a Sports Tech start-up, produces padel statistics from video. My end-of-studies internship was to extend this technology to tennis, under a strong contractual constraint: process one hour of match in under 15 minutes. The result is a proof of concept integrated into the global pipeline.',
      },
      whatIDid: {
        fr: [
          'Tracking des joueurs : détecteur YOLO fine-tuné, BoT-SORT, ré-identification et estimation de pose.',
          'Tracking de la balle : architecture encodeur-décodeur TrackNetV3 avec soft-argmax.',
          'Projection sur le court par homographie planaire à 17 points.',
          'Détection heuristique des événements (services, frappes, rebonds).',
          'Moteur de statistiques en 19 modules qui produit un JSON validé (Pydantic).',
          'Benchmark build vs buy face à SportsAI et SwingVision, qui a conduit à développer en interne.',
        ],
        en: [
          'Player tracking: fine-tuned YOLO detector, BoT-SORT, re-identification and pose estimation.',
          'Ball tracking: TrackNetV3 encoder-decoder architecture with soft-argmax.',
          'Court projection through a 17-point planar homography.',
          'Heuristic event detection (serves, hits, bounces).',
          '19-module statistics engine producing a validated JSON file (Pydantic).',
          'Build vs buy benchmark against SportsAI and SwingVision, which led to an in-house build.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Caméra fisheye', en: 'Fisheye camera' },
          detail: { fr: 'Une seule caméra par court.', en: 'A single camera per court.' },
        },
        {
          title: { fr: 'Joueurs', en: 'Players' },
          detail: { fr: 'YOLO + BoT-SORT + ReID + pose.', en: 'YOLO + BoT-SORT + ReID + pose.' },
        },
        {
          title: { fr: 'Balle', en: 'Ball' },
          detail: { fr: 'TrackNetV3 + soft-argmax.', en: 'TrackNetV3 + soft-argmax.' },
        },
        {
          title: { fr: 'Homographie', en: 'Homography' },
          detail: { fr: '17 points du court.', en: '17 court keypoints.' },
        },
        {
          title: { fr: 'Événements', en: 'Events' },
          detail: { fr: 'Services, frappes, rebonds.', en: 'Serves, hits, bounces.' },
        },
        {
          title: { fr: 'Statistiques', en: 'Statistics' },
          detail: { fr: '19 modules, JSON validé.', en: '19 modules, validated JSON.' },
        },
      ],
      results: [
        {
          value: { fr: '93,8 %', en: '93.8%' },
          label: { fr: 'F1 tracking joueurs', en: 'F1 player tracking' },
        },
        {
          value: { fr: '88,4 %', en: '88.4%' },
          label: { fr: 'F1 tracking balle', en: 'F1 ball tracking' },
        },
        {
          value: { fr: '< 15 min', en: '< 15 min' },
          label: {
            fr: 'pour 1 h de match (objectif contractuel)',
            en: 'per 1-hour match (contractual target)',
          },
        },
      ],
      sections: [
        {
          title: { fr: 'Limites', en: 'Limitations' },
          items: {
            fr: [
              "La détection des frappes reste le point faible (précision d'environ 0,47) : trop de faux positifs, réduits par filtrage de vitesse de balle, restriction de zone et fusion de séquences.",
              "Le POC est intégré au pipeline mais n'a pas été mis en production pendant le stage.",
            ],
            en: [
              'Hit detection remains the weak spot (precision around 0.47): too many false positives, reduced with ball-speed filtering, zone restriction and sequence merging.',
              'The proof of concept is integrated into the pipeline but was not put into production during the internship.',
            ],
          },
        },
      ],
    },
  },
  {
    slug: 'aleane',
    company: 'Aléane',
    role: {
      fr: 'Ingénieur IA & Full Stack — freelance',
      en: 'AI & Full Stack engineer — freelance',
    },
    place: { fr: 'Paris', en: 'Paris, France' },
    period: { fr: 'oct. → nov. 2025', en: 'Oct → Nov 2025' },
    summary: {
      fr: "Développement et mise en production complète d'un SaaS d'analyse de la peau par IA : modèles de vision, API et site web sur Google Cloud.",
      en: 'Built and shipped an AI skin analysis SaaS end to end: vision models, API and website on Google Cloud.',
    },
    stack: ['PyTorch', 'EfficientNet', 'SimCLR', 'FastAPI', 'Google Cloud'],
    thumb: 'skin',
    caseStudy: {
      highlights: {
        problem: {
          fr: 'Analyser une photo de visage pour conseiller des soins adaptés à la peau.',
          en: 'Analyse a face photo to recommend skincare suited to the skin.',
        },
        did: {
          fr: "Deux modèles de vision, une API et un site, du dataset jusqu'à la production.",
          en: 'Two vision models, an API and a website, from dataset to production.',
        },
        result: {
          fr: 'Une application en production réelle, frontend et backend sur Google Cloud.',
          en: 'An application in real production, frontend and backend on Google Cloud.',
        },
      },
      context: {
        fr: "Aléane développe un SaaS d'analyse de la peau. Ma mission : concevoir les modèles d'IA et amener toute l'application jusqu'en production, en gérant le cycle complet, du développement au déploiement.",
        en: 'Aléane builds a skin analysis SaaS. My mission: design the AI models and take the whole application to production, handling the full cycle from development to deployment.',
      },
      whatIDid: {
        fr: [
          'Type de peau (5 classes) : EfficientNet-B3 pré-entraîné en auto-supervisé (SimCLR) sur des visages, puis affiné.',
          'Problèmes de peau en multi-label (acné, points noirs, taches, cernes, pores, rougeurs, rides) : EfficientNet-B3.',
          'API FastAPI : prédiction, recommandations, poids des modèles chargés depuis Google Cloud Storage.',
          'Site web déployé en hébergement statique sur un bucket GCP, backend exposé en production.',
        ],
        en: [
          'Skin type (5 classes): EfficientNet-B3 pre-trained self-supervised (SimCLR) on faces, then fine-tuned.',
          'Multi-label skin issues (acne, blackheads, dark spots, eye bags, pores, redness, wrinkles): EfficientNet-B3.',
          'FastAPI API: prediction, recommendations, model weights loaded from Google Cloud Storage.',
          'Website deployed as static hosting on a GCP bucket, backend exposed in production.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Site web', en: 'Website' },
          detail: { fr: 'Statique, bucket GCP.', en: 'Static, GCP bucket.' },
        },
        {
          title: { fr: 'API', en: 'API' },
          detail: { fr: 'FastAPI en production.', en: 'FastAPI in production.' },
        },
        {
          title: { fr: 'Type de peau', en: 'Skin type' },
          detail: { fr: 'EfficientNet-B3 + SimCLR.', en: 'EfficientNet-B3 + SimCLR.' },
        },
        {
          title: { fr: 'Problèmes', en: 'Issues' },
          detail: { fr: 'Multi-label, 7 classes.', en: 'Multi-label, 7 classes.' },
        },
        {
          title: { fr: 'Conseils', en: 'Advice' },
          detail: { fr: 'Recommandations de soins.', en: 'Skincare recommendations.' },
        },
      ],
    },
  },
  {
    slug: 'allegro',
    company: 'Allegro MicroSystems',
    role: { fr: 'Développeur — stage', en: 'Developer — internship' },
    place: { fr: 'Prague, République tchèque', en: 'Prague, Czech Republic' },
    period: { fr: 'juil. → nov. 2023', en: 'Jul → Nov 2023' },
    summary: {
      fr: 'Application multiplateforme pour piloter et superviser des capteurs industriels : conception logicielle, interface utilisateur et intégration des flux de données des capteurs.',
      en: 'Cross-platform application to control and monitor industrial sensors: software design, user interface and sensor data stream integration.',
    },
    stack: ['C#', 'Xamarin'],
    thumb: 'sensor',
  },
]

export const EDUCATION: Education[] = [
  {
    school: 'ESEO',
    degree: {
      fr: "Diplôme d'ingénieur, grande école d'ingénieurs",
      en: 'Engineering degree (MSc), graduate school of engineering',
    },
    period: { fr: '2020 → 2026', en: '2020 → 2026' },
  },
]

const same = (items: string[]): Localized<string[]> => ({ fr: items, en: items })

/** Skills from the CV, grouped by area. */
export const SKILLS = {
  ml: same(['PyTorch', 'TensorFlow', 'Keras', 'Scikit-Learn', 'Ultralytics', 'OpenCV', 'MLflow']),
  data: same(['SQL', 'NumPy', 'Pandas', 'XGBoost', 'Elasticsearch']),
  llm: same(['LangGraph', 'Ollama', 'RAG', 'Pydantic']),
  languages: same(['Python', 'C++', 'Java', 'C#', 'TypeScript']),
  tools: same(['Git', 'Linux', 'Docker', 'DVC', 'FastAPI', 'GitHub Actions', 'Google Cloud']),
} satisfies Record<string, Localized<string[]>>

export const SPOKEN = {
  fr: ['Français (natif)', 'Anglais (B2)'],
  en: ['French (native)', 'English (B2)'],
} satisfies Localized<string[]>

export function findExperience(slug: string | undefined) {
  return EXPERIENCES.find((experience) => experience.slug === slug && experience.caseStudy)
}
