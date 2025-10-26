document.addEventListener('DOMContentLoaded', () => {
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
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
        validateData();
        this.cameras.main.setBackgroundColor('#000000');

        // Create Sun
        let sunData = bodies.sun;
        let sun = createBody(sunData, this);
        sun.setRadius(sunData.radius * SCALE * 50);
        sun.setFillStyle(0xFFFF00);
        sun.data.x = 0;
        sun.data.y = 0;
        sun.data.vx = 0;
        sun.data.vy = 0;
        celestialBodies.push(sun);

        // ... (rest of the create function) ...

        // Camera
        this.cameras.main.setZoom(1); // Adjusted zoom
        this.cameras.main.centerOn(0, 0);
        // this.cameras.main.startFollow(spaceship); // Temporarily removed

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY, deltaZ) => {
            this.cameras.main.zoom *= 1 - deltaY * 0.001;
        });

        document.getElementById('lang-switcher').addEventListener('click', () => {
            if (currentLanguage === 'en') {
                setLanguage('ru');
            } else {
                setLanguage('en');
            }
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            const settingsPanel = document.getElementById('settings-panel');
            settingsPanel.style.display = settingsPanel.style.display === 'none' ? 'block' : 'none';
        });

        document.getElementById('volume-slider').addEventListener('input', (event) => {
            game.sound.volume = event.target.value;
        });
    }

    function showInfo(data, object) {
        let infoPanel = document.getElementById('info-panel');
        infoPanel.style.display = 'block';
        const gravity = (G * data.mass) / ((data.radius * 1000) * (data.radius * 1000));
        infoPanel.innerHTML = `
            <h2>${data.name}</h2>
            <p>Mass: ${data.mass} kg</p>
            <p>Radius: ${data.radius} km</p>
            <p>Gravity: ${gravity.toFixed(2)} m/s²</p>
            <p>Temperature: ${data.temperature}</p>
            <p>Day: ${data.day}</p>
            <p>Year: ${data.year}</p>
            <p>${data.description}</p>
            <button id="navigate-btn">Navigate To</button>
        `;

        document.getElementById('navigate-btn').addEventListener('click', () => {
            game.scene.scenes[0].cameras.main.startFollow(object);
        });
    }

    const SPACESHIP_THRUST = 10000;

    function update (time, delta) {
        const dt = 1 / 60 * timeScale;

        if (keyT.isDown) {
            timeScale *= 1.1;
        }
        if (keyY.isDown) {
            timeScale /= 1.1;
        }

        // Update forces
        for (let i = 0; i < celestialBodies.length; i++) {
            celestialBodies[i].data.fx = 0;
            celestialBodies[i].data.fy = 0;
        }

        for (let i = 0; i < celestialBodies.length; i++) {
            for (let j = i + 1; j < celestialBodies.length; j++) {
                const bodyA = celestialBodies[i];
                const bodyB = celestialBodies[j];

                const dx = bodyB.data.x - bodyA.data.x;
                const dy = bodyB.data.y - bodyA.data.y;
                const distSq = dx * dx + dy * dy;
                const dist = Math.sqrt(distSq);

                if (dist > 0) {
                    const force = (G * bodyA.data.mass * bodyB.data.mass) / distSq;
                    const fx = force * dx / dist;
                    const fy = force * dy / dist;

                    bodyA.data.fx += fx;
                    bodyA.data.fy += fy;
                    bodyB.data.fx -= fx;
                    bodyB.data.fy -= fy;
                }
            }
        }

        // Spaceship controls
        if (cursors.left.isDown) {
            spaceship.data.rotation -= 0.05;
        } else if (cursors.right.isDown) {
            spaceship.data.rotation += 0.05;
        }

        if (cursors.up.isDown) {
            const fx = Math.cos(spaceship.data.rotation) * SPACESHIP_THRUST;
            const fy = Math.sin(spaceship.data.rotation) * SPACESHIP_THRUST;
            spaceship.data.fx += fx;
            spaceship.data.fy += fy;
        }

        // Update positions
        for (let i = 0; i < celestialBodies.length; i++) {
            const body = celestialBodies[i];

            const ax = body.data.fx / body.data.mass;
            const ay = body.data.fy / body.data.mass;

            body.data.vx += ax * dt;
            body.data.vy += ay * dt;

            body.data.x += body.data.vx * dt;
            body.data.y += body.data.vy * dt;

            body.x = body.data.x * SCALE;
            body.y = body.data.y * SCALE;
        }

        spaceship.setRotation(spaceship.data.rotation);
    }
});
