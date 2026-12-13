---
title: Postarella
description: A small, self-hosted cross-posting router for your own Cloudflare account.
sidebar:
  order: 3
project:
  pitch: A small, self-hosted cross-posting router that an AI client can post through.
  status: Early, but it posts
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers, D1 and R2 (meant to fit the free plans)
  repo: https://github.com/KIFFCollective/Postarella
---

Postarella sends one post to several social networks. It runs on your own Cloudflare account, and only you use it.

## What it does

- An AI client, such as Claude, schedules posts through Postarella's MCP server.
- A small dashboard handles setup and shows the queue. It has a Board, Compose, the Cellar (your images), Connections and a page for each post.
- Posts can carry up to four images with alt text, and can be written as threads.
- Each post goes to each network separately. If one network fails, only that one is retried.
- The AI client never sees your network passwords or tokens.
- One deploy has one owner. The first account you create is the owner, and sign-up closes after that.

Bluesky, Mastodon, Discord and X work today. X is optional, because X charges for each post. Facebook Pages, Instagram and YouTube are planned and not built. Video is not supported. There is no first release (0.1.0) yet.

## What it looks like

<figure>

![The Postarella Board: a table of upcoming posts with the time, network, text and status of each.](../../../assets/postarella/board.png)

<figcaption>See what goes out next, and where. The accounts and posts shown are made up.</figcaption>
</figure>

<figure>

![The Compose page: a post about a Saturday market, with one of three pictures ticked to go with it.](../../../assets/postarella/compose.png)

<figcaption>Write once and pick your pictures. Networks and time are chosen further down.</figcaption>
</figure>

## What it costs

The Cloudflare free plans are meant to be enough for personal use. You need to turn on R2 storage, and Cloudflare may ask for a payment method for that. Bluesky, Mastodon and Discord are free. X charges per post, and much more for posts with links. The README lists the current prices.

## Get started

The [README](https://github.com/KIFFCollective/Postarella#readme) shows how to run it locally, deploy it and connect each network. The design is in [`docs/SPEC.md`](https://github.com/KIFFCollective/Postarella/blob/main/docs/SPEC.md).
