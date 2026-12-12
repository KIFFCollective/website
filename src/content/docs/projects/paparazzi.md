---
title: Paparazzi
description: A texture conversion service for your own Cloudflare account, with an HTTP API and MCP.
sidebar:
  order: 4
project:
  pitch: Turn images into GPU-compressed textures, over an HTTP API or MCP.
  status: Early, but it works
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers, Queues, R2 and Sandbox containers (Workers Paid)
  repo: https://github.com/KIFFCollective/Paparazzi
---

Paparazzi converts images into GPU-compressed textures. You send an image and get back a texture file that a game engine can load.

## What it does

- Writes BC1 to BC7, BC6H, ASTC, ETC and ASTC HDR textures, as DDS or KTX2 files.
- Can resize, round sizes to a power of two, rearrange colour channels, and prepare normal maps and cube maps before converting. HDR images cannot be resized.
- Works through an HTTP API, and as an MCP server so AI clients can use it.
- Can use [Bouncer](/projects/bouncer/) for sign-in and API keys.
- Uses the best tool for each kind of work: ctt for most textures, basisu for HDR, and libvips for animated and newer image formats.

The client uploads an image in parts to R2 and sends a job. A queue starts a Cloudflare Sandbox container with no network access. The container converts the image and writes the result to a second R2 bucket. A scheduled task fails stuck jobs and marks old files as expired.

## Status

It works end to end and is deployed, but there is no release yet. Each caller can only see their own files and jobs. Sign-in is either through Bouncer or with tokens signed with your own secret. Presets, several outputs from one upload and previews are planned and not built.

You need a Cloudflare account on Workers Paid with access to Containers, Node.js 24.21 or later, and Docker. On Windows, running it locally also needs WSL.

## Get started

The [README](https://github.com/KIFFCollective/Paparazzi#readme) shows how to run it locally, deploy it and test it. The design, the formats and the full list of routes and MCP tools are in [`docs/SPEC.md`](https://github.com/KIFFCollective/Paparazzi/blob/main/docs/SPEC.md).
