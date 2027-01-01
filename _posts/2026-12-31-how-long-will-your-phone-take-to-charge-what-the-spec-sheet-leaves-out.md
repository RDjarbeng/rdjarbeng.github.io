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
  - A Galaxy S25 Ultra on a 45 W charger should take 26 minutes by the simple sum (battery energy divided by charger watts). A lab measured 59.
  - The charger only reaches its top power at the start. In one test the phone held about 41 W for 8 minutes, and the last 20% of the battery took 45 of the 82 minutes.
  - Multiplying the simple sum by 2 up to 33 W, and by 2.5 above it, landed within about 12% on average across 56 phones tested by one lab.
  - The Nokia 3310's charger set its pace, so the sum came within 40% of the stated time. Its standard battery was nickel-metal hydride, not Li-Ion.
  - Phones are now rated for 800 to 2,000 charge cycles, but batteries still age in a drawer, and damaged ones can swell or release gas.
title: "Why a 45 W Charger Needs 59 Minutes for a 26-Minute Job"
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
description: A 45 W charger and a 5,000 mAh battery add up to 26 minutes. A lab clocked 59. Where the missing 33 minutes go, and a rule that lands within 12%.
---

<!--
Original to-do (from TODO_content.md, copied word for word):

- [ ] Can we estimate how long it will take a phone to charge from the specs alone, does it make a difference if it is the older generation phone, nokias vs the newer smart phones. Is there any significant difference to be mentioned for the reader? Do we have to make the simplifying assumptions that the phones are off? Do the current phones have more charge and discharge cycles? Is that a good or bad thing? What about the downsides that existed ld batteries used to swell when left alone on a drawer after a while, degrade and release gas if punctured, do new phones have that problem? Have the battery technologies changed, the Li-Ion in a nokia 3310 and S25 ultra are they similar or fundamentally different?
-->

Samsung advertises the Galaxy S25 Ultra as charging at up to 45 W, and its battery is about 5,000 mAh. Divide the battery's energy by that power and the sum says the phone should be full in 26 minutes. GSMArena's lab plugged one into Samsung's 45 W charger and it took 59. The phone ships without a charger, so that one is sold separately.

The other 33 minutes went somewhere, and finding them explains a lot about how phones charge. A Nokia 3310 from 2000 makes a useful comparison along the way, since its charging time was easier to predict from the label.

Figures marked "calculated" were worked out for this post. Sources were opened on 30 December 2026 and 1 January 2027.

![Three phone outlines with battery fills rising from low on the left, labelled 2000, to full on the right, labelled 2025, under the headline 'How long to charge?'](/assets/images/posts/covers/phone_charging_time_cover.jpg "How long to charge?")

## The sum that comes out 33 minutes short

