import type { Project } from './types'

const GH = 'https://github.com/rnouteau'
const code = (repo: string) => ({
  label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
  href: `${GH}/${repo}`,
})
const SPORTAI_DEMO = 'https://sportai-frontend-468132687281.europe-west1.run.app/'

/** Personal projects, in display order. Projects with a case study get their own page. */
export const PROJECTS: Project[] = [
  {
    slug: 'sportai',
    title: 'SportAI',
    kind: { fr: 'Vision par ordinateur · projet phare', en: 'Computer vision · flagship' },
    summary: {
      fr: "Pipeline d'analyse vidéo de tennis : détection de la balle, des joueurs et du court, événements de jeu et statistiques, affichés dans une app web React + TypeScript.",
      en: 'Tennis video analysis pipeline: ball, player and court detection, game events and statistics, shown in a React + TypeScript web app.',
    },
    stack: [
      'PyTorch',
      'YOLO11',
      'TrackNet',
      'FastAPI',
      'React',
      'Docker',
      'Cloud Run',
      'GitHub Actions',
    ],
    thumb: 'court',
    repo: `${GH}/SportAI`,
    demo: SPORTAI_DEMO,
    status: 'in-progress',
    featured: true,
    caseStudy: {
      heroVisual: 'court',
      highlights: {
        problem: {
          fr: 'Les statistiques de match coûtent cher à produire à la main.',
          en: 'Match statistics are expensive to produce by hand.',
        },
        did: {
          fr: "Un pipeline complet, de la vidéo brute jusqu'aux stats, avec une API et une app web.",
          en: 'A full pipeline from raw video to stats, with an API and a web app.',
        },
        result: {
          fr: 'Services, frappes et rebonds détectés avec une F1 de 0,83 sur 11 clips annotés.',
          en: 'Serves, hits and bounces detected with an F1 of 0.83 on 11 annotated clips.',
        },
      },
      context: {
        fr: "SportAI extrait automatiquement les statistiques d'un match de tennis à partir d'une simple vidéo : déplacements des joueurs, frappes, rebonds, échanges. C'est aussi mon terrain d'entraînement pour tout ce qui fait un projet ML solide : modèle de données typé, tests, intégration continue, suivi des métriques.",
        en: 'SportAI automatically extracts tennis match statistics from a plain video: player movement, hits, bounces, rallies. It is also my training ground for everything a solid ML project needs: a typed data model, tests, continuous integration, metric tracking.',
      },
      whatIDid: {
        fr: [
          'Trois modèles : TrackNet (TorchScript) pour la balle, YOLO pour les joueurs, YOLO11 pose pour les 14 points du court et l’homographie.',
          'Statistiques : position des joueurs sur le court en mètres, distance parcourue et vitesses, détection des services, frappes et rebonds par des règles physiques générales (pas de réglage par vidéo).',
          'Rendus : vidéo annotée et cartes de chaleur des joueurs.',
          'API FastAPI en lecture seule et app web React + TypeScript : vidéo avec frise des événements, carte des rebonds, statistiques par joueur.',
          'Qualité : tests unitaires, d’intégration et de non-régression, couverture Codecov, CI GitHub Actions avec suivi nocturne du F1.',
          'Mise en ligne : images Docker (API légère sans PyTorch, frontend nginx multi-stage), démo publique sur Google Cloud Run, analyses servies depuis un bucket Cloud Storage, CI qui construit et teste les images.',
        ],
        en: [
          'Three models: TrackNet (TorchScript) for the ball, YOLO for players, YOLO11 pose for the 14 court keypoints and the homography.',
          'Statistics: player court position in metres, distance and speeds, serve / hit / bounce detection with general physical rules (no per-video tuning).',
          'Outputs: annotated video and player heatmaps.',
          'Read-only FastAPI API and a React + TypeScript web app: video with an event timeline, bounce map, per-player stats.',
          'Quality: unit, integration and regression tests, Codecov coverage, GitHub Actions CI with nightly F1 tracking.',
          'Deployment: Docker images (lightweight API without PyTorch, multi-stage nginx frontend), public demo on Google Cloud Run, analyses served from a Cloud Storage bucket, CI that builds and tests the images.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Vidéo', en: 'Video' },
          detail: { fr: 'Lecture OpenCV, config YAML.', en: 'OpenCV reader, YAML config.' },
        },
        {
          title: { fr: 'Modèles', en: 'Models' },
          detail: { fr: 'Balle, joueurs, court.', en: 'Ball, players, court.' },
        },
        {
          title: { fr: 'Analyse typée', en: 'Typed analysis' },
          detail: { fr: 'Dataclasses ↔ JSON stable.', en: 'Dataclasses ↔ stable JSON.' },
        },
        {
          title: { fr: 'Statistiques', en: 'Statistics' },
          detail: { fr: 'Déplacements, événements, échanges.', en: 'Movement, events, rallies.' },
        },
        {
          title: { fr: 'API', en: 'API' },
          detail: { fr: 'FastAPI, schémas OpenAPI.', en: 'FastAPI, OpenAPI schemas.' },
        },
        {
          title: { fr: 'App web', en: 'Web app' },
          detail: { fr: 'React, TypeScript, Tailwind.', en: 'React, TypeScript, Tailwind.' },
        },
        {
          title: { fr: 'Cloud', en: 'Cloud' },
          detail: {
            fr: 'Docker, Cloud Run, Cloud Storage.',
            en: 'Docker, Cloud Run, Cloud Storage.',
          },
        },
      ],
      results: [
        {
          value: { fr: '0,83', en: '0.83' },
          label: {
            fr: 'F1 détection d’événements (98 événements)',
            en: 'event detection F1 (98 events)',
          },
        },
        {
          value: { fr: '≈ 6 ms', en: '≈ 6 ms' },
          label: { fr: 'erreur moyenne de timing', en: 'mean timing error' },
        },
        {
          value: { fr: '14', en: '14' },
          label: {
            fr: 'points du court pour l’homographie',
            en: 'court keypoints for the homography',
          },
        },
      ],
      sections: [
        {
          title: { fr: 'Prochaines étapes', en: 'Next steps' },
          items: {
            fr: [
              'Ré-identification des joueurs aux changements de côté.',
              'Pipelines d’entraînement reproductibles.',
              'Orchestration Kubernetes.',
            ],
            en: [
              'Player re-identification across side changes.',
              'Reproducible training pipelines.',
              'Kubernetes orchestration.',
            ],
          },
        },
      ],
      links: [
        { label: { fr: 'Démo en ligne', en: 'Live demo' }, href: SPORTAI_DEMO },
        code('SportAI'),
      ],
    },
  },
  {
    slug: 'trippilot',
    title: 'TripPilot',
    kind: { fr: 'LLM & agents', en: 'LLMs & agents' },
    summary: {
      fr: 'Agent qui transforme « Lisbonne en mai pendant 5 jours » en itinéraire jour par jour, avec météo attendue, lieux à visiter et budget.',
      en: 'An agent that turns “Lisbon in May for 5 days” into a day-by-day itinerary with expected weather, places to visit and a budget.',
    },
    stack: ['LangGraph', 'Ollama', 'Pydantic', 'FastAPI', 'Docker', 'pytest'],
    thumb: 'route',
    repo: `${GH}/TripPilot`,
    featured: true,
    caseStudy: {
      highlights: {
        problem: {
          fr: 'Préparer un voyage demande de croiser météo, lieux et budget à la main.',
          en: 'Planning a trip means cross-checking weather, places and budget by hand.',
        },
        did: {
          fr: 'Un agent LangGraph qui combine un LLM local et des API de données ouvertes.',
          en: 'A LangGraph agent combining a local LLM with open data APIs.',
        },
        result: {
          fr: 'Une API FastAPI dockerisée, évaluée sur 14 requêtes types.',
          en: 'A dockerised FastAPI API, evaluated on 14 typical requests.',
        },
      },
      context: {
        fr: "Projet vitrine sur la conception d'un agent à appels d'outils : chaque étape a une responsabilité claire, les faits viennent d'API ouvertes et le LLM ne sert qu'à comprendre la demande et rédiger.",
        en: 'A showcase project on designing a tool-calling agent: each step has one clear job, facts come from open APIs and the LLM is only used to understand the request and write.',
      },
      whatIDid: {
        fr: [
          'Graphe LangGraph : extraction des préférences, validation, météo, lieux, budget, itinéraire, avec des branches de clarification et d’erreur.',
          'Extraction contrainte par schéma (Pydantic) et recherche de la meilleure période par score climatique sur plusieurs années (Open-Meteo).',
          'Lieux OpenTripMap choisis selon les envies, modèle qwen2.5 servi par Ollama, cache des appels LLM.',
          'API FastAPI, Docker Compose, tests pytest, CI, et un jeu d’évaluation de 14 cas pour éviter les régressions de prompt.',
        ],
        en: [
          'LangGraph graph: preference extraction, validation, weather, places, budget, itinerary, with clarification and error branches.',
          'Schema-constrained extraction (Pydantic) and best-period search by climate score over several years (Open-Meteo).',
          'OpenTripMap places picked by interests, qwen2.5 served by Ollama, LLM call cache.',
          'FastAPI API, Docker Compose, pytest tests, CI, and a 14-case evaluation set to catch prompt regressions.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Préférences', en: 'Preferences' },
          detail: { fr: 'LLM → JSON structuré.', en: 'LLM → structured JSON.' },
        },
        {
          title: { fr: 'Validation', en: 'Validation' },
          detail: { fr: 'Demande de précision si besoin.', en: 'Asks for details if needed.' },
        },
        {
          title: { fr: 'Météo', en: 'Weather' },
          detail: { fr: 'Climat historique Open-Meteo.', en: 'Open-Meteo climate history.' },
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
          detail: { fr: 'Estimation heuristique.', en: 'Heuristic estimate.' },
        },
        {
          title: { fr: 'Itinéraire', en: 'Itinerary' },
          detail: { fr: 'Rédaction jour par jour.', en: 'Day-by-day writing.' },
        },
      ],
      links: [code('TripPilot')],
    },
  },
  {
    slug: 'recoplant',
    title: 'RecoPlant',
    kind: {
      fr: 'Vision par ordinateur · projet de fin d’études',
      en: 'Computer vision · final-year project',
    },
    summary: {
      fr: 'Application mobile qui reconnaît 480 espèces de plantes et détecte leurs maladies, même hors ligne.',
      en: 'A mobile app that recognises 480 plant species and detects their diseases, even offline.',
    },
    stack: ['PyTorch', 'EfficientNet', 'TFLite', 'Flutter', 'Firebase'],
    thumb: 'plant',
    repo: `${GH}/RecoPlant`,
    featured: true,
    caseStudy: {
      highlights: {
        problem: {
          fr: 'Identifier une plante ou une maladie sur le terrain, souvent sans réseau.',
          en: 'Identifying a plant or a disease in the field, often without network.',
        },
        did: {
          fr: 'Des modèles de classification embarqués dans une app Flutter, avec un repli sur une API cloud.',
          en: 'Classification models embedded in a Flutter app, with a cloud API fallback.',
        },
        result: {
          fr: '480 espèces reconnues, 72 % de bonnes réponses sur 30 000 images de test.',
          en: '480 species recognised, 72% correct on 30,000 test images.',
        },
      },
      context: {
        fr: "Projet de fin d'études : une application mobile de reconnaissance de plantes et de détection de maladies, qui fonctionne hors ligne grâce aux modèles embarqués et bascule sur une API cloud quand une connexion est disponible.",
        en: 'Final-year project: a mobile app for plant recognition and disease detection that works offline thanks to embedded models and switches to a cloud API when a connection is available.',
      },
      whatIDid: {
        fr: [
          'Préparation des données : nettoyage et équilibrage de PlantNet, FLAVIA et PlantVillage.',
          'Entraînement d’un classifieur EfficientNet sur 480 espèces, évaluation par classe et matrices de confusion.',
          'Export mobile : TorchScript (PyTorch Lite) pour les espèces, TFLite pour les maladies.',
          'Application Flutter : photo ou galerie, inférence locale ou cloud, comptes Firebase, points, favoris et mini-jeu « devine la plante ».',
        ],
        en: [
          'Data preparation: cleaning and balancing PlantNet, FLAVIA and PlantVillage.',
          'Training an EfficientNet classifier on 480 species, per-class evaluation and confusion matrices.',
          'Mobile export: TorchScript (PyTorch Lite) for species, TFLite for diseases.',
          'Flutter app: camera or gallery, local or cloud inference, Firebase accounts, points, favourites and a “guess the plant” game.',
        ],
      },
      architecture: [
        {
          title: { fr: 'Données', en: 'Data' },
          detail: { fr: 'PlantNet, FLAVIA, PlantVillage.', en: 'PlantNet, FLAVIA, PlantVillage.' },
        },
        {
          title: { fr: 'Entraînement', en: 'Training' },
          detail: { fr: 'EfficientNet, PyTorch.', en: 'EfficientNet, PyTorch.' },
        },
        {
          title: { fr: 'Évaluation', en: 'Evaluation' },
          detail: { fr: 'Précision par classe.', en: 'Per-class accuracy.' },
        },
        {
          title: { fr: 'Export mobile', en: 'Mobile export' },
          detail: { fr: 'TorchScript et TFLite.', en: 'TorchScript and TFLite.' },
        },
        {
          title: { fr: 'App Flutter', en: 'Flutter app' },
          detail: {
            fr: 'Hors ligne, repli cloud, Firebase.',
            en: 'Offline, cloud fallback, Firebase.',
          },
        },
      ],
      results: [
        {
          value: { fr: '480', en: '480' },
          label: { fr: 'espèces reconnues', en: 'species recognised' },
        },
        {
          value: { fr: '72 %', en: '72%' },
          label: { fr: 'de bonnes réponses (top-1)', en: 'correct answers (top-1)' },
        },
        {
          value: { fr: '30 075', en: '30,075' },
          label: { fr: 'images de test', en: 'test images' },
        },
      ],
      links: [code('RecoPlant')],
    },
  },
  {
    slug: 'chessagent',
    title: 'ChessAgent',
    kind: { fr: 'Apprentissage par renforcement', en: 'Reinforcement learning' },
    summary: {
      fr: "Jeu d'échecs avec plusieurs IA : alpha-bêta, réseau politique/valeur entraîné par self-play, et Stockfish pour comparer.",
      en: 'A chess game with several AIs: alpha-beta, a policy/value network trained by self-play, and Stockfish for comparison.',
    },
    stack: ['Python', 'PyTorch', 'python-chess', 'Tkinter', 'Stockfish'],
    thumb: 'chess',
    repo: `${GH}/ChessAgent`,
  },
  {
    slug: 'telecom-churn',
    title: 'Churn Prediction',
    kind: { fr: 'Data science', en: 'Data science' },
    summary: {
      fr: 'Pipeline de prédiction du départ des clients télécom, entièrement piloté par configuration YAML.',
      en: 'A customer churn prediction pipeline for telecoms, fully driven by YAML configuration.',
    },
    stack: ['scikit-learn', 'XGBoost', 'SMOTE', 'pandas', 'YAML'],
    thumb: 'chart',
    repo: `${GH}/telecom-churn-analysis`,
  },
  {
    slug: 'openfood-rag',
    title: 'OpenFood RAG',
    kind: { fr: 'LLM & RAG', en: 'LLMs & RAG' },
    summary: {
      fr: 'Chatbot qui répond sur des produits alimentaires Open Food Facts, avec recherche vectorielle et LLM local.',
      en: 'A chatbot answering questions on Open Food Facts products, with vector search and a local LLM.',
    },
    stack: ['Elasticsearch', 'Ollama', 'bge-m3', 'qwen2.5'],
    thumb: 'rag',
    repo: `${GH}/OpenFood-RAG`,
  },
  {
    slug: 'stickgame',
    title: 'StickGame',
    kind: { fr: 'Apprentissage par renforcement', en: 'Reinforcement learning' },
    summary: {
      fr: 'Atelier interactif pour apprendre le Q-learning en entraînant un agent au jeu des bâtonnets.',
      en: 'An interactive workshop to learn Q-learning by training an agent at the sticks game.',
    },
    stack: ['Python', 'Streamlit', 'Q-learning'],
    thumb: 'sticks',
    repo: `${GH}/StickGame`,
  },
  {
    slug: 'video-cuter',
    title: 'Video Cuter',
    kind: { fr: 'Outil', en: 'Tool' },
    summary: {
      fr: 'Outil de bureau pour ne garder que les points dans des vidéos de match de 4 h, avec une navigation précise au clavier.',
      en: 'A desktop tool that keeps only the rallies from 4-hour match videos, with precise keyboard navigation.',
    },
    stack: ['Python', 'tkinter', 'OpenCV'],
    thumb: 'film',
  },
]

export function findProject(slug: string | undefined) {
  return PROJECTS.find((project) => project.slug === slug && project.caseStudy)
}
