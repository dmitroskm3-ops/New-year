
class Snowfall {
    constructor(count = 150) {
        this.box = document.querySelector(".box");
        if (!this.box) return;

        this.canvas = document.createElement("canvas");
        this.ctx = this.canvas.getContext("2d");

        this.canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 999;
        `;

        this.box.style.position = "relative";
        this.box.style.overflow = "hidden";
        this.box.appendChild(this.canvas);

        this.count = count;
        this.snowflakes = [];

        this.mouseX = 0;
        this.wind = 0;

        this.resize();

        this.box.addEventListener("mousemove", (e) => {
            const rect = this.box.getBoundingClientRect();
            const x = e.clientX - rect.left;

            this.mouseX = x;
            this.wind = (e.movementX || 0) * 0.15;
        });

        this.box.addEventListener("mouseleave", () => {
            this.wind = 0;
        });

        window.addEventListener("resize", () => this.resize());

        for (let i = 0; i < count; i++) {
            this.snowflakes.push(this.createSnowflake());
        }

        this.animate();
    }

    resize() {
        this.canvas.width = this.box.clientWidth;
        this.canvas.height = this.box.clientHeight;
    }

    createSnowflake() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 4 + 1,
            speed: Math.random() * 2 + 1,
            drift: 0
        };
    }

    animate() {
        this.ctx.clearRect(
            0, 0,
            this.canvas.width,
            this.canvas.height
        );

        // Плавное изменение ветра
        this.wind *= 0.98;

        this.snowflakes.forEach(snow => {
            snow.drift += (this.wind - snow.drift) * 0.05;

            this.ctx.beginPath();
            this.ctx.arc(
                snow.x,
                snow.y,
                snow.size,
                0,
                Math.PI * 2
            );

            this.ctx.fillStyle = "white";
            this.ctx.shadowBlur = 5;
            this.ctx.shadowColor = "white";
            this.ctx.fill();

            snow.y += snow.speed;
            snow.x += snow.drift;

            if (snow.y > this.canvas.height) {
                snow.y = -10;
                snow.x = Math.random() * this.canvas.width;
            }

            if (snow.x > this.canvas.width) snow.x = 0;
            if (snow.x < 0) snow.x = this.canvas.width;
        });

        this.ctx.shadowBlur = 0;

        requestAnimationFrame(() => this.animate());
    }
}

new Snowfall(300);
