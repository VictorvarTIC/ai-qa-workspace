# Integrations

The template works on its own with local files. Connecting a task tracker and a test
management system through [MCP](https://modelcontextprotocol.io) lets the assistant read
tickets and push test cases without leaving the session.

## Setup

1. Copy the example config:

   ```bash
   cp .mcp.json.example .mcp.json
   ```

2. Replace each `<your-...-mcp-server>` with a real MCP server for your tool
   (issue tracker, test management system). Many vendors publish one; otherwise a small
   community server usually exists.

3. Provide the tokens as environment variables, not in the file:

   ```bash
   export TRACKER_TOKEN=...   # from your tracker's personal access tokens
   export TMS_TOKEN=...       # from your test management system
   ```

4. Restart Claude Code so it picks up `.mcp.json`.

## Rules

- `.mcp.json` and `.env` are git-ignored. Never commit tokens.
- Keep tokens in a password manager; export them into the shell when you work.
- Give the assistant read scopes by default. Grant write scopes (create tickets, upload
  cases) only when you want it to act, and still confirm each write — see `CLAUDE.md`.

## Without MCP

Everything also works by pasting a ticket into the chat and saving results as files under
`projects/<PROJECT>/tasks/<TICKET>/`. MCP is a convenience, not a requirement.
