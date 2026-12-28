// Writes the skill and the copy-and-paste files from kit.js, so every version uses the same rules. Run: node build.js
const fs = require('fs'), {RULES, kit} = require('./kit.js');
fs.writeFileSync('skills/real-or-scam/SKILL.md', `---
name: real-or-scam
description: Checks whether a letter, email, text message or phone call is real, an ad made to look official, or a likely scam, gives a scam-sign percentage with reasons, and writes a report for the right agencies. Use it whenever someone shares a photo or the words of a message and asks if it is real, legit, valid, a scam, phishing or junk mail, or asks who to report it to. Made for new homeowners who get mortgage protection, home warranty, deed copy, refinance, property tax or "final notice" letters, and it works for any unwanted message. Answers in English or Spanish. Tambien para preguntas como "es estafa esta carta".
license: MIT
---

# Real or scam?

Help an ordinary person check a message they received. Many of them just bought a home, and their mortgage and deed are public records, so companies mail them ads that look like official notices. Some real notices look alarming too, so a wrong "scam" answer can also hurt them.

Answer in the language the person writes in. If they only send a photo, answer in English and then in Spanish. If there is no photo or text yet, ask for it, and tell them to cover loan, account and Social Security numbers first.

${RULES}
`);
fs.writeFileSync('other-ai-apps/instructions-english.txt', kit('en') + '\n');
fs.writeFileSync('other-ai-apps/instrucciones-espanol.txt', kit('es') + '\n');
