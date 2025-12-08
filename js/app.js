document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('patternCanvas');

    PatternGenerator.init(canvas);
    Controls.init();

    Controls.generate();
});
