---
date: 2026-09-02T10:10:00+02:00
published: true
author: Richard
category: Space & Satellites
tags:
  - Space
  - Robotics
  - Carnegie Mellon
  - Autonomous Systems
series: ''
series_part: null
key_points:
  - Carnegie Mellon has no aerospace engineering department, yet its students built the Iris rover that launched for the Moon in 2024, and its MoonRanger rover is booked on a 2029 lunar mission.
  - Iris was built by about 300 students from all seven CMU colleges, including mechanical engineers, business and information systems students, and a clarinet player.
  - A propellant leak kept Iris's lander from reaching the Moon, but the team still reached two-way contact with the rover in space.
  - MoonRanger has no radio to Earth, so it explores beyond its lander's WiFi range on its own and comes back to send its data.
  - Students joined Iris through flyers and recruitment emails with no experience required, and others came through CMU's 16-865 Space Robotics class.
title: How Carnegie Mellon Builds Moon Rovers Without an Aerospace Department
image: /assets/images/posts/covers/cmu_moon_missions_cover.jpg
image_alt: Richard standing beside the Iris and MoonRanger lunar rovers at Carnegie Mellon University
layout: post
content_type: ''
ai_assistance: []
card_items: []
---

In spring 2024, I was selected for the CMU-Africa exchange program at Carnegie Mellon University in Pittsburgh. That semester I found out that CMU actually has some version of an aerospace program running in the basement of the computer science building. I kind of found out by accident. One evening, returning from Computer Vision (16-720) office hours, I passed through the computer science building, and in the elevator there was a button marked planetary robotics. Hmm, that's weird, I didn't know CMU had anything space related. Was it open to all? Well, I was curious, so... I pushed the button and the elevator went down towards the basement. See the picture below for what I found.

![Richard standing beside the Iris and MoonRanger lunar rovers at Carnegie Mellon University](/assets/images/posts/richard_cmu_lunar_rovers.jpg "Moon rovers at CMU, with Richard Djarbeng")

 Pushing that elevator button, I found the Field Robotics Center's space robotics group, which does very interesting work on the Iris and MoonRanger rovers. It felt like a dream, or an early Christmas trip to Disneyland. Welcome to the space command center, CMU version.

