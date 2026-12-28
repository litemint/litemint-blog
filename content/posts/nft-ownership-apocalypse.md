+++
title = "NFT Ownership During The Apocalypse"
date = "2021-11-14T00:00:00+09:00"
slug = "nft-ownership-apocalypse"
draft = false
description = ""
tags = ["stellar", "nft", "ipfs", "blockchain", "cryptography"]
categories = ["technology"]
authors = ["kyungjin"]
authorDisplay = ["Fred Kyung-jin Rezeau"]
[cover]
image = "https://cdn.litemint.com/static/blog/nft-apocalypse.png"
alt = "NFT Ownership During The Apocalypse"
relative = false
hidden = true
+++

All you need is basic math to prove NFT ownership when everything else is down.

{{< figure src="https://cdn.litemint.com/static/blog/nft-apocalypse.png" alt="NFT Ownership During The Apocalypse" >}}

## Introduction

I recently shared [NFT minting guidelines](https://litemint.notion.site/Best-Practices-for-Creating-NFTs-on-Stellar-82bc9b6e3838484bb3e5145151454dcb) to help future-proof NFT ownership by using decentralized storage for the art and by creating a circular reference to the asset on the blockchain (i.e. Stellar in our case) using a metadata file. These best practices eventually became the foundation for [SEP-0039](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0039.md).

In this short article, we will take a doomsday scenario to illustrate the importance of following these guidelines.

## Visualizing the Apocalypse

Imagine the world, 100 years after your purchase of the [RC Evres 01 NFT](https://market.litemint.com/item/GA4TGYABA2HLF7DJL3N7FJSCOLM6EARRH2GNY6YC25X4O6XLB3RRL6QI/RC01Evres) by rcu7 (a.k.a. Seven Murillo) on Litemint. For some unexpected reasons, IPFS is down, Stellar is down, Litemint is down. The artist has now joined the pantheon of greats and you want to prove to the world that, not only are you one of the artist's first fans, but also the genuine owner of the original art.

## 🎒 Your Survival Kit

Fortunately, since the artist adhered to the minting guidelines, all you need to verify ownership is some basic math. Here is how it is done:

### ⛏️ Art Fingerprint Recovery

At any time, anyone can calculate the unique fingerprints of the art and metadata files for an NFT using the [Content IDentifier (CID)](https://github.com/multiformats/cid) specifications. A CID uses cryptographic hash primitives and can be calculated offline i.e. without the need for consensus from IPFS nodes or a network at all. Admittedly, chunk size, codec and other settings must be known but portability can easily be provided by storing such information on the asset itself.

In fact, it's a one-liner:

```js {linenos=true}
import { CID } from 'multiformats/cid';
import * as raw from 'multiformats/codecs/raw';
import { sha256 } from 'multiformats/hashes/sha2';

const cid = CID.create(1, raw.code,
    await sha256.digest(
            new TextEncoder().encode('{"name":"RC Evres 01","artist":"rcu7"}')));
console.log(cid.toString()); // bafkreig...
```

### 🔄 Transaction Reconstruction

Fast forward 100 years, with Stellar being a major blockchain project (i.e. not a sidechain or Layer 2), a consensus is likely to be widely available on historical data. Even more so if, at some point, Stellar achieved its goal to become "the blockchain that people know and trust".

At any time, anyone could then validate past transactions by running from the genesis ledger. One may need to process several terabytes of data offline, however we could also extrapolate that, by then, terabytes may not be a big deal.

### 🗝️ Uncovering the Key

The previous operations allow anyone to retrieve and match the CID with the asset (data entry) on the Stellar ledger to identify the NFT owner's public key. You could now use the [Ed25519 signature scheme](https://datatracker.ietf.org/doc/html/rfc8032) to prove that you have the secret key for the wallet holding the NFT. This also can be done offline.

Check [stellar.org Github](https://github.com/stellar/js-stellar-sdk) for the SDK source code (open source Apache 2 license).

## Conclusive Thoughts

Even when all these services go down, if an NFT is minted using best practices, one could produce an "irrefutable" proof of ownership.

I use irrefutable cautiously because it's important to remember that cryptography is a science i.e. scientific theories are assumed true, until falsified and we could wake up to a world where the discrete logarithm problem is no longer a problem in number theory — putting our current blockchain technology to obsolescence. But this discussion is for another article…

Enjoy and stay future-proof!