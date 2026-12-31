---
date: 2026-12-31T22:00:00+02:00
published: true
author: Richard
category: IoT & Hardware
tags:
  - Battery
  - Mobile
  - Charging
  - Hardware
  - Nokia
series: ''
series_part: null
key_points:
  - Battery energy divided by charger watts gives only about 40% of the real charging time on modern phones, because the phone cuts its power as the battery fills.
  - Multiplying that sum by 2 up to 33 W, and by 2.5 above it, landed within about 12% on average across 56 phones tested by one lab, and within 8% on 10 phones from a second lab.
  - Turning the phone off barely changes charging time in the small tests found. Turning the screen off matters far more.
  - The Nokia 3310's standard battery was nickel-metal hydride, not Li-Ion. Today's phone batteries are rated for 800 to 2,000 cycles, against hundreds before, but old batteries still swell and release gas when damaged.
title: "How Long Will Your Phone Take to Charge? What the Spec Sheet Leaves Out"
image: /assets/images/posts/covers/phone_charging_time_cover.jpg
image_alt: "Three phone outlines with battery fills rising from low on the left, labelled 2000, to full on the right, labelled 2025, under the headline 'How long to charge?'"
layout: post
content_type: analysis
ai_assistance:
  - drafting
  - research
  - images
  - code
card_items: []
description: Battery size and charger watts predict only 40% of a modern phone's charging time. One correction gets within about 12%. Tested from a Nokia 3310 to a Galaxy S25 Ultra.
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] Can we estimate how long it will take a phone to charge from the specs alone, does it make a difference if it is the older generation phone, nokias vs the newer smart phones. Is there any significant difference to be mentioned for the reader? Do we have to make the simplifying assumptions that the phones are off? Do the current phones have more charge and discharge cycles? Is that a good or bad thing? What about the downsides that existed ld batteries used to swell when left alone on a drawer after a while, degrade and release gas if punctured, do new phones have that problem? Have the battery technologies changed, the Li-Ion in a nokia 3310 and S25 ultra are they similar or fundamentally different?
-->

A phone's spec sheet cannot predict its charging time directly. Divide the battery's energy by the charger's watts and a modern phone takes about two and a half times longer than the answer. Multiply that answer by 2 (or by 2.5 for chargers above 33 W) and the guess lands within about 12% on average. This post checks that against stopwatch times, from a 2000 Nokia 3310 to a 2025 Galaxy S25 Ultra. It then covers the questions that follow: whether the phone has to be off, how many charge cycles batteries get now, whether old ones still swell, and whether the battery in a 3310 is the same kind as the one in an S25 Ultra.

Figures marked "calculated" were worked out for this post. Sources were opened on 30 December 2026.

![Three phone outlines with battery fills rising from low on the left, labelled 2000, to full on the right, labelled 2025, under the headline 'How long to charge?'](/assets/images/posts/covers/phone_charging_time_cover.jpg "How long to charge?")

## What the spec sheet tells you

A battery's mAh rating is not its energy, because it ignores voltage. Energy in watt-hours is mAh times volts divided by 1,000.

