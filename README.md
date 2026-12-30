<p align="center"><img src="art/banner.svg" alt="Paradoxity Updates" width="820"></p>

<p align="center"><a href="https://paradoxity-launcher.github.io/updates/"><b>Get the launcher</b></a></p>

<p align="center"><sub>The first version is on its way. It will be on that page the moment it is out.</sub></p>


This project is a web page and a folder of files. The launcher asks it one question: is there something new?

| Where | What |
|---|---|
| `main` | This page, and in [`pages`](pages) what the download page is made of |
| `pages` | What is online at [paradoxity-launcher.github.io/updates](https://paradoxity-launcher.github.io/updates/): the page and the signed list `feed.json` |
| [Releases](https://github.com/paradoxity-launcher/updates/releases) | The launcher's files, one release for each version |

**No game lies here.** The list only names where each one is. [Every game](https://github.com/paradoxity-games) is a project of its own, so when one is gone, the others and the launcher don't notice.

## Is it ours?

We give the launcher out in one place, the page above. Whoever has the file from somewhere else can compare who signed it:

```
apksigner verify --print-certs paradox.apk
```

| For | Certificate, SHA-256 |
|---|---|
| Android 13 and newer | `9f94bf84bfb21d38a2f30801160ae61eb4e25d8d935a8efb1ebc282c60a23e4a` |
| Android 9 to 12 | `21ba3dc7e7c9278ddcca4ff39660ac4bc203730ad5b15e8d28f1ceda036a8332` |

A launcher with another certificate isn't from us, and Android refuses to install it over ours.

## How an update works

The list is signed. The launcher knows the key, takes no list that is older than the last one it saw, and loads only the pieces that changed. The new file is compared as a whole before it takes the old one's place, and saves are never part of it.

## Something is wrong?

With the launcher: [its project](https://github.com/paradoxity-launcher/launcher/issues/new/choose). With a game: the project of that game. With this page: [here](https://github.com/paradoxity-launcher/updates/issues).
