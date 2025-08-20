// An order: { id, customer, item, qty, status }   status ∈ "new" | "paid" | "packed" | "shipped" | "canceled"
let nextId = 1;
const orders = []; // keep simple for the exercise

function createOrder(customer, item, qty) {
    if (!customer || typeof customer !== "string" || customer.trim() === "") {
        return { ok: false, error: "Customer name is required" };
    }
    if (!item || typeof item !== "string" || item.trim() === "") {
        return { ok: false, error: "Item name is required" };
    }
    if (!Number.isFinite(qty) || qty <= 0) {
        return { ok: false, error: "Quantity must be a positive number" };
}

const order = {
        id: nextId++,
        customer: customer.trim(),
        item: item.trim(),
        qty: Number(qty),
        status: "new"
    };

    orders.push(order);

    return { ok: true, order };
}

function findById(id) {
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id === id) {
            return orders[i];
        }
    }
    return null;
}

function list() {
    return [...orders];
    // return a shallow copy of the orders array
}

function setStatus(id, newStatus) {
    // find the order by id from the orders array
    // if the order is not found, return { ok: false, error: "Order not found" }
    // if the order is found, update the status of the order to the newStatus
    // return { ok: true, order }


    const order = findById(id);
    if (!order) {
        return { ok: false, error: "Order not found" };
    }
    order.status = newStatus;
    return { ok: true, order };
}


// export the functions to be used in the application
module.exports = { createOrder, findById, list, setStatus };
