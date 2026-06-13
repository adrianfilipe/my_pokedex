---
name: dogfooding-pokedex
description: 'Use this skill to test the Pokédex as a real user, give honest feedback, and identify what makes the app fun or frustrating to use. Ideal for dogfooding, UX critique, and prioritizing improvements.'
argument-hint: 'Describe what to test or what kind of feedback you want.'
user-invocable: true
---

# Dogfooding the Pokédex

## When to use
- Review the app as a real user instead of only reading the code.
- Produce honest, practical feedback about usability, enjoyment, and missing features.
- Prioritize improvements for the next iteration of the Pokédex.

## Goal
Create a concise dogfooding report with:
1. What works well.
2. What feels weak, confusing, or boring.
3. What is missing to make the experience more engaging.
4. Specific recommendations for the next improvement cycle.

## Procedure
1. Start the app locally.
   - Run `npm install` if needed.
   - Run `npm run dev` and open the app in the browser.

2. Test the core user flow as a real user would.
   - Browse the initial list.
   - Search by name and by Pokédex number.
   - Click cards and observe the selection behavior.
   - Use the pagination/load-more flow.

3. Evaluate the experience from a critical point of view.
   - Is it fun to use for more than a few minutes?
   - Does the interface feel clear and responsive?
   - Where does the experience become repetitive or shallow?
   - What would make the app feel more rewarding or engaging?

4. Capture honest feedback.
   - Highlight strengths with concrete examples.
   - Be direct about friction points and missing value.
   - Separate "works technically" from "is enjoyable to use".

5. Summarize the result.
   - Provide a short verdict: what is good, what is missing, and what should come next.
   - Prefer specific, actionable recommendations over vague comments.

## Quality checks
- The feedback must sound like a real user, not a generic summary.
- It should mention both strengths and weaknesses.
- It should identify at least one missing feature or engagement gap.
- It should suggest what would make the app more compelling to keep using.

## Output format
Use this structure in the reply:
- Overall impression
- What works well
- What feels weak or missing
- What would make it more fun
- Priority recommendations
