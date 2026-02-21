import React, { useState } from "react";

function Admin() {
    const [activeTab, setActiveTab] = useState("overview");

    // Dummy Data
    const stats = [
        { title: "Total Sales", value: "$124,592", change: "+12.5%", color: "text-green-600" },
        { title: "New Customers", value: "1,240", change: "+8.2%", color: "text-green-600" },
        { title: "Active Orders", value: "45", change: "-2.4%", color: "text-red-600" },
        { title: "Growth", value: "24%", change: "+4.3%", color: "text-green-600" },
    ];

    const products = [
        { name: "Women Ring", category: "Accessories", price: "PKR 200", stock: 124 },
        { name: "Necklace", category: "Jewelry", price: "PKR 500", stock: 60 },
    ];

    const orders = [
        { id: "#1001", customer: "Ayesha", total: "PKR 1200", status: "Pending" },
        { id: "#1002", customer: "Ali", total: "PKR 800", status: "Completed" },
    ];

    const customers = [
        { name: "Ayesha", email: "ayesha@gmail.com", phone: "0300-1234567", address: "Lahore, Pakistan" },
        { name: "Ali", email: "ali@gmail.com", phone: "0312-9876543", address: "Karachi, Pakistan" },
    ];


    return (
        <div className="grid grid-cols-[220px_1fr] min-h-screen bg-gray-50">

           
            <aside className="border-r p-4 bg-white">
                <div className="flex flex-col gap-3">

                    <button onClick={() => setActiveTab("overview")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left">
                        Overview
                    </button>

                    <button onClick={() => setActiveTab("products")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left">
                        Products
                    </button>

                    <button onClick={() => setActiveTab("orders")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left">
                        Orders
                    </button>

                    <button onClick={() => setActiveTab("customers")}
                        className="p-2 rounded bg-gray-100 hover:bg-blue-900 hover:text-white text-left">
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
                            <button className="bg-blue-900 text-white px-4 py-2 rounded">
                                + New Product
                            </button>
                        </div>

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
                                    {products.map((p, i) => (
                                        <tr key={i} className="border-b">
                                            <td className="p-2">{p.name}</td>
                                            <td className="p-2">{p.category}</td>
                                            <td className="p-2">{p.price}</td>
                                            <td className="p-2">{p.stock}</td>
                                            <td className="p-2 space-x-2">
                                                <button className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
                                                <button className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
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
                            <h1 className="text-2xl font-bold text-blue-900">Orders</h1>
                            <button className="bg-blue-900 text-white px-4 py-2 rounded">
                                + New Order
                            </button>
                        </div>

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
                                    {orders.map((o, i) => (
                                        <tr key={i} className="border-b">
                                            <td className="p-2">{o.id}</td>
                                            <td className="p-2">{o.customer}</td>
                                            <td className="p-2">{o.total}</td>
                                            <td className="p-2">{o.status}</td>
                                            <td className="p-2 space-x-2">
                                                <button className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
                                                <button className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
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
                            <h1 className="text-2xl font-bold text-blue-900 mb-6">Customers</h1>
                            <button className="bg-blue-900 text-white px-4 py-2 rounded">
                                + New Customer
                            </button>
                        </div>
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
                                    {customers.map((c, i) => (
                                        <tr key={i} className="border-b">
                                            <td className="p-2">{c.name}</td>
                                            <td className="p-2">{c.email}</td>
                                            <td className="p-2">{c.phone}</td>
                                            <td className="p-2">{c.address}</td>
                                            <td className="p-2 space-x-2">
                                                <button className="px-2 py-1 bg-yellow-400 rounded text-sm">Edit</button>
                                                <button className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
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
