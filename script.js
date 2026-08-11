document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("waitlistForm");
    const emailInput = document.getElementById("userEmail");
    const navBtn = document.getElementById("navWaitlistBtn");

    // Form submission handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();

        if (email) {
            alert(`Thank you for joining Olive.Ai waitlist! We have registered: ${email}`);
            emailInput.value = "";
        }
    });

    // Navigation button auto-scrolls to the form
    navBtn.addEventListener("click", () => {
        emailInput.focus();
        emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});
