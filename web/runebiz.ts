const runeMap: Record<string, string> = {
    a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ",
    f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ", j: "ᛃ",
    k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ",
    p: "ᛈ", q: "ᛩ", r: "ᚱ", s: "ᛊ", t: "ᛏ",
    u: "ᚢ", v: "ᚡ", w: "ᚹ", x: "ᛪ", y: "ᛇ", z: "ᛉ",
    " ": " "
};

const runes = [
    "ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ", "ᚲ", "ᚷ", "ᚹ", "ᚺ", "ᚾ", "ᛁ", "ᛃ", "ᛇ", "ᛈ", "ᛉ", "ᛋ", "ᛏ", "ᛒ", "ᛖ", "ᛗ", "ᛚ", "ᛜ", "ᛞ", "ᛟ"
];

export function textToRunes(text: string) {
    return text
        .toLowerCase()
        .split("")
        .map(c => runeMap[c] || c)
        .join("");
}

export function generateRuneSigil(text: string) {
    const centerX = 150;
    const centerY = 150;
    const radius = 100;

    // pick a pseudo-random subset of runes based on the text
    const chars = text.split("");
    const selectedRunes = chars.map((c, i) => runes[c.charCodeAt(0) % runes.length]);

    let svgLines: string[] = [];
    let angleStep = (2 * Math.PI) / selectedRunes.length;

    selectedRunes.forEach((rune, i) => {
        const angle = i * angleStep;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        svgLines.push(`<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="white" stroke-width="2"/>`);
        svgLines.push(`<text x="${x}" y="${y}" font-size="16" fill="white" text-anchor="middle" dominant-baseline="middle">${rune}</text>`);
    });

    const svg = `
<svg width="300" height="300" viewBox="0 0 300 300" stroke="white" fill="none">
  <circle cx="${centerX}" cy="${centerY}" r="10" stroke="white" stroke-width="2"/>
  ${svgLines.join("\n")}
</svg>
  `;

    // also return the rune string for display
    return {
        svg,
        runes: selectedRunes.join(" ")
    };
}

export function generateProphecy(question: string): string {
    const subjects = ["Odin", "The Yule winds", "Fate", "The Valkyries", "Thor"];
    const verbs = ["whispers", "declares", "laughs at", "foretells", "chants"];
    const endings = [
        "bring joy and mead.",
        "is destined for glory.",
        "prepare your horn of ale.",
        "may summon a snowstorm of laughter.",
        "shall confound even the wisest jarl."
    ];

    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const ending = endings[Math.floor(Math.random() * endings.length)];

    return `${subject} ${verb}: "${question} ${ending}"`;
}
