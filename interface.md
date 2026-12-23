---
title: "Working in the interface"
description: "The title bar holds a search field for sites, plugins (installed ones and those of the own repository with its archive), WordPress users and the areas of the…"
---

# Working in the interface

## Quick search

The title bar holds a search field for sites, plugins (installed ones and those of the own repository with its archive), WordPress users and the areas of the application including the tabs of the settings. For system administrators it also finds single settings by their label – the tab opens, the field comes into view, is marked for a moment and gets the focus – and the accounts of the instance, whose dialog opens right away (1.1 and later). Lighthouse does not store WordPress users: an entry “search in users” opens the user list with the search word, and what that list has already read in the open window is found by the search by name. **Ctrl+K** (⌘K) leads into it from anywhere as long as no dialog is open; arrow keys and Enter choose, Escape empties the field and closes the list.

## Messages

Messages at the bottom right disappear by themselves. A click on a message closes all of them at once; what lies below is not clicked.

## Notifications

The **bell** in the title bar collects what Lighthouse has to tell. The number says what the own account has not seen yet; opening the bell or the list counts as seen. **Activity → Notifications** shows everything with filters by urgency, kind and site; the history of a site (view “Notifications”) only its own. A click opens the notification with its full text.

![Notifications](images/notifications.png)

- **What appears:** failed jobs, automatic updates, outages, new security findings and advisories – regardless of whether an e-mail is sent about them as well –, plus the two kinds below.
- **Activity on the sites:** what the activity log of a site records becomes a notification where a rule picks it out (see “Activity log” below). The rule “Plugins, themes, WordPress and users” comes with the installation; it replaces the former switch for changes made directly on a site.
- **E-mails of the sites:** see “Report stopped e-mails to Lighthouse” under the functions of the connector. Such notifications go only to the primary instance of the site.
- **Who sees them:** notifications of a site are seen by accounts with access to its site group; likewise jobs that concern only sites of one group. All others are seen by system administrators only.
- **By e-mail as well:** under **Settings → Notifications → Events** it can be chosen per kind whether it also goes to the recipients; “Reported emails of the sites” is off there at first. Activity follows its rules.
- **Recipients per group:** in the dialog of a group (**Settings → Site groups**), “Also send notifications to” takes further addresses. They receive the same kinds as the general recipients, but only what concerns sites of this group: for jobs only their parts, for vulnerability advisories only those that hit one of their sites.
- **What comes from the site is text:** names, subject and content of a message of the site are limited, stored and shown as plain text, and only inserted as a value into fixed sentences. Every message counts once, even if the site repeats it; messages from the time before the pairing are discarded.
- **Retention:** 90 days, to be set under **Settings → Data → Retention**; on the site the connector keeps its notes as long as its log.

Through the interface: `GET /api/notifications` (with `?site=` for one site) returns `items`, `unread` and `seen`; `POST /api/notifications/seen` with `{"id": …}` remembers up to where the account has seen them.

## Activity log

The activity log records who did what on a site in WordPress – for sites that other people look after as well. **History → Activity** of a site (right “Manage”) shows it, **Activity → Site activity** shows all sites the own account manages, with a filter by site. Search, area, user and period are filtered on the server; **Export** writes the filtered list as a table (CSV). A click opens an entry with all its details.

![Activity of a site](images/site-activity.png)

- **What is recorded** (connector 1.5.0 and later): sign-ins and sign-outs, failed sign-ins of existing accounts (counted per quarter of an hour), links for a new password; pages, posts and every other type of content (also the elements of page builders and templates) created, changed, published, moved to the trash or deleted, with the changed items – title, content, status, address, author, template, featured image and the names of changed fields –, categories, tags and menus; media uploaded, changed or deleted with file name, type and size; moderation of comments; accounts created, changed (e-mail address, name, password), deleted and their roles; application passwords; settings with the old and new value for the settings of WordPress, only the name for other settings, saves of the Customizer and widgets; plugins, themes and WordPress; files saved in the file editor; exports, imports and privacy requests.
- **Who and how:** every entry names the WordPress account and the way: backend, REST API, XML-RPC, WP-CLI, schedule, application password or Lighthouse. A backend session opened from Lighthouse also names the person in Lighthouse.
- **Changed texts:** the connector keeps a comparison of the changed passages on the site. Lighthouse does not store it; **Show changed text** fetches it when it is opened (module “Content” needed). “Text only” leaves out markup and shortcodes.
- **Requirement:** the module **Activity** of the site, off at first. The site owner decides, because sign-ins are personal data; the connector records nothing as long as no connection has the module switched on. What Lighthouse does itself is not recorded (it is in the jobs and the audit log). Without the module, changes of plugins, themes, WordPress and administrators still come with the report, as before.
- **How it arrives:** the site keeps the entries in a table of its own and tells Lighthouse within seconds that something is new; Lighthouse then fetches them with a signed command. Each report names the newest entry as well, so nothing is lost when the site cannot reach Lighthouse. **Fetch now** fetches at once. Entries the site no longer had when they were fetched leave a note of the gap.
- **Retention:** in Lighthouse 365 days, to be set under **Settings → Data → Retention** (also “Permanent”); on the site 30 days, to be set in the tab **Retention** of the connector.
- **No IP addresses**, no content of comments, no files.

