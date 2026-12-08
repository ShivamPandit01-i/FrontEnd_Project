
// Select Elements
const billingToggle = document.getElementById("billing-toggle");

const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");

const amounts = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");
const billingNotes = document.querySelectorAll(".billing-note");

// Update Pricing
function updatePricing() {

    const isYearly = billingToggle.checked;

    amounts.forEach(amount => {

        const monthlyPrice = amount.dataset.monthly;
        const yearlyPrice = amount.dataset.yearly;

        // Change price
        amount.textContent = isYearly
            ? yearlyPrice
            : monthlyPrice;

    });

    // Update billing period
    periods.forEach(period => {
        period.textContent = "/month";
    });

    // Update billing notes
    billingNotes.forEach(note => {
        note.textContent = isYearly
            ? "Billed yearly"
            : "Billed monthly";
    });

    // Update active labels
    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);
}

// Listen for toggle changes
billingToggle.addEventListener("change", updatePricing);

// Get Started Buttons
const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedPlan = this.dataset.plan;

        alert(
            "You selected the " +
            selectedPlan +
            " plan! Thank you for your interest."
        );

    });

});

// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Initial pricing
updatePricing();
