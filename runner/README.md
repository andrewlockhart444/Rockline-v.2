# LEGION persistent runner
Run only on a computer you own or are authorized to use. Node.js 22+, no dependencies or paid API. Keep the computer awake. The runner is a local command-line queue, not a remote server; the mobile PWA cannot submit jobs directly yet.

From the repository root:
```sh
node runner/queue.cjs add 6026 14 4
node runner/queue.cjs add 6027 14 4
node runner/queue.cjs run
```
Ctrl+C stops gracefully. In another terminal use node runner/queue.cjs status to view results. Stop the runner before adding jobs (exclusive lock prevents concurrent writers). Use once instead of run to process a single batch. A hard crash may leave a lock file in ~/.rockline-runner; remove it only after confirming no runner process is alive. Queue data stays outside the repository; no remote uploads. Maximum 100 retained jobs, 2 concurrent workers (1 on small hosts), 1000 evaluations per job, 30-second timeout and at most 2 attempts. Completed outputs are independently checked using OMEGA; no AI inference or physical experiments. No auto-start service installed. Do not use confidential material without security review.