**Rules** decide what of the activity becomes a notification. Everything is recorded either way. They stand under **Activity → Rules** and for system administrators also under **Settings → Notifications → Rules**.

![Rules for notifications on activity](images/settings-activity-rules.png)

- **Sites:** all, some site groups or single sites.
- **Areas:** sign-in, content, media, comments, users, settings, plugins and themes, WordPress, files, tools; without a choice all of them.
- **WordPress users:** optional, only these or all but these – for example “all sign-ins of the account admin”. Names can be chosen from the accounts known from the activity or typed.
- **Sessions from Lighthouse** can be left out.
- **Delivery:** at once with an e-mail, as a notification only, or as a daily summary by e-mail at a chosen hour. More than ten hits of a rule at once become one notification.
- **Recipients:** the recipients of the notifications (with those of the groups), or own addresses.
- **Belongs to:** a rule is central (system administrators) or belongs to a site group. Whoever manages a site group sees and maintains its rules, and only those; such a rule covers the whole group or single sites of it, and without own addresses it goes to the recipients of the group. A site that moves to another group drops out of the rule.
- **Sites of coupled instances:** rules also cover the sites of another instance shown here, as far as its access allows managing them. The entries stay in the owning instance; this instance only notes how far it has read them, every two minutes with the synchronisation. The first look only notes where the log stands. The owning instance notifies with its own rules as before.

Through the interface: `GET /api/sites/{id}/activity` and `GET /api/activity` (`q`, `cat`, `actor`, `site`, `days`, `limit`, `offset`), `POST /api/sites/{id}/activity/fetch`, `GET /api/sites/{id}/activity/{entry}/diff`, `GET /api/activity.csv`, the rules under `/api/activity/rules`.

## Hiding

Every account can hide groups and single sites **for itself**: a site with “Hide” at the top of its page, a group in **Settings → Site groups**. What is hidden no longer appears anywhere for this account – not in lists, overview, search, plugins, security, jobs, bell and exports –, and direct requests end with “not found” as well, for system administrators also for their own actions (edit, delete, keys). E-mails to the address of the account leave it out. For all other accounts nothing changes; automatic updates, backups and monitoring carry on.

- **Showing again:** **My account → Hidden** lists everything with kind, group and time; “Show” brings it back.
- **Notice:** on hiding and on showing, all accounts with access to the group except the own one receive an e-mail; both are in the audit log.
- **Rights stay:** whoever edits the rights of an account does not see hidden groups; the rights on them stay as they were when saving. No sites can be put into a hidden group.
- **Limits:** hiding is a view, not a protection: a system administrator can show things again at any time and has access to server and database. Audit log and mail log stay complete, and notifications without a site (vulnerability advisories, for example) show all affected sites under the bell.

Through the interface: `GET /api/account/hidden`, `POST /api/account/hidden` with `{"kind": "group"|"site", "ref": …}`, `DELETE /api/account/hidden/{kind}/{ref}`.

## Right click

A right click opens a menu everywhere with what is possible at that place: on a table row Open, the buttons of the row and – for sites, plugins, security findings, jobs and users – further ways and actions; on a link Open, in a new tab and copy address; on a value Copy; in a dialog its buttons; on free space the actions of the page, Back and Reload. The entries trigger the same as the buttons, with the same confirmations. The menu can be operated with the keyboard (context menu key or Shift+F10, arrow keys, Enter, Escape). In input fields the menu of the browser stays.

## Current jobs

The overview shows under **Current jobs** what is happening on the sites right now: every running job with a progress bar and its parts (site, action, state: waiting, waiting for the poll of the site, running, done, failed), then those finished in the last 15 minutes. A click opens the job with all its parts.

