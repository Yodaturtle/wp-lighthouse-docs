---
layout: home
title: WP Lighthouse
titleTemplate: Self-hosted central management for WordPress sites
description: WP Lighthouse manages many WordPress sites from one self-hosted instance – updates, a private plugin repository, backups and staging, security findings, monitoring and users. Open source, Docker image for amd64 and ARM.
hero:
  name: WP Lighthouse
  text: Central management for WordPress sites
  tagline: Self-hosted, open source, without additional open ports on the sites.
  image:
    src: /logo.svg
    alt: WP Lighthouse
  actions:
    - theme: brand
      text: Installation
      link: /installation
    - theme: alt
      text: Features
      link: /features
    - theme: alt
      text: GitHub
      link: https://github.com/Yodaturtle/wp-lighthouse
features:
  - title: Updates
    details: Plugins, themes, translations and WordPress itself for all sites, chosen by hand or automatic.
    link: /plugins-and-updates
  - title: Private plugin repository
    details: Own plugins and themes with versions, signed packages and replacements across all sites.
    link: /plugins-and-updates
  - title: Backups and staging
    details: Database and files as ordinary ZIP archives, encrypted on request; restore, staging copy, moving the domain.
    link: /backups
  - title: Security
    details: Findings, vulnerability advisories and protective switches per site.
    link: /security
  - title: Users and sign-in
    details: Users across all sites, passkeys and a second factor, OpenID Connect.
    link: /accounts-and-sign-in
  - title: Docker
    details: Ready image for amd64, arm64 and armv7, rebuilt weekly with current base packages.
    link: /installation
---

## Overview

Central management for WordPress sites: inventory, updates, an own plugin repository and backend access – without additional ports and without making the sites less secure.

Lighthouse consists of two parts:

- **Lighthouse** – the central application (Go, one binary with the interface embedded, SQLite), run as a container.
- **WP Lighthouse Connector** – a WordPress plugin on every managed site.

> **Developed with AI.** This software – code, tests, texts and this manual – was developed with the help of AI. The code is tested automatically (unit, API and end-to-end tests against a real WordPress), but it has not been audited independently. Check it yourself before you use it in production.
>
> **Logo.** The Lighthouse logo (the lighthouse on the blue tile) was generated with AI. The lighthouse symbol on the settings page of the connector is the icon “lighthouse” from [Lucide](https://lucide.dev) (ISC License).

![Overview of a Lighthouse instance](images/overview.png)

This manual describes WP Lighthouse 1.13.0 with the WP Lighthouse Connector 1.8.1. The screenshots show a local demonstration environment with example data.
