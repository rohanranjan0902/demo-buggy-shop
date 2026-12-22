# Human Review Needed: [Issue #12] computeBackoffMs shrinks instead of growing exponentially
- **Task ID:** `gh-issue:12`
- **Issue:** #12
- **Reason:** Tests failed:
✖ computeBackoffMs doubles delay on each subsequent attempt (0.552583ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 76.53825

✖ failing tests:

test at tests/retry.test.ts:5:1
✖ computeBackoffMs doubles delay on each subsequent attempt (0.552583ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  50 !== 200
  
      at TestContext.<anonymous> (file:///Users/rohanranjanprasad/Desktop/night_shift/workspaces/rohanranjan0902__demo-buggy-shop/tests/retry.test.ts:7:10)
      at Test.runInAsyncScope (node:async_hooks:226:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 50,
    expected: 200,
    operator: 'strictEqual',
    diff: 'simple'
  }
NightWatch escalated this branch for human review and never auto-merges PRs.