When I got down there, I met a student volunteering on the project who gave me an introduction. They had moon rovers, a space command center, testing areas for the rovers, drones and other aerospace items that piqued my interest. Unfortunately this was a few weeks before the end of my exchange semester, when I had to leave Pittsburgh, so I couldn't volunteer on the project, and I have thought about it ever since. My attempts to get into aerospace include trying to run NASA's [core Flight System (cFS)](https://github.com/nasa/cFS) from GitHub and speaking to PhD students in aerospace engineering programs and to people in related groups, such as CMU's space robotics group.

## How CMU organizes it

Standing next to these lunar rovers, I kept coming back to a contradiction that still puzzles me. Carnegie Mellon has built a rover that launched for the Moon and has another booked on a 2029 lunar mission, yet it has no aerospace engineering department. Its [College of Engineering](https://engineering.cmu.edu/education/departments/index.html) lists nine departments and institutes, from mechanical engineering to materials science, and none of them is aerospace.

The explanation seems to be in how CMU frames the problem. It uses the Moon as a test site for autonomous systems, field robotics and engineering that crosses disciplines.

The work is spread across the whole university. Iris was [built by about 300 students](https://www.cmu.edu/news/stories/archives/2024/january/cmus-iris-rover-a-heartbeat-in-space-a-legacy-on-earth) from [all seven of CMU's colleges](https://www.cmu.edu/news/stories/archives/2024/january/all-seven-cmu-colleges-send-iris-to-space). A mechanical engineering student designed parts such as the 3D-printed battery bracket. A student from the Heinz College information systems program monitored the rover's telemetry from mission control on campus. A science student applied statistics to the landing site simulations, and a clarinet player from the College of Fine Arts wrote contingency plans for mission operations. The rovers themselves come out of the [Robotics Institute](https://www.ri.cmu.edu/) in the [School of Computer Science](https://www.cs.cmu.edu/).

The approach builds on roboticist [Dr. William "Red" Whittaker](https://en.wikipedia.org/wiki/Red_Whittaker), a pioneer in field robotics who made CMU known for autonomous machines that can survive hazardous, unmapped environments. That work eventually led to [Astrobotic Technology](https://www.astrobotic.com/), a CMU spin-off that now builds commercial lunar landers and payload delivery systems for NASA.

### About the Field Robotics Center's space robotics group

The Field Robotics Center's space robotics group is the one behind the [MoonRanger](https://www.ri.cmu.edu/space-exploration) and Iris rovers. [David Wettergreen](https://www.ri.cmu.edu/research/field-robotics-center/) works on space robots and directs the RI PhD program.

### Two rovers: Iris and MoonRanger

Two rovers developed on campus show the approach in practice.

#### Iris

Iris [weighs 2.2 kilograms and has a shoebox-sized carbon fiber chassis](https://www.cmu.edu/news/stories/archives/2024/january/cmus-iris-rover-a-heartbeat-in-space-a-legacy-on-earth). Iris launched in January 2024 aboard Astrobotic's [Peregrine Mission One](https://en.wikipedia.org/wiki/Peregrine_Mission_One). A propellant leak meant Peregrine never reached the Moon. The team still [reached two-way communication with Iris in space](https://www.cmu.edu/news/stories/archives/2024/january/cmus-iris-rover-a-heartbeat-in-space-a-legacy-on-earth) and received its "Hello, Earth!" message while it was bolted to the lander. Iris burned up with Peregrine over the South Pacific on 18 January 2024.

#### MoonRanger

MoonRanger is the next step up: a suitcase-sized rover that will weigh about seven pounds in lunar gravity, which is roughly 19 kilograms of mass, against 2.2 for Iris. [Astrobotic is the prime contractor](https://www.cmu.edu/news/stories/archives/2025/august/carnegie-mellons-moonranger-slated-to-fly-on-2029-lunar-mission) and CMU built the rover. Its first ride was a Masten lander planned for 2022, which fell through when [Masten Space Systems](https://en.wikipedia.org/wiki/Masten_Space_Systems) went bankrupt. In August 2025, CMU [announced that MoonRanger will fly in 2029](https://www.cmu.edu/news/stories/archives/2025/august/carnegie-mellons-moonranger-slated-to-fly-on-2029-lunar-mission) on Firefly Aerospace's Blue Ghost lander, a delivery under NASA's [Commercial Lunar Payload Services (CLPS)](https://www.nasa.gov/commercial-lunar-payload-services/) program. It will go to the Moon's south pole with a neutron spectrometer to look for hydrogen in the soil.

MoonRanger [carries no radio that can reach Earth](https://labs.ri.cmu.edu/moonranger/). It drives out of WiFi range of its lander, explores and maps on its own, and comes back to send its data home through the lander.

## The road to autonomy

For decades, space exploration was dominated by rocket propulsion, atmospheric re-entry dynamics, orbital mechanics, and heavy structural design. Those disciplines are still essential for leaving Earth's atmosphere. Once a vehicle touches down on another body, though, the main challenge changes.

Planetary exploration is an autonomy problem. A rover on the Moon needs mobile robotics, real-time computer vision, edge computing under tight resource limits, and resilience in extreme environments. Those are the areas CMU's field robotics groups have worked on since Whittaker's early robots.

### Why autonomy matters at the lunar south pole

From anywhere on the Moon, a radio signal takes about 2.6 seconds for the round trip to Earth, and MoonRanger cannot talk to Earth directly anyway. There is no GPS on the Moon, so MoonRanger has to find its own way.

It does that with [two sets of stereo cameras and a sun compass](https://labs.ri.cmu.edu/moonranger/). According to the project page, the rover "autonomously senses terrain, navigates, estimates its location, and builds maps", and CMU says it [travels from waypoint to waypoint without teleoperation](https://www.cmu.edu/news/stories/archives/2025/august/carnegie-mellons-moonranger-slated-to-fly-on-2029-lunar-mission).

The software side connects back to my own attempts. The MoonRanger team [moved its flight software from the Robot Operating System (ROS) to NASA's core Flight System](https://labs.ri.cmu.edu/moonranger/), the same framework I tried to run from GitHub.

## How students get into this work

At CMU, students joined the Iris team [after seeing a flyer or getting a recruitment email, and no experience was necessary](https://www.cmu.edu/news/stories/archives/2024/january/all-seven-cmu-colleges-send-iris-to-space). Others came in through the 16-865 Space Robotics class, which is how at least one MoonRanger team member [joined Whittaker's lab](https://labs.ri.cmu.edu/moonranger/).

![CMU News article on Iris with one passage highlighted: others across the university joined the Iris mission after seeing a flyer or receiving recruitment emails, and no experience was necessary](/assets/images/posts/how-carnegie-mellon-sent-missions-to-the-moon-without-an-aerospace-department/src-cmu-iris-seven-colleges.jpg)
*CMU News, All seven CMU colleges send Iris to space, captured 2026-12-10. Highlight added.*

Outside CMU, three routes are open to students:

* **A lunar robotics competition.** NASA's [Lunabotics Challenge](https://www.nasa.gov/learning-resources/lunabotics-challenge/) has university teams design and build a prototype construction robot for the Moon, with design reports and systems engineering papers along the way. It is open to teams from US institutions, and [47 teams competed in 2026](https://www.nasa.gov/centers-and-facilities/kennedy/nasas-2026-lunabotics-winning-student-teams-engineering-lunar-future/).
* **Flight software you can run at home.** NASA's [core Flight System](https://github.com/nasa/cFS) is open source and ships with a [sample app](https://github.com/nasa/sample_app) that shows how a flight software application is put together. It is the same framework MoonRanger moved to.
* **The companies flying to the Moon.** Astrobotic and Firefly both fly payloads for NASA's [CLPS program](https://www.nasa.gov/commercial-lunar-payload-services/). Astrobotic began as a CMU spin-off.

## Final thoughts

Finding moon rovers behind an elevator button in the computer science building showed me that software engineers, roboticists and computer scientists can work on space missions too. Iris was built by students who answered a flyer, and MoonRanger's software runs on a NASA framework anyone can download from GitHub.

## References & Documentation

* [Carnegie Mellon University School of Computer Science](https://www.cs.cmu.edu/)
* [Carnegie Mellon University Robotics Institute](https://www.ri.cmu.edu/)
* [Dr. William "Red" Whittaker (Biography & History)](https://en.wikipedia.org/wiki/Red_Whittaker)
* [Astrobotic Technology (Official Site)](https://www.astrobotic.com/)
* [Peregrine Mission One Flight Details](https://en.wikipedia.org/wiki/Peregrine_Mission_One)
* [NASA Commercial Lunar Payload Services (CLPS) Program](https://www.nasa.gov/commercial-lunar-payload-services/)
* [All seven CMU colleges send Iris to space (CMU News, January 2024)](https://www.cmu.edu/news/stories/archives/2024/january/all-seven-cmu-colleges-send-iris-to-space)
* [CMU's Iris rover: a heartbeat in space, a legacy on Earth (CMU News, January 2024)](https://www.cmu.edu/news/stories/archives/2024/january/cmus-iris-rover-a-heartbeat-in-space-a-legacy-on-earth)
* [Carnegie Mellon's MoonRanger slated to fly on 2029 lunar mission (CMU News, August 2025)](https://www.cmu.edu/news/stories/archives/2025/august/carnegie-mellons-moonranger-slated-to-fly-on-2029-lunar-mission)
* [MoonRanger project page (CMU Robotics Institute)](https://labs.ri.cmu.edu/moonranger/)
* [CMU College of Engineering departments](https://engineering.cmu.edu/education/departments/index.html)
