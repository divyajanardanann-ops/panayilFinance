function Summary({ loans }) {
  const activeLoans = loans.filter(l => l.status === "ACTIVE");
  const totalAmount = activeLoans.reduce((sum, l) => sum + l.loanAmount, 0);

  return (
    <div className="summary">
      <p>Total Loans: {loans.length}</p>
      <p>Active Loans: {activeLoans.length}</p>
      <p>Total Amount: ₹{totalAmount.toFixed(2)}</p>
    </div>
  );
}

export default Summary;
