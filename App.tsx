import React, { useState } from "react";

type Role = "admin" | "customer";

interface User {
  name: string;
  role: Role;
}

interface Car {
  id: number;
  make: string;
  model: string;
  costPerDay: number;
  image: string;
}

interface Booking {
  car: Car;
  days: number;
  total: number;
  customerName: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loginName, setLoginName] = useState("");

  const [cars, setCars] = useState<Car[]>([
    {
      id: 1,
      make: "McLaren",
      model: "750S",
      costPerDay: 5500,
      image:
        "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 2,
      make: "Lamborghini",
      model: "Huracan",
      costPerDay: 5000,
      image:
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60",
    },
  ]);

  const [form, setForm] = useState({ make: "", model: "", cost: "" });
  const [booking, setBooking] = useState<Booking | null>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [days, setDays] = useState("1");
  const [modalVisible, setModalVisible] = useState(false);

  const login = (role: Role) => {
    if (!loginName.trim()) {
      alert("Please enter your name.");
      return;
    }
    setUser({ name: loginName.trim(), role });
    setLoginName("");
  };

  const addCar = () => {
    if (!form.make || !form.model || !form.cost) {
      alert("Please fill all fields.");
      return;
    }
    const newCar: Car = {
      id: Date.now(),
      make: form.make,
      model: form.model,
      costPerDay: parseFloat(form.cost),
      image: `https://source.unsplash.com/400x300/?car,${form.make}`,
    };
    setCars([newCar, ...cars]);
    setForm({ make: "", model: "", cost: "" });
  };

  const openBooking = (car: Car) => {
    setSelectedCar(car);
    setDays("1");
    setModalVisible(true);
  };

  const confirmBooking = () => {
    if (!selectedCar) return;
    const total = selectedCar.costPerDay * parseInt(days || "1", 10);
    setBooking({
      car: selectedCar,
      days: parseInt(days || "1", 10),
      total,
      customerName: user!.name,
    });
    setModalVisible(false);
  };

  const logout = () => {
    setUser(null);
    setBooking(null);
    setSelectedCar(null);
  };

  if (!user) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Car Booking App</h1>
        <input
          placeholder="Your Name"
          value={loginName}
          onChange={e => setLoginName(e.target.value)}
          style={styles.input}
        />
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <button
            style={{ ...styles.button, backgroundColor: "#4f46e5" }}
            onClick={() => login("admin")}
          >
            Admin Login
          </button>
          <button
            style={{ ...styles.button, backgroundColor: "#10b981" }}
            onClick={() => login("customer")}
          >
            Customer Login
          </button>
        </div>
      </div>
    );
  }

  if (user.role === "admin") {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        <input
          placeholder="Make"
          value={form.make}
          onChange={e => setForm({ ...form, make: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Model"
          value={form.model}
          onChange={e => setForm({ ...form, model: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Cost per day"
          value={form.cost}
          type="number"
          onChange={e => setForm({ ...form, cost: e.target.value })}
          style={styles.input}
        />
        <button style={{ ...styles.button, backgroundColor: "#4f46e5" }} onClick={addCar}>
          Add Car
        </button>

        <div style={{ fontSize: 18, marginTop: 20 }}>Available Cars:</div>
        <div>
          {cars.map(item => (
            <div key={item.id} style={styles.carCard}>
              <img src={item.image} alt={`${item.make} ${item.model}`} style={styles.carImage} />
              <div style={{ fontWeight: "bold" }}>{item.make} {item.model}</div>
              <div>R{item.costPerDay}/day</div>
            </div>
          ))}
        </div>

        <button style={{ ...styles.button, backgroundColor: "#ef4444", marginTop: 20 }} onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  if (user.role === "customer" && !booking) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Browse Cars</h1>
        <div>
          {cars.map(item => (
            <div key={item.id} style={styles.carCard} onClick={() => openBooking(item)}>
              <img src={item.image} alt={`${item.make} ${item.model}`} style={styles.carImage} />
              <div style={{ fontWeight: "bold" }}>{item.make} {item.model}</div>
              <div>R{item.costPerDay}/day</div>
            </div>
          ))}
        </div>

        <button style={{ ...styles.button, backgroundColor: "#ef4444", marginTop: 20 }} onClick={logout}>
          Logout
        </button>

        {modalVisible && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalContent}>
              <div style={{ fontWeight: "bold", fontSize: 18 }}>{selectedCar?.make} {selectedCar?.model}</div>
              <div>R{selectedCar?.costPerDay}/day</div>
              <input
                style={{ ...styles.input, marginTop: 12 }}
                placeholder="Number of days"
                type="number"
                value={days}
                onChange={e => setDays(e.target.value)}
              />
              <div style={{ marginTop: 8, fontWeight: "bold" }}>
                Total: R{selectedCar ? selectedCar.costPerDay * parseInt(days || "1") : 0}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button style={{ ...styles.button, backgroundColor: "#10b981", flex: 1 }} onClick={confirmBooking}>
                  Confirm
                </button>
                <button style={{ ...styles.button, backgroundColor: "#ef4444", flex: 1 }} onClick={() => setModalVisible(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (booking) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Booking Confirmed!</h1>
        <img src={booking.car.image} alt={`${booking.car.make} ${booking.car.model}`} style={styles.carImage} />
        <div style={{ fontWeight: "bold", fontSize: 18 }}>{booking.car.make} {booking.car.model}</div>
        <div>Days: {booking.days}</div>
        <div>Total: R{booking.total}</div>

        <button style={{ ...styles.button, backgroundColor: "#10b981", marginTop: 20 }} onClick={() => setBooking(null)}>
          Back to Browse
        </button>
        <button style={{ ...styles.button, backgroundColor: "#ef4444", marginTop: 12 }} onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return null;
}

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: "100vh", padding: 16, backgroundColor: "#f6f6f6" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, margin: "6px 0", width: "100%" },
  button: { padding: 12, borderRadius: 8, alignItems: "center", margin: "6px 0", color: "#fff", fontWeight: "bold", border: "none", cursor: "pointer" },
  carCard: { backgroundColor: "#fff", padding: 12, borderRadius: 10, margin: "6px 0", cursor: "pointer" },
  carImage: { width: "100%", height: 150, borderRadius: 10, objectFit: "cover" },
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  modalContent: { width: 300, backgroundColor: "#fff", padding: 16, borderRadius: 10 },
};