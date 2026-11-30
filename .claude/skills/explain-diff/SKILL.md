---
name: explain-diff
description: Explain the current code changes in plain English for a product manager. Use when the user runs /explain-diff or asks what changed, what a diff does, or what could break, in non-technical terms.
---

# Explain diff

Explain code changes for a product manager: someone who understands the product but doesn't read code.

## 1. Get the changes

1. Run `git diff HEAD`. This shows uncommitted changes, both staged and unstaged.
2. If that output is empty, run `git diff main...HEAD`. This shows everything committed on this branch since it split from `main`.
3. If both are empty, say there are no changes to explain, and stop.

Also run `git status --short`. `git diff` leaves out new files git isn't tracking yet, so list any untracked files (`??`) and read them if they're relevant.

Say which source you used (uncommitted changes or the branch's commits), so the reader knows what is covered.

If the diff is large, start with `git diff --stat` (with the same arguments) and read the most important files in full rather than skimming all of them.

## 2. Write the explanation

Use these four sections, in this order:

### What changed
Two to four sentences on what the change does, in terms of what users or the team will notice. Lead with the result, not the method.

### Files touched
A short list. For each file: its path and one plain-English line on its role in the change. Group related files together. Skip noise such as lockfiles unless they matter.

### Why it matters
What it means for users, the product or the team: a new capability, a fixed bug, a speed or cost change, groundwork for something later. If the purpose isn't clear from the code, say so instead of guessing.

### What could break
Concrete risks: which feature, which users, what they would see. Think about changed behavior, data or config changes, removed code something else may rely on, missing tests and edge cases. Rate each one **High**, **Medium** or **Low**. If the risk is genuinely low, say so plainly rather than inventing problems.

## Style

- Plain English. Define any technical term you can't avoid, in a few words.
- Don't paste code. Name files and functions only where that helps.
- Keep it short: one screen is the target.
