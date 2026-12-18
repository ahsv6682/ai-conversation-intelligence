# Project Notes

## Current application
- `chat-analysis.html` is the current single-page Arabic conversation analyzer.
- The current analysis is heuristic and runs locally in the browser.

## Product principles
- Treat emotional tone and communication patterns as uncertain language-based signals, not facts about a person's inner state.
- Do not claim to detect lies or read minds.
- Predictions about a next message should be presented as possible scenarios with uncertainty, not certainties.
- Preserve privacy: do not transmit conversation text to a server unless the user clearly opts in.

## Planned improvements
1. Improve Arabic text handling, including negation, dialect variations, and context across multiple messages.
2. Separate message parsing, feature extraction, and result rendering into maintainable modules.
3. Add tests for representative Arabic conversations and edge cases.
4. Make every inference explainable by showing the text cues that influenced it.
5. Keep the interface clear about limitations and uncertainty.
