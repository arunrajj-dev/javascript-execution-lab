# Verification record

Verified locally on 2026-11-15 with Windows, Node.js v24.13.0, and the committed npm lockfile.

| Check                      | Actual result                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| `npm.cmd ci`               | Passed; 79 development packages installed, 80 audited, 0 reported vulnerabilities                 |
| `npm.cmd run lint`         | Passed                                                                                            |
| `npm.cmd run format:check` | Passed                                                                                            |
| `npm.cmd test`             | 51 passed, 0 failed, 0 skipped                                                                    |
| `npm.cmd run examples`     | All 10 entry points exited successfully                                                           |
| `npm.cmd run check`        | Passed combined lint, formatting, tests, and examples                                             |
| Interview snippets         | All 17 JavaScript snippets executed successfully from `docs/practice.mjs`; temporary file removed |
| Unhandled rejections       | Standalone output tests ran Node with `--unhandled-rejections=strict`; no failures                |
| Module compatibility       | ESM entry points and the CommonJS fixture executed on declared Node 24                            |
| Workflow                   | Local actionlint validation passed for Linux and Windows matrix workflow                          |

The module guides contain exact expected output. The 10 standalone output tests compare it against `tests/example-outputs.json`; semantic assertions also verify the underlying behavior. Timer tests avoid wall-clock performance assertions. The weak-reference tests do not assert garbage collection timing. Interview readiness remains unchecked in learning-progress.md.

A clean lockfile install succeeded. An attempted offline reinstall using an empty project-local cache failed with ENOTCACHED; a subsequent normal `npm.cmd ci` succeeded and the complete check suite passed afterward. PowerShell's execution policy blocks npm.ps1 on this machine, so verification uses npm.cmd. Network operations require the environment's approved network access.

GitHub Actions execution is separate from local validation. The workflow uses [checkout](https://github.com/actions/checkout) and [setup-node](https://github.com/actions/setup-node) and runs the same install and combined checks on hosted runners. Check the repository's Actions page for remote results after pushing.

No claim is made about production use, performance improvements, personal mastery, or exhaustive security analysis. Dependency audit results describe that invocation only.

The first remote run passed on Linux but exposed CRLF checkout conversion on Windows. A repository-wide LF rule in .gitattributes fixes the mismatch with Prettier; the follow-up commit preserves the original milestone history.
