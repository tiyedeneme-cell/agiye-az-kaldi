# Studio and company tycoons: core mechanics

Labels: **[Dev]** = developer or official page, **[Player]** = forum, guide or Steam review, **[Critic]** = press. *(snippet)* = seen only in a search result, page not opened. Unlabelled inferences appear only under "Inferences". Fandom wikis and GameFAQs refused access, so Game Dev Tycoon (GDT) constants come from snippets and community guides: use them as shape, not exact values.

## 1. What is the one hard decision in each game, and which rules make it hard?

### Takeaway
The best ones hide *why* something works, commit you before you know the result, and raise the bar as you succeed. The weak ones have many choices whose outcomes are the same.

### Cited Findings

**Game Dev Tycoon: "What do I make next, given my last hit?"**
- Pipeline: pick topic, genre, platform and size; then set three sliders in each of three stages. Effort yields Design and Technology points and bugs. Community slider targets differ sharply by genre, e.g. Action 70/20/10, 10/20/70, 10/70/20 and RPG 10/40/50, 50/40/10, 50/40/10. Action wants about 2 tech : 1 design, RPG the reverse [Player] — [strategygame.org](https://strategygame.org/game-dev-tycoon-guide-best-combos-research-order-and-late-game-money/)
- No single choice carries a game: great combo with wrong sliders gives about 6; right sliders with a mediocre combo also about 6; stuck at 7 usually means a stale engine or generalist staff [Player] — [strategygame.org](https://strategygame.org/game-dev-tycoon-guide-best-combos-research-order-and-late-game-money/)
- Reverse-engineered structure *(snippet)* [Player]: `score = (Design + Tech)/2 ÷ size multiplier × quality × topic/audience × platform/genre × bugs × trend`, then compared with a **target score**. Repeating the previous topic+genre costs 0.4 — [Review Algorithm 1.4.4](https://gamedevtycoon.fandom.com/wiki/Review_Algorithm/1.4.4). The snippets did not tie each term cleanly to one page.
- **You compete with yourself.** Old community rule: target is 20 until your first 9+ game, then your own best. Advice was to grow about 11% per release, and that growth above 20% "is harmful for the future". The developer says that text is outdated — [Greenheart forum](https://forum.greenheartgames.com/t/req-game-review-algorithm/9214)
- Current rule [Dev]: expectations still rise with your successes, but slowly. "if you don't improve your [tech] over multiple years then that same game will probably only reach a 7/8 instead of a 10." Custom consoles are the exception: judged against the current market — [Steam, Greenheart replies](https://steamcommunity.com/app/239820/discussions/0/1700542332337012067/)
- Pirate Mode *(snippet)*: inventing DRM cuts piracy, but fans dislike it and sales get harder — [Siliconera](https://www.siliconera.com/game-dev-tycoon-adds-pirate-mode-ninvento-swap/)

**Mad Games Tycoon 2 (MGT2): "Is this good enough for *this month*?"**
- Ratings are "largely based on how many stat points your game has" against an expected number that rises with difficulty and "increasing every month until around 2030" [Player] — [Steam](https://steamcommunity.com/app/1342330/discussions/0/681860701882520855/?l=latam)
- Four percentage sliders direct staff effort. The upper sliders shift with sub-genre (game length moved from 5 to 8 in one example). Topics, genres, platforms and features each have experience stars; under three stars lowers reviews, and difficulty sets the tolerance. One player's estimates: 1976 needs about 100 graphics, 100 sound and 200 gameplay, roughly doubling by 1977 [Player] — [Steam](https://steamcommunity.com/app/1342330/discussions/0/3833172420306649053)
- Racing and adventure need far more graphics and sound than puzzle, so genre is also a capacity decision [Player] — [same thread](https://steamcommunity.com/app/1342330/discussions/0/3833172420306649053)
- Fit is hidden until you build a Quality Assurance room and run a game report [Player] — [Steam](https://steamcommunity.com/app/1342330/discussions/0/681860701882520855/?l=latam). Repeating genres "bores" fans, halving sales [Player] — [Steam](https://steamcommunity.com/app/1342330/discussions/0/4204742074619842896/)

**Software Inc.: "When do I stop and ship?"**
- Design → Alpha → automatic Delay (shorter with skilled staff) → Beta. Staying in design too long *loses* progress. Beta removes bugs; you may release early, but bugs cut satisfaction, sales and contract pay. The page itself is marked outdated [Dev wiki] — [Quickstart](https://softwareinc.coredumping.com/wiki/index.php/Quickstart_Guide)
- Conflict: a 2019 developer announcement says the delay phase was removed *(snippet)* — [Steam news](https://store.steampowered.com/news/posts/?feed=steam_community_announcements&appids=362620&enddate=1561320640)
- Demand depends on rivals' features. Products with a similar mix compete directly, and sales drop sharply with three or more. Market recognition is earned **per category**, mainly through good sequels [Player] — [Steam](https://steamcommunity.com/app/362620/discussions/0/4140564026487510332/)

**Hollywood Animal: "Which film do I bet the studio on, and what dirt do I accept?"**
- A script combines location, genres, protagonist, antagonist, supporting cast, themes and finale. Every tag has a weight against every other tag and against six audience groups (sex × three ages). Tags also move commercial and artistic scores in opposite directions: a villain escaping punishment raises artistic and lowers commercial [Player; formula unknown] — [Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3463716555)
- Distribution rule of thumb [Player]: week-1 seats ≈ average(commercial, artistic) × 2,000 (6.0/4.0 → 10,000); week 2 slightly higher; weeks 3 and 4 halve each time. Research raises scripts from 6 to 10 elements — [Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3667047544)
- You must rent showings in rivals' cinemas without being told the optimum, so you overbook or underbook. Releasing two films at once burns cash [Critic] — [GameLuster](https://gameluster.com/hollywood-animal-early-access-review-animal-moviehouse/)
- Second economy of power: bribe the mayor, blackmail a writer, move a rival's release date. Stars can refuse roles, and unhappy staff sabotage films [Critic] — [Neon Lights](https://www.neonlightsmedia.com/blog/hollywood-animal-early-access-review-tycoon)

**The Movies: "Who do I cast without breaking them?"**
- Stars want salary, image, trailer and entourage. Overwork stresses them, underuse bores them; stress leads to drinking or overeating *(snippet)* — [Codex Gamicus](https://gamicus.fandom.com/wiki/The_Movies)
- Film rating depends on scenes, staff, buildings and research; coherence means "very little" *(snippet)* [Player] — [MobyGames](https://www.mobygames.com/game/20117/the-movies/)

**Game Dev Story (Kairosoft): "Where do I spend my one boost and few points?"**
- 32+ from critics means Hall of Fame, which unlocks sequels — [Wikipedia](https://en.wikipedia.org/wiki/Game_Dev_Story). Four critics score 0–10 each. Fixing a bug pays 1–3 research points; those buy boosts and staff levels. Genre/type levels grant extra direction points *(snippet)* — [Kairosoft wiki](https://kairosoft.fandom.com/wiki/Creating_games_(Game_Dev_Story))
- Ideal sliders per genre are never shown *(snippet)* [Player] — [Gaming Route](https://gamingroute.com/game-dev-story-direction-points/)

**City Game Studio**
- Maxing every gauge gives "aweful games" [Dev] — [Steam](https://steamcommunity.com/app/726840/discussions/0/2253434652376546585/)
- Success = engine quality, genre/platform, genre/theme and platform/audience fit, staff capacity and a randomized balance. Staff get bored of genres and quit on hard modes [Dev] — [GitHub #343](https://github.com/binogure-studio/city-game-studio-i18n/issues/343)

**Startup Company, Blockbuster Inc.**: no hard decision found; see section 2.

### Inferences
- Shared skeleton: **commit → hidden evaluation → partial explanation → harder benchmark**.
- GDT's review reveal likely works because the causes are unknown and the money is already spent (no developer source found).
- Two-axis outcomes (commercial/artistic, design/tech) prevent "bigger is better" only if different customers or goals want different axes.

### Gaps
- Exact GDT constants, Game Dev Story boost odds, Hollywood Animal weights and Software Inc. sales formula: unverified. Moviehouse was not covered.

## 2. Where do these games become boring or solved, and why?

### Takeaway
Five causes recur: a memorised recipe, no way to fail after the early struggle, rivals that do not bite, choices with identical effects, and late game that is only more clicks.

### Cited Findings
- **Recipe solved.** Players find the perfect slider ratio by trial or guide, write it down and repeat it for each genre — [City Game Studio #343](https://github.com/binogure-studio/city-game-studio-i18n/issues/343). Another: "Rinse and repeat, unlock more features you wont interact with because it doesnt matter" [Player] — [Steam](https://steamcommunity.com/app/726840/negativereviews/?p=1&browsefilter=mostrecent)
- **Spam beats craft (MGT2).** On Legendary, players ship B-games monthly or every 2–3 weeks, rotating genres to dodge boredom ("skill skill puzzle"). One claims $100m by 1985 and says it makes the game "actually pretty boring" — [Steam](https://steamcommunity.com/app/1342330/discussions/0/4204742074619842896/)
- **No risk left (MGT2).** "the game ends, challenge-wise, the moment you're done with the initial struggle"; it is over when "to big to fall" and "to rich to go bankrupt" — [Steam](https://steamcommunity.com/app/1342330/discussions/0/5167301764834265640)
- **Side economy dominates (Software Inc.).** "too easy even on impossible"; "around four strategies that make it rather easy to get rich", including stocks, contract spam and design deals. One player had 70m by 1983 before releasing any product. Rivals "feel more like a milestone". Players ask for antitrust splits, monopoly backlash and lawsuits — [Steam](https://steamcommunity.com/app/362620/discussions/0/4041483020944489845)
- **Fake variety (Startup Company).** "This game has very few decisions"; "Deciding which features to build barely matters"; businesses "are literally the same" — [Steam](https://steamcommunity.com/app/606800/negativereviews/?l=english&browsefilter=trendsixmonths&p=1). On late-game grind the developer replied "I 100% agree with you" and offered a 400-seat building, milestones and tougher competition — [Steam](https://steamcommunity.com/app/606800/discussions/0/1796278072841553872/)
- **No consequences (Blockbuster Inc.).** "Because nothing matters, you are never punished and never rewarded" (from a hesitant *positive* review) — [Steam](https://steamcommunity.com/app/1793090/reviews/?browsefilter=toprated&snr=1_5_100010_)
- **Hits too easy (Game Dev Story).** Pocket Gamer felt it slowed near the end because hits became easy to churn out — [Wikipedia](https://en.wikipedia.org/wiki/Game_Dev_Story)
- **Too opaque or punishing (Hollywood Animal).** The game only occasionally explains why a script worked, leaving players to guess — [GameLuster](https://gameluster.com/hollywood-animal-early-access-review-animal-moviehouse/). Unskippable raids and repeated story events become tedious; one balance patch left a single reliable way to avoid bankruptcy — [Neon Lights](https://www.neonlightsmedia.com/blog/hollywood-animal-early-access-review-tycoon)
- **Late-game snarl (The Movies).** After about 30 game years the thrill wanes and keeping stars working feels impossible *(snippet)* [Critic] — [Trusted Reviews](https://www.trustedreviews.com/reviews/the-movies)

### Inferences
- A bigger office alone is not a late game: it adds capacity, not a decision.
- Any income without an upkeep of attention (stocks, contracts, spam releases) becomes the dominant strategy unless it saturates.

### Gaps
- These are selected complaints, not a representative sample; several games are rated well overall.

## 3. Which games resist the problem, and by what rule?

### Takeaway
None fully escapes. Each has one rule that delays it.

### Cited Findings
| Rule | Source game | Known limit |
|---|---|---|
| Bar rises with your *own* success | GDT ([Dev](https://steamcommunity.com/app/239820/discussions/0/1700542332337012067/)) | Too strong a version punished good play and was cut back before the Steam release |
| Bar rises with the *calendar* | MGT2 ([Player](https://steamcommunity.com/app/1342330/discussions/0/681860701882520855/?l=latam)) | Stops around 2030; cheap spam bypasses it |
| Repetition fatigue | MGT2 ([Player](https://steamcommunity.com/app/1342330/discussions/0/4204742074619842896/)) | Solved by a fixed rotation |
| Randomised ideal values per run, with post-mortem hints | City Game Studio ([Dev](https://github.com/binogure-studio/city-game-studio-i18n/issues/343)) | Must stay "within reasonable limits" (a player's view) |
| Crowding: similar products split demand | Software Inc. ([Player](https://steamcommunity.com/app/362620/discussions/0/4140564026487510332/)) | Stocks and contracts sidestep it |
| People who refuse, resent and sabotage; moral debts | Hollywood Animal ([Critic](https://www.neonlightsmedia.com/blog/hollywood-animal-early-access-review-tycoon)) | Upkeep clicking and event repetition |

- GDT adds late-game capability: an R&D lab ($5M, at about $20M cash), a hardware lab, AAA, MMOs and own consoles. One guide calls MMO plus expansions the best path and consoles the weakest — [strategygame.org](https://strategygame.org/game-dev-tycoon-guide-best-combos-research-order-and-late-game-money/)

**Non-money progression**
- Shown as experience stars (MGT2), market recognition per category (Software Inc.), Hall of Fame and sequel rights (Game Dev Story), owned cinemas and influence points used in votes ([Hollywood Animal guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3667047544)).

### Inferences (for the design rethink)
- The strongest combination is *calendar bar + crowding + per-run hidden preferences + partial post-mortem*. Each closes another's loophole.
- Good non-money progress **changes permissions** (what you may attempt, who works with you), not only multipliers. Hall of Fame → sequel rights is the cleanest example.
- After a success, the next decision should be harder but not worse: raise expectations slowly and visibly. GDT's 1.3 → 1.4 change is the warning.
- Hide the *answer*, not the *question*. Hollywood Animal is criticised for lacking data; MGT2 sells the explanation as a QA report. Paying time for information is itself a decision.

## 4. What did developers say about intentions?

### Takeaway
Direct design statements are scarce. The useful ones concern not punishing success, and the limits of recipes.

### Cited Findings
- Greenheart: the algorithm changed "to address the complaint that doing too well was punished" — [Steam](https://steamcommunity.com/app/239820/discussions/0/1700542332337012067/). "The idea that creating a great scoring game will make future games more difficult is still true however." — [forum](https://forum.greenheartgames.com/t/req-game-review-algorithm/9214)
- Greenheart says it values "the player's time and intelligence" and rejects games that are thinly disguised slot machines — [Greenheart](https://www.greenheartgames.com/?p=7485)
- Binogure's evolution: complaint in 2019 → randomised sliders in February 2020 (v0.29.0) → by May 2021 a perfect formula alone was no longer enough — [GitHub #343](https://github.com/binogure-studio/city-game-studio-i18n/issues/343). The complainant's deeper idea, tying genre knowledge to *hired people*, was not confirmed as shipped.

### Gaps
- No GDC talk or full postmortem found for these titles; no Eggcode or Weappy statement on decision design.

## 5. What do existing AI-company games do, and how were they received?

### Takeaway
A crowded, very recent niche (late 2026, small review samples). The complaints largely match this project's: one dominant strategy, no mid or late game, a tech tree that does not change the models.

### Cited Findings
- **AI Lab Tycoon**: talent vs compute, funding now vs later, four office tiers, race to superintelligence. 5% positive of 20 — [store](https://store.steampowered.com/app/5015590/AI_Lab_Tycoon/). "there is no mid game or end game"; "My lab have 3 people, but can create best model"; "just a more complexe idler"; a second run is "exactly the same" — [reviews](https://steamcommunity.com/app/5015590/reviews/?browsefilter=toprated)
- **LLM Tycoon**: sliders for honesty, safety, tone and depth. Cautious models bore reviewers; extreme ones cause strange incidents. Also country regulation and rival CEOs — [store](https://store.steampowered.com/app/4861430/LLM_Tycoon/). 57% positive of 21 *(snippet)*. Complaints: early releases earn huge profit before rivals ship, making about 80% of mechanics unnecessary (one reviewer); tech tree barely affects models (another); unclear goals, weak tutorial. Praised: CEO rivalry — [reviews](https://steamcommunity.com/app/4861430/reviews/?browsefilter=toprated)
- **AI Mogul**: sourcing GPUs and power, selling models. 88% positive of 36 *(snippet)* — [store](https://store.steampowered.com/app/5584050/AI_Mogul/). Praised for depth; but "all the LLMS are identical" and "boring after 1 playthrough" — [reviews](https://steamcommunity.com/app/5584050/reviews/?browsefilter=toprated)
- **AI Startup Simulator**: nine of ten visible reviews positive. "There's always another research unlock, another model to optimize"; hard without AI knowledge — [reviews](https://steamcommunity.com/app/5178270/reviews/?browsefilter=toprated)
- **Model Mogul** (unreleased, developer claims only): products and training share the same compute, so serving users slows the next model. Funding rounds cost equity, and below 20% investors can take over. Nine rivals react when you lead. Six endings, including safe AGI, unguarded AGI, a rival first, and takeover. The developer admits the late game is thin — [store](https://store.steampowered.com/app/5623580/)

### Inferences
- Two transferable tensions: **serve or train** on one finite compute pool, and **model personality** with no best setting (safe is dull, bold causes scandal).
- The unfilled gap is models that differ in *kind*. Players ask for architecture and post-training choices, not larger numbers.

### Gaps
- Review samples of 10–36, some reviewers with under an hour played. None of these games was played for this note.
