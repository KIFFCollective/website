---
title: Paparazzi
description: A texture conversion service for your own Cloudflare account, with an HTTP API and MCP.
sidebar:
  order: 4
project:
  pitch: Turn images into GPU-compressed textures, over an HTTP API or MCP.
  status: First milestone done
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers, Queues, R2 and Sandbox containers (Workers Paid)
  repo: https://github.com/KIFFCollective/Paparazzi
---

Paparazzi converts images into GPU-compressed textures. You send an image and get back a texture file that a game engine can load.

## What it does

- Writes BC1 to BC7, BC6H, ASTC, ETC and ASTC HDR textures, as DDS or KTX2 files.
- Works through an HTTP API, and as an MCP server so AI clients can use it.
- Uses the best tool for each kind of work: ctt for most textures, basisu for HDR, and libvips for animated and newer image formats.

The client uploads an image in parts to R2 and sends a job. A queue starts a Cloudflare Sandbox container with no network access. The container converts the image and writes the result to a second R2 bucket. A scheduled task fails stuck jobs and marks old files as expired.

## Status

The first milestone is done: it works end to end and is deployed. The next milestone adds API keys and ownership checks so it is safe to open up. Until then, every route except health and formats needs a token signed with your own secret.

You need a Cloudflare account on Workers Paid with access to Containers.

## Get started

The [README](https://github.com/KIFFCollective/Paparazzi#readme) shows how to run it locally, deploy it and test it. The design, the formats and the full list of routes and MCP tools are in [`docs/SPEC.md`](https://github.com/KIFFCollective/Paparazzi/blob/main/docs/SPEC.md).
