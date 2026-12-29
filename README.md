# Slack Standup Bot Simulator and Blocker Digest

**[Try the live demo →](https://onchainalpha.github.io/slack-bot-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn three fictional Slack standup updates into a daily digest. Review blockers first, then inspect each person’s progress and next task.

![A team digest with three fictional contributors and two highlighted blockers for manual review](preview.png)

## Try it in your browser

1. Each line contains a name, completed work, today’s plan and a blocker. A dash in the last field means no blocker was reported. Jo and Kai each have an open dependency.
2. Select **Blockers only** to show just those dependencies. Choose **Resolve sample blockers** to replace the two example blockers with dashes.
3. Edit an update. The local review checkbox clears. A missing field or repeated name keeps the digest on hold and identifies the affected line.

The model expects exactly four fields per line, separated by vertical bars. Names identify contributors within this sample only. The first complete row for a contributor is retained and a duplicate is flagged for review.

The digest is a local preview. The review checkbox records no external permission, and the sample never reads or posts to a Slack workspace. This independent Wirebrain simulation uses fictional examples. It has no official affiliation with Slack. It connects to no messaging account and sends no messages. Your edits stay in the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { standupDigest, sampleUpdates } = require("./model.js");
const report = standupDigest(sampleUpdates());
console.log(report.rows.length, report.blocked.length, report.issues.length); // 3 2 0
```

[Download the demo](https://github.com/OnchainAlpha/slack-bot-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20slack-bot-simulator) to request access. Mention `slack-bot-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
