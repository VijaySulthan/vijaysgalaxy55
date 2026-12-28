// Mission type, spacecraft notes, milestone date, milestone description, source
const profiles = {
  "Perseverance": [
    "Rover and helicopter",
    "A rocket-powered descent stage lowered the rover on cables. On the ground, a drill cuts cylindrical cores while the PIXL instrument maps the chemical elements in a rock.",
    "18 Feb 2021",
    "Perseverance landed in Jezero Crater near an ancient river delta. On 19 April, Ingenuity lifted off for its first flight.",
    "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/"
  ],
  "Chandrayaan-3": [
    "Lander and rover",
    "A propulsion module carried Vikram into lunar orbit. Vikram measured subsurface temperatures with ChaSTE while Pragyan used a laser to identify elements in the soil.",
    "23 Aug 2023",
    "Vikram touched down in the southern highlands. The six-wheeled rover then drove down a ramp onto the Moon.",
    "https://www.isro.gov.in/ISRO_EN/Chandrayaan3_Details.html"
  ],
  "Voyager 1": [
    "Flyby probe",
    "A 3.7 m dish keeps the probe in contact with Earth. Radioisotope generators supply electricity where sunlight is too weak for conventional solar arrays.",
    "12 Nov 1980",
    "The Saturn encounter took Voyager close to Titan. The resulting trajectory carried it out of the plane of the planets.",
    "https://science.nasa.gov/mission/voyager/voyager-1/"
  ],
  "Apollo 11": [
    "Crewed landing",
    "The command module Columbia stayed in lunar orbit. Eagle carried the landing crew down, then left its descent stage on the surface when the astronauts flew back to Columbia.",
    "20 Jul 1969",
    "Eagle landed in the Sea of Tranquility. The astronauts set up a seismometer and a reflector for laser measurements from Earth.",
    "https://www.nasa.gov/mission/apollo-11/"
  ],
  "Cassini–Huygens": [
    "Orbiter and lander",
    "Cassini used radar to see through Titan’s haze. The European Huygens probe separated in flight and sampled the atmosphere as it descended by parachute.",
    "14 Jan 2005",
    "Huygens landed on Titan and transmitted views of rounded, pebble-like objects at the landing site.",
    "https://science.nasa.gov/mission/cassini/"
  ],
  "James Webb Space Telescope": [
    "Infrared observatory",
    "Eighteen gold-coated mirror segments work together as a 6.5 m primary mirror. A five-layer sunshield keeps heat from the Sun and Earth away from the instruments.",
    "24 Jan 2022",
    "Webb entered its orbit around the Sun–Earth L2 point, roughly 1.5 million km from Earth.",
    "https://science.nasa.gov/wp-content/uploads/2024/08/webbfactsheet.pdf#page=2"
  ],
  "Chang’e 6": [
    "Sample return",
    "The Moon blocks direct radio contact with the far side. The Queqiao-2 relay satellite carried signals while a drill and robotic arm collected material below and on the surface.",
    "June 2024",
    "The ascent vehicle lifted off from the Apollo basin and transferred its cargo in lunar orbit. The return capsule delivered 1,935.3 g to Earth.",
    "https://www.cnsa.gov.cn/english/n6465652/n6465653/c10573000/content.html"
  ],
  "Voyager 2": [
    "Flyby probe",
    "A rare planetary alignment let the probe use each giant planet’s gravity to reach the next one. It remains the only spacecraft to visit both Uranus and Neptune.",
    "25 Aug 1989",
    "After passing Uranus in January 1986, Voyager flew by Neptune and observed the dark storm system known as the Great Dark Spot.",
    "https://science.nasa.gov/mission/voyager/voyager-2/"
  ],
  "Curiosity": [
    "Rover",
    "The rover feeds powdered rock into two laboratories. CheMin uses X-rays to identify minerals. SAM heats samples and examines the gases they release.",
    "6 Aug 2012",
    "Curiosity landed in Gale Crater. Its route led from the landing plain to layers of sediment on Mount Sharp.",
    "https://pds.nasa.gov/ds-view/pds/viewContext.jsp?identifier=urn%3Anasa%3Apds%3Acontext%3Ainstrument%3Achemin.msl&version=1.2"
  ],
  "New Horizons": [
    "Flyby probe",
    "The LORRI camera took detailed images while Ralph mapped surface color and composition. The spacecraft stored its observations for the long radio transfer home.",
    "14 Jul 2015",
    "The probe passed about 12,500 km above Pluto. It went on to fly past Arrokoth on 1 January 2019.",
    "https://science.nasa.gov/mission/new-horizons/"
  ],
  "Parker Solar Probe": [
    "Solar probe",
    "A carbon-composite shield shades the spacecraft while sensors sample the solar wind. Repeated Venus flybys reduced the probe’s orbital energy, bringing it closer to the Sun.",
    "24 Dec 2024",
    "Parker came within about 6.1 million km of the visible solar surface at roughly 692,000 km/h.",
    "https://science.nasa.gov/mission/parker-solar-probe/"
  ],
  "Europa Clipper": [
    "Orbiter and flybys",
    "The spacecraft will orbit Jupiter and make 49 planned passes of Europa. This limits exposure to radiation while radar probes the ice and a magnetometer investigates the buried ocean.",
    "1 Mar 2025",
    "The spacecraft passed about 884 km above Mars. The maneuver changed its speed and direction ahead of the planned 2030 Jupiter arrival.",
    "https://science.nasa.gov/mission/europa-clipper/mission-timeline/"
  ],
  "JUICE": [
    "Orbiter and flybys",
    "Ten instruments include ice-penetrating radar and a laser altimeter. After surveying the Jovian system, the spacecraft is designed to enter orbit around Ganymede.",
    "19–20 Aug 2024",
    "Successive passes of the Moon and Earth bent the flight path toward Venus, saving propellant for the Jupiter tour.",
    "https://www.esa.int/articles/about-us/directorates/science/juice/juice-factsheet"
  ],
  "Hubble Space Telescope": [
    "Space telescope",
    "A 2.4 m mirror collects ultraviolet, visible and near-infrared light. Astronauts could replace cameras and other equipment during five shuttle servicing visits.",
    "Dec 1993",
    "Endeavour’s crew installed corrective optics and a new camera to compensate for a flaw in the primary mirror.",
    "https://science.nasa.gov/mission/hubble/"
  ],
  "International Space Station": [
    "Crewed laboratory",
    "Pressurized modules provide laboratories and living space. A robotic arm moves equipment outside, and large solar arrays supply electricity as the station circles Earth about every 90 minutes.",
    "2 Nov 2000",
    "Expedition 1 crew members William Shepherd, Yuri Gidzenko and Sergei Krikalev arrived aboard Soyuz TM-31.",
    "https://www.nasa.gov/international-space-station/space-station-overview/"
  ],
  "Rosetta": [
    "Orbiter and lander",
    "Rosetta matched the speed of comet 67P rather than racing past it. Its cameras tracked changes in the nucleus as sunlight warmed the ice and released gas and dust.",
    "12 Nov 2014",
    "Philae bounced after its anchoring system failed to secure it on first contact. It eventually came to rest in a shaded location.",
    "https://www.esa.int/articles/about-us/directorates/science/rosetta/rosetta-factsheet"
  ],
  "SLIM": [
    "Precision lander",
    "SLIM compared images of lunar craters with maps stored onboard to locate itself during descent. It released two small explorers, including a transforming robot that photographed the lander.",
    "19 Jan 2024 UTC",
    "SLIM landed near Shioli crater. It was already 20 January in Japan. The spacecraft later resumed contact after surviving multiple lunar nights.",
    "https://darts.isas.jaxa.jp/en/missions/slim"
  ],
  "Chandrayaan-1": [
    "Orbiter and impact probe",
    "The spacecraft carried 11 scientific instruments from India and international partners. Its Terrain Mapping Camera viewed the surface from several angles to build three-dimensional maps.",
    "14 Nov 2008",
    "The Moon Impact Probe separated from the orbiter and measured its surroundings during descent near the lunar south pole.",
    "https://www.isro.gov.in/Chandrayaan_1.html"
  ],
  "Hayabusa": [
    "Sample return",
    "Ion engines propelled Hayabusa between Earth and Itokawa. A sample horn guided grains into a container, which returned inside a heat-shielded capsule.",
    "Nov 2005",
    "The spacecraft touched down twice on the asteroid. Engineers later recovered contact and guided the capsule back to Woomera, Australia.",
    "https://darts.isas.jaxa.jp/en/missions/hayabusa"
  ],
  "MESSENGER": [
    "Orbiter",
    "A sunshade protected the spacecraft as it circled Mercury. A laser altimeter measured terrain heights, and a neutron spectrometer searched for hydrogen at the poles.",
    "18 Mar 2011 UTC",
    "After three Mercury flybys the spacecraft became the first to orbit the planet. Its elongated orbit brought it close to the northern hemisphere.",
    "https://science.nasa.gov/mission/messenger/"
  ],
  "Mariner 10": [
    "Flyby probe",
    "A pair of television cameras photographed the planets. Engineers also tilted the solar panels to use the gentle pressure of sunlight to help control the spacecraft’s orientation.",
    "29 Mar 1974",
    "The first of three Mercury encounters took place after a February pass of Venus. Each return brought much the same sunlit terrain into view.",
    "https://science.nasa.gov/mission/mariner-10/"
  ],
  "Magellan": [
    "Radar orbiter",
    "Space Shuttle Atlantis released Magellan from its cargo bay. At Venus the spacecraft used the motion of its antenna along the orbit to build sharp radar images through the clouds.",
    "10 Aug 1990",
    "Magellan entered orbit around Venus. Later, controllers dipped it into the upper atmosphere to use drag to reshape the orbit.",
    "https://science.nasa.gov/mission/magellan/"
  ],
  "Mariner 2": [
    "Flyby probe",
    "Microwave and infrared radiometers scanned Venus at different wavelengths. Comparing their readings helped researchers distinguish the hot lower layers from much cooler cloud tops.",
    "14 Dec 1962",
    "The probe passed about 34,800 km from Venus. Its instruments also monitored charged particles on the journey between planets.",
    "https://science.nasa.gov/mission/mariner-2/"
  ],
  "Galileo": [
    "Orbiter and entry probe",
    "A separate probe descended into Jupiter by parachute. Galileo relayed the measurements and used its own cameras and magnetic sensors to investigate the large moons.",
    "7 Dec 1995",
    "The atmospheric probe transmitted for nearly an hour as pressure and temperature climbed. The orbiter began its tour of Jupiter the same day.",
    "https://science.nasa.gov/mission/galileo/"
  ],
  "Pioneer 10": [
    "Flyby probe",
    "The spacecraft spun for stability. Its imaging photopolarimeter used that rotation to scan narrow strips of Jupiter that scientists assembled into pictures on Earth.",
    "4 Dec 1973 UTC",
    "The probe swept past Jupiter and measured the intense belts of trapped particles that later missions would have to withstand.",
    "https://science.nasa.gov/mission/pioneer-10/"
  ],
  "Pioneer 11": [
    "Flyby probe",
    "A close pass over Jupiter’s polar regions redirected the spacecraft toward Saturn. Detectors measured radiation and dust while an imaging instrument scanned the planet and rings.",
    "1 Sep 1979",
    "Pioneer crossed Saturn’s ring plane and passed roughly 21,000 km above the clouds, giving planners useful information for the Voyager flights.",
    "https://science.nasa.gov/mission/pioneer-11/"
  ],
  "InSight": [
    "Geophysical lander",
    "A robotic arm set the SEIS seismometer directly on the ground and covered it against wind and temperature changes. Radio tracking measured tiny shifts in Mars’s rotation.",
    "26 Nov 2018",
    "InSight landed on Elysium Planitia. In April 2019 the seismometer recorded the first likely marsquake detected by the mission.",
    "https://science.nasa.gov/mission/insight/"
  ],
  "Viking 1": [
    "Orbiter and lander",
    "The orbiter photographed candidate landing sites. Once on the ground, the lander used a sampler arm to deliver soil to chemistry and biology experiments.",
    "20 Jul 1976",
    "The lander reached Chryse Planitia after orbital images prompted a change of landing site. It sent back a view of the rocky surface within minutes.",
    "https://science.nasa.gov/mission/viking-1/"
  ],
  "Mariner 4": [
    "Flyby probe",
    "A television camera recorded pictures on magnetic tape for slow transmission to Earth. Changes in the radio signal as the probe passed behind Mars revealed how thin the atmosphere was.",
    "15 Jul 1965 UTC",
    "Mariner swept past Mars and recorded 21 complete pictures and part of a 22nd, showing a heavily cratered stretch of terrain.",
    "https://science.nasa.gov/mission/mariner-4/"
  ],
  "Dawn": [
    "Multi-target orbiter",
    "Ion thrusters accelerated xenon to produce a tiny, sustained push. This allowed Dawn to enter orbit, leave its first target and settle into orbit around a second world.",
    "2011–2015",
    "Dawn orbited Vesta from July 2011 to September 2012, then reached the dwarf planet Ceres in March 2015.",
    "https://science.nasa.gov/mission/dawn/"
  ],
  "DART": [
    "Planetary defense test",
    "The DRACO camera fed images to autonomous navigation software. A small Italian spacecraft, LICIACube, separated before the encounter to observe the debris from a distance.",
    "26 Sep 2022",
    "The spacecraft struck Dimorphos. Astronomers timed changes in brightness as the two asteroids passed in front of each other to measure the orbital change.",
    "https://science.nasa.gov/mission/dart/"
  ],
  "OSIRIS-REx": [
    "Sample return",
    "A jointed arm briefly touched Bennu and released nitrogen gas to stir loose material into a collector. Only the sealed capsule returned to Earth. The spacecraft continued as OSIRIS-APEX.",
    "20 Oct 2020",
    "The spacecraft collected material at Nightingale, a rocky site in Bennu’s northern hemisphere. The capsule later landed in Utah.",
    "https://science.nasa.gov/mission/osiris-rex/"
  ],
  "Lucy": [
    "Asteroid flybys",
    "Two large circular solar arrays power the probe on its long journey. Cameras and spectrometers will compare the sizes, colors, minerals and temperatures of the Trojan asteroids.",
    "1 Nov 2023",
    "The first encounter, with main-belt asteroid Dinkinesh, revealed a small companion called Selam made of two lobes touching each other.",
    "https://science.nasa.gov/mission/lucy/"
  ],
  "Kepler": [
    "Transit observatory",
    "A wide-field photometer repeatedly measured the brightness of stars in one patch of sky. Regular dips reveal a planet’s orbital period, and their depth gives its size relative to its star.",
    "2013–2014",
    "After losing a second pointing wheel, engineers balanced the spacecraft against sunlight pressure. The new K2 survey observed successive fields along the ecliptic.",
    "https://science.nasa.gov/mission/kepler/"
  ],
  "Spitzer Space Telescope": [
    "Infrared observatory",
    "An 85 cm telescope followed Earth around the Sun. Liquid helium cooled the instruments so their own thermal radiation would not overwhelm faint infrared signals.",
    "May 2009",
    "The helium ran out. Two short-wavelength channels of the infrared camera could still work, extending observations for more than a decade.",
    "https://science.nasa.gov/mission/spitzer/"
  ],
  "Sputnik 1": [
    "Earth satellite",
    "Four antennas extended from a polished metal sphere weighing about 83.6 kg. Two battery-powered transmitters broadcast pulses that radio operators could pick up from the ground.",
    "Oct 1957",
    "The satellite circled Earth in roughly 96 minutes. The broadcasts stopped when the batteries ran down, but the sphere stayed in orbit until January.",
    "https://nssdc.gsfc.nasa.gov/planetary/chronology.html"
  ],
  "Vostok 1": [
    "Crewed orbital flight",
    "The spherical descent module carried a single cosmonaut. Automatic systems controlled the flight, with manual controls available in case of an emergency.",
    "12 Apr 1961 · Reentry",
    "After the braking maneuver, the capsule descended into the atmosphere. Gagarin ejected at about 7 km altitude and landed under his own parachute.",
    "https://www.esa.int/articles/about-us/who-we-are/history/the-flight-of-vostok-1"
  ],
  "Luna 2": [
    "Lunar impactor",
    "Particle detectors and a magnetometer sampled space between Earth and the Moon. The rocket stage released sodium vapor to produce a bright cloud that observers could track from Earth.",
    "13 Sep 1959 UTC",
    "The signal stopped when the probe struck the Moon near the Sea of Rains. It was already 14 September in Moscow.",
    "https://www.nasa.gov/wp-content/uploads/2018/09/beyond-earth-tagged.pdf#page=32"
  ],
  "Luna 3": [
    "Photographic flyby",
    "The spacecraft used two lenses with different focal lengths. After exposure, an onboard laboratory processed the film and an optical scanner converted each frame to radio signals.",
    "7 Oct 1959",
    "With the far side lit by the Sun, Luna 3 took 29 photographs. The spacecraft transmitted images as it approached Earth again.",
    "https://www.nasa.gov/wp-content/uploads/2018/09/beyond-earth-tagged.pdf#page=33"
  ],
  "Luna 9": [
    "Lunar lander",
    "An inflatable cushion protected the landing capsule. After it came to rest, hinged covers opened and a rotating mirror scanned the horizon for a television camera.",
    "3 Feb 1966",
    "The capsule landed in Oceanus Procellarum. Its images showed that the surface could support the craft without it sinking into deep dust.",
    "https://science.nasa.gov/wp-content/uploads/2023/09/DSC_monograph24.pdf#page=65"
  ],
  "Luna 16": [
    "Sample return",
    "A robotic drill collected a narrow soil core and transferred it to a sealed return container. A small rocket launched the sample directly toward Earth from the lunar surface.",
    "20 Sep 1970",
    "Luna 16 landed on Mare Fecunditatis. Its return stage departed the following day, and the capsule parachuted into Kazakhstan on 24 September.",
    "https://science.nasa.gov/photojournal/luna-16/"
  ],
  "Chang’e 5": [
    "Sample return",
    "A scoop gathered surface material and a drill sampled below it. An ascent vehicle carried the sealed material to a waiting orbiter for transfer to an Earth return capsule.",
    "1 Dec 2020",
    "The lander reached a volcanic plain near Mons Rümker in Oceanus Procellarum. Its ascent vehicle left the surface two days later.",
    "https://www.cnsa.gov.cn/english/n6465719/c6810963/content.html"
  ],
  "Tianwen-2": [
    "Asteroid sample collection",
    "Cameras and spectrometers mapped the asteroid’s shape and surface. Autonomous guidance matched the rotating surface before the craft briefly touched down and backed away.",
    "5 Dec 2026",
    "After arriving at 2016 HO3 on 1 July, the probe descended from about 30 m for its first successful collection. The material was still aboard the spacecraft at the archive date.",
    "https://www.cnsa.gov.cn/n6758823/n6758838/c10820602/content.html"
  ],
  "BepiColombo": [
    "Dual orbiter",
    "ESA’s Mercury Planetary Orbiter studies the surface and interior. JAXA’s spinning Mio spacecraft investigates charged particles and magnetic fields around the planet.",
    "Jan 2025",
    "The sixth Mercury flyby completed a sequence of close passes that used the planet’s gravity to adjust the spacecraft’s path before orbital insertion.",
    "https://www.esa.int/articles/about-us/directorates/science/bepicolombo/bepicolombo-factsheet"
  ],
  "Mangalyaan": [
    "Mars orbiter",
    "Five instruments included the Mars Colour Camera and a thermal infrared spectrometer. The highly elliptical orbit gave the camera both close views and perspectives on the whole disk.",
    "24 Sep 2014",
    "A braking maneuver put the spacecraft into orbit around Mars after a journey of about ten months from Earth.",
    "https://www.isro.gov.in/mission_payloads.html"
  ],
  "Apollo 8": [
    "Crewed lunar orbit",
    "Frank Borman, Jim Lovell and William Anders flew the command and service module without a lunar lander. They used onboard navigation and photographed potential landing terrain.",
    "24 Dec 1968",
    "The crew fired the engine behind the Moon, out of contact with Earth, to enter lunar orbit. Anders took the famous color Earthrise photograph on the fourth circuit.",
    "https://www.nasa.gov/mission/apollo-8/"
  ],
  "Apollo 13": [
    "Crewed lunar flyby",
    "Jim Lovell, Jack Swigert and Fred Haise conserved the command module Odyssey’s batteries for reentry. They adapted carbon dioxide filters from Odyssey to work inside the lunar module Aquarius.",
    "14 Apr 1970 UTC",
    "Following the oxygen tank failure, the crew used Aquarius’s descent engine to return to a path that would carry them around the Moon and back toward Earth.",
    "https://www.nasa.gov/missions/apollo/apollo-13-mission-details/"
  ],
  "Apollo 15": [
    "Crewed landing",
    "David Scott and James Irwin drove an electric rover during three excursions while Alfred Worden operated cameras and other mapping instruments from lunar orbit.",
    "30 Jul 1971",
    "Falcon landed near Hadley Rille and the Apennine mountains. During the return journey Worden made a spacewalk to retrieve film from the service module.",
    "https://www.nasa.gov/mission/apollo-15/"
  ],
  "Apollo 17": [
    "Crewed landing",
    "Eugene Cernan and geologist Harrison Schmitt explored the valley by rover. Ronald Evans remained in orbit aboard America, mapping the Moon with cameras and a radar sounder.",
    "11 Dec 1972",
    "Challenger landed in Taurus–Littrow. During the second excursion Schmitt spotted orange soil beside Shorty crater.",
    "https://www.nasa.gov/missions/apollo/apollo-17-mission-details/"
  ],
  "Hope": [
    "Atmospheric orbiter",
    "The EXI camera tracks clouds and dust. The EMIRS infrared spectrometer measures temperatures and the EMUS ultraviolet spectrometer tracks gases escaping from the upper atmosphere.",
    "9 Feb 2021",
    "Hope entered orbit around Mars. Its wide science orbit lets it observe different regions at different local times, linking weather below to changes high above.",
    "https://lasp.colorado.edu/missions/emm-hope/"
  ],
  "Aditya-L1": [
    "Solar observatory",
    "Four instruments observe sunlight and three sample local particles and magnetic fields. The VELC coronagraph blocks the bright solar disk to reveal the faint outer atmosphere.",
    "6 Jan 2024",
    "The spacecraft entered a halo orbit around the Sun–Earth L1 point, about 1.5 million km from Earth toward the Sun, giving it a continuous view of the Sun.",
    "https://www.isro.gov.in/ISRO_EN/Aditya_L1.html?timeline=timeline"
  ],
  "Venera 7": [
    "Atmospheric lander",
    "A heavily reinforced capsule shielded instruments from the pressure and heat. A parachute slowed the descent but failed before touchdown, leaving the capsule to hit the ground hard.",
    "15 Dec 1970",
    "Engineers recovered a weak signal from the surface in recorded radio data. It indicated a temperature of roughly 475 °C.",
    "https://www.nasa.gov/wp-content/uploads/2023/04/sp-4524.pdf#page=93"
  ],
  "Artemis II": [
    "Crewed lunar flyby",
    "Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen flew Orion on the first crewed launch of the Space Launch System. They practiced manual handling in Earth orbit before departing for the Moon.",
    "6 Apr 2026",
    "Orion passed behind the Moon, briefly losing radio contact with Earth. The crew documented lunar features before following a return path toward Earth.",
    "https://www.nasa.gov/blogs/missions/2026/04/07/artemis-ii-flight-day-7-crew-makes-long%E2%80%91distance-call-begins-return/"
  ],
  "Juno": [
    "Polar orbiter",
    "Three large solar arrays power the spacecraft. Its microwave radiometer looks beneath the clouds, while changes in the radio signal reveal how Jupiter’s gravity affects the spacecraft’s speed.",
    "5 Jul 2016 UTC",
    "A main engine burn placed Juno in a polar orbit. The elongated path brings it close to the cloud tops for observations and then carries it away from the strongest radiation.",
    "https://www.jpl.nasa.gov/news/press_kits/juno/overview/"
  ]
}
