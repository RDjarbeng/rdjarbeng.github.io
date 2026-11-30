---
date: 2026-07-08T13:05:00+02:00
published: true
author: Richard
tags:
  - Vscode
  - IDE
key_points:
  - "The three-way Merge Editor in VS Code provides a more comprehensive view for resolving merge conflicts compared to the inline UI."
  - "Enabling the Merge Editor is a quick process that takes less than a minute, involving opening settings, searching for 'merge editor', and checking the Git: Merge Editor option."
  - "A restart of VS Code may be required for the changes to take effect, which can be done by opening the Command Palette and typing 'Developer: Reload Window'."
  - "The Merge Editor is particularly useful for resolving complex merge conflicts, offering a visual representation of changes and allowing for easier resolution."
title: How To Fix vscode merge editor not showing in 1 minute
image: '/assets/images/posts/covers/vscode_merge_editor_cover.jpg'
image_alt: 'VSCode Merge Editor Fix'
layout: post
card_items: []
series: "Quick Tech Fixes"
series_part: 4
category: "How-to Guides"
---

If VS Code shows your merge conflicts as inline markers instead of opening the three-way Merge Editor, the cause is a single setting: `git.mergeEditor`, which is off by default (checked on VS Code 1.120, 30 November 2026). The [VS Code docs on merge conflicts](https://code.visualstudio.com/docs/sourcecontrol/merge-conflicts) cover both views. The three-way editor puts incoming, current and result side by side, which makes tricky conflicts much easier to resolve.

![How To Fix vscode merge editor not showing in 1 minute](/assets/images/posts/covers/vscode_merge_editor_cover.jpg)

![VS Code documentation page Merge Conflicts, with the passage about using inline actions for a small conflict or the 3-way merge editor highlighted](/assets/images/posts/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/src-vscode-docs.jpg)
*VS Code docs, Merge Conflicts, captured 2026-11-30. Highlight added.*

This is the inline view you get by default: conflict markers in the file, with small "Accept Current Change | Accept Incoming Change" links above them.

![VS Code showing a merge conflict inline in greet.js, with green HEAD and blue feature blocks, Accept Current Change and Accept Incoming Change links, and a Resolve in Merge Editor button at the bottom right](/assets/images/posts/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/inline-conflict-view.jpg)
*The inline conflict view (VS Code 1.120). Note the "Resolve in Merge Editor" button at the bottom right.*

## The one-off fix: click "Resolve in Merge Editor"

If you only need the merge editor for this one file, click the **Resolve in Merge Editor** button at the bottom right of the editor. It opens the three-way view straight away. If you want conflicted files to always open there, change the setting below.

## Steps to Enable the Merge Editor

1. **Open Settings**: In VS Code, go to `File > Preferences > Settings` (on Windows/Linux) or `Code > Settings` (on macOS). Alternatively, use the shortcut `Ctrl + ,` (or `Cmd + ,` on Mac).
2. **Search for `git.mergeEditor`**: In the search bar at the top, type `git.mergeEditor`.
3. **Enable the Setting**: Check the box next to **Git: Merge Editor** ("Open the merge editor for files that are currently under conflict").

   ![VS Code Settings searched for git.mergeEditor, showing the Git: Merge Editor checkbox ticked](/assets/images/posts/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/git-merge-editor-setting.jpg)

   If you prefer editing `settings.json` directly, add this line:

   ```json
   "git.mergeEditor": true
   ```
4. **Reload the window (if necessary)**: Some changes may require reloading the window to take effect. You can do this by opening the Command Palette (`Ctrl + Shift + P`) and typing `Developer: Reload Window`.

And that's it! Next time you open a file with a merge conflict, VS Code will open it in the three-way merge editor:

![The VS Code three-way merge editor with Incoming (feature) and Current (main) panes on top, each with Accept and Ignore links, and the Result pane below showing 1 Conflict Remaining and a Complete Merge button](/assets/images/posts/how-to-fix-vscode-merge-editor-not-showing-inline-ui-instead-appears/three-way-merge-editor.jpg)
*Incoming changes on the left, your current branch on the right, and the result you will commit at the bottom. Click "Accept Incoming" or "Accept Current" (or both), then **Complete Merge**.*

## Still seeing inline markers?

- **The file was already open** before you changed the setting: close its tab and open it again from the Source Control panel, or run `Developer: Reload Window`.
- **The setting is overridden in the workspace**: check the **Workspace** tab in Settings, or the project's `.vscode/settings.json`, for `"git.mergeEditor": false`.
- **You just want it once**: the **Resolve in Merge Editor** button still works with the setting off.

One setting, one minute, and the three-way view is back.
