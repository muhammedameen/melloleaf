// Browser-safe blog constants - no Node.js imports here

export const CATEGORY_GRADIENTS: Record<string, string> = {
  "Sleep Science": "linear-gradient(135deg, #1a1535, #0d1020)",
  "Sleep Hygiene": "linear-gradient(135deg, #0d1525, #0a1020)",
  Ingredients: "linear-gradient(135deg, #150d25, #100a20)",
  "Mental Health": "linear-gradient(135deg, #0d1a20, #081520)",
  Productivity: "linear-gradient(135deg, #1a1020, #120820)",
  Nutrition: "linear-gradient(135deg, #0d2015, #081510)",
};

export const CATEGORY_ICONS: Record<string, string> = {
  "Sleep Science": "Moon",
  "Sleep Hygiene": "Sparkles",
  Ingredients: "Leaf",
  "Mental Health": "Brain",
  Productivity: "Zap",
  Nutrition: "Apple",
};

export const DEFAULT_GRADIENT = "linear-gradient(135deg, #1a1535, #0d1020)";
export const DEFAULT_ICON = "BookOpen";
