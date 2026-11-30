import type { Education, Experience, Localized } from './types'

/**
 * Professional experience, newest first.
 * Text between [brackets] is still to be written (TODO Robin).
 * TODO(Robin): check what you may publish about SPASH (figures, diagrams, captures).
 */
export const EXPERIENCES: Experience[] = [
  {
    slug: 'spash-tennis',
    company: 'SPASH',
    role: { fr: 'Stage ingénieur — équipe IA', en: 'Engineering intern — AI team' },
    place: { fr: 'Vénissieux (Lyon)', en: 'Vénissieux (Lyon), France' },
    period: { fr: 'fév. → août 2026', en: 'Feb → Aug 2026' },
    summary: {
      fr: "POC d'analyse de matchs de tennis à partir d'une seule caméra fisheye, adapté du pipeline padel de SPASH : tracking des joueurs et de la balle, homographie, événements et moteur de statistiques.",
      en: "Proof of concept analysing tennis matches from a single fisheye camera, adapted from SPASH's padel pipeline: player and ball tracking, homography, events and a statistics engine.",
    },
    stack: ['PyTorch', 'Ultralytics', 'BoT-SORT', 'TrackNetV3', 'MLflow', 'Pydantic'],
    caseStudy: {
      mediaPlaceholder: {
        fr: 'Schéma du pipeline et capture annotée',
        en: 'Pipeline diagram and annotated capture',
      },
      context: {
        fr: "SPASH, start-up de la Sports Tech, produit des statistiques de padel à partir de vidéo. Mon stage de fin d'études consistait à étendre cette technologie au tennis, avec une contrainte contractuelle forte : traiter une heure de match en moins de 15 minutes. Le résultat est un POC intégré au pipeline global, pas encore mis en production.",
        en: 'SPASH, a Sports Tech start-up, produces padel statistics from video. My end-of-studies internship was to extend this technology to tennis, under a strong contractual constraint: process one hour of match in under 15 minutes. The result is a proof of concept integrated into the global pipeline, not yet in production.',
      },
      whatIDid: {
        fr: [
          'Tracking des joueurs : détecteur YOLO fine-tuné, BoT-SORT, ré-identification et estimation de pose.',
          'Tracking de la balle : architecture encodeur-décodeur TrackNetV3 avec soft-argmax.',
          'Projection sur le court par homographie planaire à 17 points.',
          'Détection heuristique des événements (services, frappes, rebonds).',
          'Moteur de statistiques en 19 modules qui produit un JSON validé (Pydantic).',
          'Benchmark de solutions du marché (build vs buy), qui a conduit à développer en interne.',
        ],
        en: [
          'Player tracking: fine-tuned YOLO detector, BoT-SORT, re-identification and pose estimation.',
          'Ball tracking: TrackNetV3 encoder-decoder architecture with soft-argmax.',
          'Court projection through a 17-point planar homography.',
          'Heuristic event detection (serves, hits, bounces).',
          '19-module statistics engine producing a validated JSON file (Pydantic).',
          'Benchmark of market solutions (build vs buy), which led to an in-house build.',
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
              "La détection des frappes reste le point faible (précision d'environ 0,47) : trop de faux positifs, que j'ai réduits par filtrage de vitesse de balle, restriction de zone et fusion de séquences.",
              "Le POC est intégré au pipeline mais n'a pas été mis en production pendant le stage.",
            ],
            en: [
              'Hit detection remains the weak spot (precision around 0.47): too many false positives, which I reduced with ball-speed filtering, zone restriction and sequence merging.',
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
    role: { fr: 'Mission freelance', en: 'Freelance mission' },
    place: { fr: 'À distance', en: 'Remote' },
    period: { fr: 'oct. → nov. 2025', en: 'Oct → Nov 2025' },
    summary: {
      fr: "SaaS d'analyse cutanée : mise en production réelle, frontend et backend déployés sur Google Cloud.",
      en: 'Skin analysis SaaS: real production deployment, frontend and backend on Google Cloud.',
    },
    stack: ['Google Cloud', '[stack à préciser]'],
    caseStudy: {
      mediaPlaceholder: {
        fr: "Capture de l'application (si autorisé)",
        en: 'App screenshot (if allowed)',
      },
      context: {
        fr: "Aléane développe un SaaS d'analyse de la peau. Ma mission : amener l'application jusqu'en production. [Contexte à compléter]",
        en: 'Aléane builds a skin analysis SaaS. My mission: take the application all the way to production. [Context to add]',
      },
      whatIDid: {
        fr: [
          'Déploiement du frontend dans un bucket Google Cloud Storage.',
          'Déploiement du backend sur Google Cloud.',
          '[Autres réalisations à compléter]',
        ],
        en: [
          'Frontend deployed to a Google Cloud Storage bucket.',
          'Backend deployed on Google Cloud.',
          '[Other work to add]',
        ],
      },
      architecture: [
        {
          title: { fr: 'Frontend', en: 'Frontend' },
          detail: {
            fr: 'Fichiers statiques dans un bucket GCP.',
            en: 'Static files in a GCP bucket.',
          },
        },
        {
          title: { fr: 'Backend', en: 'Backend' },
          detail: {
            fr: 'API déployée sur GCP. [Service à préciser]',
            en: 'API deployed on GCP. [Service to specify]',
          },
        },
        {
          title: { fr: 'Analyse', en: 'Analysis' },
          detail: {
            fr: "[Modèle d'analyse cutanée à préciser]",
            en: '[Skin analysis model to specify]',
          },
        },
      ],
      sections: [
        {
          title: { fr: "Ce que j'ai appris", en: 'What I learned' },
          items: {
            fr: [
              'Mettre une application en production pour de vrais utilisateurs, et pas seulement en démo. [À compléter]',
            ],
            en: ['Shipping an application to real users, not just as a demo. [To add]'],
          },
        },
      ],
    },
  },
  {
    slug: 'allegro',
    company: 'Allegro MicroSystems',
    role: { fr: 'Stage', en: 'Internship' },
    place: { fr: 'Prague, République tchèque', en: 'Prague, Czech Republic' },
    period: { fr: 'juil. → nov. 2023', en: 'Jul → Nov 2023' },
    summary: {
      fr: '[Mission à compléter]',
      en: '[Mission to add]',
    },
    stack: [],
  },
]

export const EDUCATION: Education[] = [
  {
    school: 'ESEO',
    degree: {
      fr: "Diplôme d'ingénieur — [spécialité à préciser]",
      en: 'Engineering degree (MSc) — [major to specify]',
    },
    period: { fr: '→ 2026', en: '→ 2026' },
  },
]

const same = (items: string[]): Localized<string[]> => ({ fr: items, en: items })

export const SKILLS = {
  vision: {
    fr: ['YOLO', 'TrackNet', 'BoT-SORT', 'ReID / OSNet', 'Homographie', 'Estimation de pose'],
    en: ['YOLO', 'TrackNet', 'BoT-SORT', 'ReID / OSNet', 'Homography', 'Pose estimation'],
  },
  ml: same(['PyTorch', 'Ultralytics', 'LangGraph', 'Ollama', 'RAG', 'MLflow', 'DVC']),
  engineering: same(['Python', 'pytest', 'GitHub Actions', 'Pydantic', 'Google Cloud', 'Git']),
  web: same(['React', 'TypeScript', 'Tailwind CSS']),
} satisfies Record<string, Localized<string[]>>

export function findExperience(slug: string | undefined) {
  return EXPERIENCES.find((experience) => experience.slug === slug && experience.caseStudy)
}
