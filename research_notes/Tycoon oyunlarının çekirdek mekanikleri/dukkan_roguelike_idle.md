# Shopkeeping, roguelike-tycoon, recent-hit and idle games: core mechanics

Labels: **[F]** documented fact, **[O]** player/critic opinion, **[S]** seen only as a search extract, not on the opened page. Anything under "Inferences" is mine. For Universal Paperclips I read the game's own JavaScript, so those numbers are primary.

## 1. How do rising-deadline structures work numerically, and when do they feel fair?

### Takeaway
The demand multiplies (about ×2–3 per step) while linear effort only adds, so each deadline asks "is my engine good enough yet?", not "did I work?". Complaints concentrate where one miss wipes hours, or where a bad opening cannot be recovered.

### Cited Findings

**The curves**

| Game | Demand per step | Time per step | Step ratio (my arithmetic) |
|---|---|---|---|
| Recettear | 10k → 30k → 80k → 200k → 500k pix | 7 days × 4 slots | 3.0, 2.7, 2.5, 2.5 |
| Balatro (base stake) | 300 → 800 → 2k → 5k → 11k → 20k → 35k → 50k chips | 3 blinds per ante (×1, ×1.5, ×2) | 2.7 falling to 1.4 |
| CloverPit | 75 → 200 → 666 → 2,222 → 12.5k → 33.3k → 66.7k coins | always 3 rounds | 2.7, 3.3, 3.3, 5.6, 2.7, 2.0 |
| Luck be a Landlord | 25 → 777 over 12 payments | 5 spins, rising to 10 | full table not opened |

