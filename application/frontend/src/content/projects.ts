import type { FeaturedProject, Project } from "./types";
import wfpNyc from "../assets/projects/wfp-nyc.jpeg";
import healthMetrics from "../assets/projects/health-metrics-02.png";
import whiskeyMl from "../assets/projects/whiskey-ml-v2.png";
import pulse from "../assets/projects/pulse.png";

export const featuredProjects: FeaturedProject[] = [
  {
    name: "WFP 🤝 NYC",
    description: [
      "Using publicly available election data, I built an interactive Choropleth map to display the percentage of votes that Kamala Harris earned on the Working Families Party line in New York City. Flask serves the map, and Google Cloud Run hosts the web application in the cloud.",
    ],
    image: wfpNyc,
    stack: ["Flask"],
    links: [
      { label: "See the app", href: "https://wfp-nyc-817201868807.us-central1.run.app" },
      { label: "Source code", href: "https://github.com/IanRFerguson/wfp-nyc" },
    ],
  },
  {
    name: "Health Metrics",
    description: [
      "This end-to-end project tracks and visualizes several key health metrics in an effort to keep my diet and exercise on track.",
      "The raw health data is exported from my iPhone to a Flask webhook, which ingests it to GCS as a parquet file. Once it lands, it triggers a PubSub event to initiate a dbt pipeline. The pipeline shapes the data and hands it off to Gemini and Jev to score the quality of my daily diet and exercise volume / intensity.",
      "Finally, the results are visualized in a React frontend, providing an interactive dashboard to monitor my health metrics over time."
    ],
    image: healthMetrics,
    stack: ["Flask", "React", "dbt", "Gemini", "jev"],
    links: [{ label: "Source code", href: "https://github.com/IanRFerguson/health-metrics" }],
  },
  {
    name: "Predicting Whiskey Ratings",
    description: [
      "Built off of a single Google Sheet, this project models my preferences in whiskey based on a number of dimensions (style, ABV, flavor notes, etc). The raw input is fed into BigQuery, where dbt transforms and standardizes it before passing it off to Google Dataproc to run Spark MLlib predictive models.",
    ],
    image: whiskeyMl,
    stack: ["dbt", "Spark MLlib"],
    links: [{ label: "Source code", href: "https://github.com/IanRFerguson/whiskey-ml" }],
  },
  {
    name: "Pulse",
    description: [
      "Pulse is an Engineering Manager's productivity portal. It syncs data across Github, Asana, and Freshdesk to offer a single pane of Individual Contributor capacity. Data is loaded with dlt, transformed with dbt, and served in a React/TypeScript frontend via Flask API.",
    ],
    image: pulse,
    stack: ["dlt", "dbt", "Flask", "React"],
    links: [{ label: "Source code", href: "https://github.com/IanRFerguson/pulse" }],
  },
];

export const otherProjects: Project[] = [
  {
    name: "GLM Express",
    description:
      "A standardized, templated way to model first and second-level functional neuroimaging data.",
    links: [
      { label: "Source code", href: "https://github.com/IanRFerguson/glm-express" },
      { label: "PyPI", href: "https://pypi.org/project/glm-express/" },
    ],
  },
  {
    name: "NBA Player Analytics",
    description:
      "This is an end-to-end ELT pipeline - player data is extracted from the NBA API, loaded into BigQuery, and transformed using dbt. The resulting models offer player- and team-specific trends, including matchup statistics and gametime conditions (home vs. away, back to backs. etc.)",
    links: [{ label: "Source code", href: "https://github.com/IanRFerguson/player-analytics" }],
  },
  {
    name: "Klondike",
    description:
      "Klondike is a unified API to faciliate read and write operations across various data warehouse types using lightning fast Polars DataFrames.",
    links: [
      { label: "Source code", href: "https://github.com/IanRFerguson/klondike" },
      { label: "PyPI", href: "https://pypi.org/project/klondike/" },
    ],
  },
];
