export interface Portfolio {
  title: string;
  description: string;
  technologies?: string[];
  imageUrl?: string; // e.g. "/images/projects/pareto-front.png"
  imageCaption?: string; // shown when the figure is enlarged
  projectUrl?: string;
  codeUrl?: string;
}

export const portfolioData: Portfolio[] = [
  {
    title: "constrained-protein-design",
    description:
      "Multi-objective design reports Pareto fronts, but some properties are gates rather than preferences. Do standard methods actually return designs that pass them? Benchmarked on ddPCA data, where folding and binding free energies are measured separately.",
    technologies: ["Python", "PyTorch", "ESM-2"],
    imageUrl: "/images/projects/constrained_img.png",
    imageCaption:
      "Five methods on the additive GRB2-SH3 landscape (1,200 oracle calls each, 5 seeds) as the constraint τ tightens. Left: best feasible binding ddG (lower is better). Right: share of the 20 returned designs that pass the constraint. Bands are ±1 sd over seeds.",
    // Repo is still private: this link 404s for visitors until it is made public.
    codeUrl: "https://github.com/kounenfathima/constrained-protein-design",
  },
  {
    title: "molpropai",
    description:
      "How much does a graph representation actually buy you over fingerprints for molecular toxicity? A GINE-based graph network and a Morgan-fingerprint MLP trained on the same Tox21 SR-ARE split, scored on the same test set. The graph model wins, but by less than the architecture gap suggests: ROC-AUC 0.812 against 0.791, and MCC 0.433 against 0.374.",
    technologies: ["Python", "PyTorch Geometric", "RDKit"],
    imageUrl: "/images/projects/molpropai_roc.png",
    imageCaption:
      "Test-set ROC curve for the GINE graph network on Tox21 SR-ARE (AUC 0.81), against the random baseline.",
    codeUrl: "https://github.com/kounenfathima/molpropai",
  },
];
