let video;
let handPose;
let hands = [];
let isModelReady = false;

let systemStress = 0;
let targetStress = 0; 

let particles = [];
const numParticles = 800;

class Particle {
    constructor() {
        this.init();
    }
    init() {
        this.pos = createVector(random(width), random(height));
        this.vel = p5.Vector.random2D();
        this.acc = createVector(0, 0);
        this.baseMaxSpeed = 2;
    }

    applyForce(force) {
        this.acc.add(force);
    }

    update(handPos) {

        if (systemStress > 0.4 && handPos) {
            let d = dist(this.pos.x, this.pos.y, handPos.x, handPos.y);
            if (d < 200) {
                let flee = p5.Vector.sub(this.pos, handPos);
                flee.normalize();
                
                let fleeStrength = map(systemStress, 0.4, 1, 0, 2.5);
                flee.mult(fleeStrength);
                this.applyForce(flee);
            }
        }


        let maxSpeed = map(systemStress, 0, 1, this.baseMaxSpeed, 15);

        if (systemStress > 0.6) {
            let jitter = map(systemStress, 0.6, 1, 0, 4);
            this.applyForce(p5.Vector.random2D().mult(jitter));
        }

        this.applyForce(p5.Vector.random2D().mult(0.1));

        this.vel.add(this.acc);
        this.vel.limit(maxSpeed);
        this.pos.add(this.vel);
        this.acc.mult(0);

        if (this.pos.x < 0) this.pos.x = width;
        if (this.pos.x > width) this.pos.x = 0;
        if (this.pos.y < 0) this.pos.y = height;
        if (this.pos.y > height) this.pos.y = 0;
    }

    display() {
        let r = map(systemStress, 0, 1, 120, 255);
        let g = map(systemStress, 0.8, 1, 0, 80); 
        let alpha = map(systemStress, 0, 1, 100, 255);
        let size = map(systemStress, 0, 1, 2, 5);

        stroke(r, g, 0, alpha);
        strokeWeight(size);
        point(this.pos.x, this.pos.y);
    }
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    handPose = ml5.handPose(video, { flipped: true }, () => {
        isModelReady = true;
        document.getElementById('status').innerText = "Gesture ≠ Control";
        handPose.detectStart(video, (results) => { hands = results; });
    });

    for (let i = 0; i < numParticles; i++) particles.push(new Particle());
}

function draw() {
    background(0, 45); 

    let currentHandPos = updateSystemState();

    for (let p of particles) {
        p.update(currentHandPos);
        p.display();
    }

    drawCameraPreview();
}

function updateSystemState() {
    let mappedHandPos = null;

    if (hands && hands.length > 0) {
        let hand = hands[0];
        let tip = hand.index_finger_tip || (hand.keypoints ? hand.keypoints[8] : null);

        if (tip) {
            mappedHandPos = createVector(
                map(tip.x, 0, 640, 0, width),
                map(tip.y, 0, 480, 0, height)
            );

            let d = dist(tip.x, tip.y, this.lastX || tip.x, this.lastY || tip.y);
            this.lastX = tip.x;
            this.lastY = tip.y;

            if (d > 2) {
                targetStress += d * 0.006; 
            }
        }
    }

    targetStress -= 0.008; 
    targetStress = constrain(targetStress, 0, 1);
    systemStress = lerp(systemStress, targetStress, 0.03);

    return mappedHandPos;
}

function drawCameraPreview() {
    push();
    let pW = 200; 
    let pH = 150;
    let pM = 20;
    let x = width - pW - pM;
    let y = pM;

    push();
    translate(x + pW, y); 
    scale(-1, 1);
    image(video, 0, 0, pW, pH);
    pop();

    if (isModelReady && hands && hands.length > 0) {
        drawSkeleton(hands[0], x, y, pW, pH);
    }

    noFill();
    stroke(255, 0, 0, 40);
    rect(x, y, pW, pH);
    pop();
}

function drawSkeleton(hand, x, y, w, h) {
    stroke(255, 0, 0, 180); 
    strokeWeight(2);

    const connections = [
        [0, 1], [1, 2], [2, 3], [3, 4],   
        [0, 5], [5, 6], [6, 7], [7, 8],
        [5, 9], [9, 10], [10, 11], [11, 12],
        [9, 13], [13, 14], [14, 15], [15, 16],
        [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]
    ];

    for (let conn of connections) {
        let p1 = hand.keypoints[conn[0]];
        let p2 = hand.keypoints[conn[1]];
        if (p1 && p2) {
            line(
                map(p1.x, 0, 640, 0, w) + x,
                map(p1.y, 0, 480, 0, h) + y,
                map(p2.x, 0, 640, 0, w) + x,
                map(p2.y, 0, 480, 0, h) + y
            );
        }
    }

    strokeWeight(4);
    for (let kp of hand.keypoints) {
        point(
            map(kp.x, 0, 640, 0, w) + x,
            map(kp.y, 0, 480, 0, h) + y
        );
    }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }