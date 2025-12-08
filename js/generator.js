const PatternGenerator = {
    canvas: null,
    ctx: null,
    animationFrameId: null,
    shapes: [],

    init: function(canvasElement) {
        this.canvas = canvasElement;
        this.ctx = this.canvas.getContext('2d');
    },

    clear: function() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.shapes = [];
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    },

    generate: function(options) {
        this.clear();

        const {
            shapeType,
            density,
            size,
            spacing,
            colorScheme,
            seed,
            animate,
            symmetry
        } = options;

        const cols = Math.floor(this.canvas.width / spacing);
        const rows = Math.floor(this.canvas.height / spacing);
        const totalShapes = Math.min(density, cols * rows);

        this.shapes = [];

        for (let i = 0; i < totalShapes; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);

            const x = col * spacing + spacing / 2;
            const y = row * spacing + spacing / 2;

            const shapeSize = size + (Colors.seededRandom(seed + i) * 20 - 10);
            const color = Colors.getColor(colorScheme, i, totalShapes, seed);

            this.shapes.push({
                type: shapeType,
                x: x,
                y: y,
                size: shapeSize,
                color: color,
                alpha: animate ? 0 : 1,
                targetAlpha: 1
            });

            if (symmetry) {
                const mirrorX = this.canvas.width - x;
                this.shapes.push({
                    type: shapeType,
                    x: mirrorX,
                    y: y,
                    size: shapeSize,
                    color: color,
                    alpha: animate ? 0 : 1,
                    targetAlpha: 1
                });
            }
        }

        if (animate) {
            this.animate();
        } else {
            this.draw();
        }
    },

    draw: function() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let shape of this.shapes) {
            this.ctx.save();
            this.ctx.globalAlpha = shape.alpha;
            Shapes.draw(this.ctx, shape.type, shape.x, shape.y, shape.size, shape.color);
            this.ctx.restore();
        }
    },

    animate: function() {
        let allComplete = true;

        for (let shape of this.shapes) {
            if (shape.alpha < shape.targetAlpha) {
                shape.alpha += 0.02;
                allComplete = false;
            }
        }

        this.draw();

        if (!allComplete) {
            this.animationFrameId = requestAnimationFrame(() => this.animate());
        }
    },

    export: function() {
        const link = document.createElement('a');
        link.download = 'pattern.png';
        link.href = this.canvas.toDataURL();
        link.click();
    }
};
