+++
title = "Beyond the Arena: Building Prediction Tournaments on Stellar"
date = "2026-12-17T00:30:00+09:00"
slug = "beyond-arena-building-prediction-tournaments-stellar"
draft = false
description = ""
summary = "Exploring predictions as a layer of engagement with Reflx, an open-source prediction tournament stack combining real-time markets, zero-knowledge-verified rankings and onchain prize distribution through Stellar smart contracts."
tags = ["predictions", "reflx", "cyberbrawl", "stellar", "zero-knowledge"]
categories = ["technology", "gaming"]
authors = ["kyungjin"]
authorDisplay = ["Fred Kyung-jin Rezeau"]
[cover]
image = "/img/reflx-cover.png"
alt = "beyond-arena-building-prediction-tournaments-stellar"
relative = false
hidden = true
+++

{{< youtube GTw9rpHwpCY >}}

Introducing **{{< extlink "https://reflx.ai/" "Reflx" >}}**, an open-source prediction tournament stack and a new way to play in the Litemint ecosystem. Combining real-time markets, zero-knowledge-verified rankings and onchain prize distribution through {{< extlink "https://developers.stellar.org/" "Stellar" >}} smart contracts, Reflx is our entry in {{< extlink "https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail" "Stellar Hacks: Full Orbit" >}}.

Live on mainnet. Play right away as a guest at {{< extlink "https://reflx.ai/" "reflx.ai" >}}, or sign in with a {{< extlink "https://app.litemint.com/predictions" "Litemint account" >}}.

## Predictions as a Layer of Engagement

One of the things I find interesting about predictions is their potential to build engagement around existing content and communities.

{{< extlink "https://blog.twitch.com/en/2020/12/12/channel-points-predictions-let-your-viewers-guess-your-destiny/" "Twitch" >}} introduced Predictions in 2020, giving viewers another way to participate in live streams, with {{< extlink "https://help.kick.com/en/articles/11043577-guide-to-predictions-for-viewers" "Kick" >}} following in 2025. Riot Games attracted over 8 million participants to its {{< extlink "https://lolesports.com/en-US/news/make-your-predictions-with-worlds-2021-pick-em-" "Worlds 2021 Pick'em" >}}, while Valve integrates predictions directly into {{< extlink "https://blast.tv/major/pickems/" "Counter-Strike" >}} and {{< extlink "https://store.steampowered.com/news/posts/?appids=570&enddate=1758062559&feed=steam_community_announcements" "Dota 2" >}}. Meta, which previously experimented with Forecast, is reportedly revisiting the concept with an internal project codenamed {{< extlink "https://www.theverge.com/tech/955121/meta-prediction-market-app-arena-polymarket-kalshi-clone" "Arena" >}}.

As a game developer, I see a natural fit for predictions in competitive gaming, where much of the engagement happens outside the game itself. Our players speculate about upcoming tournaments, discuss card designs, anticipate changes to the meta and follow the progress of other players.

**Reflx** is the result.

{{< figure class="wide" src="/img/reflx-1.png" alt="Litemint App Predictions" caption="Litemint App Predictions" >}}

The first tournament, **Cyber Oracles: Season I**, is live now and **free to join** at {{< extlink "https://app.litemint.com/predictions" "app.litemint.com/predictions" >}}.

## What Reflx Is For

Reflx is built to be **economy-agnostic**. The stack makes no assumptions about how participants acquire their currency, what that currency represents, or what they compete for.

{{< extlink "https://help.twitch.tv/s/article/channel-points-predictions" "Twitch Predictions" >}} uses Channel Points earned through engagement, while platforms such as {{< extlink "https://polymarket.com/" "Polymarket" >}} use currencies with monetary value. With Reflx, that choice belongs to the integrating application.

- Any currency for predictions, accounted for by the real-time market engine.
- Any compatible Stellar token for tournament prizes.
- Any resolution method through an extensible framework.
- Your own user accounts, participation rules and reward mechanisms.

### No Wallet Required

Participants are represented by opaque identifiers rather than wallet addresses. The integrating application handles authentication, and an Ed25519 attestation binds a participant to their receiving Stellar address at claim time.

**No wallet is required to make predictions.**

## From Ranked Play to Predictions

**A new way to play. A new way to flex.**

For our own integration, we chose to build upon the existing Cyberbrawl progression system.

We wanted Predictions to give players one more reason to play, so Flex Points come from the game's ranked ladder. Each rank reached unlocks Flex Points once per tournament following the game's existing progression curve: 100 at Recruit, 1,000 at Elite III, 10,000 at Legend, for a total of 56,800.

