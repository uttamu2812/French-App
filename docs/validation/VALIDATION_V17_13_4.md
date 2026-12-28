# V17.13.4 — Unified Questions controls

- Consolidates mode navigation, topic/search/review, reference display, English-first and text visibility, pagination and playback actions in a single contextual panel above content. Playback details and Formation comparison filters use native disclosures. Formation builder and practice selectors move into the same panel; individual actions (play, speak, reveal, check, edit), transformation task inputs and comparison paging remain alongside their own content.
- English-first remains off by default; French-only listening and dictation remain unchanged. No changes to content, IDs, progress schemas, storage keys, voice selection, audio engine, saved checkpoints or Claude integration.
- Added automated structural checks for unique controls, ownership by mode, bank pagination and preservation of individual exercise actions. Expanded responsive-browser scenarios to check control location and collapsible settings, in addition to existing audio and exercise checks.
- Actual device audio, microphone and Claude interactions are not tested by DOM stubs or mocked utterances. Local Chromium launch is unavailable in this workspace; responsive-browser GitHub Actions must complete before merge.

- First CI run passed the automated suite but timed out on a select control in all six viewport checks. The follow-up snapshots live disclosure state synchronously before rendering, guards against losing an expanded panel on rapid changes, and adds a disclosure persistence check and detailed browser failure diagnostics. Re-run CI to confirm.
