---
title: Postarella
description: A small, self-hosted cross-posting router for your own Cloudflare account.
sidebar:
  order: 3
project:
  pitch: A small, self-hosted cross-posting router that an AI client can post through.
  status: Early, but it posts
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers and D1 (the free plan is enough for personal use)
  repo: https://github.com/KIFFCollective/Postarella
---

Postarella sends one post to several social networks. It runs on your own Cloudflare account, and only you use it.

## What it does

- An AI client, such as Claude, schedules posts through Postarella's MCP server.
- A small dashboard handles setup and shows the queue. It has a Board, Compose, Connections and a page for each post.
- Each post goes to each network separately. If one network fails, only that one is retried.
- The AI client never sees your network passwords or tokens.
- One deploy has one owner. The first account you create is the owner, and sign-up closes after that.

Bluesky, Mastodon and X work today. X is optional, because X charges for each post. YouTube and media uploads come later.

## What it costs

The Cloudflare Workers free plan is enough for personal use. Bluesky and Mastodon are free. X charges per post, and much more for posts with links. The README lists the current prices.

## Get started

The [README](https://github.com/KIFFCollective/Postarella#readme) shows how to run it locally, deploy it and connect each network. The design is in [`docs/SPEC.md`](https://github.com/KIFFCollective/Postarella/blob/main/docs/SPEC.md).
