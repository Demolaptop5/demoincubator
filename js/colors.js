const Colors = {
    seededRandom: function(seed) {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    },

    random: function(seed) {
        const r = Math.floor(this.seededRandom(seed) * 256);
        const g = Math.floor(this.seededRandom(seed + 1) * 256);
        const b = Math.floor(this.seededRandom(seed + 2) * 256);
        return `rgb(${r}, ${g}, ${b})`;
    },

    gradient: function(index, total, seed) {
        const hue = (360 / total) * index;
        const saturation = 70 + this.seededRandom(seed) * 30;
        const lightness = 50 + this.seededRandom(seed + 1) * 20;
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },

    monochrome: function(seed) {
        const value = Math.floor(this.seededRandom(seed) * 256);
        return `rgb(${value}, ${value}, ${value})`;
    },

    complementary: function(seed) {
        const baseHue = this.seededRandom(seed) * 360;
        const variation = this.seededRandom(seed + 1) * 60 - 30;
        const hue = (baseHue + variation) % 360;
        const saturation = 60 + this.seededRandom(seed + 2) * 30;
        const lightness = 45 + this.seededRandom(seed + 3) * 20;
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },

    pastel: function(seed) {
        const hue = this.seededRandom(seed) * 360;
        const saturation = 50 + this.seededRandom(seed + 1) * 30;
        const lightness = 75 + this.seededRandom(seed + 2) * 15;
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },

    getColor: function(scheme, index, total, seed) {
        switch (scheme) {
            case 'random':
                return this.random(seed + index);
            case 'gradient':
                return this.gradient(index, total, seed);
            case 'monochrome':
                return this.monochrome(seed + index);
            case 'complementary':
                return this.complementary(seed + index);
            case 'pastel':
                return this.pastel(seed + index);
            default:
                return this.random(seed + index);
        }
    }
};
