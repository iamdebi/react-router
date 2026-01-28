# Environment variables and GitHub token

- **Purpose:** Store secrets locally in a `.env` file and access them with `process.env` on the server.
- **Never commit** your real `.env` file — it's ignored by `.gitignore`.

Server (Node) usage:

1. Create a `.env` file in the project root with your secret token:

```
TOKEN=your_github_token_here
```

2. Load environment variables in your Node server (install `dotenv` if needed):

```js
// server/index.js
require("dotenv").config();
const token = process.env.TOKEN;
// use token securely server-side (do not expose to client)
```

Local macOS / development alternative (one-off):

```bash
export TOKEN=your_github_token_here
npm run dev
```

Important notes for Vite / client code:

- Vite only exposes env vars prefixed with `VITE_` to client-side code. Exposing a real token to the client is insecure. Prefer a backend proxy that calls the GitHub API with `process.env.TOKEN`.
- If you must expose a non-secret client value, use `VITE_` prefix in `.env` (example in `.env.example`).

Example server proxy (Node + Express + @octokit/rest):

```js
// server/github-proxy.js
require("dotenv").config();
const express = require("express");
const { Octokit } = require("octokit");

const app = express();
const octokit = new Octokit({ auth: process.env.TOKEN });

app.get('/api/user', async (req, res) => {
  try {
    const result = await octokit.request('GET /user');
    res.json(result.data);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

app.listen(3001);
```

Install dependencies for the proxy:

```bash
npm install express dotenv @octokit/rest
```

This keeps your GitHub token on the server (`process.env.TOKEN`) and never exposes it to end users.
