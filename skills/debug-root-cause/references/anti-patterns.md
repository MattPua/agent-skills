# Anti-patterns

| Move | Why it fails | Do instead |
| --- | --- | --- |
| Bypass flags (`--no-verify`, `SKIP_*`, force push) | Silences the signal | Fix the check or the cause it caught |
| Retry / sleep loops for flakes | Probability theater | Find the race or shared state |
