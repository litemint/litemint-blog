+++
title = "Beyond the Arena: Building the Next Layer of Gaming on Stellar"
date = "2026-12-28T12:00:00+09:00"
slug = "beyond-arena-building-next-layer-gaming-stellar"
draft = false
description = ""
summary = 'What players own and achieve in a game need not share the fate of the game itself. How we build within this new game design space with Stellar smart contracts and zero-knowledge proofs.'
tags = ["game", "design", "blockchain", "ownership", "cyberbrawl", "stellar"]
categories = ["technology", "gaming"]
authors = ["kyungjin"]
authorDisplay = ["Fred Kyung-jin Rezeau"]
[cover]
image = "/img/beyond-arena-cover.jpg"
alt = "beyond-arena-building-next-layer-gaming-stellar"
relative = false
hidden = true
+++

With the 2027 French presidential election approaching, my YouTube feed is becoming more political. I recently came across a {{< extlink "https://www.youtube.com/watch?v=Adj85ge5B20" "press conference by Jean-Luc Mélenchon and Aurélie Trouvé" >}} in which Mélenchon, discussing the evolution of capitalism and private property, quite interestingly brings up **Rockstar Games**.

His argument is that those who hold the capital also get to redefine what private property means.

> « C'est le capitaliste qui a décidé que la propriété privée d'un jeu vidéo était seulement un droit d'usage. »
>
> "It is the capitalist who decided that private ownership of a video game was merely a right of use."

Players seem to share his concerns, if not his politics. The European Citizens' Initiative {{< extlink "https://citizens-initiative.europa.eu/stop-destroying-videogames-commissions-reply-european-citizens-initiative_en" "Stop Destroying Videogames" >}} gathered 1,294,188 verified signatures demanding that games remain playable after publishers end their support.

But in my view, what is at stake goes well beyond playability.

Video games create real experiences and real memories. Our collections, achievements and competitive records are part of our personal history, yet their preservation is not in our hands either.

It is this aspect of gaming, arguably the one that matters most to players, that technology now allows us to address by redefining ownership beyond the interests of capital.

## The Curious Case of Blockchain Gaming

I often use the analogy of the Internet when explaining blockchain to fellow gamers.

Take Soldier of Fortune (2000), one of my fav FPS games. Whether you played solo, over a LAN with friends or in a deathmatch on the Internet, it was still an FPS. Networking technology brought a new dimension to competition without redefining the genre.

Same with Massively Multiplayer Online Role-Playing Games. MMORPG describes something meaningful from a player's perspective. There is nothing about TCP/IP, network topology or client-server architecture. And at its core, the game is just a bigger RPG.

The Internet gave game designers a new space for enhancing player experiences, from global matchmaking to persistent worlds shared by thousands of players. Nobody would ever call Soldier of Fortune an Internet Game (imagine that on the box! 🤣).

![Internet Game box mockup](/img/internet-game-box.jpg "Internet Game")

With blockchain, many somehow do it backwards.

Blockchain games (*sic*) put the technology in the name, and the game comes as an afterthought. Token economies and marketplaces are often designed before there is even anything worth playing. The fundamental mistake is to make the game a use case for the technology (according to {{< extlink "https://www.coingecko.com/research/publications/how-many-gamefi-dead" "CoinGecko's research" >}}, 75.5% of the 2,817 Web3 games launched between 2018 and 2023 had lost at least 99% of their peak user activity).

I often made a similar observation about 'NFT' being {{< extlink "https://www.youtube.com/watch?v=e6RpE8Jp6Ic&t=370s" "a misnomer" >}} (Stellar Shop Talk, February 2022). Not only does the term reduce an entire new class of digital assets to a single property (non-fungibility), it also mislabels the fundamental use cases.

During a panel on the future of NFTs at Stellar Meridian 2022 in Rome, I summed up that disconnect with a French philosophical maxim adapted from Baruch Spinoza: *"The word 'dog' does not bark."* I think much of the skepticism towards blockchain among gamers stems from this huge semiotics issue.

{{< youtube id="KjLoOwciNNE" start="421" end="461" >}}
*The Future of NFTs, Stellar Meridian 2022, Rome*

I wrote in detail about where that leads in [Fun Does Not Need Finality](/posts/blockchain-game-design-cyberbrawl-stellar/).

## A New Dimension of Game Design

### The Player's Legacy

