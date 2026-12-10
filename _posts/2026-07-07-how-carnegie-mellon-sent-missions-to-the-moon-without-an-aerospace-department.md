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
  - Carnegie Mellon University's planetary robotics space houses flight-ready moon rovers being prepared for lunar deployment, demonstrating a unique approach to space technology development.
  - The university's focus on autonomy, field robotics, and cross-disciplinary engineering has made it a major source of space technology, moving away from traditional aerospace engineering disciplines.
  - Carnegie Mellon organizes its space technology development across its existing strengths, including the School of Computer Science, Robotics Institute, Mechanical Engineering, Electrical and Computer Engineering, and Materials Science.
  - Two rovers developed on campus, Iris and MoonRanger, showcase the university's approach to lunar exploration, with Iris being a tiny, carbon-fiber rover and MoonRanger being a suitcase-sized autonomous rover designed for the Moon's south pole.
title: How Carnegie Mellon Sent Missions to the Moon Without an Aerospace Department
image: /assets/images/posts/covers/cmu_moon_missions_cover.jpg
image_alt: Richard standing beside the Iris and MoonRanger lunar rovers at Carnegie Mellon University
layout: post
content_type: ''
ai_assistance: []
card_items: []
---

In Spring of 2024, I was selected for the Carnegie Mellon University CMU-Africa exchange program in Pittsburgh. It was at this time where I found out that CMU actually has some version of an aerospace program running in the basement of the computer science building. One evening while returning from Computer Vision (16720) office hours I passed through the computer science building. I kind of found out by accident when I was in the elevator, there was a button marked planetary robotics. Hmm, that's weird didn't know CMU had anything space related, is it open to all, well I was curious so... I pushed the button and the elevator went down towards the basement.  See picture below for what I found. 

![Richard standing beside the Iris and MoonRanger lunar rovers at Carnegie Mellon University](/assets/images/posts/richard_cmu_lunar_rovers.jpg "Moonrover at CMU featuring Richard Djarbeng")

Welcome to the space command center CMU version. From pushing the button I found out that CMU has the Field Robotics Center's space robotics group that works on very interesting work on the IRIS and MoonRanger rovers related to space.  It felt like a dream or an early christmas trip to disneyland. 

When I took the elevator down, I met a student volunteering on the project who gave me an introduction. They had moon rovers and testing areas for them as well as an aerospace focused items that piqued my interest. Unfortunately this was a few weeks before leaving Pittsburgh and the end of my exchange semester. Therefore I sadly couldn’t volunteer on this project and I have thought about it ever since. Parts of my attempt to get into aerospace includes trying to run the NASA core flight system (CFS) on Github and speaking to PhD Students at aerospace engineering programs or a related field such as the field and space robotics center at CMU.

## 

## How CMU organizes it

Standing next to these lunar rovers, I kept coming back to a contradiction that puzzles me to date. Carnegie Mellon has repeatedly landed hardware on the moon and built NASA-contracted planetary rovers, yet it has never offered a formal aerospace Engineering degree.

The explanation seems to be in how CMU frames the problem.It uses the Moon as a test site for autonomous systems, field robotics and engineering that crosses disciplines.

Instead of housing space technology in a standalone aerospace department, CMU spreads mission engineering across its existing strengths: the [School of Computer Science](https://www.cs.cmu.edu/), the [Robotics Institute](https://www.ri.cmu.edu/), Mechanical Engineering, Electrical and Computer Engineering, and Materials Science.

The approach builds on roboticist [Dr. William "Red" Whittaker](https://en.wikipedia.org/wiki/Red_Whittaker), a pioneer in field robotics who made CMU known for autonomous machines that can survive hazardous, unmapped environments. That work eventually led to [Astrobotic Technology](https://www.astrobotic.com/), a CMU spin-off that now builds commercial lunar landers and payload delivery systems for NASA.

### About the Field Robotics Center's space robotics group

Field Robotics Center's space robotics group is the one behind the [MoonRanger](https://www.ri.cmu.edu/space-exploration) and Iris rovers. [David Wettergreen](https://www.ri.cmu.edu/research/field-robotics-center/) works on space robots and directs the RI PhD program.

## 

### Two rovers: Iris and MoonRanger

Two rovers developed on campus show the approach in practice.

#### Iris

Iris is tiny. It weighs under 2 kilograms, fits in a shoebox-sized envelope, and was built over several years by a multidisciplinary team of more than 300 CMU students.

The chassis is a custom carbon-fiber composite designed to survive violent launch vibrations and extreme thermal swings on the lunar surface. The wheel geometry was developed for fine, abrasive lunar regolith, where standard tires would get trapped. Iris launched in early 2024 aboard Astrobotic's [Peregrine Mission One](https://en.wikipedia.org/wiki/Peregrine_Mission_One) and became the first student-built carbon-fiber rover to communicate from deep space.

#### MoonRanger

MoonRanger is the next step up: a suitcase-sized autonomous rover developed by CMU and Astrobotic under a contract with [NASA's Commercial Lunar Payload Services (CLPS)](https://www.nasa.gov/commercial-lunar-payload-services/) initiative. It is targeted for the Moon's south pole, where it will search for water ice and volatile compounds in permanently shadowed craters. Traditional planetary rovers rely on step-by-step commands from ground control on Earth. MoonRanger is designed to operate independently.

## The road to autonomy

For decades, space exploration was dominated by rocket propulsion, atmospheric re-entry dynamics, orbital mechanics, and heavy structural design. Those disciplines are still essential for leaving Earth's atmosphere. Once a vehicle touches down on another body, though, the main challenge changes.

Planetary exploration is an autonomy problem. A rover on the Moon needs mobile robotics, real-time computer vision, edge computing under tight resource limits, and resilience in extreme environments. CMU focused on those software and control areas, and that made it a major source of space technology.

### Why autonomy matters at the lunar south pole

Near the lunar south pole, communication with Earth has multi-second latency and drops out behind crater walls. There is no GPS on the Moon. MoonRanger has to find its own way.

It does that with stereo cameras and computer vision algorithms that continuously build high-resolution 3D elevation maps of the surrounding terrain. Onboard processors analyze the resulting point clouds in real time to detect steep drops, sharp boulders, and soft dust traps, without waiting for instructions from Earth. Navigation algorithms then plot trajectories through unmapped terrain and correct course instantly when a hazard appears.

### What a lunar rover takes

Modern space hardware relies on a broad software and engineering stack, and a lunar rover shows it. The suspension and motor control have to work in low gravity and vacuum. The software has to recover from radiation-induced bit flips in deep space. The computer vision has to run within a power budget under 20 watts. And the structure needs high-strength carbon composites to stay within restrictive payload mass limits.

## Final thoughts

Seeing lunar hardware inside a university lab shows how accessible space exploration has become for software engineers, roboticists, and computer scientists. You don't need a dedicated aerospace department to put working hardware on the Moon. You need solid systems engineering, good autonomy algorithms, and a willingness to use the Moon as a testing ground for field robotics.

## References & Documentation

* [Carnegie Mellon University School of Computer Science](https://www.cs.cmu.edu/)
* [Carnegie Mellon University Robotics Institute](https://www.ri.cmu.edu/)
* [Dr. William "Red" Whittaker (Biography & History)](https://en.wikipedia.org/wiki/Red_Whittaker)
* [Astrobotic Technology (Official Site)](https://www.astrobotic.com/)
* [Peregrine Mission One Flight Details](https://en.wikipedia.org/wiki/Peregrine_Mission_One)
* [NASA Commercial Lunar Payload Services (CLPS) Program](https://www.nasa.gov/commercial-lunar-payload-services/)
