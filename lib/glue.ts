/* Typography: no hanging prepositions, no numbers torn from their noun, no "e-/TTN" */
export const glue = (t: string) => t
  .replace(/(?<=^|[\s\u00a0(])(a|an|the|of|in|to|by|for|and|or|is|its|it|at|on|as|with|from|i|i'm|i’m|и|в|к|с|на|из|по|от|до|за|не|но|а|у|о|для) /gi, "$1\u00a0")
  .replace(/(\d\+?) (?=[a-zа-я])/gi, "$1\u00a0")
  .replace(/\b(\w)-(?=[A-Z])/g, "$1\u2011");
