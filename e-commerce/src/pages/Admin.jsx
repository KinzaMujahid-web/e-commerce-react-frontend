import React, { useState } from "react";

function Admin() {

    const [activeTab, setActiveTab] = useState("overview");

    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Dummy Data
    const stats = [
        { title: "Total Sales", value: "$124,592", change: "+12.5%", color: "text-green-600" },
        { title: "New Customers", value: "1,240", change: "+8.2%", color: "text-green-600" },
        { title: "Active Orders", value: "45", change: "-2.4%", color: "text-red-600" },
        { title: "Growth", value: "24%", change: "+4.3%", color: "text-green-600" },
    ];

    ////Products////

    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem("products");
        return saved
            ? JSON.parse(saved)
            : [
                { id: 1, name: "Women Ring", category: "Accessories", price: "PKR 200", stock: 124 },
                { id: 2, name: "Necklace", category: "Jewelry", price: "PKR 500", stock: 60 },
            ];
    });

    const [newProduct, setNewProduct] = useState({
        id: null,
        name: "",
        category: "",
        price: "",
        stock: "",
    });

    const handleAddProduct = () => {
        if (!newProduct.name || !newProduct.category) {
            alert("Name and Category are required!");
            return;
        }

        let updatedProducts;

        if (isEditing) {
            updatedProducts = products.map((p) =>
                p.id === newProduct.id ? newProduct : p
            );
        } else {
            updatedProducts = [
                ...products,
                { ...newProduct, id: Date.now() },
            ];
        }

        setProducts(updatedProducts);
        localStorage.setItem("products", JSON.stringify(updatedProducts));

        setNewProduct({
            id: null,
            name: "",
            category: "",
            price: "",
            stock: "",
        });

        setShowForm(false);
        setIsEditing(false);
    };

    const handleEdit = (product) => {
        setNewProduct(product);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        const updatedProducts = products.filter((p) => p.id !== id);
        setProducts(updatedProducts);
        localStorage.setItem("products", JSON.stringify(updatedProducts));
    };


    //ORders//
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem("orders");
        return saved
            ? JSON.parse(saved)
            : [
                { id: 1, Id: "#1001", customer: "Ayesha", total: "PKR 1200", status: "Pending" },
                { id: 2, Id: "#1002", customer: "Ali", total: "PKR 800", status: "Completed" },
            ];
    });

    const [newOrder, setNewOrder] = useState({
        id: null,
        Id: "",
        customer: "",
        total: "",
        status: "",
    });

    const handleAddOrder = () => {
        if (!newOrder.Id || !newOrder.customer) {
            alert("Order ID and Customer are required!");
            return;
        }


        let updatedOrders;

        if (isEditing) {
            updatedOrders = orders.map((o) =>
                o.id === newOrder.id ? newOrder : o
            );
        } else {
            updatedOrders = [
                ...orders,
                { ...newOrder, id: Date.now() },
            ];
        }

        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        setNewOrder({
            id: null,
            Id: "",
            customer: "",
            total: "",
            status: "",
        });

        setShowForm(false);
        setIsEditing(false);
    };

    const handleEditorder = (order) => {
        setNewOrder(order);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDeleteorder = (id) => {
        const updatedOrders = orders.filter((o) => o.id !== id);
        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
    };




    /// Customers ///
    const [customers, setCustomers] = useState(() => {
        const saved = localStorage.getItem("customers");
        return saved
            ? JSON.parse(saved)
            : [
                {
                    name: "Ayesha",
                    email: "ayesha@gmail.com",
                    phone: "0300-1234567",
                    address: "Lahore, Pakistan",
                },
                {
                    name: "Ali",
                    email: "ali@gmail.com",
                    phone: "0312-9876543",
                    address: "Karachi, Pakistan",
                },
            ];
    });

    const [newCustomer, setNewCustomer] = useState({
        id: null,
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    const handleAddCustomer = () => {
        if (!newCustomer.name || !newCustomer.email) {
            alert("Name and Email are required!");
            return;
        }

        let updatedCustomers;

        if (isEditing) {
            updatedCustomers = customers.map((c) =>
                c.id === newCustomer.id ? newCustomer : c
            );
        } else {
            updatedCustomers = [
                ...customers,
                { ...newCustomer, id: Date.now() },
            ];
        }

        setCustomers(updatedCustomers);
        localStorage.setItem("customers", JSON.stringify(updatedCustomers));

        setNewCustomer({
            id: null,
            name: "",
            email: "",
            phone: "",
            address: "",
        });

        setShowForm(false);
        setIsEditing(false);
    };

    const handleEditCustomer = (customer) => {
        setNewCustomer(customer);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDeleteCustomer = (id) => {
        const updatedCustomers = customers.filter((c) => c.id !== id);
        setCustomers(updatedCustomers);
        localStorage.setItem("customers", JSON.stringify(updatedCustomers));
    };






    return (
        <div className="grid grid-cols-[220px_1fr] min-h-screen bg-gray-50">

            <aside className="border-r p-4 bg-white">
                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => setActiveTab("overview")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left"
                    >
                        Overview
                    </button>

                    <button
                        onClick={() => setActiveTab("products")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left"
                    >
                        Products
                    </button>

                    <button
                        onClick={() => setActiveTab("orders")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left"
                    >
                        Orders
                    </button>

                    <button
                        onClick={() => setActiveTab("customers")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left"
                    >
                        Customers
                    </button>
                </div>

                <button className="mt-6 w-full bg-blue-900 text-white py-2 rounded">
                    Sign Out
                </button>
            </aside>

            <main className="p-6">

                {/* OVERVIEW */}
                {activeTab === "overview" && (
                    <section>
                        <h1 className="text-2xl font-bold text-blue-900 mb-6">Overview</h1>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {stats.map((s, i) => (
                                <div key={i} className="bg-white p-4 rounded shadow">
                                    <h4 className="text-gray-500">{s.title}</h4>
                                    <h2 className="text-xl font-bold">{s.value}</h2>
                                    <span className={s.color}>{s.change}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* PRODUCTS */}
                {activeTab === "products" && (
                    <section>

                        <div className="flex justify-between mb-6">
                            <h1 className="text-2xl font-bold text-blue-900">Products</h1>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-blue-900 text-white px-4 py-2 rounded"
                            >
                                + New Product
                            </button>
                        </div>

                        {showForm && (
                            <div className="bg-white p-4 rounded shadow mb-4 space-y-3">

                                <input
                                    type="text"
                                    placeholder="Product Name"
                                    className="border p-2 w-full rounded"
                                    value={newProduct.name}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, name: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Category"
                                    className="border p-2 w-full rounded"
                                    value={newProduct.category}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, category: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Price (PKR 500)"
                                    className="border p-2 w-full rounded"
                                    value={newProduct.price}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, price: e.target.value })
                                    }
                                />

                                <input
                                    type="number"
                                    placeholder="Stock"
                                    className="border p-2 w-full rounded"
                                    value={newProduct.stock}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, stock: e.target.value })
                                    }
                                />

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleAddProduct}
                                        className="bg-green-600 text-white px-4 py-2 rounded"
                                    >
                                        {isEditing ? "Update Product" : "Add Product"}
                                    </button>

                                    <button
                                        onClick={() => setShowForm(false)}
                                        className="bg-gray-400 text-white px-4 py-2 rounded"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="bg-white p-4 rounded shadow">
                            <table className="w-full border">
                                <thead className="bg-blue-900 text-white">
                                    <tr>
                                        <th className="p-2 text-left">Product</th>
                                        <th className="p-2 text-left">Category</th>
                                        <th className="p-2 text-left">Price</th>
                                        <th className="p-2 text-left">Stock</th>
                                        <th className="p-2 text-left">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((p) => (
                                        <tr key={p.id} className="border-b">
                                            <td className="p-2">{p.name}</td>
                                            <td className="p-2">{p.category}</td>
                                            <td className="p-2">{p.price}</td>
                                            <td className="p-2">{p.stock}</td>
                                            <td className="p-2 space-x-2">
                                                <button
                                                    onClick={() => handleEdit(p)}
                                                    className="px-2 py-1 bg-yellow-400 rounded text-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(p.id)}
                                                    className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                    </section>
                )}


                {/* ORDERS */}
                {activeTab === "orders" && (
                    <section>
                        <div className="flex justify-between mb-6">
                            <h1 className="text-2xl font-bold text-blue-900 mb-6">Orders</h1>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-blue-900 text-white px-4 py-2 rounded"
                            >
                                + New Order
                            </button>
                        </div>

                        {showForm && (
                            <div className="bg-white p-4 rounded shadow mb-4 space-y-3">

                                <input
                                    type="text"
                                    placeholder="Order ID"
                                    className="border p-2 w-full rounded"
                                    value={newOrder.Id}
                                    onChange={(e) =>
                                        setNewOrder({ ...newOrder, Id: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Customer"
                                    className="border p-2 w-full rounded"
                                    value={newOrder.customer}
                                    onChange={(e) =>
                                        setNewOrder({ ...newOrder, customer: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Total"
                                    className="border p-2 w-full rounded"
                                    value={newOrder.total}
                                    onChange={(e) =>
                                        setNewOrder({ ...newOrder, total: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Status"
                                    className="border p-2 w-full rounded"
                                    value={newOrder.status}
                                    onChange={(e) =>
                                        setNewOrder({ ...newOrder, status: e.target.value })
                                    }
                                />

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleAddOrder}
                                        className="bg-green-600 text-white px-4 py-2 rounded"
                                    >
                                        {isEditing ? "Update Order" : "Add Order"}
                                    </button>

                                    <button
                                        onClick={() => setShowForm(false)}
                                        className="bg-gray-400 text-white px-4 py-2 rounded"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="bg-white p-4 rounded shadow">
                            <table className="w-full border">
                                <thead className="bg-blue-900 text-white">
                                    <tr>
                                        <th className="p-2 text-left">Order ID</th>
                                        <th className="p-2 text-left">Customer</th>
                                        <th className="p-2 text-left">Total</th>
                                        <th className="p-2 text-left">Status</th>
                                        <th className="p-2 text-left">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((o) => (
                                        <tr key={o.id} className="border-b">
                                            <td className="p-2">#{o.Id}</td>
                                            <td className="p-2">{o.customer}</td>
                                            <td className="p-2">{o.total}</td>
                                            <td className="p-2">{o.status}</td>
                                            <td className="p-2 space-x-2">
                                                <button
                                                    onClick={() => handleEditorder(o)}
                                                    className="px-2 py-1 bg-yellow-400 rounded text-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDeleteorder(o.id)}
                                                    className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}



                {/* CUSTOMERS */}
                {activeTab === "customers" && (
                    <section>
                        <div className="flex justify-between mb-6">
                            <h1 className="text-2xl font-bold text-blue-900 mb-6">Customer</h1>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-blue-900 text-white px-4 py-2 rounded"
                            >
                                + New Customer
                            </button>
                        </div>

                        {showForm && (
                            <div className="bg-white p-4 rounded shadow mb-4 space-y-3">

                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="border p-2 w-full rounded"
                                    value={newCustomer.name}
                                    onChange={(e) =>
                                        setNewCustomer({ ...newCustomer, name: e.target.value })
                                    }
                                />

                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="border p-2 w-full rounded"
                                    value={newCustomer.email}
                                    onChange={(e) =>
                                        setNewCustomer({ ...newCustomer, email: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Phone No"
                                    className="border p-2 w-full rounded"
                                    value={newCustomer.phone}
                                    onChange={(e) =>
                                        setNewCustomer({ ...newCustomer, phone: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Address"
                                    className="border p-2 w-full rounded"
                                    value={newCustomer.address}
                                    onChange={(e) =>
                                        setNewCustomer({ ...newCustomer, address: e.target.value })
                                    }
                                />

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleAddCustomer}
                                        className="bg-green-600 text-white px-4 py-2 rounded"
                                    >
                                        {isEditing ? "Update Customer" : "Add Customer"}
                                    </button>

                                    <button
                                        onClick={() => setShowForm(false)}
                                        className="bg-gray-400 text-white px-4 py-2 rounded"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}



                        <div className="bg-white p-4 rounded shadow">
                            <table className="w-full border">
                                <thead className="bg-blue-900 text-white">
                                    <tr>
                                        <th className="p-2 text-left">Name</th>
                                        <th className="p-2 text-left">Email</th>
                                        <th className="p-2 text-left">Phone</th>
                                        <th className="p-2 text-left">Address</th>
                                        <th className="p-2 text-left">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.map((c) => (
                                        <tr key={c.id} className="border-b">
                                            <td className="p-2">{c.name}</td>
                                            <td className="p-2">{c.email}</td>
                                            <td className="p-2">{c.phone}</td>
                                            <td className="p-2">{c.address}</td>
                                            <td className="p-2 space-x-2">
                                                <button className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
                                                <button
                                                    onClick={() => handleEditCustomer(c)}
                                                    className="px-2 py-1 bg-yellow-400 rounded text-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDeleteCustomer(c.id)}
                                                    className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}


            </main>
        </div>
    );
}

export default Admin;
