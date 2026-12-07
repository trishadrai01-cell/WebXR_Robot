
window.addEventListener("DOMContentLoaded", () => {

    function setupController(hand) {

        const controller =
            document.getElementById(hand + "Controller");

        const status =
            document.getElementById(hand + "Status");

        function update(message) {
            status.setAttribute("value", hand + ": " + message);
            console.log(hand, message);
        }

        controller.addEventListener("controllerconnected", () => {
            update("Connected");
        });

        controller.addEventListener("triggerdown", () => {
            update("Trigger pressed");
        });

        controller.addEventListener("gripdown", () => {
            update("Grip pressed");
        });

        controller.addEventListener("abuttondown", () => {
            update("A pressed");
        });

        controller.addEventListener("bbuttondown", () => {
            update("B pressed");
        });

        controller.addEventListener("xbuttondown", () => {
            update("X pressed");
        });

        controller.addEventListener("ybuttondown", () => {
            update("Y pressed");
        });

        controller.addEventListener("thumbstickmoved", (event) => {
            const x = event.detail.x.toFixed(2);
            const y = event.detail.y.toFixed(2);

            update("Joystick X: " + x + " Y: " + y);
        });

        controller.addEventListener("controllerdisconnected", () => {
            update("Disconnected");
        });
    }

    setupController("left");
    setupController("right");

});
