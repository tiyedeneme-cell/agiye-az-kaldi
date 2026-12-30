# Market, competition and logistics games, plus the theory of why tycoons go flat

Tags: **[R]** = rule or documented mechanic. **[D]** = designer's own statement. **[P]** = player or critic opinion. Everything under "Inferences" is mine.

## 1. How does Offworld Trading Company (OTC) make money itself strategic?

### Takeaway
There is one currency but four uses that conflict: grow, clear debt, sabotage, buy shares. Debt is an open credit line that turns lethal past a threshold. Shares are both hit points and the victory track. Every one of these rules was added to kill a specific degenerate strategy.

### Cited Findings
**Prices and claims**
- [R] Each unit bought or sold moves the price by a small fixed amount. Claims (building plots) come from HQ upgrades or, for cash, from the black market — [search digest of OTC wiki/forum guides](https://offworldtradingcompany.gamepedia.com/Claim) (page itself blocked; treat as secondary).
- [P] Claims never cover every resource: "you'll inevitably have to skip some resources and rely on your opponents for certain essentials." You read what rivals overproduce and do the opposite — [PC Gamer](https://www.pcgamer.com/offworld-trading-company-review).
- [D] You choose your HQ type **after** seeing the map and rivals' picks. If three rivals go Scientific, going Robotic to sell Power pays because its price spikes early — [Designer Notes #16](https://www.designer-notes.com/otc-designer-notes-16-hq-types/).

**Debt: three iterations** — [D] all from [Designer Notes #5](https://designer-notes.com/otc-designer-notes-5-debt)
1. Shortages of power or life support permanently cut the share price. People played timidly.
2. Missing essentials are bought automatically on an unlimited credit line. Debt lowers share price but can be repaid. Players then found "debt diving": ignore debt, hoard cash, buy everyone out. $300K cash with $200K debt beats $100K cash with none, although net worth is equal.
3. Fix: a **bond rating** from the debt/asset ratio, recalculated daily. AAA to A pay 2–6% interest; D pays **30%**, so debt can outrun repayment. D also locks you out of the black market, including its defence item.

**Black market** — [D] [Designer Notes #13](https://www.designer-notes.com/otc-designer-notes-13-black-market-part-i)
- Each sabotage item's price originally doubled whenever *any* player bought it, so an attack race prices itself out. Later the rise was softened, scaled by player count, and made slightly steeper for the buyer.
- The attacker stays hidden, but everyone sees the price move, so a price tick is a warning.

**Stock and buyout** — [D] [Designer Notes #17](https://www.designer-notes.com/?p=1149); share count from [forum analysis](https://www.stardock.com/games/article/474117/a-look-at-debt-share-prices-and-bond-ratings)
- First version: buy all remaining shares at once at double price. This made players hoard cash for one final purchase, and the winner inherited buildings and snowballed.
- Final version: there are 10 shares. Buy a rival's shares one at a time until five remain; the last five must go together, plus 20% for each share a third party owns. A player whose rivals own six or more is out immediately.
- The loser becomes an AI-run **subsidiary** that pays profits to its shareholders. You gain dividends, not more buildings to manage.
- Result: early share rush beats booming, defending your fifth share beats the rush, booming beats defending.

### Inferences
- Money becomes a decision when holding it has an opportunity cost and a deadline set by someone else. Without rivals who can act on your weakness, there is no such clock.
- Best small import: a visible credit letter whose worst grade **removes an option**, not only raises a number.

### Gaps
- Exact price step per trade, rating thresholds and the final share formula were not confirmed.
- Johnson's GDC talk itself was not reviewed.

## 2. How do board games create painful choices with few numbers, and how does obsolescence work?

### Takeaway
They make time (actions, turns) scarcer than money, charge for loans in future income, make the leader act in the worse position, and let *progress by anyone* destroy assets.

### Cited Findings
**18xx (1830): obsolescence as the engine** — [R] [1830 rulebook](https://rulespal.com/1830/rulebook)

| First purchase of | Price | Destroys | Train limit |
|---|---|---|---|
| 2-train | $80 | – | 4 |
| 3-train | $180 | – | 4 |
| 4-train | $300 | all 2-trains | 3 |
| 5-train | $450 | closes private companies | 2 |
| 6-train | $630 | all 3-trains | 2 |
| Diesel | $1,100 | all 4-trains | 2 |

- Quantities are limited (6, 5, 4, 3, 2). **Any** player's purchase triggers the change at once, for everyone. Excess trains are discarded with no compensation.
- A railroad with a route and no train **must** buy one. If it is short, its president pays personally, then must sell his own shares. If that still fails, he is bankrupt and the game ends.
- Paying dividends moves the share price right; withholding cash (to save for the next train) moves it left. Each share sold drops it one step. So every round asks: enrich yourself now, or fund replacement.
- [P] In 1830-style games it is often said that the whole game is finding a way to afford your "permanent" train — [Grand Trunk Games](https://medium.com/grandtrunkgames/messing-around-with-graphic-design-pt-3-trains-eb1b0fcdb675) (read via search extract).

**Brass: Birmingham** — [R] [rules summary](https://lehi-innovation.github.io/boardgame-rules/rules/brass-birmingham/)
- Two actions per round; each costs a card. Whoever spent **least** this round goes first next round.
- A loan gives £30 and drops income three levels. It is never repaid. Negative income you cannot pay forces you to scrap your own buildings at half cost.
- Buildings pay nothing until they "flip": goods must be sold (often using beer); mines and ironworks flip when their cubes are consumed, **including by rivals**.
- Coal and iron prices are a ladder of cubes (£1 up to £7–8, £1 up to £5–6): each purchase makes the next dearer.
- At the end of the Canal era all canals and **all level 1 industries** leave the board. Level 2+ stays and scores again. "Develop" spends an action and iron to skip the weak tiles.
- [P] The real limit is "not money or cards but having enough time to hatch all our plans" — [Erik Twice](https://eriktwice.com/en/2020/11/06/brass-birmingham-beginner-mistakes/).

**Food Chain Magnate** — [R] [rules summary](https://lehi-innovation.github.io/boardgame-rules/rules/food-chain-magnate/)
- Each turn everyone secretly builds an org chart. A manager has few slots; staff who do not fit sit "on the beach" but still cost $5 if salaried. Open slots buy earlier turn order.
- Demand exists only through marketing, and marketing feeds **everyone**. A house buys from the chain with the lowest *price + distance* that can fill its whole order. One dollar can take the entire sale, and unsold food is thrown away.
- 18 milestones go to whoever does a thing first (ties in the same turn share), then close. Many are double-edged: first billboard makes campaigns eternal and marketeers salary-free, but those cards are locked up for good; first to lower prices means −$1 **forever, irreversibly** — [milestones](https://ultraboardgames.com/food-chain-magnate/milestones.php).
- [P] On chasing one: "we give up other advantages… We can't have it all" — [Erik Twice](https://eriktwice.com/en/2021/06/18/food-chain-magnate-understanding-milestones/). Critics call it highly unforgiving — [Zatu](https://zatu.com/blogs/reviews/food-chain-magnate-review) (search extract).

**Power Grid** — [R] [2F/Rio Grande rulebook](https://cdn.shopify.com/s/files/1/2546/6116/files/rules-power-grid.pdf)
- Most cities = first in order, which is **bad**: the leader opens auctions, then buys fuel last (dearest) and builds last.
- Fuel sits on a price ladder and refills by a fixed amount per round, from the expensive end. Popular fuel therefore stays expensive.
- Maximum three plants (4 with two players): each new one displaces an old one. Plants whose number is at or below any player's city count leave the *market*. You are paid only for cities you can actually power, and the final winner is whoever powers most.

**Acquire** — [R] [rules](https://lehi-innovation.github.io/boardgame-rules/rules/acquire/), [bonuses](https://en.wikipedia.org/wiki/Acquire)
- Buy at most three shares a turn; you normally **cannot sell** except at a merger or the end. Cash is trapped, so you need your *smaller* chain to be swallowed.
- At a merger the top two holders get bonuses, then each holder chooses per share: sell, trade 2:1 into the survivor, or keep. Chains of 11+ tiles are safe.

**Container** — [R] [review with rules](https://opinionatedgamers.com/2026/11/02/dale-yu-review-of-container/)
- You can never buy your own goods; players set all prices. A delivered cargo is auctioned blind, and the bank **matches** the winning bid. Alternatively the seller pays that price and keeps the cargo.
- Loan: $10 now, $1 every turn, maximum two; missed interest means a container is seized. [P] Earlier editions could collapse economically; the rework is "not fragile on the whole."

**M.U.L.E.** — [R] [Wikipedia](https://en.wikipedia.org/wiki/M.U.L.E.)
- Food shortage shortens your turn, energy shortage idles plots, smithore shortage raises machine prices. Good random events almost never go to the leader and bad ones never to last place; ties go to the trailing player.
- [D] Land was once auctioned, but the richest got all the land and grew richer, so everyone now gets a free plot each turn.

### Inferences
- Obsolescence works in 18xx because of five joint properties: the schedule is **known**, the trigger is **someone's choice** (including yours, as a weapon), the loss is **total**, replacement is **mandatory**, and saving for it **costs status now**. Random or gradual decay has none of these.
- AI-startup reading: a new model generation (yours or a rival's) wipes the revenue of models two generations back; compute hardware "rusts" the same way; you must own one current model or personally cover the gap.
- Slots do the work numbers cannot: three plants, a few staff slots, two actions. With 3 products and 6 models already "winning", a hard slot cap with forced replacement matters more than price tuning.

### Gaps
- Acquire's price table and first-edition Container's scoring rules were not verified.

## 3. Where do the video games become boring or solved, and why?

### Takeaway
Complaints converge: running costs do not scale, a found solution works forever, rivals do not touch you, and nothing new is worth buying.

### Cited Findings
- **Transport Fever 2** [P]: pay is roughly quantity × distance and "this system doesn't change at all as we progress through the centuries"; there are no AI rivals — [Gamepressure](https://www.gamepressure.com/editorials/reviews/transport-fever-2-review-good-sim-poor-tycoon/z520c). Players blame very low running costs, cheap loans, no ageing penalty, and one "golden route" after which it is "paint by number as the cash rolls in" — [Steam](https://steamcommunity.com/app/1066780/discussions/0/1740010344366988160).
- **OpenTTD** [R]: each stop has a service rating built from pickup interval (up to 51%), vehicle speed, waiting cargo and vehicle age. Below 60% transported, an industry's production change is a decrease 67% of the time; above it, an increase 67% of the time — [OpenTTD manual](https://wiki.openttd.org/en/Manual/Game%20Mechanics/). Pay falls with transit time — [cargo income](https://wiki.openttd.org/en/Manual/Game%20Mechanics/Cargo%20income).
- **Big Ambitions**: energy, hunger and happiness limit the player personally; staff need training and quit when unhappy — [guide digest](https://grindnstrat.com/big-ambitions-1-0-beginner-guide/) (search extract). [P] Later it "becomes boring really fast" for lack of anything to buy; "everything becomes incredibly cheap once you are rich." [D] A developer (2023): "the late game has not been developed much yet" — [Steam](https://steamcommunity.com/app/1331550/discussions/0/3790380616228444341). Factories came later; effect unverified.
- **Capitalism / Capitalism Lab** [R]: products compete on an overall rating (manual headings list price, quality and brand); brand = awareness + loyalty, and a separate brand per product protects against spillover but must be advertised separately — [official branding page](https://www.capitalismlab.com/?p=4374). In the original, R&D projects run from 6 months to 10 years, longer ones gaining more — [Wikipedia](https://en.wikipedia.org/wiki/Capitalism_(video_game)). Issuing many shares invites takeover; price wars can drive out rivals — [education guide](https://www.capitalismlab.com/cap_lab_files/education/Capitalism_Lab_Educational_Use_Guide.pdf).
- **Railroad Tycoon** [R]: margin buying, short selling and hostile takeovers exist alongside the railway — [GameSpot, RT3](https://gamespot.com/reviews/railroad-tycoon-3-review/1900-6077980/). [P] The RT3 board was "always happy even on high difficulty," so the pressure was hollow — [Automation forum](https://discourse.automationgame.com/t/common-problem-of-nearly-all-business-tycoon-games/2919).
- **Anno 1800** [P]: every building needs matching workers, which keeps population growth interesting, but GameStar had so much money late that pirates were no threat — [GameStar](https://www.gamestar.de/artikel/test-update-anno-1800,3346437,fazit.html).
- **Mad Games Tycoon** (closest cousin: make product, sell, repeat) [P]: "once you break the barrier - it's a constant snowball to victory." Re-using one engine keeps working, there is no fight for market share, and nothing forces updates. The developer agreed the balance "is not good" — [Steam](https://steamcommunity.com/app/341000/discussions/0/530645446308969556).

### Inferences
- These games fail at the same moment: when the *first* solved product or route becomes a permanent annuity. 1830, Brass and Power Grid all forbid the permanent annuity.
- Costs are absolute while income scales, so rent that hurt in year one becomes noise.

### Gaps
- I found no good source on Capitalism Lab late-game boredom, or on Factorio's bottleneck design as an explicit designer goal. Railway Empire was not researched. Anno's influence system is unverified.

## 4. What do designers say about dominant strategies, weightless choices and empty endgames, and which fixes worked?

### Takeaway
A choice has weight when it is situational, persistent, and closes something off. Fixes that demonstrably worked scale costs with size, charge for repetition, and **end the solved phase** instead of padding it.

### Cited Findings
- [D] Sid Meier: interesting decisions involve tradeoffs, are situational, express play style and are persistent, with enough information to judge. Test: if a player always picks the first of three options, "it's probably not an interesting choice," nor is a random pick. — [Game Developer](https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions).
- [D] Soren Johnson: "Given the opportunity, players will optimize the fun out of a game." A "single, dominant strategy actually takes away choice" — [Water Finds a Crack](https://www.designer-notes.com/game-developer-column-17-water-finds-a-crack/).
- [D] **Fix that worked, scaling upkeep:** many tiny cities always won in Civ because bonuses were per city. Civ 4 made per-city maintenance rise with the *total* number of cities, "killing ICS at long last" (same column).
- [D] **Fix, end when decided:** Old World ends early if your score doubles the nearest rival's, avoiding wins where "the player still needs to push End Turn fifty more times." The main goal is ten *ambitions* adapted to how your game went, rising in tier, while rivals' points act as a timer — [Designer Notes #11](https://www.designer-notes.com/?p=1748). [P] Players still see some snowballing there — [CivFanatics](https://forums.civfanatics.com/threads/old-world-designer-notes-11-soren-johnson-on-the-game-end.673707/page-2).
- [D/essay] Management games go flat because "the solution found once always works, it becomes routine," and buildings barely affect one another. Advice: cut mechanics that create no situations and let changes cascade — [Game Developer](https://www.gamedeveloper.com/design/what-should-we-do-with-mediocre-gameplay-depth-in-management-games-).
- [D/essay] Snowballing can usefully end a game fast; otherwise raise difficulty with player power — [Second Looks at Snowballing](https://gamedeveloper.com/design/second-looks-at-snowballing).
- [P] A modder's target: "Earn a lot, spend a lot meaningfully" — [CivFanatics](https://forums.civfanatics.com/threads/discussion-the-too-much-money-problem-aka-late-game-boredom.681391). One proposed sink: research that gets exponentially dearer the further ahead you want to be — [Automation forum](https://discourse.automationgame.com/t/common-problem-of-nearly-all-business-tycoon-games/2919).

### Inferences: shortlist for a small card-and-tab tycoon
1. **Generations that rust.** Known order, triggered by you or a rival, killing old revenue outright (18xx).
2. **Few slots.** New product or model displaces an old one (Power Grid, FCM).
3. **Leader's tax through position, not a fee.** The top firm buys compute last and dearest, is first to be regulated or poached (Power Grid, M.U.L.E.).
4. **Loans and investors that cost future options:** permanent income drop, lost shares, a seat that can remove you (Brass, OTC, 1830).
5. **Demand that rivals can take whole.** Lowest price + poorest fit loses the entire customer segment, not 3% (FCM).
6. **Firsts that close.** One-time milestones with a permanent advantage *and* a permanent handcuff (FCM).
7. **Prices moved by use.** Each GPU, researcher or ad bought raises the next one's price; slow fixed refill (Brass, Power Grid).
8. **End or transform the solved phase.** Early win declaration, or a new act with other rules.
- Money sinks alone are the weakest fix: they delay the surplus but leave the dominant option dominant.
- Mobile risk: 18xx and FCM punish mistakes brutally. Show the schedule early, keep consequences on the card, and make failing runs end quickly.

### Gaps
- GMTK's feedback-loop video could only be reached through transcript extracts, so nothing is quoted from it.
- "Worked" rests on designers' own accounts; I found no controlled player data.
