# ORBIT

Open Orbit.html directly, or serve the files in orbit/dist together. No API key or network connection is necessary to browse. Source links require internet access.

## Coverage

This edition covers flights and selected payloads through 16 December 2026. Coverage.csv maps the 193 UN members and two observer states to their records. Six additional rows cover historical programs, regions and European partnerships. A zero is a gap in this archive. It makes no assertion about a nation's participation in space science.

The starting points for the audit were the [UN membership directory](https://research.un.org/en/unmembers/currentmembers), the [first satellite index](https://en.wikipedia.org/wiki/List_of_first_satellites_by_country), [NASA Mars chronology](https://nssdc.gsfc.nasa.gov/planetary/chronology_mars.html), [NASA Venus chronology](https://nssdc.gsfc.nasa.gov/planetary/chronology_venus.html) and [NASA lunar list](https://science.nasa.gov/moon/missions/). Missions.csv includes profile references. These include operator publications, historical reviews, satellite indexes and tracking records. A source may cover only part of a profile.

Counts are records, including flights, independently significant payloads and extensions. For example, Ingenuity and Perseverance have separate records. Lunokhod 1 and 2 appear within Luna 17 and 21. The chronology checks include named launches and attempts through the cutoff, including science flybys and test vehicles. The lunar comparison excludes unnamed attempts and Pioneer P-1, a preflight ground loss. Newer missions may be absent from the agency comparison lists. The directory is selective for Earth satellites, human flights, commercial launches and partners. A regional agency is credited separately from documented participants. Country tags do not indicate every supplier, astronaut nationality, ground station or launch site.

Status is a static assessment. Early failures are included. Completed can include partial outcomes. Some missions have only a year or month for their last activity. An empty end date can mean an active mission, unknown end date or an unsuccessful departure. Launch-to-reentry measurements describe orbital lifetime only.

## Maintenance

Run these commands from the extracted package folder with Python 3 and Node.js installed.

```sh
python3 orbit/package.py
node orbit/audit.cjs
```

The first command embeds the static assets in Orbit.html. The second checks profiles, country counts, selected searches, bookmarks, source URL syntax, chronology membership and offline scripts using a simulated document. It also regenerates the two CSVs. It does not test live URL responses or browser layout. Update orbit/chronologies.json when expanding the comparison lists.

## Exoplanets

Use the Exoplanets tab or open Orbit.html#exoplanets. This separate 22 December 2026 snapshot includes 95 profiles. It uses both tables in the [comparative list](https://en.wikipedia.org/wiki/List_of_potentially_habitable_exoplanets), with additional boundary and ocean-world cases. Planet pages cite catalog entries, research papers and related readings. NASA ADS links search for new papers online. The offline snapshot does not automatically update.

The [Arecibo catalog](https://phl.upr.edu/hwc) informs the size cutoffs. The groups in ORBIT are editorial and differ from Arecibo’s exact sample. Disputed and indirect signals are included for context. Planetary radii and masses use Earth units. Minimum masses come from radial velocity and can underestimate true mass. Equilibrium temperatures depend on modeling assumptions and cannot establish surface climate. Discovery year uses a catalog or initial report year, which can precede peer review. Artwork is illustrative.

Edit orbit/dist/worlds.js for profile data and orbit/dist/explore.js for navigation and filters. The audit also regenerates Exoplanets.csv and checks every profile, grouping, sort order and search controls in a simulated document.
