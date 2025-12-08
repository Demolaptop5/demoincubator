const Shapes = {
    circle: function(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        ctx.fill();
    },

    square: function(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
    },

    triangle: function(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y - size / 2);
        ctx.lineTo(x + size / 2, y + size / 2);
        ctx.lineTo(x - size / 2, y + size / 2);
        ctx.closePath();
        ctx.fill();
    },

    hexagon: function(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const hx = x + (size / 2) * Math.cos(angle);
            const hy = y + (size / 2) * Math.sin(angle);
            if (i === 0) {
                ctx.moveTo(hx, hy);
            } else {
                ctx.lineTo(hx, hy);
            }
        }
        ctx.closePath();
        ctx.fill();
    },

    star: function(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        const spikes = 5;
        const outerRadius = size / 2;
        const innerRadius = size / 4;

        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (Math.PI / spikes) * i - Math.PI / 2;
            const sx = x + radius * Math.cos(angle);
            const sy = y + radius * Math.sin(angle);

            if (i === 0) {
                ctx.moveTo(sx, sy);
            } else {
                ctx.lineTo(sx, sy);
            }
        }
        ctx.closePath();
        ctx.fill();
    },

    getRandomShape: function() {
        const shapes = ['circle', 'square', 'triangle', 'hexagon', 'star'];
        return shapes[Math.floor(Math.random() * shapes.length)];
    },

    draw: function(ctx, type, x, y, size, color) {
        if (type === 'mixed') {
            type = this.getRandomShape();
        }

        if (this[type]) {
            this[type](ctx, x, y, size, color);
        }
    }
};
