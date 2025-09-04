const bookingForm = document.getElementById("bookingForm");
let customers = JSON.parse(localStorage.getItem("customers")) || [];

bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const customer = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
        age: document.getElementById("age").value,
        plan: document.getElementById("plan").value,
        verified: false
    };

    customers.push(customer);
    localStorage.setItem("customers", JSON.stringify(customers));

    bookingForm.reset();
    alert("Booking successful! Your details have been saved.");
});
