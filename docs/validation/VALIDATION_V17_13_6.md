# V17.13.6 — Quick Guide contextual shortcuts

- Replace the generic lesson/practice buttons with 38 named shortcuts across the 8 Quick Guide topics: 28 lesson destinations and 10 practice destinations. Each lesson uses its stable ID and opens the existing lesson Learn stage; normal resume tracking still applies.
- Practice shortcuts open Foundations active recall with the matching category and current + earlier study levels (all eligible verbs/tenses for the verb category), Question Formation word-order practice, or Sentence Mastery Build. They reset the destination's session filters/prompt, not the user's study level or saved exercise progress.
- Lesson and practice sections sit next to the guide topic heading; labels indicate the exact destination. No new learning records, no changes to the 78 lessons, guide tables, audio or dictionary data, and no progress schema changes.
- Added tests for every rendered destination, stable lesson IDs, direct route dispatch at A0 and B1, active navigation, and unchanged exercise progress. Expanded browser tests to follow all shortcuts at 390/1440 px and representative lessons/all practice routes at the other four widths.
- Local Chromium is unavailable; GitHub Actions runs the real responsive tests before merge. Live device audio / Claude not tested.

- Initial GitHub Actions: automated validation passed; the responsive suite successfully traversed the Quick Guide shortcuts but its later Question Formation reference scenario assumed the initial Patterns tab. The shortcut intentionally opens Practice and the module remembers its selected tab. The follow-up explicitly selects Patterns before checking the reference examples and retains all shortcut/navigation checks. Re-run CI before merge.
