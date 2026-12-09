#!/usr/bin/env node
/* Validate the EnGSKILLS catalogue. Run from the repository root. */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dataPath = path.join(__dirname, "..", "skill-shelf", "data.js");
const source = fs.readFileSync(dataPath, "utf8");

const context = vm.createContext({});
let catalogue;

try {
  catalogue = vm.runInContext(source + "\n({ CATS, SKILLS });", context, {
    filename: dataPath
  });
} catch (error) {
  console.error("Could not parse data.js: " + error.message);
  process.exit(1);
}

const CATS = catalogue.CATS;
const SKILLS = catalogue.SKILLS;
const errors = [];

const EXPECTED_CATS = {
  marketing: 50,
  engineering: 21,
  design: 14,
  motion: 8,
  media: 6,
  comprehension: 9,
  meta: 7
};

const totalExpected = Object.values(EXPECTED_CATS).reduce((a, b) => a + b, 0);

function fail(message) {
  errors.push(message);
}

if (!Array.isArray(CATS)) fail("CATS must be an array.");
if (!Array.isArray(SKILLS)) fail("SKILLS must be an array.");

if (Array.isArray(CATS)) {
  if (CATS.length !== 7) fail("Expected 7 categories, found " + CATS.length + ".");
}

if (Array.isArray(SKILLS)) {
  if (SKILLS.length !== totalExpected) {
    fail("Expected " + totalExpected + " skills, found " + SKILLS.length + ".");
  }
}

const catIds = new Set();
if (Array.isArray(CATS)) {
  for (const cat of CATS) {
    if (!cat || typeof cat !== "object") {
      fail("Category entry must be an object.");
      continue;
    }
    if (typeof cat.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cat.id)) {
      fail("Category has an invalid id: " + String(cat.id));
    }
    if (typeof cat.label !== "string" || !cat.label.trim()) {
      fail("Category " + cat.id + " has no label.");
    }
    if (catIds.has(cat.id)) fail("Duplicate category id: " + cat.id);
    catIds.add(cat.id);
  }
}

const seen = new Set();
const counts = {};

if (Array.isArray(SKILLS)) {
  SKILLS.forEach((skill, index) => {
    const where = "Skill " + (index + 1) + (skill && skill.id ? " (" + skill.id + ")" : "");

    if (!skill || typeof skill !== "object") {
      fail(where + ": record must be an object.");
      return;
    }

    if (skill.n !== index + 1) {
      fail(where + ": expected sequence number " + (index + 1) + ", found " + skill.n + ".");
    }

    if (typeof skill.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skill.id)) {
      fail(where + ": id must be lowercase kebab-case.");
    } else if (seen.has(skill.id)) {
      fail(where + ": duplicate id.");
    } else {
      seen.add(skill.id);
    }

    if (typeof skill.name !== "string" || !skill.name.trim()) {
      fail(where + ": name is required.");
    }

    if (!catIds.has(skill.cat)) {
      fail(where + ": unknown category \"" + String(skill.cat) + "\".");
    } else {
      counts[skill.cat] = (counts[skill.cat] || 0) + 1;
    }

    if (typeof skill.desc !== "string" || !skill.desc.trim()) {
      fail(where + ": description is required.");
    } else {
      if (!skill.desc.trim().endsWith(".")) {
        fail(where + ": description must end with a period.");
      }
      if (skill.desc.length > 220) {
        fail(where + ": description is longer than 220 characters.");
      }
      if (/[\u2014\u2013]/.test(skill.desc)) {
        fail(where + ": description contains a dash character; use a comma or period.");
      }
      if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u.test(skill.desc)) {
        fail(where + ": description contains an emoji.");
      }
    }

    if (!Array.isArray(skill.builds) || skill.builds.length === 0) {
      fail(where + ": builds must be a non-empty array.");
    } else {
      skill.builds.forEach((item) => {
        if (typeof item !== "string" || !item.trim()) {
          fail(where + ": every build entry must be a non-empty string.");
        }
      });
    }
  });
}

const skillsRoot = path.join(__dirname, "..", "skills");

if (fs.existsSync(skillsRoot)) {
  console.log("Note: local skills/ folder present; skipping folder alignment checks.");
}

for (const id of Object.keys(EXPECTED_CATS)) {
  if (!catIds.has(id)) {
    fail("Missing expected category: " + id + ".");
    continue;
  }
  const found = counts[id] || 0;
  if (found !== EXPECTED_CATS[id]) {
    fail("Category " + id + ": expected " + EXPECTED_CATS[id] + " skills, found " + found + ".");
  }
}

if (errors.length) {
  console.error("Catalogue validation failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log("Catalogue is valid.");
console.log("Categories: " + CATS.length + " | Skills: " + SKILLS.length);
for (const cat of CATS) {
  console.log("  " + cat.label + ": " + counts[cat.id]);
}
