---
date: 2026-11-30T14:38:00+02:00
published: false
author: Richard
category: Science & Technology
tags: []
series: ''
series_part: null
key_points: []
title: The ship of Theseus in Software Engineering
image: ''
image_alt: ''
layout: post
content_type: ''
ai_assistance: []
card_items: []
---

(insert quick note here explaining ship of theseus in 1, 2 or 3 paragraphs)

From v1.0 of a software release if you keep on editing and adding changes, at what time does it cross over to a different software? Maybe v2.0, v5.0 or a different version.

The core idea is that the software was in a state that the old users were glad and happy with at the moment, it was sufficient. Like the ship of Theseus on the day he came from killing the minotaur (of course that's that sad aspect about the sails and his father but that's another story)

There are two people identified here, the old users or O.G users, these represent those who saw the software (ship) in it's glory. Or thought they did. Someone who thought they were one of the early users might actually have been a user in v1.0.5 instead of a true early adopter in v.1.0.0.

As you begin to add changes to your software with new features across the different versions they are generally satisfied as long as they consider the software to still be 'on-track'. These people would be the first to raise the 'ship of Theseus' alarm when you reach the change that they consider to be the turning point. They will now say that 'X' software has deviated from it's core mission while sharing nostalgic moments about the 'glory days' of software 'X'

Then there's the late adopter. These people found the software after many versions, say v.25.0.0 and they don't really mind the new changes so long as it's functional. They really don't see what the old users are making a fuss about. A real world example of this is someone who signed up for Gmail in 2025 after they had implemented the AI gemini integration. They might not see anything wrong with the current version compared to those who used gmail in 2014 and can see just how much things have changed.

Now the idea is that the core theme of the ship of Theseus paradox remains. 

* First is that if the ship had remained unmaintained without repair it wouldn't have survived to the current dispensation. There is little contention about this.
* Second, changes have been made to the ship that one without doubt. There is some contention about the nature of the changes and how rapid it was but most agree that changes have been made.
* Third, and this is where it's problematic, at a certain point the ship could have been so modified that it loses its identity as the 'Ship of Theseus' and is now a clone of the 'ship of Theseus'

Some would argue for instance that so long as the mast remains (core-features) the ship is still the ship of Theseus and at that point when the mast was replaced it ceased to be the 'ship of Theseus' for instance.

Now let's leave the theoretical, philosophical aspects and try and be objective and quantify it as engineers.

There is an original state X and there is a current state X' and a state X'' which is the final state of the ship of Theseus; where all the parts that made up X can not be found in X''.  There is also the stat  which results after many minor changes to X which we can call X_1, X_2, X_3...X_n and so forth so it's easy to number.

Generally we can agree that X\~= X_n however there is a certain  number of n for which X\~=X_n no longer holds and so it becomes X/=X_n (where  \~= stands for approximately equal and /= stands for not equal). The challenge now as the software developer or company is to find the version n' (we call it n' to differentiate it) which brings that change. At this point the software will now be said to be in a major version change v2.0 or probably a whole new software package v1.0 Y

Now to put this in a theory, there exists an n for all versions of X_n where n is an infinitely large integer and X \~=X_n there exists an n' where X /=X_n.

Now if you are a software dev you understand that this isn't necessarily a linear process, certain branches of the software can have exstensive development such as v1.0.1 -v1.0.195 and some have just a small branch v2.0-2.0.1-2.1. or v2.0 - v5.0 or v29.0. Now the question is how sure are you that if you had moved from v1.0.190 to v2.0 the relation would have held and X \~=X_n would have been fine. Perhaps v1.0.194 had a major bug that derailed the project and should have never been merged. How can you fix the code or software in such a way that X\~=X_n still holds.

End note: Ship of theseus paradox and the verisons section may exist in many places such as in a parliament where 1 member is replaced or absent, can you still call this a decision by the 5th parliament if Lord 'Thomas Hancock' was not present to present his doubts. Or in a certain food where a specific ingredient wasn't present in a sandwich say Olive oil in place of sunflower oil. Or in a person you know, say yourself, you can agree that you are not the same person you were in high school yet you are not sure exactly when you stopped being that person, somewhere over the course of n days as your grew with tiny increments you reached a point where the High School you and you now are completely different. Some would push this argument to the extreme and argue that your current self and yourself yesterday aren't even the same person and so is your tomorrow self. But that will be getting philosophical.