![A job with its parts](images/job.png)

- **Live:** the server reports every change at once to all open windows (server-sent events under `/api/events`). This also applies to jobs a coupled instance triggers on own sites: they run here as a job of their own and appear at once, even if nobody does anything here. A job on a site of another instance shows its progress there (“Running at “Partner”: 2 of 3 done”).
- **Resources:** at rest every window holds only one open connection; there are no requests then. A message only says *that* something changed; the window reads the new state through the usual interface with the rights of the account. Messages are bundled briefly, so even a job with many parts wakes a window a few times a second at most. A window in the background closes the connection after a minute; 200 connections are open at the same time at most.
- **Without the live connection** (behind a proxy that buffers answers, for example) the window asks every few seconds as before; the overview then shows “Periodic refresh” instead of “Live”. Nginx passes the messages on without further settings, because Lighthouse sets `X-Accel-Buffering: no`; a read timeout of the proxy below 30 seconds cuts the connection regularly, and it is then set up again.

Failed parts of a job can be repeated or **discarded** when the fault was settled another way; the job then no longer counts as failed.

## Customizing the overview

**Overview → Customize** sets per account what the overview shows, in three tabs:

- **Key figures:** which figures appear in which order. Besides the seven preset ones there are also sites with updates, connector not reporting, website not reachable, certificate expiring, replaced plugins still installed, sites without a current backup and running jobs to choose from.
- **Charts:** which charts appear in which order, and how many stand side by side (automatically by width, or 2 to 6).
- **Sections:** the order of key figures, charts, current jobs, list of sites and last jobs, each of which can be hidden; and whether the list of sites shows the sites that need action or all sites.

The switch above the list of sites remembers the last choice. “Default” restores the presets. The choice is kept per account.

![Customizing the overview](images/overview-customize.png)

**Charts:** state of the sites as a ring (fine, updates pending, disturbed, not connected), parts of jobs done and failed in the last 14 days, open security findings by severity, activity on the sites in the last 14 days (sites with the right “Manage”), WordPress and PHP versions, the sites with the most pending updates and with the most security findings, the slowest answers and – for sites with the right “Manage” – the space of their backups. To be switched on as well: certificates that end first, connector versions, sites per group and the plugins found on most sites. Bars lead to the site or plugin concerned. Only what the own account sees is counted; a chart without figures is left out.

## The settings

The settings of the instance (system administrators) have seven tabs; tabs with several parts show them in a second row:

- **General:** Instance (name, public address, default language, confirmation before sensitive actions, second factor required for local accounts, emergency stop), Checks (reachability, inventory, daily security check, sites worked on at the same time), Backups (when a backup counts as current, encryption for new sites), Vulnerability advisories.
- **Sign-in & accounts:** Sign-in (single sign-on, permissions by group) and Accounts (the accounts of Lighthouse).
- **Site groups.**
- **Notifications:** Email (sending), Events (recipients and which events also go out by e-mail), Rules (activity on the sites).
- **Connections:** Other instances, Gateways, Storages.
- **Data:** Retention and GDPR.
- **System:** Status and Instance key.

![Settings, tab General, part Checks](images/settings-checks.png)

Settings that belong to an area are also found there, with the same fields: the checks and the vulnerability advisories under **Security → Settings**, the defaults for backups under **Backups → Settings**, the storages under **Backups → Storages** and the rules under **Activity → Rules**. The quick search finds every single setting and opens its part.

## Language

Lighthouse is available in English and German.

- **Language of the instance:** it is chosen at setup and can be changed under **Settings → General → Instance** (“Default language”). The sign-in page, e-mails, the privacy report and its exports, the instructions in the backups and everything Lighthouse stores as finished text (progress messages, for example) appear in it. The setup itself starts in the language of the browser.
- **Own language:** every account can choose another language at the bottom of the sidebar, or follow the instance. This applies to the interface, to messages and error texts, to CSV exports and to the file names of downloaded backups. The choice is stored with the account and also in the local storage of the browser, so that the interface already appears in the right language while loading.
- **Audit log and jobs** are stored by Lighthouse as a reference to the text and shown to every person in their language.
- **Plugins:** WP Lighthouse Connector and WP Lighthouse Restore have English source texts and a German translation; they follow the language of the WordPress site or of the signed-in WordPress account. What the connector reports to Lighthouse comes in the language of the site.
- **A further language:** one more file `internal/lang/<code>.json` with the same keys, entered in `internal/lang/lang.go` and `web/src/lib/i18n.js`.
