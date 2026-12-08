---
title: Bouncer
description: Shared sign-in and API access for apps on KIFF's Cloudflare stack.
sidebar:
  order: 1
project:
  pitch: Shared sign-in and API access for apps on KIFF's Cloudflare stack.
  status: Pre-release
  license: MIT
  runsOn: Cloudflare Workers, D1 and Better Auth, built with Void
  repo: https://github.com/KIFFCollective/Bouncer
---

Bouncer gives a group of apps one shared way to sign people in and to accept API credentials. No app has to build its own login.

## What it does

- One auth server owns who people are. It signs people in and hands out credentials.
- A person has one login across all the apps.
- Scripts and command line tools use API keys that belong to a person or an organisation.
- Other services can be given limited access through OAuth when needed.
- Every app uses a small kit. The kit turns a session cookie, an API key or an OAuth token into the same principal, then asks `can()` whether that principal may do something.
- Roles are set in one place, and all apps share one list of permissions.

The aim is that adding a new app takes less than an hour and needs no thinking about auth.

## What is in the repo

| Part | What it is |
| --- | --- |
| `@kiffcollective/bouncer-core` | Types, the permission list, the role map and claim names |
| `@kiffcollective/bouncer-kit` | `verify()`, `can()` and Hono middleware for apps |
| `apps/auth-server` | A template auth server you deploy yourself |
| `apps/demo-app` | An example app that uses the kit |

## Status

Bouncer is pre-release. Nothing is published to npm yet, and until version 1.0.0 a minor version may break things. Signing in with outside accounts (such as Mastodon or other OAuth sites) is being built now.

## Get started

Read the [README](https://github.com/KIFFCollective/Bouncer#readme) first. The design is in [`docs/SPEC.md`](https://github.com/KIFFCollective/Bouncer/blob/main/docs/SPEC.md) and the plan is in `docs/roadmap/v1.md`.
