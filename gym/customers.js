const customerTable = document.querySelector("#customerTable tbody");
let customers = JSON.parse(localStorage.getItem("customers")) || [];

function loadCustomers() {
    customerTable.innerHTML = "";
    customers.forEach((cust, index) => {
        const row = `<tr>
            <td>${cust.name}</td>
            <td>${cust.phone}</td>
            <td>${cust.gender}</td>
            <td>${cust.age}</td>
            <td>${cust.plan}</td>
            <td>${cust.verified ? "✅ Verified" : "❌ Not Verified"}</td>
            <td>
                <button onclick="verifyCustomer(${index})">Verify</button>
                <button onclick="deleteCustomer(${index})">Delete</button>
            </td>
        </tr>`;
        customerTable.innerHTML += row;
    });
}

function verifyCustomer(index) {
    customers[index].verified = true;
    localStorage.setItem("customers", JSON.stringify(customers));
    loadCustomers();
}

function deleteCustomer(index) {
    if (confirm("Are you sure you want to delete this customer?")) {
        customers.splice(index, 1);
        localStorage.setItem("customers", JSON.stringify(customers));
        loadCustomers();
    }
}

loadCustomers();
