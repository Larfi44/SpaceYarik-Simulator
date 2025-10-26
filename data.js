const G = 6.67430e-11;

const bodies = {
    sun: {
        name: "Sun",
        type: "star",
        mass: 1.989e30,
        radius: 696340,
        description: "The Sun is the star at the center of the Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core.",
        temperature: "5,500 °C (surface)",
        day: "25 days (equator)",
        year: "N/A"
    },
    mercury: {
        name: "Mercury",
        type: "planet",
        mass: 3.3011e23,
        radius: 2439.7,
        description: "Mercury is the smallest planet in our Solar System and the closest to the Sun.",
        temperature: "-173 to 427 °C",
        day: "59 Earth days",
        year: "88 Earth days",
        orbit: {
            semiMajorAxis: 57.9e6,
            eccentricity: 0.2056,
            period: 88
        }
    },
    venus: {
        name: "Venus",
        type: "planet",
        mass: 4.8675e24,
        radius: 6051.8,
        description: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty.",
        temperature: "462 °C",
        day: "243 Earth days",
        year: "225 Earth days",
        orbit: {
            semiMajorAxis: 108.2e6,
            eccentricity: 0.0067,
            period: 225
        }
    },
    earth: {
        name: "Earth",
        type: "planet",
        mass: 5.972e24,
        radius: 6371,
        description: "Our home planet, Earth is a rocky, terrestrial planet. It is the only planet in our solar system known to harbor life.",
        temperature: "15 °C (average)",
        day: "24 hours",
        year: "365.25 days",
        orbit: {
            semiMajorAxis: 149.6e6,
            eccentricity: 0.0167,
            period: 365.25
        }
    },
    mars: {
        name: "Mars",
        type: "planet",
        mass: 6.4171e23,
        radius: 3389.5,
        description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being only larger than Mercury.",
        temperature: "-63 °C",
        day: "24.6 hours",
        year: "687 Earth days",
        orbit: {
            semiMajorAxis: 227.9e6,
            eccentricity: 0.0934,
            period: 687
        }
    },
    jupiter: {
        name: "Jupiter",
        type: "planet",
        mass: 1.8982e27,
        radius: 69911,
        description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System.",
        temperature: "-145 °C",
        day: "9.9 hours",
        year: "11.86 Earth years",
        orbit: {
            semiMajorAxis: 778.5e6,
            eccentricity: 0.0489,
            period: 4331
        }
    },
    saturn: {
        name: "Saturn",
        type: "planet",
        mass: 5.6834e26,
        radius: 58232,
        description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter.",
        temperature: "-178 °C",
        day: "10.7 hours",
        year: "29.4 Earth years",
        orbit: {
            semiMajorAxis: 1432e6,
            eccentricity: 0.0565,
            period: 10759
        }
    },
    uranus: {
        name: "Uranus",
        type: "planet",
        mass: 8.6810e25,
        radius: 25362,
        description: "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System.",
        temperature: "-224 °C",
        day: "17.2 hours",
        year: "84 Earth years",
        orbit: {
            semiMajorAxis: 2867e6,
            eccentricity: 0.0471,
            period: 30687
        }
    },
    neptune: {
        name: "Neptune",
        type: "planet",
        mass: 1.0241e26,
        radius: 24622,
        description: "Neptune is the eighth and farthest-known Solar planet from the Sun.",
        temperature: "-214 °C",
        day: "16.1 hours",
        year: "164.8 Earth years",
        orbit: {
            semiMajorAxis: 4515e6,
            eccentricity: 0.0086,
            period: 60190
        }
    },
    pluto: {
        name: "Pluto",
        type: "dwarfPlanet",
        mass: 1.30900e22,
        radius: 1188.3,
        description: "Pluto is a dwarf planet in the Kuiper belt, a ring of bodies beyond the orbit of Neptune.",
        temperature: "-229 °C",
        day: "153.3 hours",
        year: "248 Earth years",
        orbit: {
            semiMajorAxis: 5906.4e6,
            eccentricity: 0.2488,
            period: 90560
        }
    },
    eris: {
        name: "Eris",
        type: "dwarfPlanet",
        mass: 1.66e22,
        radius: 1163,
        description: "Eris is the most massive and second-largest known dwarf planet in the Solar System.",
        temperature: "-243.2 °C",
        day: "25.9 hours",
        year: "557 Earth years",
        orbit: {
            semiMajorAxis: 10125e6,
            eccentricity: 0.441,
            period: 203830
        }
    },
    haumea: {
        name: "Haumea",
        type: "dwarfPlanet",
        mass: 4.006e21,
        radius: 816,
        description: "Haumea is a dwarf planet located beyond Neptune's orbit. It is notable for its elongated shape.",
        temperature: "-241 °C",
        day: "3.9 hours",
        year: "285 Earth years",
        orbit: {
            semiMajorAxis: 6452e6,
            eccentricity: 0.1912,
            period: 104100
        }
    },
    ceres: {
        name: "Ceres",
        type: "dwarfPlanet",
        mass: 9.393e20,
        radius: 469.7,
        description: "Ceres is the largest object in the asteroid belt that lies between the orbits of Mars and Jupiter.",
        temperature: "-105 °C",
        day: "9 hours",
        year: "4.6 Earth years",
        orbit: {
            semiMajorAxis: 413.7e6,
            eccentricity: 0.0758,
            period: 1680
        }
    },
    salacia: {
        name: "Salacia",
        type: "dwarfPlanet",
        mass: 4.66e20,
        radius: 423,
        description: "Salacia is a large trans-Neptunian object in the Kuiper belt.",
        temperature: "-238 °C",
        day: "6.1 hours",
        year: "274 Earth years",
        orbit: {
            semiMajorAxis: 6275e6,
            eccentricity: 0.108,
            period: 100000
        }
    },
    sedna: {
        name: "Sedna",
        type: "dwarfPlanet",
        mass: 1e21,
        radius: 498,
        description: "Sedna is a dwarf planet in the outer reaches of the Solar System, and one of the most distant-known objects in the Solar System.",
        temperature: "-240 °C",
        day: "10.3 hours",
        year: "11400 Earth years",
        orbit: {
            semiMajorAxis: 78.6e9,
            eccentricity: 0.855,
            period: 4163000
        }
    },
    makemake: {
        name: "Makemake",
        type: "dwarfPlanet",
        mass: 3.1e21,
        radius: 715,
        description: "Makemake is a dwarf planet located in the Kuiper Belt, a region of icy bodies beyond the orbit of Neptune.",
        temperature: "-243.2 °C",
        day: "22.5 hours",
        year: "305 Earth years",
        orbit: {
            semiMajorAxis: 6847e6,
            eccentricity: 0.159,
            period: 111400
        }
    },
    gonggong: {
        name: "Gonggong",
        type: "dwarfPlanet",
        mass: 1.75e21,
        radius: 615,
        description: "Gonggong is a dwarf planet, a member of the scattered disc beyond Neptune.",
        temperature: "-239 °C",
        day: "22.4 hours",
        year: "554 Earth years",
        orbit: {
            semiMajorAxis: 10076e6,
            eccentricity: 0.503,
            period: 202300
        }
    },
    hygiea: {
        name: "Hygiea",
        type: "dwarfPlanet",
        mass: 8.74e19,
        radius: 215,
        description: "Hygiea is a major asteroid and possible dwarf planet located in the main asteroid belt.",
        temperature: "-100 °C",
        day: "13.8 hours",
        year: "5.56 Earth years",
        orbit: {
            semiMajorAxis: 470.3e6,
            eccentricity: 0.117,
            period: 2030
        }
    },
    moon: {
        name: "Moon",
        type: "moon",
        mass: 7.342e22,
        radius: 1737.4,
        description: "The Moon is Earth's only natural satellite. It is the fifth largest satellite in the Solar System.",
        temperature: "-233 to 123 °C",
        day: "27.3 days",
        year: "27.3 days",
        orbit: {
            parent: "Earth",
            semiMajorAxis: 384400,
            eccentricity: 0.0549,
            period: 27.3
        }
    },
    phobos: {
        name: "Phobos",
        type: "moon",
        mass: 1.0659e16,
        radius: 11.2667,
        description: "Phobos is the larger and closer of Mars's two moons.",
        temperature: "-40 °C",
        day: "7.65 hours",
        year: "0.319 Earth days",
        orbit: {
            parent: "Mars",
            semiMajorAxis: 9377.2,
            eccentricity: 0.0151,
            period: 0.319
        }
    },
    deimos: {
        name: "Deimos",
        type: "moon",
        mass: 1.4762e15,
        radius: 6.2,
        description: "Deimos is the smaller and more distant of Mars's two moons.",
        temperature: "-40 °C",
        day: "30.3 hours",
        year: "1.26 Earth days",
        orbit: {
            parent: "Mars",
            semiMajorAxis: 23463.2,
            eccentricity: 0.00033,
            period: 1.26
        }
    },
    io: {
        name: "Io",
        type: "moon",
        mass: 8.9319e22,
        radius: 1821.6,
        description: "Io is the innermost and third-largest of the four Galilean moons of the planet Jupiter.",
        temperature: "-163 °C",
        day: "42.5 hours",
        year: "1.77 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 421700,
            eccentricity: 0.0041,
            period: 1.77
        }
    },
    europa: {
        name: "Europa",
        type: "moon",
        mass: 4.8e22,
        radius: 1560.8,
        description: "Europa is the smallest of the four Galilean moons orbiting Jupiter, and the sixth-closest to the planet.",
        temperature: "-171 °C",
        day: "85.2 hours",
        year: "3.55 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 671034,
            eccentricity: 0.009,
            period: 3.55
        }
    },
    ganymede: {
        name: "Ganymede",
        type: "moon",
        mass: 1.4819e23,
        radius: 2631.2,
        description: "Ganymede is the largest moon in the Solar System.",
        temperature: "-163 °C",
        day: "171.7 hours",
        year: "7.15 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 1070400,
            eccentricity: 0.0013,
            period: 7.15
        }
    },
    callisto: {
        name: "Callisto",
        type: "moon",
        mass: 1.0759e23,
        radius: 2410.3,
        description: "Callisto is the second-largest moon of Jupiter, after Ganymede.",
        temperature: "-139.2 °C",
        day: "400.5 hours",
        year: "16.69 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 1882700,
            eccentricity: 0.0074,
            period: 16.69
        }
    },
    amalthea: {
        name: "Amalthea",
        type: "moon",
        mass: 2.08e18,
        radius: 83.5,
        description: "Amalthea is the third moon of Jupiter in order of distance from the planet.",
        temperature: "-155 °C",
        day: "11.9 hours",
        year: "0.5 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 181400,
            eccentricity: 0.00319,
            period: 0.5
        }
    },
    sinope: {
        name: "Sinope",
        type: "moon",
        mass: 7.77e16,
        radius: 19,
        description: "Sinope is a retrograde irregular satellite of Jupiter.",
        temperature: "-155 °C",
        day: "unknown",
        year: "758 Earth days",
        orbit: {
            parent: "Jupiter",
            semiMajorAxis: 23939000,
            eccentricity: 0.250,
            period: 758
        }
    },
    titan: {
        name: "Titan",
        type: "moon",
        mass: 1.3452e23,
        radius: 2574.7,
        description: "Titan is the largest moon of Saturn and the second-largest natural satellite in the Solar System.",
        temperature: "-179.5 °C",
        day: "15.9 Earth days",
        year: "15.9 Earth days",
        orbit: {
            parent: "Saturn",
            semiMajorAxis: 1221870,
            eccentricity: 0.0288,
            period: 15.9
        }
    },
    rhea: {
        name: "Rhea",
        type: "moon",
        mass: 2.306e21,
        radius: 763.8,
        description: "Rhea is the second-largest moon of Saturn and the ninth-largest moon in the Solar System.",
        temperature: "-174 °C",
        day: "4.5 Earth days",
        year: "4.5 Earth days",
        orbit: {
            parent: "Saturn",
            semiMajorAxis: 527040,
            eccentricity: 0.001,
            period: 4.5
        }
    }
};