Sources: [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php); [Balatro Wiki](https://balatrowiki.org/w/Blinds_and_Antes); [Adventure Gamers](https://adventuregamers.com/?p=422208); [LbaL wiki](https://luck-be-a-landlord.fandom.com/wiki/Rent) [S].

**Recettear**
- [F] Each day has 4 slots. Opening the shop costs 1, visiting market or guild 1, a dungeon run 2. — [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php)
- [F] Minute decision: what price to name. Customer types have different hidden ceilings (roughly: girl 110%, woman 114%, man 123%, old man 128% of base). First-try acceptance builds a "just" combo; seven in a row can multiply the bonus up to 128. — [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php)
- [F] The tension: a slightly low price wins combo experience and raises that customer's future budget; a high price wins cash now. A happy customer's limit "roughly doubles". — [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php)
- [O] Players advise "Give customers good deals", because reputation brings bigger budgets, and expensive stock does not sell in a low-reputation shop. — [Steam thread](https://steamcommunity.com/app/70400/discussions/0/648814844271445120/)
- [F] Merchant level unlocks *verbs*, not just percentages: 2 = customers sell to you, 3 = orders, 5 = fusion, 7 = advance orders, 12 = bigger shop. — [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php)
- [F] Failure returns you to day 1 but keeps items and levels, told as a dream. — [JayIsGames](https://jayisgames.com/review/recettear-an-item-shops-tale.php); [Game Developer](https://www.gamedeveloper.com/design/saving-the-world-through-profit-recettear-an-item-shop-s-tale-analysis-)

**Potionomics**
- [F] 1M gold inherited debt; six clock segments a day; a competition every 10 days needing two or three named potions; losing ends the game. — [Inverse](https://www.inverse.com/gaming/potionomics-review-best-sim-2022)
- [F] Brewing is a ratio puzzle over five "magimins"; brewing also occupies the clock. — [Inverse](https://www.inverse.com/gaming/potionomics-review-best-sim-2022)
- [F] Haggling is a card battle. Cards spend the customer's **patience** to raise **interest** (sale percentage). If patience runs out before you play a closer, the sale is lost, unless interest is full. — [Sirus Gaming](https://sirusgaming.com/potionomics-haggling-and-how-it-works)
- [F] **Stress** cuts the cards you can draw. Friendships yield new cards, so social time competes with shop time for the same clock. — [Inverse](https://www.inverse.com/gaming/potionomics-review-best-sim-2022)
- [O] Against: "choking and cranks up anxiety"; "all the difficulty is front loaded"; "the debt just crushes you because you can't make up that lost time". For: "hard but doable". — [Steam thread](https://steamcommunity.com/app/1874490/discussions/0/5254037276325384769/)

**Balatro** [F]
- Unspent money earns $1 per $5 held, capped at $5 a round, so spending above or below $25 is a real question. — [Balatro Wiki](https://balatrowiki.org/w/Money)
- Small and Big blinds can be skipped for a tag, giving up their reward. The boss blind cannot, and it breaks a rule: one suit is debuffed, only one hand may be played, or your most-played hand sets money to $0. — [Balatro Wiki](https://balatrowiki.org/w/Blinds_and_Antes)

**CloverPit** [F]
- Each round you pick more spins with fewer tickets, or fewer spins with more tickets. Clearing a deadline brings a phone call offering one of three perks. — [Adventure Gamers](https://adventuregamers.com/?p=422208)

**Roots: Drug Wars** [F]: 30 days, one per trip; loan-shark start; 100 coat slots; random price spikes and muggings. — [Wikipedia](https://en.wikipedia.org/wiki/Drugwars)

### Inferences
Feels fair when:
1. the next demand and date are known;
2. failure keeps something (Recettear's loop versus Potionomics' game over);
3. a short run makes loss cheap (Balatro, CloverPit);
4. there is a lever for "safe now or strong later" (interest, low prices, skips).

Feels stressful when the first cycles are the hardest, when a miss compounds, or when the same scarce hours must also buy story and relationships.

### Gaps
- Full Luck be a Landlord rent table not opened. No EasyGameStation, Carpe Fulgur or Voracious Games postmortem found.

## 2. How do drafts, scarcity and synergies make each run ask a different question?

### Takeaway
The player never sees the full menu. Each step offers a few random options whose value depends on what is already owned, so "best option" changes per run. Capacity limits and useful refusals give the choice its weight.

### Cited Findings
- **Luck be a Landlord** [F]: the machine shows 20 symbols; after each spin you may add one. Symbols pay each other or destroy each other; 12 rents wins. — [Wikipedia](https://en.wikipedia.org/wiki/Luck_Be_a_Landlord)
- [O] Skipping matters because weak symbols dilute the pool: "One of the challenges" is picking few symbols while making rent. Critics reply that "Too many symbols have nothing you can build on" and that a fair game would let any strategy have "a decent shot". — [Steam thread](https://steamcommunity.com/app/1404850/discussions/0/3106892784332194492/)
- The minute maths is "gap ÷ spins left": 24 short with 3 spins needs 8 per spin; a weak spin raises it to 10. — [beginner guide](https://gamerouteguides.com/guides/luck-be-a-landlord-first-rent/)
- **Ballionaire** [F]: place triggers on a pachinko board, so *position* matters as well as choice. Tribute rises each round over nine stages; boards differ (one drags a hook across). Triggers chain: ingredients stick to the ball and combine into a dish. — [Rogueliker](https://rogueliker.com/ballionaire-early-access-review/)
- [F] A boon is drafted after each successful tribute. [O] Reviewers say negative synergies are easy to create. — [GameSpew](https://www.gamespew.com/2024/12/ballionaire-review/) and other reviews [S]
- **Balatro** [F]: jokers were chosen to supply the run-to-run unpredictability, with Luck be a Landlord an acknowledged inspiration. — [TouchArcade interview](https://toucharcade.com/2024/03/18/balatro-interview-mobile-port-localthunk-dlc-plans-updates-new-jokers-demo-feedback/) [S]
- **PlateUp!** [F]: a run is 15 days. Every three days you must choose between two cards, one Food and one Customer. Both make the restaurant *harder*, e.g. Morning Rush concentrates arrivals. After day 15, three cards carry into the next franchise. — [PlateUp wiki: Cards](https://wiki.plateupgame.com/Cards) [S]

### Inferences
- An engine needs three parts: a **base producer**, a **multiplier conditional on something** (adjacency, type, count) and a **cap** (slots, board space, pool dilution). Remove the cap and drafting collapses into "take everything".
- PlateUp!'s card is a strong pattern: growth means choosing *which* new problem you will live with, so there is no free upgrade.

### Gaps
- Balatro joker slot count and Ballionaire's exact draft size: not sourced here.

## 3. How does Universal Paperclips keep renewing its core question?

### Takeaway
Each phase deletes the resource you mastered, reuses one stat you kept, and replaces the bottleneck. Growing is constant; *what limits growth* changes. The ending spends the machine itself.

### Cited Findings
All [F] from the game source ([projects.js](https://www.decisionproblem.com/paperclips/projects.js), [main.js](https://www.decisionproblem.com/paperclips/main.js), [globals.js](https://www.decisionproblem.com/paperclips/globals.js)) unless marked.

| Phase | Question | Limits | Taken away at its end |
|---|---|---|---|
| 1. Business | What price? When to buy wire? Trust into processors or memory? | Demand, wire price, trust | Money, market and humans. All autoclippers and unspent trust go to 0 |
| 2. Earth | Balance harvesters, wire drones, factories, power; swarm: work or think? | Matter, power | Earth's matter; all drones, factories, farms and batteries reset, clip cost refunded |
| 3. Space | Split scarce probe trust over 8 traits | Hazards, drift, war | Trait design, then everything |
| End | Dismantle your own systems for the last clips | Nothing is left | Processors, memory, the game |

- **Demand** = 0.8 ÷ price × marketing (×1.1 per level) × effectiveness. Wire swings around a base price in a sine pattern, so timing matters.
- **Trust** is the non-money progression. It arrives at clip totals of 3,000, 5,000, 8,000, 13,000… (Fibonacci × 1,000). Each point buys one processor (speed) *or* one memory (+1,000 operations cap).
- Memory gates projects because the cap must reach the price: "Improved AutoClippers" costs 750 ops, "HypnoDrones" 70,000. The unaffordable item is visible, which creates anticipation.
- **Idle becomes useful**: when operations are full, the overflow creates creativity, a second currency for a different project list.
- The biggest trust projects are humane: Cure for Cancer +10, World Peace +12, Global Warming +15, Male Pattern Baldness +20. They fund the 100 trust that "Release the HypnoDrones" consumes: the player cashes in humanity's trust.
- **Rescue valves**: "Beg for More Wire" costs 1 trust when you are out of wire and cash; in space, "Memory release" sells 10 memory if no probes remain and you cannot afford one. Failure costs progress, not the run.
- **Probe traits**: speed, exploration, self-replication, hazard protection, factory, harvester, wire, combat. Total trust starts capped at 20. Probes lost to drift per tick = probes × 0.000001 × trust^1.2, so every point of power also breeds the enemy. Winning battles earns honor, which raises the cap by 10.
- **Ending**: accept exile and restart with a small bonus (+10% demand or creativity speed), or reject it and dismantle, in order, probes, swarm, factories, strategy engine, quantum computing, processors, memory.
- Length: about "six hours"; the hook: "it's fun to make this number go up". — [Lantz, YC interview](https://ycombinator.com/blog/frank-lantz-director-of-nyus-game-center-and-creator-of-universal-paperclips)

**Idle baseline** [F] [S]: costs grow exponentially while production grows linearly or polynomially, so the player always falls behind; prestige resets progress for a lasting bonus that carries them further along the curve. — [Pecorella, Math of Idle Games I](https://gamedeveloper.com/design/the-math-of-idle-games-part-i), [III](https://gamedeveloper.com/design/the-math-of-idle-games-part-iii)

### Inferences
- The transition is a **purchase the player wants**, not a cutscene, and its price is what they spent the phase building.
- It is finite. "Late game is empty" is answered by an ending, not by more numbers.

### Gaps
- I found no Lantz statement explaining the phase design; the reading above comes from code.
- Cookie Clicker and Kittens Game were not individually researched.

## 4. What made Schedule I and other recent hits compelling? Hands-on versus management

### Takeaway
They put a small physical act at the centre and let you *earn the right to stop doing it*. Management is introduced as relief from work you personally know. This works until everything is delegated.

### Cited Findings

**Schedule I**
- [F] Hands-on: growing, cooking, mixing, selling in person, avoiding searches, roadblocks and curfew. Management: hire dealers, cooks, janitors and botanists; buy properties; run front businesses for laundering. — [Wikipedia](https://en.wikipedia.org/wiki/Schedule_I_(video_game))
- [F] Mixing stacks up to 8 effects, each adding a fixed multiplier to base price. — [PCGamesN](https://www.pcgamesn.com/schedule-1/mix-recipes), [DualShockers](https://www.dualshockers.com/schedule-1-how-to-get-all-effects/) [S]
- [O] PC Gamer: it "knows crafting sucks unless you turn everything into a fun minigame". (Article body not accessible.) — [PC Gamer](https://www.pcgamer.com/au/games/sim/schedule-1-is-great-because-it-knows-crafting-sucks-unless-you-turn-everything-into-a-fun-minigame/)
- Per-customer profile: preferred product and effects, quality standard, budget, orders per week, chance of calling police; relationship rises when quality meets expectation. Regions open by reducing cartel influence, not only by earning. — [community guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3454740900) (since removed by Steam, some figures disputed)
- [F] Cash cannot simply be banked: laundering fronts have daily limits ($2,000 to $8,000 per 24h, same guide), and there is a weekly deposit limit ([Fandom](https://schedule-1.fandom.com/wiki/Drugs) [S]).

**Dave the Diver**
- [F] Day: dive for ingredients. Night: choose the menu and serve. The sushi bar was planned as automated; the team changed it to manual play, at night only, because it felt loose. Successful nights add new acts. — [Game Developer](https://gamedeveloper.com/design/dave-the-diver) and later interviews [S]

**News Tower (1.0, November 2025)**
- [F] One paper a week. Telegrams bring stories; reporters have specialties; neighbourhoods want different topics; mob, mayor, military and socialites pay or punish according to coverage. Refusing the mob can bring damaged equipment, complying about $500. The starting loan carries flat 15% interest. — [AV Club](https://www.avclub.com/news-tower-game-review)
- [O] Reviewers praise "complex interlocking systems" that make weekly puzzles; another finds the constant deadlines a "permanent source of stress". — [OpenCritic](https://opencritic.com/game/16802/news-tower) and reviews [S]

**TCG Card Shop Simulator**
- [O] Pack opening "helps push" it "through its plateaus". — [GameSpew](https://www.gamespew.com/2026/09/tcg-card-shop-simulator-review/) [S]

**Tiny Bookshop (2025)**
- [F] Stock genres by location, then recommend a book matching a customer's described taste; no time pressure. [O] Praised as cosy, criticised as repetitive "very quickly". — [GameSpew](https://www.gamespew.com/2025/08/tiny-bookshop-review/) and reviews [S]

**Cultist Simulator**
- [F] Cards go into verbs (Work, Study, Dream, Explore) that start timers. Funds drain 1 per minute. Ignored cards transform: Restlessness into Dread, then Despair, which can end the run. A card can serve only one verb at a time. — [Unwinnable](https://unwinnable.com/?p=69480)

### Inferences
- **Anticipation** comes from a delayed, partly unknown reveal the player set up: a pack, a new mix, a customer's reaction, the week's paper, a boss blind shown in advance.
- For cards and tabs, the translatable hands-on act is **judgement under partial information** (naming a price, matching a request, composing a front page), not dexterity.
- **Non-money progression** appears as new verbs (Recettear levels), relationships that yield tools (Potionomics cards), territory (Schedule I regions) and capacity that must be allocated (Paperclips trust).

### Gaps
- No TVGS design interview found. Schedule I's individual minigames and the dealer percentage could not be confirmed.
- Drug Dealer Simulator, Supermarket Simulator and Lemonade Stand: not individually sourced.
- 2026 coverage is thin; list articles surfaced few fresh loops.

## 5. Where do players say each becomes boring or solved, and why?

### Takeaway
Three causes recur: hidden information becomes known, automation removes the act without adding a new decision, and growth adds volume instead of a new question.

### Cited Findings

| Game | Complaint | Cause |
|---|---|---|
| Schedule I | "Once you automate everything" it feels like there is nothing to do (Steam discussion [S], exact thread not pinned) | Delegation without a new role |
| Schedule I | The opposite too: automation "feels incomplete", players do "basic logistics" ([Steam](https://steamcommunity.com/app/3164500/discussions/0/599651305036763457)) | Growth multiplies chores |
| Moonlighter 2 | After learning prices, reactions matter less; "just standing around at the counter" ([GamingTrend](https://gamingtrend.com/reviews/moonlighter-2-review/)) | Prices are fixed facts, solved once |
| TCG Card Shop | Late game grindy, no new mechanics ([Gamepressure](https://gamepressure.com/games/tcg-card-shop-simulator/ze6aeb) [S]) | Scale only |
| Potionomics | Late brewing drags; days with little to do while waiting for rare traits ([Inverse](https://www.inverse.com/gaming/potionomics-review-best-sim-2022)) | Search cost, not choice |
| Luck be a Landlord | Only some builds reliable ([Steam](https://steamcommunity.com/app/1404850/discussions/0/3106892784332194492/)); "inflexible" (Push Square via [Wikipedia](https://en.wikipedia.org/wiki/Luck_Be_a_Landlord)) | Many dead options |
| News Tower | A losing spiral: layoffs lower quality, with no clear game over ([AV Club](https://www.avclub.com/news-tower-game-review)) | Slow death without an exit |
| Cultist Simulator | Intrigue, then a "masochistic grind"; timers feel like "stress and frustration" (user and critic reviews [S], e.g. [Backloggd](https://backloggd.com/reviews/everyone/eternity/recent/cultist-simulator?page=2); exact page not pinned) | Upkeep outlives discovery |

### Inferences: patterns worth carrying into the rethink
1. **Known, multiplying obligation**: dated, visible, about ×2–2.5 per step. A miss costs something specific, not the whole game. Transform it once outgrown.
2. **One clock, rival uses**: earning, improving and relating draw on the same scarce pool.
3. **Now versus later in every deal** (Recettear's cheap sale, Balatro's interest).
4. **Contextual value**: ask of each option "for which company state is this wrong?" If none, cut it.
5. **Growth buys problems**: offer two complications, not three gifts (PlateUp!).
6. **Phase change by sacrifice**: a new scale deletes old chores and brings a different bottleneck. This answers both small-scale tasks persisting late and an empty endgame.
7. **Power breeds its own threat**: probe trust and drift is the most on-theme mechanic found.
8. **Delegation promotes the player** to a new decision, never to spectator.
9. **Information perishes**: tastes and prices must move, or the shop is solved.

Avoid slot-machine presentation, artificial waiting and near-miss effects; the transferable value is drafting, deadlines and synergy.

### Gaps
- Boredom evidence is forum and critic opinion, not measured retention.
