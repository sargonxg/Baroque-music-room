# Repository instructions

Before changing runtime code in `src/`, run `python scripts/refresh_graph.py` to map dependencies (use `python3` where appropriate). Inspect relevant nodes and edges, then verify the relationship in source and tests; the graph is a navigation aid, not proof. Refresh it after meaningful runtime changes. If the runner cannot execute, record why and continue with direct source and test inspection.

Keep the graph local. Do not commit generated output, add editor hooks, or opt into hosted graph processing. The runner scans only reviewed first-party files in `src/`; audio, scores, data, assets, and dependencies are out of scope.
