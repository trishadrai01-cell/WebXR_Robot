
window.addEventListener("DOMContentLoaded", () => {

    const left = document.getElementById("leftController");
    const right = document.getElementById("rightController");

    const leftStatus = document.getElementById("leftStatus");
    const rightStatus = document.getElementById("rightStatus");
    const servoStatus = document.getElementById("servoStatus");

    const servos = [
        { name: "Servo 1", angle: 90 },
        { name: "Servo 2", angle: 90 },
        { name: "Servo 3", angle: 90 },
        { name: "Servo 4", angle: 90 },
        { name: "Servo 5", angle: 90 },
        { name: "Servo 6", angle: 90 }
    ];

    let selected = 0;

    function updateDisplay() {
        servoStatus.setAttribute(
            "value",
            servos.map((s, i) =>
                (i === selected ? "> " : "  ") +
                s.name + ": " + s.angle + " deg"
            ).join("\n")
        );

        rightStatus.setAttribute(
            "value",
            "Selected: Servo " + (selected + 1)
        );
    }

    right.addEventListener("abuttondown", () => {
        selected = (selected + 1) % 6;
        updateDisplay();
    });

    right.addEventListener("bbuttondown", () => {
        selected = (selected + 5) % 6;
        updateDisplay();
    });

    left.addEventListener("thumbstickmoved", (e) => {
        leftStatus.setAttribute(
            "value",
            "X: " + e.detail.x.toFixed(2) +
            "\nY: " + e.detail.y.toFixed(2)
        );
    });

    right.addEventListener("thumbstickmoved", (e) => {
        rightStatus.setAttribute(
            "value",
            "Servo " + (selected + 1) +
            "\nInput: " + e.detail.y.toFixed(2)
        );
    });

    updateDisplay();
});

function attachCameraStream(stream) {

    const video = document.getElementById("robotVideo");
    const panel = document.getElementById("cameraPanel");
    const status = document.getElementById("cameraStatus");

    video.srcObject = stream;

    video.play().then(() => {

        panel.setAttribute("material", {
            src: "#robotVideo",
            shader: "flat",
            color: "#FFFFFF"
        });

        status.setAttribute("visible", false);

    }).catch(() => {

        status.setAttribute("value", "Camera unavailable");

    });
}
