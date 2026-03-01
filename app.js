/* =========================================================
   Write Your Story — Mad-Libs Style Story Generator
   ========================================================= */

// ---- Template Definitions ----
const templates = {
  fantasy: {
    title: "Fantasy Adventure",
    prompts: [
      { id: "heroName",       label: "Hero's Name",                hint: "e.g. Arwen, Thorin, Zara" },
      { id: "creature",       label: "Mythical Creature",          hint: "e.g. dragon, griffin, phoenix" },
      { id: "weapon",         label: "Enchanted Weapon or Item",   hint: "e.g. glowing sword, ancient staff" },
      { id: "kingdom",        label: "Name of the Kingdom",        hint: "e.g. Eldoria, Stormhaven" },
      { id: "villain",        label: "Villain's Name",             hint: "e.g. Malachar, The Shadow Queen" },
      { id: "magicPower",     label: "A Magic Power",              hint: "e.g. controlling fire, speaking to animals" },
      { id: "adjective1",     label: "Adjective (describes a place)", hint: "e.g. enchanted, crumbling, hidden" },
      { id: "adjective2",     label: "Adjective (describes a feeling)", hint: "e.g. fearless, trembling, hopeful" },
      { id: "landscape",      label: "Type of Landscape",          hint: "e.g. forest, mountain range, desert" },
      { id: "treasure",       label: "A Legendary Treasure",       hint: "e.g. Crystal of Eternity, Dragon's Heart" },
    ],
    build(a) {
      return [
        `In the ${s(a.adjective1)} kingdom of ${s(a.kingdom)}, there lived a ${s(a.adjective2)} hero named ${s(a.heroName)}. From a young age, ${s(a.heroName)} had possessed the rare gift of ${s(a.magicPower)}, a power both feared and revered throughout the land.`,

        `One fateful morning, a great ${s(a.creature)} descended upon the realm, setting the sky ablaze. The beast had been awakened by ${s(a.villain)}, a tyrant who sought the legendary ${s(a.treasure)} hidden deep within the ${s(a.landscape)} beyond the kingdom's borders.`,

        `Armed with nothing but a ${s(a.weapon)} and unyielding courage, ${s(a.heroName)} set out on a perilous quest. The journey led through ${s(a.adjective1)} ruins, across roaring rivers, and into caverns where light itself dared not enter.`,

        `At the heart of the ${s(a.landscape)}, ${s(a.heroName)} finally confronted ${s(a.villain)}. The tyrant laughed. "You think your little trick of ${s(a.magicPower)} can stop me?" But ${s(a.heroName)} stood firm, raising the ${s(a.weapon)} high.`,

        `The battle shook the earth. The ${s(a.creature)} circled overhead as magic collided with darkness. In a blinding flash, ${s(a.heroName)} channeled every ounce of power into one final strike — and ${s(a.villain)} was no more.`,

        `The ${s(a.treasure)} was safe. The kingdom of ${s(a.kingdom)} erupted in celebration, and ${s(a.heroName)} was crowned the realm's greatest champion. But deep in the ${s(a.landscape)}, something ancient stirred once more…`,
      ].join("\n\n");
    },
  },

  mystery: {
    title: "Mystery",
    prompts: [
      { id: "detective",   label: "Detective's Name",              hint: "e.g. Sam Rook, Inspector Liang" },
      { id: "city",        label: "City or Town Name",             hint: "e.g. Ravenport, New Ashford" },
      { id: "victim",      label: "Victim's Name",                 hint: "e.g. Margaret Hollow, Dr. Ellis" },
      { id: "location",    label: "Where the Crime Happened",      hint: "e.g. the old library, a rooftop garden" },
      { id: "clue",        label: "A Strange Clue Found at the Scene", hint: "e.g. a torn playing card, a gold cufflink" },
      { id: "suspect1",    label: "First Suspect's Name",          hint: "e.g. Vincent Gray" },
      { id: "suspect2",    label: "Second Suspect's Name",         hint: "e.g. Clara Finch" },
      { id: "redHerring",  label: "A Misleading Piece of Evidence",hint: "e.g. a forged letter, a fake alibi" },
      { id: "twist",       label: "A Shocking Twist",              hint: "e.g. the victim faked their own death" },
      { id: "motive",      label: "The Real Motive",               hint: "e.g. revenge, a hidden inheritance" },
    ],
    build(a) {
      return [
        `The rain hadn't stopped in three days when ${s(a.detective)} got the call. A body — ${s(a.victim)} — had been found in ${s(a.location)}, right in the heart of ${s(a.city)}. The scene was eerily clean, almost too perfect, save for one detail: ${s(a.clue)}, left deliberately where it would be found.`,

        `${s(a.detective)} arrived within the hour. The local officers had already cordoned off ${s(a.location)}, and two names kept surfacing in every interview: ${s(a.suspect1)} and ${s(a.suspect2)}. Both had motive. Both had opportunity. And both swore innocence.`,

        `The investigation led ${s(a.detective)} down a winding path. ${s(a.suspect1)} seemed almost too forthcoming, volunteering details no one had asked for. Meanwhile, ${s(a.suspect2)} was elusive — canceling meetings and ducking phone calls.`,

        `Then came the break — or so it seemed. A piece of evidence surfaced: ${s(a.redHerring)}. It pointed squarely at ${s(a.suspect1)}, and the precinct was ready to make an arrest. But something gnawed at ${s(a.detective)}. It was too neat.`,

        `Digging deeper into the night, ${s(a.detective)} uncovered the truth: ${s(a.twist)}. The ${s(a.clue)} wasn't a mistake — it was a message, and the real motive was ${s(a.motive)}.`,

        `Under the pale glow of a desk lamp, ${s(a.detective)} closed the case file and muttered, "In ${s(a.city)}, nothing is ever what it seems." Outside, the rain finally stopped.`,
      ].join("\n\n");
    },
  },

  biography: {
    title: "Biography",
    prompts: [
      { id: "personName",   label: "Person's Full Name",           hint: "Real or imagined" },
      { id: "birthplace",   label: "Where They Were Born",         hint: "e.g. a small coastal town, Chicago" },
      { id: "childhoodAdj", label: "Adjective for Their Childhood",hint: "e.g. humble, adventurous, difficult" },
      { id: "passion",      label: "Their Greatest Passion",       hint: "e.g. painting, engineering, music" },
      { id: "mentor",       label: "Name of a Key Mentor or Influence", hint: "e.g. Grandma Rose, Professor Ito" },
      { id: "obstacle",     label: "A Major Obstacle They Faced",  hint: "e.g. poverty, self-doubt, an injury" },
      { id: "achievement",  label: "Their Biggest Achievement",    hint: "e.g. founding a company, writing a novel" },
      { id: "quote",        label: "A Quote They're Known For",    hint: "Make one up if you like!" },
      { id: "legacy",       label: "How They're Remembered",       hint: "e.g. a pioneer, a kind soul, a rebel" },
      { id: "adjective",    label: "One Word That Describes Them", hint: "e.g. resilient, brilliant, gentle" },
    ],
    build(a) {
      return [
        `${s(a.personName)} was born in ${s(a.birthplace)}, into what most would describe as a ${s(a.childhoodAdj)} upbringing. From the very beginning, there was something different about them — a spark that the people around them couldn't quite name.`,

        `That spark found its fuel in ${s(a.passion)}. As a child, ${s(a.personName)} would spend hours lost in it, oblivious to the world. It was ${s(a.mentor)} who first recognized this gift and nurtured it, telling them: "The world needs what only you can give."`,

        `But the road was never easy. ${s(a.personName)} faced ${s(a.obstacle)} — a challenge that would have broken many. There were nights of doubt, moments when giving up seemed like the only sane choice. Yet something ${s(a.adjective)} inside them refused to quit.`,

        `And then came the breakthrough: ${s(a.achievement)}. It didn't happen overnight, and it didn't come without sacrifice. But when it arrived, the world took notice. ${s(a.personName)} had done what few believed possible.`,

        `When asked about the journey, ${s(a.personName)} once said, "${s(a.quote)}" — words that would go on to inspire countless others walking their own difficult paths.`,

        `Today, ${s(a.personName)} is remembered as ${s(a.legacy)}. Their story is proof that a ${s(a.childhoodAdj)} beginning is never the end of the story — it's just the first chapter.`,
      ].join("\n\n");
    },
  },
};

