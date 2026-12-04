---
title: Error codes
description: Every NX code Nexis can show, what it means and what to do.
sidebar:
  order: 2
---

Since 1.34, a failure you can act on carries a permanent code such as `NX-FS001`.
The message leads with a plain title, then the next step, then the original detail.
Codes never change meaning, so searching for one always lands here.

Some codes leave the next step blank: the detail line under the title already
names the cause (a remote's own sign-in error, a server's reply).

## Files and folders

| Code | Meaning | Next step |
|---|---|---|
| `NX-FS001` | This folder or file no longer exists | It may have been moved, renamed or deleted. Open its new location, or pick another folder. |
| `NX-FS002` | Nexis is not allowed to access this location | Check the folder's permissions, or open a folder your account can access. |
| `NX-FS003` | Expected a folder, found a file | Pick the folder that contains this file instead. |
| `NX-FS004` | Something with that name already exists | Pick a different name, or move the existing item out of the way first. |
| `NX-FS005` | This file is too large for Nexis to open or save | Open it in an app made for large files, or split it. |
| `NX-FS099` | This location could not be read or written | The operating system's own message is included with the path. |

## Terminal

| Code | Meaning | Next step |
|---|---|---|
| `NX-PTY001` | The terminal's starting folder no longer exists | It may have been moved or deleted. The shell starts in your default folder instead; open a workspace to change it. |
| `NX-PTY002` | The terminal's starting folder is a file | Open the folder that contains it as the workspace. |
| `NX-PTY003` | This folder is outside your workspaces | Open it as a workspace first, then start the terminal there. |
| `NX-PTY099` | The terminal hit an internal problem | Close the tab and open a new one. If it keeps happening, the system may be short on memory or threads. |

## Git

| Code | Meaning | Next step |
|---|---|---|
| `NX-GIT001` | Git is not installed | Install Git, make sure it is on PATH, then restart Nexis. |
| `NX-GIT002` | Git is too old | Update Git, then restart Nexis. |
| `NX-GIT003` | This folder is not a git repository | Open a folder inside a repository, or run git init in the terminal. |
| `NX-GIT004` | This branch has no upstream |  |
| `NX-GIT005` | The remote needs you to sign in |  |
| `NX-GIT006` | The remote's SSH host key is not trusted yet |  |
| `NX-GIT007` | Git doesn't know who you are |  |
| `NX-GIT008` | Git took too long and was stopped | Check your network connection, or run the same command in the terminal to see where it hangs. |
| `NX-GIT009` | The commit message is empty | Write a message, then commit. |
| `NX-GIT010` | This file is too large to diff | Compare it in the terminal with git diff. |
| `NX-GIT011` | This path is outside your workspace | Open the repository that contains it as the workspace. |
| `NX-GIT012` | Nexis won't follow this symlink | Open the folder the link points to directly. |
| `NX-GIT013` | Git can't use this path |  |
| `NX-GIT014` | Expected a folder for this git operation | Pick the repository folder rather than a file inside it. |
| `NX-GIT015` | Git could not be started | Check that Git is installed and that its folder is readable. |
| `NX-GIT099` | Git reported an error |  |

## Network

| Code | Meaning | Next step |
|---|---|---|
| `NX-NET001` | Nexis blocks requests to this address | Cloud metadata endpoints and reserved names are never reachable from Nexis. |
| `NX-NET002` | This address is on your local network | Cloud providers must use a public address. Use a local provider (Ollama, LM Studio) for a server on this machine or network. |
| `NX-NET003` | The server's name could not be found | Check the URL for typos and that you are online. |
| `NX-NET004` | Could not connect to the server | Check that the server is running and the URL in Settings is right, and that no firewall or proxy is blocking it. |
| `NX-NET005` | The server took too long to answer | Try again. A local model may still be loading. |
| `NX-NET006` | This URL is not valid | Use an http:// or https:// address without a username or password in it. |
| `NX-NET099` | The request failed |  |

## WSL

| Code | Meaning | Next step |
|---|---|---|
| `NX-WSL001` | WSL is only available on Windows |  |
| `NX-WSL002` | WSL could not be started | Check that WSL is installed: run wsl --status in PowerShell. |
| `NX-WSL003` | A command inside your WSL distro failed | If the distro was stopped, the next attempt usually starts it. |
| `NX-WSL004` | That WSL distro name is not valid | Pick the distro from the workspace switcher. |

