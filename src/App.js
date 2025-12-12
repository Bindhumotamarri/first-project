import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/details" element={<DetailsPage />} />
      </Routes>
    </Router>
  );
}

function FormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    countryCode: "+91",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const required = [
    "firstName", "lastName", "username", "email",
    "password", "phone", "country", "city", "pan", "aadhaar"
  ];

  const validate = () => {
    let e = {};

    required.forEach((f) => {
      if (!form[f].trim()) e[f] = `${f} is required`;
    });

    if (form.email && !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Invalid email";

    if (form.phone && !/^[0-9]{10}$/.test(form.phone))
      e.phone = "Phone must be 10 digits";

    if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan))
      e.pan = "Invalid PAN format";

    if (form.aadhaar && !/^[0-9]{12}$/.test(form.aadhaar))
      e.aadhaar = "Aadhaar must be 12 digits";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      navigate("/details", { state: form });
    }
  };

  return (
    <div style={styles.container}>
      <h2>React Registration Form</h2>
      <form onSubmit={onSubmit}>

        {[
          ["First Name", "firstName"],
          ["Last Name", "lastName"],
          ["Username", "username"],
          ["Email", "email"],
          ["City", "city"],
          ["Country", "country"],
          ["PAN", "pan"],
          ["Aadhaar", "aadhaar"]
        ].map(([label, name]) => (
          <div style={styles.inputBox} key={name}>
            <label>{label}</label>
            <input
              style={styles.input}
              value={form[name]}
              onChange={(e) => setForm({ ...form, [name]: e.target.value })}
            />
            {errors[name] && <p style={styles.error}>{errors[name]}</p>}
          </div>
        ))}

        {/* PHONE */}
        <div style={styles.inputBox}>
          <label>Phone</label>
          <div style={{ display: "flex", gap: "10px" }}>
            <select
              style={styles.input}
              value={form.countryCode}
              onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
            </select>

            <input
              style={styles.input}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          {errors.phone && <p style={styles.error}>{errors.phone}</p>}
        </div>

        {/* PASSWORD */}
        <div style={styles.inputBox}>
          <label>Password</label>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              style={styles.input}
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.buttonSmall}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <p style={styles.error}>{errors.password}</p>}
        </div>

        <button style={styles.button} disabled={Object.keys(errors).length > 0}>
          Submit
        </button>
      </form>
    </div>
  );
}

function DetailsPage() {
  const { state } = useLocation();

  return (
    <div style={styles.container}>
      <h2>Submitted Details</h2>
      {Object.entries(state).map(([k, v]) => (
        <p key={k}><strong>{k}: </strong>{v}</p>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 0 10px #ddd",
    fontFamily: "Arial",
  },
  inputBox: { marginBottom: "12px" },
  input: {
    padding: "8px",
    width: "100%",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "black",
    color: "white",
    borderRadius: "5px",
    border: "none",
    marginTop: "10px",
  },
  buttonSmall: {
    padding: "8px",
    background: "#444",
    color: "white",
    border: "none",
    borderRadius: "5px",
    width: "80px",
  },
  error: {
    color: "red",
    fontSize: "12px",
    marginTop: "3px",
  },
};
