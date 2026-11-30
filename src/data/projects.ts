import type { Project } from './types'

/**
 * Personal projects. Order = display order.
 * Text between [brackets] is still to be written (TODO Robin).
 */
export const PROJECTS: Project[] = [
  {
    slug: 'sportai',
    title: 'SportAI',
    kind: { fr: 'Projet phare · vision par ordinateur', en: 'Flagship · computer vision' },
    summary: {
      fr: "Pipeline d'analyse vidéo de tennis destiné aux professionnels : détection de la balle, des joueurs et des lignes du court, avec tests et intégration continue.",
      en: 'Tennis video analysis pipeline for professionals: ball, player and court-line detection, with tests and continuous integration.',
    },
    stack: ['PyTorch', 'TrackNet', 'YOLO11', 'MLflow', 'pytest', 'GitHub Actions'],
    status: 'in-progress',
    featured: true,
    caseStudy: {
      mediaPlaceholder: {
        fr: 'GIF : tracking des joueurs, de la balle et des lignes du court',
        en: 'GIF: player, ball and court-line tracking',
      },
      context: {
        fr: "Les statistiques de match (vitesse de balle, distance parcourue, zones de frappe) coûtent cher à produire. SportAI vise à les extraire automatiquement d'une simple vidéo de tennis, pour des joueurs et entraîneurs professionnels. C'est aussi mon terrain d'entraînement pour tout ce qui fait un projet ML en production : tests, CI/CD, suivi des métriques.",
        en: 'Match statistics (ball speed, distance covered, hitting zones) are expensive to produce. SportAI aims to extract them automatically from a plain tennis video, for professional players and coaches. It is also my training ground for everything a production ML project needs: testing, CI/CD, metric tracking.',
      },
      whatIDid: {
        fr: [
          'Détection de la balle avec TrackNet, exportée en TorchScript.',
          "Détection des joueurs avec YOLO11s (Ultralytics), entraînement suivi dans MLflow et outil d'annotation dédié.",
          "Détection des lignes du court avec YOLO11 pose : 14 points de référence ITF, avec son propre outil d'annotation.",
          "Tests unitaires, d'intégration (vidéo synthétique, faux modèle), de propriétés (Hypothesis) et de non-régression avec baselines versionnées.",
          'CI GitHub Actions : matrice Python 3.11–3.12, ruff, mypy, couverture Codecov, tests de non-régression nocturnes avec suivi du F1.',
        ],
        en: [
          'Ball detection with TrackNet, exported to TorchScript.',
          'Player detection with YOLO11s (Ultralytics), training tracked in MLflow, with a dedicated annotation tool.',
          'Court-line detection with YOLO11 pose: 14 ITF reference points, with its own annotation tool.',
          'Unit, integration (synthetic video, fake model), property-based (Hypothesis) and regression tests against versioned baselines.',
          'GitHub Actions CI: Python 3.11–3.12 matrix, ruff, mypy, Codecov coverage, nightly regression tests tracking F1.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Lecture vidéo', en: 'Video reader' },
          detail: {
            fr: "Lecture séquentielle par triplets d'images.",
            en: 'Sequential reading in frame triplets.',
          },
        },
        {
          title: { fr: 'Balle', en: 'Ball' },
          detail: { fr: 'TrackNet (TorchScript).', en: 'TrackNet (TorchScript).' },
        },
        {
          title: { fr: 'Joueurs', en: 'Players' },
          detail: { fr: 'YOLO11s fine-tuné.', en: 'Fine-tuned YOLO11s.' },
        },
        {
          title: { fr: 'Court', en: 'Court' },
          detail: { fr: 'YOLO11 pose, 14 points ITF.', en: 'YOLO11 pose, 14 ITF keypoints.' },
        },
        {
          title: { fr: 'Tracking', en: 'Tracking' },
          detail: {
            fr: 'Suivi des joueurs filtré par homographie (en cours).',
            en: 'Player tracking filtered by homography (in progress).',
          },
        },
        {
          title: { fr: 'Statistiques', en: 'Statistics' },
          detail: {
            fr: 'Événements et stats de fin de partie (à venir).',
            en: 'Events and end-of-match stats (coming).',
          },
        },
      ],
      sections: [
        {
          title: { fr: 'Feuille de route', en: 'Roadmap' },
          items: {
            fr: [
              'Homographie complète et tracking des joueurs.',
              'Application React + TypeScript pour afficher les statistiques.',
              'Annotation de la balle et des événements, puis détection des frappes, rebonds et services.',
              'Ré-identification des joueurs aux changements de côté.',
              'Docker, déploiement cloud et Kubernetes.',
            ],
            en: [
              'Full homography and player tracking.',
              'React + TypeScript app to display the statistics.',
              'Ball and event annotation, then hit, bounce and serve detection.',
              'Player re-identification across side changes.',
              'Docker, cloud deployment and Kubernetes.',
            ],
          },
        },
      ],
      links: [
        {
          label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
          href: 'https://github.com/TON-COMPTE/sportai',
        },
      ],
    },
  },
  {
    slug: 'trippilot',
    title: 'TripPilot',
    kind: { fr: 'Agent LLM', en: 'LLM agent' },
    summary: {
      fr: "Agent qui planifie un voyage de bout en bout : il comprend les envies, consulte la météo, choisit les lieux, estime le budget et rédige l'itinéraire.",
      en: 'An agent that plans a trip end to end: it understands what you want, checks the weather, picks places, estimates the budget and writes the itinerary.',
    },
    stack: ['LangGraph', 'Ollama', 'Qwen 2.5', 'Open-Meteo', 'OpenTripMap'],
    featured: true,
    caseStudy: {
      mediaPlaceholder: {
        fr: "Exemple d'itinéraire généré",
        en: 'Example of a generated itinerary',
      },
      context: {
        fr: "Projet vitrine pour montrer la conception d'un agent à appels d'outils : plusieurs étapes spécialisées, des données externes réelles et un modèle open source qui tourne en local.",
        en: 'A showcase project on designing a tool-calling agent: several specialised steps, real external data and an open-source model running locally.',
      },
      whatIDid: {
        fr: [
          'Graphe LangGraph à plusieurs nœuds, chacun avec une responsabilité claire.',
          'Extraction des préférences du voyageur par sortie structurée du LLM.',
          'Appels à Open-Meteo (météo historique) et OpenTripMap (lieux filtrés selon les envies).',
          'Modèle qwen2.5:7b servi par Ollama, avec un cache disque des appels LLM pour itérer vite.',
        ],
        en: [
          'Multi-node LangGraph graph, each node with a single responsibility.',
          "Traveller preference extraction through the LLM's structured output.",
          'Calls to Open-Meteo (historical weather) and OpenTripMap (places filtered by interests).',
          'qwen2.5:7b served by Ollama, with an on-disk cache of LLM calls for fast iteration.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Préférences', en: 'Preferences' },
          detail: {
            fr: 'Extraction structurée par le LLM.',
            en: 'Structured extraction by the LLM.',
          },
        },
        {
          title: { fr: 'Météo', en: 'Weather' },
          detail: { fr: 'Historique Open-Meteo.', en: 'Open-Meteo history.' },
        },
        {
          title: { fr: 'Lieux', en: 'Places' },
          detail: {
            fr: 'OpenTripMap, filtrés par envies.',
            en: 'OpenTripMap, filtered by interests.',
          },
        },
        {
          title: { fr: 'Budget', en: 'Budget' },
          detail: { fr: 'Estimation du coût du séjour.', en: 'Trip cost estimate.' },
        },
        {
          title: { fr: 'Itinéraire', en: 'Itinerary' },
          detail: { fr: 'Génération du plan jour par jour.', en: 'Day-by-day plan generation.' },
        },
      ],
      links: [
        {
          label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
          href: 'https://github.com/TON-COMPTE/trippilot',
        },
      ],
    },
  },
  {
    slug: 'rag-recettes',
    title: 'RAG recettes',
    kind: { fr: 'RAG', en: 'RAG' },
    summary: {
      fr: 'Génération de recettes augmentée par la recherche dans une base de recettes indexée.',
      en: 'Recipe generation augmented by search over an indexed recipe base.',
    },
    stack: ['Ollama', 'Elasticsearch', 'Python'],
  },
  {
    slug: 'ia-echecs',
    title: "IA d'échecs",
    kind: { fr: 'Apprentissage par renforcement', en: 'Reinforcement learning' },
    summary: {
      fr: "Agent d'échecs entraîné par apprentissage par renforcement. [Détails à compléter]",
      en: 'Chess agent trained with reinforcement learning. [Details to add]',
    },
    stack: ['Python', 'RL'],
  },
  {
    slug: 'video-cuter',
    title: 'Video Cuter',
    kind: { fr: 'Outil', en: 'Tool' },
    summary: {
      fr: 'Outil de bureau pour ne garder que les points dans des vidéos de match de 4 h, avec une navigation précise au clavier.',
      en: 'Desktop tool that keeps only the rallies from 4-hour match videos, with precise keyboard navigation.',
    },
    stack: ['Python', 'tkinter', 'OpenCV'],
  },
]

export function findProject(slug: string | undefined) {
  return PROJECTS.find((project) => project.slug === slug && project.caseStudy)
}