A battery's mAh rating is not its energy, because it ignores voltage. Energy in watt-hours is mAh times volts divided by 1,000. The S25 Ultra's battery is rated at 4,855 mAh and 3.88 V, which is 18.84 Wh ([iFixit replacement battery listing](https://www.ifixit.com/products/samsung-galaxy-s25-ultra-battery)). Feed 18.84 Wh in at 45 W and it takes about 25 minutes. With the advertised 5,000 mAh and one average voltage of 3.85 V, the sum gives the 26 minutes above.

GSMArena measured 59 minutes from empty to full in its [S25 Ultra review](https://m.gsmarena.com/samsung_galaxy_s25_ultra-review-2793p3.php), using Samsung's 45 W charger. The simple sum is not a one-off miss. Across eight phones from 12 to 64 minutes, the lab time was 1.7 to 4 times the sum:

![Horizontal bars comparing, for eight phones, the simple sum, the corrected estimate and the lab-measured charging time in minutes. The corrected estimate sits close to the measured time for most phones, with the Huawei Pura 70 Ultra the furthest off.](/assets/images/posts/phone-charging-time-from-specs/estimate-vs-measured.png "Simple sum, corrected estimate and measured charging time for eight phones")

The lab times in the chart come from GSMArena's reviews of the [S25 Ultra](https://m.gsmarena.com/samsung_galaxy_s25_ultra-review-2793p3.php), [vivo X200 Pro](https://m.gsmarena.com/vivo_x200_pro-review-2759p3.php), [vivo X300 Pro](https://www.gsmarena.com/vivo_x300_pro-review-2896p3.php) and [Galaxy A16 5G](https://m.gsmarena.com/samsung_galaxy_a16_5g-review-2758p3.php). The reviews do not say whether the phones were on while charging. The gold bars are a corrected estimate, which comes back at the end.

## The charger only sprints at the start

ChargerLAB logged the power going into an S25 Ultra through a Samsung 65 W charger ([ChargerLAB](https://www.chargerlab.com/45w-5000mah-charging-review-of-samsung-galaxy-s25-ultra)). That is a different test from GSMArena's, and it took longer: 82 minutes to 100%. The phone held about 41 W for the first 8 minutes, then dropped to 34 W and then 14 W. It reached 50% in 21 minutes and 80% in 37 minutes. The last 20% took 45 minutes, more than the first 80% took.

So the watts a charger or phone advertises are a peak, not an average. Over GSMArena's 59 minutes the S25 Ultra averaged about 19 W, or 43% of the 45 W (calculated).

The reason is how lithium-ion cells are charged. [Battery University](https://batteryuniversity.com/article/bu-409-charging-lithium-ion) describes two stages: a constant-current stage where the charger pushes a fixed current and the cell voltage rises, which fills a battery to about 70% quickly, then a constant-voltage stage at the cell's limit, typically 4.20 V for cobalt-blended Li-Ion cells. In that second stage the current tapers, and charging is treated as complete when it falls to 3 to 5% of the battery's Ah rating. The page does not give a simple time split between the stages. It does show that the first stretch does most of the work, and that the last stretch is slow by design.

That gives a practical tip. Unplug at 80% and, in ChargerLAB's run, you save 45 of the 82 minutes, more than half.

Other labs get other times for the same S25 Ultra: [PhoneArena](https://www.phonearena.com/news/galaxy-s25-battery-and-charging_id163798) measured 69 minutes.

## The 3310 did it the other way round

Old Nokia chargers supplied a near-constant current, so the charger set the speed ([Nokia charging specification, 2006](http://www.herjulf.se/solar/charge-station/Nokia_2-mm_DC_Charging_Interface_Specification_v1_2_en.pdf)). A new phone negotiates its own power and keeps lowering it. For a 3310, the old sum is simply battery mAh divided by charger mA, and it comes much closer.

| | Nokia 3310 (2000) | Galaxy S25 Ultra (2025) |
|---|---|---|
| Energy in the battery | 3.24 Wh (calculated) | 18.84 Wh |
| Time to full | About 2 h with the fast charger, 4 h with the slow one (stated, not lab-tested) | 59 to 82 min, depending on the test |
| Average charging power (calculated) | 1.6 W, fast charger | 19 W, GSMArena test |
| Simple sum against stated time | 2.4 h for 4 h on the slow charger, 1.5 h for about 2 h on the fast one | 26 min for 59 min |

The 3310 figures are Nokia's and a reviewer's stated times, not lab tests. The 900 mAh battery and the fast-charger time come from the [Nokia manual](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=49), and the 4 h figure for the slow ACP-7 charger (370 mA) is from [Mobile-Review](https://www.mobile-review.com/phonemodels/nokia/nokia-3310-en.shtml). Nokia's manual itself says [up to 6 h](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=12). The 3.24 Wh assumes 3.6 V from three 1.2 V cells (calculated). The simple sum was 27 to 39% short for the 3310, against 56% short for the S25 Ultra. The newer phone stores 5.8 times the energy (calculated) and charges at about 12 times the average power.

### Not the same battery

The 3310's standard battery was nickel-metal hydride (NiMH), not lithium-ion. Mobile-Review and the [Nokia Museum](https://www.nokiamuseum.net/nokia-3310---2000) give NiMH as standard, while the Nokia manual lists a Li-Ion option as well. No Nokia sales sheet turned up to confirm which shipped in each country, so this post means the NiMH one.

NiMH cells run at 1.2 V each with an alkaline, water-based electrolyte ([Battery University](https://batteryuniversity.com/article/bu-215-summary-table-of-nickel-based-batteries), [Energizer handbook](https://data.energizer.com:443/wp-content/uploads/2020/11/nimhhandbook_ver2-2.pdf)). The S25 Ultra's 3.88 V cell is lithium-ion. No data sheet for that battery turned up, so its chemistry is inferred from the [safety sheets for the Galaxy S24+ battery](https://digitalcontent.target.com/vault/1769558400/CLOUD_2956c7f0-f5fc-4b2b-8410-5a26461ec7ff.pdf), which list lithium cobalt oxide, graphite and a lithium salt (LiPF6) in organic solvents at the same 3.88 V. One of that battery's two makers, Amperex, [also makes the S25 Ultra's](https://www.sammobile.com/news/galaxy-s25-ultra-battery-spotted-online-manufacturer-revealed/).

Today's battery is the same idea as the 3310's optional Li-Ion one, pushed further: the best Li-Ion cells went from [about 200 Wh per litre in 1991 to over 700 in 2018](https://pubs.rsc.org/en/content/articlehtml/2021/ee/d0ee02681f).

## Does the phone have to be off?

The sum assumes the phone is doing nothing else. In small tests, switching the phone off changed very little. TheUnlockr's 15-minute test gained the same charge on and off for both a Huawei P30 Pro (43%) and an iPhone XS Max (9%) ([TheUnlockr](https://theunlockr.com/does-turning-off-your-phone-make-it-charge-faster/)). [Engadget](https://www.engadget.com/2014/02/07/does-your-iphone-really-charge-faster-in-airplane-mode/) found an iPhone 5s took 92 minutes normally and 89 in airplane mode, to 95%.

The screen is a different story. In [Reviews.org's](https://www.reviews.org/mobile/how-to-make-your-phone-charge-faster/) 15-minute test of one iPhone, the charge gained was 6% with the screen on and 11% with it off. These are small tests, one run each as far as the pages say, and no lab test of a full 0 to 100% charge with the phone off turned up. The assumption that matters is "screen off, phone not in use", not "phone off".

For a 3310 it mattered even less. Its 900 mAh lasted 55 to 260 hours on standby (Nokia manual), a drain of 3.5 to 16 mA. Next to the slow charger's 370 mA, that is 1 to 4% of the current (calculated).

## How many charges does a battery get?

Charge speed is half the story, and charge count is the other half. Nokia's manuals say only "hundreds of times" ([3310](https://www.manualslib.com/manual/299870/Nokia-3310.html?page=40), [1100](https://www.manualslib.com/manual/111915/Nokia-1100.html?page=32)), and Battery University puts NiMH at 300 to 500. Current phones are rated higher, with the rating marking the point where 80% of the original capacity is left:

| Phone or rule | Rated cycles | Source |
|---|---|---|
| iPhone 14 and earlier / iPhone 15 | 500 / 1,000 | [Apple](https://apple.com/batteries/service-and-recycling) |
| Pixel 3 to 8 Pro / Pixel 8a and later | About 800 / about 1,000 | [Google](https://support.google.com/pixelphone/answer/15738128?hl=en) |
| Galaxy A16 / Galaxy S25 Ultra | 1,200 / 2,000 (EU label test) | [Android Authority](https://androidauthority.com/smartphone-battery-cycles-3573442), citing EU registry figures |
| EU minimum, smartphones / other mobile phones | 800 / 500 | [Regulation 2023/1670](https://eur-lex.europa.eu/eli/reg/2023/1670/oj/eng) |

The S25 Ultra's 2,000 comes from the EU registry through Android Authority; the registry entry itself was not opened.

Cycles are not years. At one full charge a day, 500 cycles last 1.4 years, 800 last 2.2, 1,000 last 2.7 and 2,000 last 5.5 (calculated). The 3310 went 2 to 11 days on standby per charge, so 400 cycles could stretch over 2.5 to 12 years (calculated, standby only). Some of the long life is software too: [Pixels from the 6a on](https://support.google.com/pixelphone/answer/15738128?hl=en) lower the battery's top voltage in steps between 200 and 1,000 cycles, so the phone gives up some capacity to age more slowly.

## The phone in the drawer

Cycles only count the use. A battery also ages while it sits. An old phone left empty in a drawer self-discharges too low, the electrolyte breaks down, and [mostly carbon monoxide and carbon dioxide fill the pouch](https://www.ifixit.com/News/97030/why-is-your-old-phone-battery-swollen). A battery left full ages faster: [tests on 18650 cells](https://iopscience.iop.org/article/10.1149/2.0411609jes) stored for 9 to 10 months found more capacity loss at high charge and in heat.

[Battery University](https://batteryuniversity.com/article/elevating-self-discharge) puts Li-Ion at about 5% lost in the first 24 hours and 1 to 2% a month after, plus about 3% for the protection circuit. Nickel batteries lose 10 to 15% in the first day and each month after. At 4 to 5% a month, a Li-Ion phone put away at 50% has 10 to 12 months, and one at 10% has about 2 (calculated, phone off). [Samsung advises](https://www.samsung.com/uk/support/galaxy-battery/care-and-maintenance/) storing at 50 to 70%, powered off, and charging every 3 to 6 months.

Does this still happen? Yes. Google [confirmed "unexpected battery swelling"](https://support.google.com/pixelphone/answer/16043453?hl=en) in some Pixel 7a phones, a 2023 model, in April 2025. A reviewer's stored Samsung phones, [including the Galaxy Z Fold 2 and S20 FE](https://www.tomsguide.com/news/older-samsung-phones-could-be-hiding-a-dangerous-battery-problem), were swelling at about two years old in 2022, while other brands kept in the same place seemed fine. That is one collection, not a failure rate, and no failure rates for old or new phones turned up. Flat phone batteries sit in a soft pouch, where [gas pushes it outward](https://frontiersin.org/journals/chemical-engineering/articles/10.3389/fceng.2022.828375/full). 

### When a battery is damaged

A punctured lithium battery still releases gas. In one test, a nail through a full 5 Ah Li-Ion pouch cell, an electric-car type with about the capacity of an S25 Ultra battery, released [8.9 litres of gas](https://www.mdpi.com/2313-0105/11/5/197/html), mostly hydrogen, carbon monoxide and carbon dioxide, and [burning cells with the same cathode family as the S24+ battery](https://pmc.ncbi.nlm.nih.gov/articles/PMC5577247) gave off toxic hydrogen fluoride at 15 to 25 mg per Wh. NiMH has no fluorine-bearing lithium salt, so none from that source, but its alkaline electrolyte should be kept off skin.

Big failures happened in both eras: Nokia's BL-5C recall in 2007 covered [46 million batteries with about 100 incidents](https://www.computerworld.com/article/1577803/update-nokia-says-46m-batteries-may-overheat.html), or 2 per million (calculated), and Samsung's Note7 investigation in 2016 [tested 200,000 phones and 30,000 batteries](https://m.gsmarena.com/samsung_reveals_note7_investigation_outcome_says_original_and_replacement_units_had_separate_battery-news-22908.php). A swollen battery means stop charging it and take it for repair.

## The rule of thumb

Back to the 33 missing minutes. The fix is to multiply the simple sum by 2 for chargers up to 33 W and by 2.5 above that. As a shortcut, minutes are about 0.46 times mAh divided by watts up to 33 W, or 0.58 times mAh divided by watts above it.

For the S25 Ultra that gives 5,000 ÷ 45 × 0.58, or 64 minutes. GSMArena measured 59, PhoneArena 69 and ChargerLAB 82 with a larger charger, so 64 sits inside the spread of the labs.

It is not exact. The rule was fitted to 56 GSMArena phones, where the simple sum missed by 59% on average and the corrected estimate by 12%, with 47 of the 56 within 20% (all calculated). On 10 phones from a second lab, [PhoneArena](https://www.phonearena.com/news/Phones-fast-charging-speeds-comparison_id125026), the average miss was 8%. The worst miss among the phones charted was the Huawei Pura 70 Ultra at 37%, and labs disagree with each other by about 9% on phones both timed, so expect to be within roughly 10 to 20%.

So the spec sheet gets you most of the way, if you know that the advertised watts are a peak. The 26-minute sum is the best case: the charger running flat out from empty to full, which no phone does for more than the first few minutes. The rest of the 59 is the battery protecting itself.
