const Controls = {
    elements: {},

    init: function() {
        this.elements = {
            shapeType: document.getElementById('shapeType'),
            density: document.getElementById('density'),
            densityValue: document.getElementById('densityValue'),
            size: document.getElementById('size'),
            sizeValue: document.getElementById('sizeValue'),
            spacing: document.getElementById('spacing'),
            spacingValue: document.getElementById('spacingValue'),
            colorScheme: document.getElementById('colorScheme'),
            seed: document.getElementById('seed'),
            animate: document.getElementById('animate'),
            symmetry: document.getElementById('symmetry'),
            generateBtn: document.getElementById('generateBtn'),
            clearBtn: document.getElementById('clearBtn'),
            exportBtn: document.getElementById('exportBtn'),
            presetsContainer: document.getElementById('presetsContainer')
        };

        this.attachEventListeners();
        this.loadPresets();
    },

    attachEventListeners: function() {
        this.elements.density.addEventListener('input', (e) => {
            this.elements.densityValue.textContent = e.target.value;
        });

        this.elements.size.addEventListener('input', (e) => {
            this.elements.sizeValue.textContent = e.target.value;
        });

        this.elements.spacing.addEventListener('input', (e) => {
            this.elements.spacingValue.textContent = e.target.value;
        });

        this.elements.generateBtn.addEventListener('click', () => {
            this.generate();
        });

        this.elements.clearBtn.addEventListener('click', () => {
            PatternGenerator.clear();
        });

        this.elements.exportBtn.addEventListener('click', () => {
            PatternGenerator.export();
        });
    },

    getOptions: function() {
        return {
            shapeType: this.elements.shapeType.value,
            density: parseInt(this.elements.density.value),
            size: parseInt(this.elements.size.value),
            spacing: parseInt(this.elements.spacing.value),
            colorScheme: this.elements.colorScheme.value,
            seed: parseInt(this.elements.seed.value),
            animate: this.elements.animate.checked,
            symmetry: this.elements.symmetry.checked
        };
    },

    setOptions: function(options) {
        if (options.shapeType) this.elements.shapeType.value = options.shapeType;
        if (options.density) {
            this.elements.density.value = options.density;
            this.elements.densityValue.textContent = options.density;
        }
        if (options.size) {
            this.elements.size.value = options.size;
            this.elements.sizeValue.textContent = options.size;
        }
        if (options.spacing) {
            this.elements.spacing.value = options.spacing;
            this.elements.spacingValue.textContent = options.spacing;
        }
        if (options.colorScheme) this.elements.colorScheme.value = options.colorScheme;
        if (options.seed) this.elements.seed.value = options.seed;
        if (options.animate !== undefined) this.elements.animate.checked = options.animate;
        if (options.symmetry !== undefined) this.elements.symmetry.checked = options.symmetry;
    },

    generate: function() {
        const options = this.getOptions();
        PatternGenerator.generate(options);
    },

    loadPresets: function() {
        if (typeof PRESETS === 'undefined') return;

        this.elements.presetsContainer.innerHTML = '';

        PRESETS.forEach((preset, index) => {
            const btn = document.createElement('button');
            btn.className = 'preset-btn';
            btn.textContent = preset.name;
            btn.addEventListener('click', () => {
                this.setOptions(preset.options);
                this.generate();
            });
            this.elements.presetsContainer.appendChild(btn);
        });
    }
};
