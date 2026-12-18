# V14.8 validation
- Baseline: V14.7 source ZIP; all data JSON files byte-identical.
- Node syntax checks: modified sentence module and executable standalone scripts passed.
- Recording: MediaRecorder with explicit permission, Blob playback, track cleanup, stale request protection, retry and navigation cleanup.
- Optional IndexedDB storage: one selected recording per sentence; saving replaces the prior saved recording. Download and delete available.
- Audio-only submission reveals reference for self-comparison; it does not invent a score. Existing transcript grading and Weak Areas remain available when a transcript is entered before checking. Optional speech-to-text is a separate attempt, not transcription of the recorded blob.
- Reference prefers fr-CA, falls back to French voices. A/B playback uses reference then original audio.
- Not tested: real microphone, browser playback, IndexedDB transactions, Claude Artifact sandbox or full UI regression. Browser permissions and secure context may be required. Saved recordings are not included in progress export.