// Helper: wrap a filled-in word in a styled span
function s(value) {
  return `<span class="filled">${escapeHtml(value)}</span>`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ---- DOM References ----
const landingScreen = document.getElementById("landing");
const promptsScreen = document.getElementById("prompts");
const storyScreen   = document.getElementById("story");

const promptTitle   = document.getElementById("prompt-title");
const promptForm    = document.getElementById("prompt-form");
const generateBtn   = document.getElementById("generate-btn");
const backBtn       = document.getElementById("back-btn");

const storyTitle    = document.getElementById("story-title");
const storyText     = document.getElementById("story-text");
const storyBackBtn  = document.getElementById("story-back-btn");
const copyBtn       = document.getElementById("copy-btn");
const exportJsonBtn = document.getElementById("export-json-btn");
const exportTxtBtn  = document.getElementById("export-txt-btn");
const newStoryBtn   = document.getElementById("new-story-btn");
const importBtn     = document.getElementById("import-btn");
const importFile    = document.getElementById("import-file");

let currentTemplate = null;

// ---- Navigation Helpers ----
function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---- Build the Prompt Form ----
function openTemplate(key) {
  currentTemplate = key;
  const tpl = templates[key];

  promptTitle.textContent = tpl.title;
  promptForm.innerHTML = "";

  tpl.prompts.forEach(p => {
    const group = document.createElement("div");
    group.className = "form-group";

    const label = document.createElement("label");
    label.setAttribute("for", p.id);
    label.textContent = p.label;

    const hint = document.createElement("span");
    hint.className = "hint";
    hint.textContent = p.hint;

    const input = document.createElement("input");
    input.type = "text";
    input.id = p.id;
    input.name = p.id;
    input.placeholder = p.hint;
    input.required = true;
    input.autocomplete = "off";

    group.appendChild(label);
    group.appendChild(hint);
    group.appendChild(input);
    promptForm.appendChild(group);
  });

  showScreen(promptsScreen);

  // Focus the first input
  const firstInput = promptForm.querySelector("input");
  if (firstInput) firstInput.focus();
}

// ---- Collect Answers ----
function collectAnswers() {
  const tpl = templates[currentTemplate];
  const answers = {};
  let allFilled = true;

  tpl.prompts.forEach(p => {
    const val = document.getElementById(p.id).value.trim();
    if (!val) allFilled = false;
    answers[p.id] = val || "___";
  });

  return { answers, allFilled };
}

// ---- Generate the Story ----
function generateStory() {
  const { answers, allFilled } = collectAnswers();

  if (!allFilled) {
    // Highlight empty fields
    templates[currentTemplate].prompts.forEach(p => {
      const input = document.getElementById(p.id);
      if (!input.value.trim()) {
        input.style.borderColor = "#ff6b6b";
        input.addEventListener("input", () => { input.style.borderColor = ""; }, { once: true });
      }
    });
    return;
  }

  const tpl = templates[currentTemplate];
  storyTitle.textContent = tpl.title;
  storyText.innerHTML = tpl.build(answers);
  showScreen(storyScreen);
}

// ---- Event Listeners ----

// Template card clicks
document.querySelectorAll(".template-card").forEach(card => {
  card.addEventListener("click", () => openTemplate(card.dataset.template));
});

// Generate button
generateBtn.addEventListener("click", generateStory);

// Allow Enter in form to advance to next input (instead of submitting)
promptForm.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    const inputs = Array.from(promptForm.querySelectorAll("input"));
    const idx = inputs.indexOf(e.target);
    if (idx < inputs.length - 1) {
      inputs[idx + 1].focus();
    } else {
      generateStory();
    }
  }
});

