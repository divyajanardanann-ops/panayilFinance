import { useState, useEffect } from "react";
import GoldLoanForm from "./components/GoldLoanForm";
import GoldLoanList from "./components/GoldLoanList";
import FilterBar from "./components/FilterBar";
import Summary from "./components/Summary";
import logo from "./assets/logo.png";

function App() {
  const [loans, setLoans] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [editLoan, setEditLoan] = useState(null);
  const [activePage, setActivePage] = useState("LOANS");
const [loanTab, setLoanTab] = useState("NEW"); // NEW | LIST

  const saveLoan = (loan) => {
    if (editLoan) {
      setLoans(loans.map(l => (l.id === loan.id ? loan : l)));
      setEditLoan(null);
    } else {
      setLoans([...loans, loan]);
    }
  };

  const closeLoan = (id) => {
    setLoans(
      loans.map(loan =>
        loan.id === id ? { ...loan, status: "CLOSED" } : loan
      )
    );
  };

  const filteredLoans = loans.filter((loan) => {
    if (filter === "ACTIVE") return loan.status === "ACTIVE";
    if (filter === "CLOSED") return loan.status === "CLOSED";
    return true;
  });

  useEffect(() => {
    const savedLoans = JSON.parse(localStorage.getItem("goldLoans"));
    if (savedLoans) setLoans(savedLoans);
  }, []);

  useEffect(() => {
    localStorage.setItem("goldLoans", JSON.stringify(loans));
  }, [loans]);

  return (
    <div className="app">
      <div className="content-wrapper">

        {/* ===== Header ===== */}
        <div className="company-header">
          <div className="header-left">
            <img
              src={logo}
              alt="Panayil Finance Logo"
              className="company-logo"
            />
            <div className="company-info">
              <h1>Panayil Finance</h1>
              <span>Trusted Gold Loan Services</span>
            </div>
          </div>

          <nav className="top-nav">
            <span
              className={`nav-item ${activePage === "DASHBOARD" ? "active" : ""}`}
              onClick={() => setActivePage("DASHBOARD")}
            >
              Dashboard
            </span>
            <span
              className={`nav-item ${activePage === "LOANS" ? "active" : ""}`}
              onClick={() => setActivePage("LOANS")}
            >
              Loans
            </span>
            <span
              className={`nav-item ${activePage === "REPORTS" ? "active" : ""}`}
              onClick={() => setActivePage("REPORTS")}
            >
              Reports
            </span>
          </nav>
        </div>

        {/* ===== Page Content ===== */}
       {activePage === "LOANS" && (
 <>
    {/* Loan Tabs */}
    <div className="loan-tabs">
      <button
        className={loanTab === "NEW" ? "tab active" : "tab"}
        onClick={() => setLoanTab("NEW")}
      >
        New Application
      </button>

      <button
        className={loanTab === "LIST" ? "tab active" : "tab"}
        onClick={() => setLoanTab("LIST")}
      >
        Loan Accounts
      </button>
    </div>

    {/* TAB CONTENT */}
    {loanTab === "NEW" && (
      <div className="form-wrapper">
        <GoldLoanForm addLoan={saveLoan} editLoan={editLoan} />
      </div>
    )}

    {loanTab === "LIST" && (
      <>
        <div className="loans-header">
          <h3>Loan Accounts</h3>
          <FilterBar filter={filter} setFilter={setFilter} />
        </div>

        <GoldLoanList
          loans={filteredLoans}
          closeLoan={closeLoan}
          setEditLoan={setEditLoan}
        />
      </>
    )}
  </>
)}


        {activePage === "DASHBOARD" && <Summary loans={loans} />}

        {activePage === "REPORTS" && (
          <div className="card">
            <h3>Reports</h3>
            <p>Total Loans: {loans.length}</p>
          </div>
        )}

        {/* ===== Footer ===== */}
        <footer className="footer">
          <p><b>Panayil Finance</b> | Gold Loan Specialists</p>
          <p>
            Panayil Complex, Kallara Main Road, Trivandrum, Kerala <br />
            📞 +91 7034558212 | ✉️ support@panayilfinance.com
          </p>
        </footer>

      </div>
    </div>
  );
}

export default App;
