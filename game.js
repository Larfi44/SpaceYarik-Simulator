document.addEventListener('DOMContentLoaded', () => {
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: 'game-container',
        scene: {
            preload: preload,
            create: create,
            update: update
        }
    };

    const game = new Phaser.Game(config);

    const AU = 149.6e9; // Astronomical Unit in meters
    const SCALE = 250 / AU; // 250 pixels = 1 AU
    let timeScale = 3600 * 6; // 1 second = 6 hours

    let celestialBodies = [];
    let spaceship;
    let cursors;
    let keyT, keyY;

    function preload () {
        // No images to load for now
    }

    function createBody(bodyData, scene) {
        const body = scene.add.circle(0, 0, 10, 0xffffff);
        body.setInteractive();
        body.on('pointerdown', () => showInfo(bodyData, body));
        body.data = bodyData;
        return body;
    }

    function validateData() {
        for (const bodyName in bodies) {
            const body = bodies[bodyName];
            if (!body.name || !body.type || !body.mass || !body.radius) {
                console.error(`Invalid data for body: ${bodyName}`);
            }
        }
    }

    function create () {
        console.log("Phaser create function called.");
        this.cameras.main.setBackgroundColor('#000000');
        this.add.rectangle(400, 300, 100, 100, 0xff0000); // Red rectangle at center of 800x600 game

        // Camera
        this.cameras.main.setZoom(1); // Default zoom
        this.cameras.main.centerOn(400, 300); // Center on the rectangle

        // Temporarily remove all other creation logic
        // validateData();
        // ... (rest of the original create function content, commented out or removed)
    }

    function showInfo(data, object) {
        // ... (original showInfo function content) ...
    }

    const SPACESHIP_THRUST = 10000;

    function update (time, delta) {
        // ... (original update function content) ...
    }
});
