// Univers de chaque projet : dégradé sombre (texte blanc lisible) et couleur d'accent.
export const themes = {
  markodience: ["#0e2250", "#1d4fd8", "#9cc8ff"],
  gescom: ["#2a0d52", "#6a1fc0", "#f6c163"],
  aquapay: ["#063a80", "#0a5fc2", "#86e6c8"],
  "ong-aicha": ["#0d3b22", "#1b7041", "#f6d35f"],
  ivert: ["#123d1c", "#2d7429", "#d9f06a"],
  ardoize: ["#07301f", "#0d5238", "#f0d3a0"],
  prixci: ["#0f3d2b", "#1a7049", "#ffbf66"],
  kerya: ["#1c2a3a", "#2a606d", "#a7e3c8"],
  "coupure-af": ["#0b1f33", "#12466f", "#ffc928"],
  obraise: ["#1a0d06", "#9a330e", "#ffb83a"],
  pkos: ["#4a0c0e", "#9c1519", "#ffc83d"],
  verdi: ["#262b14", "#56642a", "#efe8cb"],
  jid: ["#0a3a35", "#136f64", "#ffc9c0"],
  "novembre-bleu": ["#061a35", "#12549e", "#8fcdff"],
  "octobre-rose": ["#5a0f3a", "#ad2768", "#ffd0e4"],
  civart: ["#2c0640", "#6b1296", "#f5cb4e"],
};

export const themeVars = (key, fallback = "#3b2463") => {
  const [a, b, c] = themes[key] || [fallback, fallback, "#e9e2ff"];
  return { "--a": a, "--b": b, "--c": c };
};
