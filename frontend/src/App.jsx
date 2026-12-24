import { useState } from "react";
import "./App.css";
import Admin from "./Admin";

const initialProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Audio",
    price: 2499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Smart Watch Series",
    category: "Wearables",
    price: 3999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    tag: "NEW",
  },
  {
    id: 3,
    name: "Modern Digital Camera",
    category: "Cameras",
    price: 12999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Premium Gaming Headset",
    category: "Gaming",
    price: 4999,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
    tag: "TRENDING",
  },
];

const categories = ["All", "Audio", "Wearables", "Cameras", "Gaming"];

const inputStyle = {
  width: "100%",
  padding: "13px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  fontSize: "14px",
  boxSizing: "border-box",
  outline: "none",
};

const labelStyle = {
  display: "block",
  fontWeight: "600",
  marginBottom: "7px",
  fontSize: "14px",
};

const primaryButton = {
  width: "100%",
  padding: "15px",
  background: "#171717",
  color: "#fff",
  border: "none",
  borderRadius: "9px",
  fontSize: "15px",
  fontWeight: "bold",
  cursor: "pointer",
};

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({
  name: "",
  category: "Audio",
  price: "",
  image: "",
  tag: "NEW",
});
  const [editingProductId, setEditingProductId] = useState(null);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [payment, setPayment] = useState("UPI");
  const [order, setOrder] = useState(null);

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch = `${product.name} ${product.category}`
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setShowCart(true);
  };
  
  const handleDeleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== id)
      );

      alert("Product deleted successfully!");
    }
  };

  const handleAddProduct = (event) => {
    event.preventDefault();

    if (!newProduct.name || !newProduct.price) {
      alert("Please enter product name and price!");
      return;
    }

    const productToAdd = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
    };

    setProducts((previousProducts) => [
      ...previousProducts,
      productToAdd,
    ]);

    setNewProduct({
      name: "",
      category: "Audio",
      price: "",
      image: "",
      tag: "NEW",
    });

    alert("Product added successfully!");
  };

  const handleEditProduct = (product) => {
    setEditingProductId(product.id);
    setNewProduct({
      name: product.name,
      category: product.category,
      price: String(product.price),
      image: product.image || "",
      tag: product.tag || "NEW",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateProduct = (event) => {
    event.preventDefault();

    if (!newProduct.name.trim() || !newProduct.price) {
      alert("Please enter product name and price!");
      return;
    }

    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === editingProductId
          ? {
              ...product,
              ...newProduct,
              name: newProduct.name.trim(),
              price: Number(newProduct.price),
            }
          : product
      )
    );

    setNewProduct({
      name: "",
      category: "Audio",
      price: "",
      image: "",
      tag: "NEW",
    });
    setEditingProductId(null);
    alert("Product updated successfully!");
  };

  const cancelEditProduct = () => {
    setEditingProductId(null);
    setNewProduct({
      name: "",
      category: "Audio",
      price: "",
      image: "",
      tag: "NEW",
    });
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const showProducts = () => {
    setShowCheckout(false);
    setShowCart(false);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const updateCustomer = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrder = {
      id: "ORD" + Date.now().toString().slice(-8),
      customer: { ...customer },
      items: [...cart],
      total: cartTotal,
      payment,
      date: new Date().toLocaleDateString("en-IN"),
    };

    setOrder(newOrder);
    setCart([]);
    setShowCheckout(false);
    setShowCart(false);
  };

  return (
    <div className="store">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          PANDIYAN STORES PAYALUGA DAA <span>.</span>
        </h2>

        <div className="nav-links">
          <button onClick={() => {
  setShowAdmin(true);
  setShowCart(false);
  setShowCheckout(false);
}}>
  Admin
</button>
          <a href="#home" onClick={() => setShowCheckout(false)}>Home</a>
          <a href="#categories" onClick={() => setShowCheckout(false)}>Categories</a>
          <a href="#products" onClick={() => setShowCheckout(false)}>Products</a>
          <a href="#footer">Contact</a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="cart"
            onClick={() => {
              setShowCheckout(false);
              setShowCart((prev) => !prev);
            }}
          >
            🛒 Cart ({cartCount})
          </button>

          <button className="login-btn">
            Login
          </button>
        </div>
      </nav>
        {/* ADMIN DASHBOARD */}
{showAdmin && (
  <section className="admin-dashboard">
    <h1>Admin Dashboard</h1>
    <p>Welcome to your Store Admin Panel!</p>
    <div className="add-product-section">
  <h2>{editingProductId !== null ? "Edit Product" : "Add New Product"}</h2>

  <form onSubmit={editingProductId !== null ? handleUpdateProduct : handleAddProduct}>
    <input
      type="text"
      placeholder="Product Name"
      value={newProduct.name}
      onChange={(e) =>
        setNewProduct({ ...newProduct, name: e.target.value })
      }
      required
    />

    <select
      value={newProduct.category}
      onChange={(e) =>
        setNewProduct({ ...newProduct, category: e.target.value })
      }
    >
      <option value="Audio">Audio</option>
      <option value="Wearables">Wearables</option>
      <option value="Cameras">Cameras</option>
      <option value="Gaming">Gaming</option>
    </select>

    <input
      type="number"
      placeholder="Product Price"
      value={newProduct.price}
      onChange={(e) =>
        setNewProduct({ ...newProduct, price: e.target.value })
      }
      required
    />

    <input
      type="text"
      placeholder="Product Image URL"
      value={newProduct.image}
      onChange={(e) =>
        setNewProduct({ ...newProduct, image: e.target.value })
      }
    />

    <select
      value={newProduct.tag}
      onChange={(e) =>
        setNewProduct({ ...newProduct, tag: e.target.value })
      }
    >
      <option value="NEW">NEW</option>
      <option value="BESTSELLER">BESTSELLER</option>
      <option value="POPULAR">POPULAR</option>
      <option value="TRENDING">TRENDING</option>
    </select>

    <button type="submit">
      {editingProductId !== null ? "Update Product" : "Add Product"}
    </button>

    {editingProductId !== null && (
      <button type="button" onClick={cancelEditProduct}>
        Cancel Edit
      </button>
    )}
  </form>
</div>

    <div className="admin-stats">
      <div className="admin-stat-card">
        <h3>Total Products</h3>
        <h2>{products.length}</h2>
      </div>

      <div className="admin-stat-card">
        <h3>Total Cart Items</h3>
        <h2>{cart.reduce((total, item) => total + item.quantity, 0)}</h2>
      </div>

      <div className="admin-stat-card">
        <h3>Total Orders</h3>
        <h2>{order ? 1 : 0}</h2>
      </div>
    </div>
    <div className="admin-product-list">
  <h2>Manage Products</h2>

  {products.map((product) => (
    <div className="admin-product-item" key={product.id}>
      <div>
        <h3>{product.name}</h3>
        <p>Category: {product.category}</p>
        <p>Price: ₹{product.price}</p>
      </div>

      <button
        type="button"
        onClick={() => handleEditProduct(product)}
      >
        Edit
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          handleDeleteProduct(product.id);
        }}
      >
        Delete
      </button>
    </div>
  ))}
</div>
    <button onClick={() => setShowAdmin(false)}>
      Back to Store
    </button>
  </section>
)}
      {/* HERO */}
      {!showCheckout && !order && (
        <>
          <section className="hero" id="home">
            <div className="hero-content">
              <p className="eyebrow">TECHNOLOGY. SIMPLIFIED.</p>

              <h1>
                Upgrade Your
                <br />
                World With <span>Technology.</span>
              </h1>

              <p className="hero-description">
                Discover the latest gadgets, smart devices and
                premium electronics designed for your lifestyle.
              </p>

              <button onClick={showProducts} className="shop-btn">
                Explore Products →
              </button>

              <div className="hero-stats">
                <div><h3>100+</h3><p>Products</p></div>
                <div><h3>24/7</h3><p>Support</p></div>
                <div><h3>100%</h3><p>Quality</p></div>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
                alt="Modern electronics collection"
              />
            </div>
          </section>

          {/* BENEFITS */}
          <section className="benefits">
            <div>🚚 <span>Free Shipping</span></div>
            <div>🔒 <span>Secure Payments</span></div>
            <div>↩️ <span>Easy Returns</span></div>
            <div>🎧 <span>Customer Support</span></div>
          </section>

          {/* CATEGORIES */}
          <section className="categories-section" id="categories">
            <div className="section-heading">
              <div>
                <p className="eyebrow">EXPLORE OUR COLLECTION</p>
                <h2>Shop by Category</h2>
              </div>
            </div>

            <div className="category-grid">
              {categories.slice(1).map((category, index) => (
                <button
                  className="category-card"
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    showProducts();
                  }}
                >
                  <span>0{index + 1}</span>
                  <h3>{category}</h3>
                  <p>Explore Collection →</p>
                </button>
              ))}
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="products-section" id="products">
            <div className="section-heading">
              <div>
                <p className="eyebrow">HANDPICKED FOR YOU</p>
                <h2>Featured Products</h2>
              </div>
              <p className="view-all">Discover More →</p>
            </div>

            <div className="product-controls">
              <input
                type="text"
                className="search-box"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <div className="filter-buttons">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`filter-btn ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      <span className="product-tag">{product.tag}</span>
                      <img src={product.image} alt={product.name} />
                    </div>

                    <p className="product-category">
                      {product.category}
                    </p>

                    <h3>{product.name}</h3>

                    <div className="product-bottom">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <button
                        onClick={() => addToCart(product)}
                        className="add-btn"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-products">
                  No products found. Try another search!
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {/* CHECKOUT PAGE */}
      {showCheckout && (
        <section
          style={{
            background: "#f5f5f5",
            minHeight: "100vh",
            padding: "45px 5%",
            color: "#171717",
          }}
        >
          <div style={{ maxWidth: "1100px", margin: "auto" }}>

            <button
              onClick={() => setShowCheckout(false)}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "15px",
                marginBottom: "25px",
              }}
            >
              ← Back to Store
            </button>

            <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
              Checkout
            </h1>

            <p style={{ color: "#666", marginBottom: "30px" }}>
              Complete your details to place your order.
            </p>

            <form onSubmit={placeOrder}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "25px",
                  alignItems: "start",
                }}
              >

                {/* CUSTOMER DETAILS */}
                <div style={{ display: "grid", gap: "22px" }}>

                  <div
                    style={{
                      background: "#fff",
                      padding: "25px",
                      borderRadius: "14px",
                      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
                    }}
                  >
                    <h2 style={{ marginTop: 0 }}>
                      01. Customer Details
                    </h2>

                    <div style={{ marginBottom: "17px" }}>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        style={inputStyle}
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={customer.name}
                        onChange={updateCustomer}
                        required
                      />
                    </div>

                    <div style={{ marginBottom: "17px" }}>
                      <label style={labelStyle}>Email Address *</label>
                      <input
                        style={inputStyle}
                        type="email"
                        name="email"
                        placeholder="example@gmail.com"
                        value={customer.email}
                        onChange={updateCustomer}
                        required
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>Phone Number *</label>
                      <input
                        style={inputStyle}
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                        value={customer.phone}
                        onChange={updateCustomer}
                        required
                      />
                    </div>
                  </div>

                  {/* ADDRESS */}
                  <div
                    style={{
                      background: "#fff",
                      padding: "25px",
                      borderRadius: "14px",
                      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
                    }}
                  >
                    <h2 style={{ marginTop: 0 }}>
                      02. Delivery Address
                    </h2>

                    <div style={{ marginBottom: "17px" }}>
                      <label style={labelStyle}>Full Address *</label>
                      <textarea
                        style={{
                          ...inputStyle,
                          minHeight: "90px",
                          resize: "vertical",
                        }}
                        name="address"
                        placeholder="House number, street, area..."
                        value={customer.address}
                        onChange={updateCustomer}
                        required
                      />
                    </div>

                    <div style={{ marginBottom: "17px" }}>
                      <label style={labelStyle}>City *</label>
                      <input
                        style={inputStyle}
                        name="city"
                        placeholder="Enter city"
                        value={customer.city}
                        onChange={updateCustomer}
                        required
                      />
                    </div>

                    <div style={{ marginBottom: "17px" }}>
                      <label style={labelStyle}>State *</label>
                      <input
                        style={inputStyle}
                        name="state"
                        placeholder="Enter state"
                        value={customer.state}
                        onChange={updateCustomer}
                        required
                      />
                    </div>

                    <div>
                      <label style={labelStyle}>PIN Code *</label>
                      <input
                        style={inputStyle}
                        name="pincode"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        maxLength="6"
                        placeholder="6-digit PIN code"
                        value={customer.pincode}
                        onChange={updateCustomer}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* ORDER AND PAYMENT */}
                <div style={{ display: "grid", gap: "22px" }}>

                  {/* ORDER SUMMARY */}
                  <div
                    style={{
                      background: "#fff",
                      padding: "25px",
                      borderRadius: "14px",
                      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
                    }}
                  >
                    <h2 style={{ marginTop: 0 }}>
                      03. Order Summary
                    </h2>

                    {cart.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: "flex",
                          gap: "13px",
                          padding: "14px 0",
                          borderBottom: "1px solid #eee",
                          alignItems: "center",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: "65px",
                            height: "65px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />

                        <div style={{ flex: 1 }}>
                          <h4 style={{ margin: "0 0 6px" }}>
                            {item.name}
                          </h4>
                          <p style={{ margin: 0, color: "#777" }}>
                            Qty: {item.quantity}
                          </p>
                        </div>

                        <strong>
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    ))}

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "18px",
                      }}
                    >
                      <span>Subtotal</span>
                      <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "12px",
                      }}
                    >
                      <span>Delivery</span>
                      <strong style={{ color: "green" }}>FREE</strong>
                    </div>

                    <hr style={{ margin: "18px 0", border: "0", borderTop: "1px solid #ddd" }} />

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "20px",
                      }}
                    >
                      <strong>Total</strong>
                      <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>
                  </div>

                  {/* PAYMENT */}
                  <div
                    style={{
                      background: "#fff",
                      padding: "25px",
                      borderRadius: "14px",
                      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
                    }}
                  >
                    <h2 style={{ marginTop: 0 }}>
                      04. Payment Method
                    </h2>

                    <p style={{ color: "#777", fontSize: "13px" }}>
                      Select your preferred demo payment option.
                    </p>

                    {["UPI", "Card", "Cash on Delivery"].map((method) => (
                      <label
                        key={method}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "15px",
                          marginTop: "12px",
                          border: payment === method
                            ? "2px solid #171717"
                            : "1px solid #ddd",
                          borderRadius: "9px",
                          cursor: "pointer",
                          background: payment === method ? "#f7f7f7" : "#fff",
                        }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={payment === method}
                          onChange={() => setPayment(method)}
                        />

                        <strong>
                          {method === "UPI" && "📱 "}
                          {method === "Card" && "💳 "}
                          {method === "Cash on Delivery" && "🚚 "}
                          {method}
                        </strong>
                      </label>
                    ))}

                    <p
                      style={{
                        fontSize: "12px",
                        color: "#777",
                        marginTop: "15px",
                      }}
                    >
                      Demo mode: No actual payment will be processed.
                    </p>

                    <button
                      type="submit"
                      style={{
                        ...primaryButton,
                        marginTop: "15px",
                      }}
                    >
                      Place Order – ₹{cartTotal.toLocaleString("en-IN")}
                    </button>

                    <p
                      style={{
                        textAlign: "center",
                        fontSize: "12px",
                        color: "#777",
                        marginTop: "12px",
                      }}
                    >
                      🔒 Demo checkout – no real money charged.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* ORDER SUCCESS */}
      {order && !showCheckout && (
        <section
          style={{
            minHeight: "75vh",
            background: "#f5f5f5",
            padding: "60px 20px",
            color: "#171717",
          }}
        >
          <div
            style={{
              maxWidth: "600px",
              margin: "auto",
              background: "#fff",
              padding: "40px 25px",
              borderRadius: "16px",
              textAlign: "center",
              boxShadow: "0 5px 25px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontSize: "65px" }}>✅</div>

            <h1 style={{ color: "#168044" }}>
              Order Placed Successfully!
            </h1>

            <p style={{ color: "#666" }}>
              Thank you, {order.customer.name}!
            </p>

            <div
              style={{
                background: "#f5f5f5",
                padding: "18px",
                borderRadius: "10px",
                margin: "25px 0",
                textAlign: "left",
              }}
            >
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Payment:</strong> {order.payment}</p>
              <p>
                <strong>Payment status:</strong>{" "}
                {order.payment === "Cash on Delivery"
                  ? "Pay on delivery (Demo)"
                  : "Demo payment successful"}
              </p>
              <p>
                <strong>Total:</strong> ₹{order.total.toLocaleString("en-IN")}
              </p>
              <hr />
              <h3>Delivery Address</h3>
              <p>
                {order.customer.address}, {order.customer.city},{" "}
                {order.customer.state} – {order.customer.pincode}
              </p>
            </div>

            <h3>Ordered Products</h3>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <button
              onClick={() => {
                setOrder(null);
                setCustomer({
                  name: "",
                  email: "",
                  phone: "",
                  address: "",
                  city: "",
                  state: "",
                  pincode: "",
                });
              }}
              style={{
                ...primaryButton,
                marginTop: "20px",
              }}
            >
              Continue Shopping →
            </button>
          </div>
        </section>
      )}

      {/* CART OVERLAY */}
      {showCart && (
        <div
          onClick={() => setShowCart(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 9998,
          }}
        />
      )}

      {/* CART DRAWER */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: showCart ? 0 : "-450px",
          zIndex: 9999,
          background: "#fff",
          color: "#111",
          padding: "25px",
          width: "min(400px, 90vw)",
          height: "100vh",
          overflowY: "auto",
          boxSizing: "border-box",
          boxShadow: "-5px 0 25px rgba(0,0,0,0.2)",
          transition: "right 0.3s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ddd",
            paddingBottom: "15px",
          }}
        >
          <h2>Your Cart ({cartCount})</h2>

          <button onClick={() => setShowCart(false)}>
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p style={{ textAlign: "center", padding: "40px 0" }}>
            Your cart is empty!
          </p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                padding: "18px 0",
                borderBottom: "1px solid #ddd",
              }}
            >
              <h3>{item.name}</h3>
              <p>₹{item.price.toLocaleString("en-IN")}</p>

              <button onClick={() => decreaseQuantity(item.id)}>−</button>
              <strong style={{ margin: "0 12px" }}>{item.quantity}</strong>
              <button onClick={() => increaseQuantity(item.id)}>+</button>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{ marginLeft: "15px", color: "red" }}
              >
                Remove
              </button>
            </div>
          ))
        )}

        <h2 style={{ marginTop: "25px" }}>
          Total: ₹{cartTotal.toLocaleString("en-IN")}
        </h2>

        <button
          disabled={cart.length === 0}
          onClick={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
          style={{
            ...primaryButton,
            marginTop: "15px",
            opacity: cart.length === 0 ? 0.5 : 1,
          }}
        >
          Proceed to Checkout →
        </button>
      </div>

      {/* FOOTER */}
      <footer id="footer">
        <h2>PANDIYAN STORES PAYALUGA DAA <span>.</span></h2>
        <p>Technology that makes life better.</p>
        <p className="copyright">
          © 2026 PANDIYAN STORES PAYALUGA DAA. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
