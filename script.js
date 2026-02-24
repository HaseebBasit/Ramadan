// COUNTDOWN TO EID UL FITR 2026
window.onload = function () {
    console.log("🕌 Counting down to Eid 2026");

    // Eid 2026 date (expected March 20, 2026)
    const eidDate = new Date('March 20, 2026 00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eidDate - now;

        if (distance > 0) {
            // Time calculations
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Update display
            document.getElementById('days').innerText = days;
            document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
            document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');

            // Show in console (F12 to see)
            console.log(`Eid in: ${days} days ${hours}:${minutes}:${seconds}`);
        } else {
            // Eid has passed
            document.getElementById('days').innerText = '00';
            document.getElementById('hours').innerText = '00';
            document.getElementById('minutes').innerText = '00';
            document.getElementById('seconds').innerText = '00';
            console.log("Eid Mubarak! 🎉");
        }
    }

    // Run immediately and every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}