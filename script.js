
window.addEventListener("DOMContentLoaded", () => {

    const left = document.getElementById("leftController");
    const right = document.getElementById("rightController");

    const leftStatus = document.getElementById("leftStatus");
    const rightStatus = document.getElementById("rightStatus");
    const servoStatus = document.getElementById("servoStatus");

    const servos = [
        { name: "Base Rotation", model: "MG996R" },
        { name: "Shoulder", model: "MG996R" },
        { name: "Elbow", model: "MG996R" },
        { name: "Wrist Tilt", model: "SG90" },
        { name: "Wrist Rotation", model: "MG90S" },
        { name: "Gripper", model: "MG90S" }
    ];

    let selected = 0;

    function updateDisplay() {

        servoStatus.setAttribute(
            "value",
            servos.map((s, i) =>
                (i === selected ? "> " : "  ") +
                s.name + ": -- deg"
            ).join("\n")
        );

        rightStatus.setAttribute(
            "value",
            "Selected: " + servos[selected].name
        );
    }

    // Left controller

    left.addEventListener("controllerconnected", () => {
        leftStatus.setAttribute("value", "Connected");
    });

    left.addEventListener("thumbstickmoved", (e) => {

        const x = e.detail.x;
        const y = e.detail.y;

        leftStatus.setAttribute(
            "value",
            "Joystick Input\nX: " + x.toFixed(2) +
            "\nY: " + y.toFixed(2)
        );
    });

    left.addEventListener("controllerdisconnected", () => {
        leftStatus.setAttribute("value", "Disconnected");
    });

    // Right controller

    right.addEventListener("controllerconnected", () => {
        updateDisplay();
    });

    right.addEventListener("abuttondown", () => {
        selected = (selected + 1) % servos.length;
        updateDisplay();
    });

    right.addEventListener("bbuttondown", () => {
        selected =
            (selected + servos.length - 1) % servos.length;

        updateDisplay();
    });

    right.addEventListener("thumbstickmoved", (e) => {

        rightStatus.setAttribute(
            "value",
            servos[selected].name +
            "\nInput: " + e.detail.y.toFixed(2)
        );
    });

    right.addEventListener("controllerdisconnected", () => {
        rightStatus.setAttribute("value", "Disconnected");
    });

    // Network status

    window.addEventListener("offline", () => {

        document.getElementById("connectionStatus")
            .setAttribute("value", "Network disconnected");

        document.getElementById("cameraStatus")
            .setAttribute("value", "Camera unavailable");

        document.getElementById("safetyStatus")
            .setAttribute("value", "CONTROL UNAVAILABLE");
    });

    window.addEventListener("online", () => {

        document.getElementById("connectionStatus")
            .setAttribute("value", "Raspberry Pi: OFFLINE");

        document.getElementById("safetyStatus")
            .setAttribute("value", "CONTROL UNAVAILABLE");
    });

    updateDisplay();
});

// Live camera display

async function attachCameraStream(stream) {

    const video = document.getElementById("robotVideo");
    const panel = document.getElementById("cameraPanel");
    const status = document.getElementById("cameraStatus");

    try {

        video.srcObject = stream;

        await video.play();

        panel.setAttribute("material", {
            src: "#robotVideo",
            shader: "flat",
            color: "#FFFFFF"
        });

        status.setAttribute("visible", false);

    } catch (error) {

        status.setAttribute("visible", true);
        status.setAttribute("value", "Camera unavailable");

        console.error(error);
    }
}
