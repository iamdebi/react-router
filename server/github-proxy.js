#!/usr/bin/env node
require('dotenv').config();
const express = require('express');
const { Octokit } = require('octokit');

const app = express();
const port = process.env.PORT || 3001;

if (!process.env.TOKEN) {
  console.warn('Warning: process.env.TOKEN is not set. Requests to GitHub will fail.');
}

const octokit = new Octokit({ auth: process.env.TOKEN });

app.get('/api/user', async (req, res) => {
  try {
    const result = await octokit.request('GET /user');
    res.json(result.data);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ message: err.message });
  }
});

app.listen(port, () => {
  console.log(`GitHub proxy running on http://localhost:${port}`);
});
