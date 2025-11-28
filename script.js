document.getElementById("donationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const message = document.getElementById("donationMessage");

    if (amount && amount > 0) {
        message.textContent = `Thank you for donating $${amount}! Your support helps animals in need.`;
    } else {
        message.textContent = "Please enter a valid donation amount.";
    }
});
