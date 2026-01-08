import { useState, useEffect } from "react";

function GoldLoanForm({ addLoan, editLoan }) {
  const [form, setForm] = useState({
    customerName: "",
    mobile: "",
    goldType: "Chain",
    purity: "22K",
    weight: "",
    goldRate: "",
    loanPercentage: 75,
    tenure: 12,
    interestRate: 1
  });

  // Populate form when editing
  useEffect(() => {
    if (editLoan) {
      setForm(editLoan);
    }
  }, [editLoan]);

  const loanAmount =
    form.weight && form.goldRate
      ? (form.weight * form.goldRate * form.loanPercentage) / 100
      : 0;

  const monthlyRate = form.interestRate / 100;
  const emi =
    loanAmount && form.tenure
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, form.tenure)) /
        (Math.pow(1 + monthlyRate, form.tenure) - 1)
      : 0;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validations first
    if (!/^\d{10}$/.test(form.mobile)) {
      alert("Enter valid 10-digit mobile number");
      return;
    }

    if (form.weight <= 0 || form.goldRate <= 0) {
      alert("Weight and Gold Rate must be greater than zero");
      return;
    }

    addLoan({
      id: editLoan ? editLoan.id : Date.now(),
      ...form,
      weight: Number(form.weight),
      goldRate: Number(form.goldRate),
      loanAmount,
      emi,
      status: editLoan ? editLoan.status : "ACTIVE"
    });

    // Reset form after submit
    setForm({
      customerName: "",
      mobile: "",
      goldType: "Chain",
      purity: "22K",
      weight: "",
      goldRate: "",
      loanPercentage: 75,
      tenure: 12,
      interestRate: 1
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      
<h3>{editLoan ? "Edit Gold Loan Details" : "New Gold Loan Application"}</h3>

      <input
        name="customerName"
        placeholder="Customer Name"
        value={form.customerName}
        onChange={handleChange}
        required
      />

      <input
        name="mobile"
        placeholder="Mobile Number"
        value={form.mobile}
        onChange={handleChange}
        required
      />

      <select name="goldType" value={form.goldType} onChange={handleChange}>
        <option>Chain</option>
        <option>Ring</option>
        <option>Bangle</option>
        <option>Coin</option>
      </select>

      <select name="purity" value={form.purity} onChange={handleChange}>
        <option>22K</option>
        <option>24K</option>
      </select>

      <input
        name="weight"
        type="number"
        placeholder="Gold Weight (grams)"
        value={form.weight}
        onChange={handleChange}
        required
      />

      <input
        name="goldRate"
        type="number"
        placeholder="Gold Rate per gram"
        value={form.goldRate}
        onChange={handleChange}
        required
      />

      <input
        name="tenure"
        type="number"
        placeholder="Tenure (months)"
        value={form.tenure}
        onChange={handleChange}
      />

      <input
        name="interestRate"
        type="number"
        placeholder="Interest Rate (%)"
        value={form.interestRate}
        onChange={handleChange}
      />

      <p><b>Loan Amount:</b> ₹{loanAmount.toFixed(2)}</p>
      <p><b>EMI:</b> ₹{emi.toFixed(2)}</p>

      <button type="submit">
        {editLoan ? "Update Loan" : "Add Loan"}
      </button>
    </form>
  );
}

export default GoldLoanForm;