I remember spending countless hours playing deathmatches in Soldier of Fortune and the pride I took in seeing my name at the top of those lobbies (bad ping when it wasn't there, of course!). More than two decades later, how awesome would it be to pull up one of those scoreboards from a blockchain record?

While looking for an illustration for this article, I came across a {{< extlink "https://sof1.org/viewtopic.php?t=4773" "discussion on the Soldier of Fortune forums" >}}. Twenty years later, players are still trying to recover screenshots of their old clan matches. Some were restored in April this year, but those hosted on ImageShack are gone for good.

![Soldier of Fortune clan match scoreboard, MP vs EFZ, February 25, 2005](/img/sof-clan-match-2005.png "Soldier of Fortune, MP vs EFZ, 2005")
*Screenshot: {{< extlink "https://www.sof1.org/gallery/image/5117" "dmd, Soldier of Fortune 1 Forums" >}}*

What this shows is that bragging rights are not the only reason to preserve gaming history. There is now a {{< extlink "https://doi.org/10.1016/j.copsyc.2022.101544" "growing body of research on video game nostalgia" >}} and the psychological significance of the memories we form through play.

With blockchain, our gaming history no longer needs to share the fate of the games themselves. This is something I set out to address in Cyberbrawl.

Every day, at the ladder cutoff, our {{< extlink "https://stellar.expert/explorer/public/contract/CCAAPCGWDKS3STD37OPEN42BG7EV2E7KPWMCZZIZDIJ4CO2TP3H22H2H" "Codex" >}} contract inscribes the Legends and Daily Top on Stellar. The {{< extlink "https://nexus.cyberbrawl.io/legends" "Hall of Legends" >}} is built directly upon these onchain records.

![Hall of Legends](/img/hall-of-legends-cyberbrawl.jpg "Hall of Legends")
*The Hall of Legends, as {{< extlink "https://stellar.expert/explorer/public/tx/967568505449e6ead8673a6380425ab3ae6edbd09d2644d2fbe81dd5be01282d" "inscribed on Stellar" >}} on December 27, 2026*

The competitive history we are collectively building in Cyberbrawl now has an existence independent of our servers.

### Experiences Beyond the Game

Interoperability in gaming is often illustrated by the rather simplistic example of taking a sword from one game into another. As a game designer, I find this interpretation quite superficial.

Far more meaningful to another gaming experience is what that sword represents: ownership and, potentially, proof of a particular achievement.

This is where composability becomes interesting.

In Cyberbrawl, our Digital Engram is an exportable record of what a player has earned in the game, from which they can generate zero-knowledge proofs for other applications to verify. One such application is the [Beam](/posts/etch-a-cyberbrawl-card-with-zero-knowledge-on-stellar/): players can prove to a smart contract that they have earned the Ironclad Slayer achievement and etch Epic and Legendary cards directly from their own wallets. Other developers can design entirely new experiences around accomplishments players have already earned.

The original developer does not have to anticipate every future use of what they create. As the Web demonstrated decades ago, the ability to build new applications around existing resources is an extraordinary catalyst for creativity.

Digital property and verifiable player accomplishments give us a new set of resources to build upon.

### From Player to Player

Anyone who has spent time in MMORPGs knows how elaborate their economies can become and how naturally they extend beyond the games themselves. Third-party markets for gold in World of Warcraft and ISK in EVE Online are good examples, with their history of scams, fraudulent intermediaries and stolen accounts.

With atomic transactions on a public ledger, players can exchange assets directly from their own wallets without entrusting them to each other or an intermediary.

In Cyberbrawl, players can take their cards out of the game, hold them in their own wallets and trade them independently of us through {{< extlink "https://undercity.cyberbrawl.io/" "the Undercity" >}}. We leverage Stellar's native order books and path payments to enable trading in multiple currencies, including USDC and CREDIT, our game currency. Players can use any compatible wallet or exchange, or build their own trading tools.

![The Undercity](/img/undercity-cyberbrawl.jpg "The Undercity")

With the {{< extlink "https://theorycraft.cyberbrawl.io/docs/play/forge/" "Forge" >}}, the goal was to make crafting behave like a living economy. The price of ION, our crafting resource, evolves with the daily supply and active gameplay. Players decide how much to produce and trade time for cost (a forge can take 2 to 48 hours).

All the rules are implemented in a public smart contract on Stellar. Every forge order is verifiable and the resources and cards produced by players can be freely traded.

{{< youtube pLJbe--LH5s >}}
*Cyberbrawl: designing a game crafting economy with Stellar smart contracts and Zero Knowledge*

## The Next Layer of Gaming

I believe blockchain has an enormous role to play in the future of gaming, but blockchain gaming starts from the wrong premise.

Much like the Internet opened a design space that gave us experiences we could hardly have imagined, blockchain gives us new primitives to work with. Some of the most interesting experiences to emerge from them may not even belong to the genres we know today.

We have used Stellar since the early days of Litemint. I was particularly attracted to its cost efficiency; network fees should not dictate game design. But its native asset issuance, order books and path payments also allowed us to implement player ownership and decentralized trading years before smart contracts were introduced to the network.

With the introduction of Stellar smart contracts and, more recently, native cryptographic primitives for ZK verification, we have been able to extend that same architecture to programmable game economies and independently verifiable accomplishments.

Now, encapsulation is essential. Cyberbrawl is a TCG designed for a casual to midcore audience, and that is what drives our design decisions, not the underlying technology. A player crafting a card in Cyberbrawl does not need to know anything about wallets, smart contracts or zero-knowledge proofs.

Twenty years from now, I want a Cyberbrawl player to be able to pull up the record of their first Legend rank, just as I wish I could pull up my old WoW achievements or Soldier of Fortune scoreboards today.

And as generations of players accumulate decades of digital history, just imagine the new experiences we will be able to build upon it.

Beyond the arena and onward to 2027! Check out the {{< extlink "https://cyberbrawl.io/roadmap" "Cyberbrawl roadmap" >}} to see what we have in store.

![Cyberbrawl Roadmap](/img/cyberbrawl-roadmap.jpg "Cyberbrawl Roadmap")

Thanks for reading! Merry Christmas and Happy New Year 2027!
