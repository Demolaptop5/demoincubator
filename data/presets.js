const PRESETS = [
    {
        name: "Circles",
        options: {
            shapeType: "circle",
            density: 60,
            size: 25,
            spacing: 50,
            colorScheme: "random",
            seed: 42,
            animate: false,
            symmetry: false
        }
    },
    {
        name: "Stars",
        options: {
            shapeType: "star",
            density: 40,
            size: 35,
            spacing: 60,
            colorScheme: "gradient",
            seed: 777,
            animate: true,
            symmetry: false
        }
    },
    {
        name: "Hexagons",
        options: {
            shapeType: "hexagon",
            density: 80,
            size: 30,
            spacing: 45,
            colorScheme: "complementary",
            seed: 999,
            animate: false,
            symmetry: false
        }
    },
    {
        name: "Symmetry",
        options: {
            shapeType: "mixed",
            density: 50,
            size: 28,
            spacing: 55,
            colorScheme: "pastel",
            seed: 123,
            animate: false,
            symmetry: true
        }
    },
    {
        name: "Monochrome",
        options: {
            shapeType: "square",
            density: 100,
            size: 20,
            spacing: 35,
            colorScheme: "monochrome",
            seed: 555,
            animate: false,
            symmetry: false
        }
    },
    {
        name: "Rainbow",
        options: {
            shapeType: "triangle",
            density: 70,
            size: 32,
            spacing: 48,
            colorScheme: "gradient",
            seed: 888,
            animate: true,
            symmetry: false
        }
    },
    {
        name: "Pastel Mix",
        options: {
            shapeType: "mixed",
            density: 90,
            size: 26,
            spacing: 42,
            colorScheme: "pastel",
            seed: 246,
            animate: false,
            symmetry: false
        }
    },
    {
        name: "Minimal",
        options: {
            shapeType: "circle",
            density: 30,
            size: 40,
            spacing: 70,
            colorScheme: "complementary",
            seed: 111,
            animate: true,
            symmetry: true
        }
    }
];
