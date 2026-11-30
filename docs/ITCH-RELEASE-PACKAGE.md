# itch.io Release Package: Bloodline v0.9.1

Nothing in this file is published automatically.

Build the upload with `npm run build:itch`. It writes `dist/bloodline-itch-0.9.1.zip` with `index.html` at the zip root. Upload that zip on the itch project (Edit game → Uploads, kind HTML). The embedded player runs inside itch's iframe. Cloud save and the stats teaser call Netlify and fail quietly when those endpoints are absent, so Guest play and manual save/load still work. External links (Rate on itch.io, Share to X, Follow on itch.io) use `target="_blank"`.

Version to show in the devlog and the in-game footer: **v0.9.1**.

## Devlog Title

Bloodline v0.9.1: Share the Bloodline

## Devlog Body

This update is about getting Bloodline in front of more people, and about a few lines that still broke the era you were playing.

After your first character dies, the game asks once — quietly — if you want to rate it on itch.io. If you dismiss it, it can ask one more time after a third generation, and then it stops. That choice is saved in this browser.

When a life ends, or from the family tree, you can copy a short summary of the whole bloodline, post it to X, or download a PNG of the family. The text includes the itch link so a friend can actually find the game.

I also went through another pass of era wording. A laundromat job no longer shows up in the Twenties, savings bonds wait until they exist, and Wild West kids join the town games instead of a school team with a bench. Side-hustle and "hit the gym" wording stays in the eras where people actually said that.

Please play one complete life, and if you liked it, rate it on itch.io. That is the single most useful thing you can do for this game right now.

## Short Release Summary

A one-time itch.io rating prompt after the first death, a shareable bloodline summary (copy, X, and a PNG) from the death screen and the family tree, and another pass of era-inappropriate jobs and events.

## Storefront Callout

NEW IN v0.9.1: Finish a life and share the bloodline — copy a summary, post it, or save a family-tree image. If you're enjoying it, rate Bloodline on itch.io.

## Manual itch.io Steps

1. Run `npm run build:itch` and upload `dist/bloodline-itch-0.9.1.zip` (HTML, index at the root).
2. Open the Bloodline project editor.
3. Select **Devlog** in the top navigation.
4. Create a new post with the title and body above.
5. Do not publish it until the zip is uploaded and the embedded game reports v0.9.1 in its footer.
6. Return to **Edit game** and place the storefront callout directly above the long description.
7. Save, then open **View page** in a new tab and verify the embedded game, the rating link, and the mobile layout.
8. Publish the devlog after the embedded game reports v0.9.1.
