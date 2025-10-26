const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

let spaceship;
let cursors;

const game = new Phaser.Game(config);

function preload () {
    // No images to load for now
}

function create () {
    this.cameras.main.setBackgroundColor('#000000');

    // Create a texture for the sun
    let sunGraphics = this.add.graphics();
    sunGraphics.fillStyle(0xFFFF00, 1);
    sunGraphics.fillCircle(50, 50, 50);
    sunGraphics.generateTexture('sun', 100, 100);
    sunGraphics.destroy();

    // Create a texture for the ship
    let shipGraphics = this.add.graphics();
    shipGraphics.fillStyle(0xFFFFFF, 1);
    shipGraphics.fillTriangle(0, 30, 15, 0, 30, 30);
    shipGraphics.generateTexture('ship', 30, 30);
    shipGraphics.destroy();

    this.add.sprite(400, 300, 'sun').setOrigin(0.5);

    spaceship = this.physics.add.sprite(400, 150, 'ship');
    spaceship.setDrag(100);
    spaceship.setAngularDrag(100);
    spaceship.setMaxVelocity(200);

    cursors = this.input.keyboard.createCursorKeys();
}

function update () {
    if (cursors.left.isDown) {
        spaceship.setAngularVelocity(-150);
    } else if (cursors.right.isDown) {
        spaceship.setAngularVelocity(150);
    } else {
        spaceship.setAngularVelocity(0);
    }

    if (cursors.up.isDown) {
        this.physics.velocityFromRotation(spaceship.rotation + 1.5, 200, spaceship.body.acceleration);
    } else {
        spaceship.setAcceleration(0);
    }
}