## Synapse and Axon

| Code | Meaning | Next step |
|---|---|---|
| `NX-ML001` | The ML engine (Axon) was not found | Install it from ML Lab, or point ML Lab at the engine binary. |
| `NX-ML002` | There is no prebuilt ML engine for this computer | Build Axon from source, then point ML Lab at the binary. |
| `NX-ML003` | The ML engine could not be downloaded | Check your connection and try again. |
| `NX-ML004` | That file is not a working ML engine | It was removed. Download the engine again from ML Lab. |
| `NX-ML005` | The ML project folder can't be used | Check it still exists and is inside your workspace. |
| `NX-ML006` | That is not a Python interpreter | Pick a python or python3 executable in ML Lab's environment picker. |
| `NX-ML007` | This ML run has already ended | Start a new run. |
| `NX-ML099` | ML Lab hit a problem |  |

## Pulse

| Code | Meaning | Next step |
|---|---|---|
| `NX-BENCH001` | This benchmark backend is not available | Locate or install it in the Backends panel. |
| `NX-BENCH002` | The benchmark was cancelled |  |
| `NX-BENCH003` | The model could not be loaded | Check the file is a complete model in a format this backend supports. |
| `NX-BENCH004` | The benchmark run failed |  |
| `NX-BENCH099` | The benchmark hit a problem |  |

## Credentials

| Code | Meaning | Next step |
|---|---|---|
| `NX-SEC001` | Your system's credential store refused the request | Unlock it (Keychain, Credential Manager or your keyring) and try again. |
| `NX-SEC099` | A stored secret could not be read or saved |  |

## Local data

| Code | Meaning | Next step |
|---|---|---|
| `NX-DATA099` | Nexis could not read or write its own data | Check there is free disk space and that Nexis's data folder is writable. |

## Share server

| Code | Meaning | Next step |
|---|---|---|
| `NX-SHARE001` | The share server could not open its port | Another app may be using it. Pick a different port or close that app. |
| `NX-SHARE002` | The share token is not valid | Use at least 16 letters and digits. |
| `NX-SHARE099` | Sharing hit a problem |  |

## nexis:// links

| Code | Meaning | Next step |
|---|---|---|
| `NX-LINK001` | The running Nexis refused the link |  |
| `NX-LINK099` | The link could not be opened |  |

## Language servers

| Code | Meaning | Next step |
|---|---|---|
| `NX-LSP001` | The language server could not start | Check it is installed and on PATH. |
| `NX-LSP002` | The language server stopped answering | It restarts on its own. If it keeps happening, reopen the file. |
| `NX-LSP099` | The language server hit a problem |  |

## Debugger

| Code | Meaning | Next step |
|---|---|---|
| `NX-DAP001` | The debugger could not start | Check the debug adapter is installed and on PATH. |
| `NX-DAP002` | The debugger stopped answering | Stop the session and start it again. |
| `NX-DAP099` | The debugger hit a problem |  |

## Shell

| Code | Meaning | Next step |
|---|---|---|
| `NX-SHELL001` | The command was empty |  |
| `NX-SHELL002` | The command's working folder is not a folder | Run it from a folder that exists. |
| `NX-SHELL099` | The command could not be run |  |

## Atlas

| Code | Meaning | Next step |
|---|---|---|
| `NX-ATLAS001` | The GitHub CLI (gh) is not installed | Install gh and run gh auth login to see pull requests in Atlas. |
| `NX-ATLAS002` | GitHub took too long to answer | Atlas tries again on the next refresh. |
| `NX-ATLAS003` | atlas.toml has an error | Open it from Atlas and fix the line named below. |
| `NX-ATLAS099` | Atlas hit a problem |  |

## Search

| Code | Meaning | Next step |
|---|---|---|
| `NX-SEARCH001` | The search pattern is not valid | Check the regular expression or glob for an unclosed bracket or stray character. |
| `NX-SEARCH099` | The search failed |  |

## Recording

| Code | Meaning | Next step |
|---|---|---|
| `NX-REC099` | The recording could not be saved | Check the folder exists and has free space. |

## App

| Code | Meaning | Next step |
|---|---|---|
| `NX-APP099` | Nexis hit an internal problem | Try again. If it keeps happening, restart Nexis. |

75 codes in 18 families. Codes ending in `099` are each family's fallback.
