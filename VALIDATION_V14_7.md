# V14.7 validation
- Sentence Lab module and standalone executable script syntax checked with Node.
- Existing data and progress keys retained; no curriculum data edits.
- Continuous playback uses browser speech synthesis with fr-CA preference and French fallback, completion events, cancellation generation guard and configurable delay.
- Live browser audio, pause/resume timing and Claude host behavior not tested. Normal batch speed is 1.0; slow is 0.55. Batch settings are session-only. Pause restarts current repetition rather than resuming mid-word.
