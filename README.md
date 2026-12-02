# Resolve26

ALK26’s help desk opens directly to the ticket inbox. Filter on P1–P4, select a ticket, and read its owner, troubleshooting notes and resolution without leaving the queue. Keep repeatable steps and verification criteria in a separate playbook library.

![Sample inbox and ticket detail](docs/workflow.png)

To try the workflow, load samples and pick the highest-priority ticket. In Workspace, create a ticket with a pending resolution, then record the fix before changing its status to Resolved. The server rejects closure while the resolution reads Pending.

## Local help desk

With Node 24+, copy `.env.example` to `.env`. Set a temporary `APP_PASSWORD` of at least 12 characters, then run `node --env-file-if-exists=.env server.mjs user workspace-admin admin` and clear the password from the shell. Run `npm start`, then sign in at http://127.0.0.1:3000.

Tickets and guides are account-scoped in SQLite. Assignee is a record field. Add dated conversation notes to a workspace ticket as you investigate. Each ticket stores up to 100 notes. Queues and conversations are account-scoped. Run `npm test` for ticket and session regressions.