Reflx exposes a simple grant interface and does not need to know about Cyberbrawl ranks or the business logic behind them.

Cyber Oracles: Season I runs with contracts **on Mainnet**.


## The Real-Time Market Engine

Each question in Reflx is an independent Fixed Product Market Maker (FPMM).

I wanted markets to feel alive, unlike a pooled model such as the one Twitch Predictions uses. So, I opted for an FPMM because it provides continuous pricing across multiple outcomes without requiring an order book or a counterparty for every prediction.

The market is initialized with the same seed balance for each outcome, so they all open at the same implied probability: 25% each on a question with four outcomes.

![A live question in the Litemint App](/img/reflx-card-xlm.png "A live question in the Litemint App")

A prediction buys shares of an outcome: a share pays 1 if that outcome is the answer, and nothing otherwise. The lower the probability when you come in, the more shares the same amount buys.

Participants can also exit a position, partially or in full, before the deadline, with an optional exit fee. In practice, this lets them trade: take a gain when the percentages move their way, cut a loss, or switch to another outcome.

> *Market execution uses integer arithmetic with conservative rounding, making every market deterministically replayable.*

Predictions never have to wait for ledger finality.

## Onchain Commitments and Resolution

The engine runs the markets, and a Stellar smart contract carries the tournament lifecycle onchain:

![The lifecycle of a Reflx tournament](/img/reflx-tournament.svg "The lifecycle of a Reflx tournament")

### Commitments

Predictions and exits are recorded on an ordered tape, with each action represented in 26 bytes:

```
[participant:16][action:1][outcome:1][amount:8]
```

At the deadline, the engine commits the SHA-256 hash of the tape to Stellar. The tape is publicly available, allowing anyone to verify its hash against the onchain commitment and independently replay the market. A question with ten predictions and a question with ten thousand predictions have the same onchain lifecycle.

### Resolution

Resolution is extensible by design: each question designates an account or smart contract as its resolution authority.

For price questions, Reflx integrates directly with {{< extlink "https://www.redstone.finance/blog/stellar-finally-gets-the-oracle-infrastructure-it-deserves/" "RedStone's oracle infrastructure on Stellar" >}} through a dedicated resolver contract.

The host contract knows nothing about price feeds, game statistics or the nature of the questions it handles. Developers can implement their own resolution strategies without modifying the tournament contract.

## Verifiable Rankings and Prize Distribution

Written in Circom, the ranking circuit uses Groth16 over BN254 to verify the descending order of results, their aggregate sum and the Poseidon results tree root.

The current configuration supports up to 512 prize-eligible entries. A single 256-byte proof is verified through `host.end()` using Stellar's native BN254 cryptographic primitives, irrespective of the number of predictions.

The prize, escrowed at the start of the tournament, combines placement and proportional rewards:

```
Reward = SharedPool × ParticipantResult / TotalResult + PlacementReward
```

The Merkle sum tree allows the contract to authenticate each participant's result, placement and the aggregate sum, and calculate their reward directly onchain. One proof per tournament. Individual claims require only a Merkle sum path and an identity attestation.

The ranking is verified onchain, while the underlying results remain independently reproducible from the public prediction tapes.

## Open Source

Reflx is open source under the MIT license. The repository includes the smart contracts, the ranking circuit, the market engine and an MCP server, along with a script that runs a complete tournament on testnet in about four minutes. As with the rest of the Litemint App, the Predictions client is open source.

- The stack: {{< extlink "https://github.com/litemint/reflx" "github.com/litemint/reflx" >}}
- The Litemint App (incl. prediction client): {{< extlink "https://github.com/litemint/litemint" "github.com/litemint/litemint" >}}
- The contracts on mainnet: {{< extlink "https://stellar.expert/explorer/public/contract/CBBLCDTAN6YWGEUSIYOQFY5SZM4SNV24CR2GEFESXB522DFT5VP4P6RY" "host" >}} and {{< extlink "https://stellar.expert/explorer/public/contract/CB7AQEM2SSQINL24LEUWPKRJXRIKUN3JYAQS2T5U3S2OCRU2UXQLP4CG" "resolver" >}}
- The live tournament for AI clients, over MCP: `https://reflx.ai/mcp`

Cyber Oracles: Season I is open to every Cyberbrawl player at {{< extlink "https://app.litemint.com/predictions" "app.litemint.com/predictions" >}}.

See you in the arena!