// Back buttons
backBtn.addEventListener("click", () => showScreen(landingScreen));
storyBackBtn.addEventListener("click", () => showScreen(promptsScreen));

// Copy to clipboard
copyBtn.addEventListener("click", () => {
  const plainText = storyText.innerText;
  navigator.clipboard.writeText(plainText).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => { copyBtn.textContent = "Copy to Clipboard"; }, 2000);
  });
});

// New story
newStoryBtn.addEventListener("click", () => {
  currentTemplate = null;
  showScreen(landingScreen);
});

// ---- Export / Import ----

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Export as JSON (re-importable)
exportJsonBtn.addEventListener("click", () => {
  const { answers } = collectAnswers();
  const data = {
    template: currentTemplate,
    answers,
    exportedAt: new Date().toISOString(),
  };
  const filename = `${templates[currentTemplate].title.toLowerCase().replace(/\s+/g, "-")}-story.json`;
  downloadFile(filename, JSON.stringify(data, null, 2), "application/json");
});

// Export as plain text
exportTxtBtn.addEventListener("click", () => {
  const plainText = storyText.innerText;
  const filename = `${templates[currentTemplate].title.toLowerCase().replace(/\s+/g, "-")}-story.txt`;
  downloadFile(filename, plainText, "text/plain");
});

// Import story from JSON
importBtn.addEventListener("click", () => importFile.click());

importFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const data = JSON.parse(evt.target.result);
      if (!data.template || !templates[data.template] || !data.answers) {
        alert("Invalid story file. Please select a file exported from Write Your Story.");
        return;
      }

      // Open the template and fill in the answers
      openTemplate(data.template);
      const tpl = templates[data.template];
      tpl.prompts.forEach(p => {
        const input = document.getElementById(p.id);
        if (input && data.answers[p.id] && data.answers[p.id] !== "___") {
          input.value = data.answers[p.id];
        }
      });

      // Auto-generate the story
      generateStory();
    } catch {
      alert("Could not read this file. Make sure it's a valid story JSON.");
    }
  };
  reader.readAsText(file);

  // Reset so the same file can be re-imported
  importFile.value = "";
});