- Nokia 3310: 900 mAh ([Nokia manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=49)) at 3.6 V is 3.24 Wh (calculated; 3.6 V assumes three 1.2 V cells).
- Galaxy S25 Ultra: 4,855 mAh rated at 3.88 V is 18.84 Wh ([iFixit replacement battery listing](https://www.ifixit.com/products/samsung-galaxy-s25-ultra-battery)). The advertised 5,000 mAh is the typical figure, not the rated one.

So the S25 Ultra stores 5.8 times the energy of the 3310 (calculated).

Who sets the charging speed has changed too. Old Nokia chargers supplied a near-constant current, so the charger set the pace ([Nokia charging specification, 2006](http://www.herjulf.se/solar/charge-station/Nokia_2-mm_DC_Charging_Interface_Specification_v1_2_en.pdf)). A new phone asks for the power it wants and then keeps lowering the request, so the phone sets the pace. The watts printed on the box are a peak, not an average.

That gives two simple sums. For old Nokias, hours equal battery mAh divided by charger mA. For new phones, minutes equal Wh divided by charger watts, times 60.

## Old Nokias: the sum is too fast, but predictable

| Phone and charger | Sum (calculated) | Stated or measured time | Sum is too low by |
|---|---|---|---|
| 3310, 900 mAh NiMH, ACP-7 (370 mA) | 2.4 h | 4 h | 39% |
| 3310, ACP-8 (620 mA) | 1.5 h | about 2 h | 27% |
| 1100, 850 mAh Li-Ion, ACP-7 | 2.3 h | 3 h | 23% |
| 1100, ACP-8 | 1.4 h | 2 h | 31% |
| 1100, ACP-12 (800 mA) | 1.1 h | 1.5 h | 29% |
| 8110 4G (2018), 1,500 mAh Li-Ion, 550 mA | 2.7 h | 3 h 10 min, measured | 14% |

Only the 8110 4G time comes from a lab test ([GSMArena](https://www.gsmarena.com/nokia_8110_4g-review-1799p3.php)). The rest are the maker's or a reviewer's stated times: the 3310 on ACP-7 from [Mobile-Review](https://www.mobile-review.com/phonemodels/nokia/nokia-3310-en.shtml) (Nokia's own manual says [up to 6 h](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=12)), the 3310 on ACP-8 from the [Nokia manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=49), and the 1100 times from its [manual](https://www.manualslib.com/manual/111915/Nokia-1100.html?page=32). Charger currents come from a Nokia service manual for the [ACP-7](https://www.manualslib.com/manual/925012/Nokia-Nsm-3.html?page=332) and [ACP-8](https://www.manualslib.com/manual/925012/Nokia-Nsm-3.html?page=333), and from a sales listing's [label](https://www.ebay.com/itm/392005642143) for the ACP-12. Some ACP-8 labels say 500 mA, which would make the 3310 sum 1.8 h. The 1100's 850 mAh comes from a [Nokia manual for the same BL-5C battery](https://www.manualslib.com/manual/299856/Nokia-3100.html?page=69).

One conflict is unresolved: [Notebookcheck](https://www.notebookcheck.net/Nokia-8110-4G-Cell-Phone-Review.317788.0.html) reports about 100 minutes for the 8110 4G. That would need an average of 900 mA (calculated), yet GSMArena never saw more than about 520 mA.

Multiplying the old-Nokia sum by 1.4 brings the average miss to 11% across these rows plus the 3310's Li-Ion option with both chargers (calculated). With a few stated times and one lab test, that is a rough fit, not a rule.

## New phones: the sum is far too fast

| Phone | Battery, charger | Simple sum | With correction | Measured 0 to 100% | Sum too low by | Corrected off by |
|---|---|---|---|---|---|---|
| Galaxy S25 Ultra | 5,000 mAh, 45 W | 26 min | 64 min | 59 min | 56% | 9% high |
| Galaxy S24 Ultra | 5,000 mAh, 45 W | 26 min | 64 min | 65 min | 61% | 1% low |
| Pixel 9 Pro XL | 5,060 mAh, 45 W | 26 min | 65 min | 78 min | 67% | 17% low |
| iPhone 17 Pro Max | 4,832 mAh, 42 W | 27 min | 66 min | 72 min | 63% | 8% low |
| OnePlus 13 | 6,000 mAh, 100 W | 14 min | 35 min | 35 min | 60% | 1% low |
| Huawei Pura 70 Ultra | 5,200 mAh, 100 W | 12 min | 30 min | 48 min | 75% | 37% low |
| Galaxy A16 4G | 5,000 mAh, 25 W | 46 min | 92 min | 79 min | 42% | 17% high |
| Redmi 12 | 5,000 mAh, 18 W | 64 min | 128 min | 127 min | 49% | 1% high |

Measured times are from GSMArena's lab, in its reviews of the [S25 Ultra](https://m.gsmarena.com/samsung_galaxy_s25_ultra-review-2793p3.php), [vivo X200 Pro](https://m.gsmarena.com/vivo_x200_pro-review-2759p3.php), [vivo X300 Pro](https://www.gsmarena.com/vivo_x300_pro-review-2896p3.php) and [Galaxy A16 5G](https://m.gsmarena.com/samsung_galaxy_a16_5g-review-2758p3.php). The sum is mAh times 3.85 V divided by 1,000, divided by watts, times 60, with 3.85 V used as one average for every phone. The reviews do not say whether the phones were on.

![Horizontal bars comparing, for eight phones, the simple sum, the corrected estimate and the lab-measured charging time in minutes. The corrected estimate sits close to the measured time for most phones, with the Huawei Pura 70 Ultra the furthest off.](/assets/images/posts/phone-charging-time-from-specs/estimate-vs-measured.png "Simple sum, corrected estimate and measured charging time for eight phones")

## How good is the correction?

The rule: up to 33 W, multiply the sum by 2. Above 33 W, multiply it by 2.5. As a shortcut, minutes are about 0.46 times mAh divided by watts up to 33 W, or 0.58 times mAh divided by watts above it.

| Test (all calculated) | Phones | Average miss, simple sum | Average miss, corrected |
|---|---|---|---|
| GSMArena phones, used to find the rule | 56 | 59% | 12% |
| [PhoneArena](https://www.phonearena.com/news/Phones-fast-charging-speeds-comparison_id125026) phones, a second lab (1 to 100%) | 10 | 61% | 8% |
| The five PhoneArena models not in the first group | 5 | 58% | 7% |

47 of the 56 GSMArena phones land within 20%. The Huawei row above shows the rule's limits: it was 37% off, the worst miss among the phones tabled here. Labs also disagree with each other. Eleven phones timed by both GSMArena and PhoneArena differed by 9% on average (using [more PhoneArena times](https://phonearena.com/news/iphone-16-battery-and-charging_id159630) for the second source), so no rule can do much better than about 10%.

The same phone can also get three different answers. For the Galaxy S25 Ultra on wired charging, 0 to 100% took 59 minutes at [GSMArena](https://m.gsmarena.com/samsung_galaxy_s25_ultra-review-2793p3.php) with Samsung's 45 W charger, 69 minutes at [PhoneArena](https://www.phonearena.com/news/galaxy-s25-battery-and-charging_id163798), and 82 minutes at [ChargerLAB](https://www.chargerlab.com/45w-5000mah-charging-review-of-samsung-galaxy-s25-ultra) with a 65 W three-port charger at 25°C. "Full" is fuzzy as well: ChargerLAB saw an [iPhone 16 Pro Max](https://chargerlab.com/improved-charging-power-review-of-iphone-16-pro-max) say full at 2 h 7 min and keep charging until 2 h 20 min.

### Where the missing time goes

In ChargerLAB's S25 Ultra run, the phone held about 41 W for only the first 8 minutes, then stepped down. 50% took 21 minutes, 80% took 37 minutes, and the last 20% took 45 minutes. Over a 59-minute charge the average was about 19 W, or 43% of the 45 W on the box (calculated).

The practical tip: unplug at 80% and you get back more than half of the time.

## Does the phone have to be off?

Hardly. These are small tests, one run each as far as the pages say, and no lab test of a full 0 to 100% charge with the phone off turned up.

| Test | Phone doing something | Phone quieter | Difference |
|---|---|---|---|
| [TheUnlockr](https://theunlockr.com/does-turning-off-your-phone-make-it-charge-faster/), Huawei P30 Pro, 15 min | On: 43% gained | Off: 43% gained | None |
| Same test, iPhone XS Max, 15 min | On: 9% gained | Off: 9% gained | None |
| [Engadget](https://www.engadget.com/2014/02/07/does-your-iphone-really-charge-faster-in-airplane-mode/), iPhone 5s, 1 to 95% | Normal: 92 min | Airplane mode: 89 min | 3 min |
| [CNET's test, as reported by Engadget](https://engadget.com/2219824/airplane-mode-phone-charge-speed-explained) | Normal | Airplane mode | 4 to 11 min |
| [Reviews.org](https://www.reviews.org/mobile/how-to-make-your-phone-charge-faster/), one iPhone, 15 min | Screen on: 6% gained | Screen off: 11% gained | Almost half the charge lost |

For a Nokia it matters even less. The 3310's 900 mAh lasts 55 to 260 hours on standby ([Nokia manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=49)), a drain of 3.5 to 16 mA. Next to the slow charger's 370 mA, standby takes 1 to 4% of the current (calculated). So the assumption to make is "screen off, phone not in use". There is no need to switch the phone off.

## What changed for the person holding the phone

| | Nokia 3310 (2000) | Galaxy S25 Ultra (2025) |
|---|---|---|
| Energy in the battery | 3.24 Wh (calculated) | 18.84 Wh |
| Time to full | About 2 h with the fast charger, 4 to 6 h with the slow one (stated, not lab-tested) | 59 to 82 min |
| Average charging power (calculated) | 1.6 W, fast charger | 19 W, 59-minute test |
| Charge lasts | 55 to 260 h on standby, maker's figure | Plan on one charge a day (assumption) |

That is about 12 times the average charging power for 5.8 times the energy (calculated). The 3310's time was predictable from its label. The S25 Ultra's is not.

## Charge cycles, then and now

| Phone or battery | Rated cycles | Left after that | Source |
|---|---|---|---|
| Nokia 3310 and 1100 | "Hundreds of times" | Not stated | [3310 manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=40), [1100 manual](https://www.manualslib.com/manual/111915/Nokia-1100.html?page=32) |
| NiMH in general | 300 to 500 | Not stated | [Battery University](https://batteryuniversity.com/article/bu-215-summary-table-of-nickel-based-batteries) |
| iPhone 14 and earlier | 500 | 80% | [Apple](https://apple.com/batteries/service-and-recycling) |
| iPhone 15 | 1,000 | 80% | Apple, same page |
| Pixel 3 to Pixel 8 Pro | About 800 | 80% | [Google](https://support.google.com/pixelphone/answer/15738128?hl=en) |
| Pixel 8a and later | About 1,000 | 80% | Google, same page |
| Galaxy A16 | 1,200 | 80% (EU label test) | [Android Authority](https://androidauthority.com/smartphone-battery-cycles-3573442), citing EU registry figures |
| Galaxy S25 Ultra | 2,000 | 80% (EU label test) | Android Authority, same page |
| EU minimum, smartphones | 800 | 80% | [Regulation 2023/1670](https://eur-lex.europa.eu/eli/reg/2023/1670/oj/eng) |
| EU minimum, other mobile phones | 500 | 80% | Same regulation |

More cycles is better, since each cycle wears the battery less. But cycles are not years. At one full charge a day, 500 cycles last 1.4 years, 800 last 2.2, 1,000 last 2.7 and 2,000 last 5.5 (calculated). A 3310 lasted 2 to 11 days on standby per charge, so 400 cycles could stretch over 2.5 to 12 years (calculated, standby only).

Three catches. Batteries also age while they sit, so more cycles do not stop that. The rating marks 80% of the first capacity, not the day the battery dies. And some of the long life is software: [Pixels from the 6a on](https://support.google.com/pixelphone/answer/15738128?hl=en) lower the battery's top voltage in steps between 200 and 1,000 cycles, so the phone gives up some capacity to age more slowly. The S25 Ultra's 2,000 cycles come from the EU registry through Android Authority; the registry entry itself was not opened.

## Swelling, ageing and gas

Do new phones still swell? Yes. Google [confirmed "unexpected battery swelling"](https://support.google.com/pixelphone/answer/16043453?hl=en) in some Pixel 7a phones, a 2023 model, in April 2025. In 2022 a reviewer's stored Samsung phones were swelling, [including the Galaxy Z Fold 2 and S20 FE](https://www.tomsguide.com/news/older-samsung-phones-could-be-hiding-a-dangerous-battery-problem) at about two years old, while other brands kept in the same place seemed fine. That is one collection, not a failure rate, and no failure rates for old or new phones turned up.

The standard 3310 battery behaves differently. NiMH cells have a [vent that opens under pressure and closes again](https://data.energizer.com:443/wp-content/uploads/2020/11/nimhhandbook_ver2-2.pdf), so expect leaking rather than ballooning (inferred). Flat phone batteries sit in a soft pouch, where [gas pushes it outward](https://frontiersin.org/journals/chemical-engineering/articles/10.3389/fceng.2022.828375/full). A hard metal can holds its shape better.

### Why the drawer is a bad place

A battery left empty self-discharges too low, the electrolyte breaks down, and [mostly carbon monoxide and carbon dioxide fill the pouch](https://www.ifixit.com/News/97030/why-is-your-old-phone-battery-swollen). A battery left full ages faster: [tests on 18650 cells](https://iopscience.iop.org/article/10.1149/2.0411609jes) stored for 9 to 10 months found more capacity loss at high charge and in heat.

| Loss in storage | NiMH | Li-Ion |
|---|---|---|
| First 24 hours | 10 to 15% | About 5% |
| Each month after | 10 to 15% | 1 to 2%, plus about 3% for the protection circuit |

Source: [Battery University](https://batteryuniversity.com/article/elevating-self-discharge). The NiMH column is its figure for nickel batteries in general. At 4 to 5% a month, a Li-Ion phone put away at 50% has 10 to 12 months, and one at 10% has about 2 (calculated, phone off). [Samsung advises](https://www.samsung.com/uk/support/galaxy-battery/care-and-maintenance/) storing at 50 to 70%, powered off, and charging every 3 to 6 months.

### Gas when damaged

Punctured lithium batteries still release gas. In one test, a nail through a full 5 Ah Li-Ion pouch cell, an electric-car type with about the same capacity as an S25 Ultra battery, released [8.9 litres of gas](https://www.mdpi.com/2313-0105/11/5/197/html), mostly hydrogen, carbon monoxide and carbon dioxide. The toxic part is hydrogen fluoride. [Burning cells with the same cathode family as the S24+ battery](https://pmc.ncbi.nlm.nih.gov/articles/PMC5577247) gave 15 to 25 mg per Wh. For 18.84 Wh that is about 280 to 470 mg, enough to bring 11 to 19 m³ of air, a small bedroom, to the 25 mg/m³ danger level the paper cites (calculated; assumes the whole battery burns and nothing escapes).

NiMH has no fluorine-bearing lithium salt, so no hydrogen fluoride from that source. Its electrolyte is a 20 to 40% alkaline solution, so keep a leak off skin.

Big failures happened in both eras:

| Case | Scale | Cause given |
|---|---|---|
| [Nokia BL-5C, 2007](https://www.computerworld.com/article/1577803/update-nokia-says-46m-batteries-may-overheat.html) | 46 million batteries, about 100 incidents, or 2 per million (calculated) | Short circuit while charging |
| [Galaxy Note7, 2016](https://m.gsmarena.com/samsung_reveals_note7_investigation_outcome_says_original_and_replacement_units_had_separate_battery-news-22908.php) | Tested on 200,000 phones and 30,000 batteries | Bent electrodes in the first battery, a manufacturing fault in the second |
| [Pixel 6a, 2025](https://support.google.com/pixelphone/answer/16340779?hl=en) | Some units | Overheating risk; capacity and charging cut after 400 cycles |

## Nokia 3310 against Galaxy S25 Ultra: the chemistry

First, which 3310? The original from 2000 came with a standard NiMH battery and an optional Li-Ion one.

| Detail | Original 3310, standard | Original 3310, optional | 3310 remake (2017) |
|---|---|---|---|
| Battery | BMC-3 | BLC-2 | BL-4UL |
| Chemistry | NiMH | Li-Ion | Li-Ion |
| Capacity | 900 mAh | 850 mAh in Nokia's manual, 1,000 mAh in other lists | 1,200 mAh |

The [Nokia manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=49) lists both original batteries. [Mobile-Review](https://www.mobile-review.com/phonemodels/nokia/nokia-3310-en.shtml) and the [Nokia Museum](https://www.nokiamuseum.net/nokia-3310---2000) give NiMH as standard, [GSMArena](https://www.gsmarena.com/nokia_3310-192.php) gives 1,000 mAh, and [HMD](https://www.hmd.com/en_gb/support/nokia-3310-user-guide/battery-and-charger-information) and [GSMArena](https://m.gsmarena.com/nokia_3310_%282017%29-8597.php) cover the remake. No Nokia sales sheet turned up to confirm which battery shipped in each country. This post means the original from 2000, with the NiMH battery.

| Part | 3310 standard, NiMH | Galaxy S25 Ultra, Li-Ion |
|---|---|---|
| Voltage per cell | [1.2 V](https://batteryuniversity.com/article/bu-215-summary-table-of-nickel-based-batteries) | [3.88 V](https://www.ifixit.com/products/samsung-galaxy-s25-ultra-battery) |
| Positive side | Nickel based | Lithium cobalt oxide (inferred) |
| Negative side | Metal alloy that stores hydrogen | Graphite (inferred) |
| Electrolyte | [Alkaline, water based](https://data.energizer.com:443/wp-content/uploads/2020/11/nimhhandbook_ver2-2.pdf) | Lithium salt (LiPF6) in organic solvents (inferred) |
| Needs a full discharge now and then? | [Yes, says the manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=40) | No such advice found |

"Inferred" is there because no data sheet for the S25 Ultra battery itself turned up. The [safety sheets for the Galaxy S24+ battery](https://digitalcontent.target.com/vault/1769558400/CLOUD_2956c7f0-f5fc-4b2b-8410-5a26461ec7ff.pdf), at the same 3.88 V, list lithium cobalt oxide, graphite and LiPF6, and one of its two makers, Amperex, [also makes the S25 Ultra battery](https://www.sammobile.com/news/galaxy-s25-ultra-battery-spotted-online-manufacturer-revealed/).

The 3310's optional Li-Ion battery and today's phone battery are the same idea pushed further, not a new kind of battery. Early lithium cobalt cells [stopped charging at 4.2 V](https://pmc.ncbi.nlm.nih.gov/articles/PMC13014030/), and going higher stores more in the same space. The best Li-Ion cells went from [about 200 Wh per litre in 1991 to over 700 in 2018](https://pubs.rsc.org/en/content/articlehtml/2021/ee/d0ee02681f), 3.5 times. The change under way now is silicon mixed into the graphite, which [adds 10 to 20% more energy](https://androidauthority.com/p-3534045). The OnePlus 13 has it; [the S25 Ultra doesn't](https://m.gsmarena.com/samsung_galaxy_s25_ultra-review-2793p3.php).

## What to remember

- Minutes to charge are about 0.58 times mAh divided by watts, or 0.46 times up to 33 W. Expect to be within roughly 10 to 20%.
- Screen off beats phone off.
- Store an old phone about half full, not empty, and check it every few months.
- A swollen battery means stop charging it and take it for repair.
