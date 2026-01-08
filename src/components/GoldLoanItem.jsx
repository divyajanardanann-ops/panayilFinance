function GoldLoanItem({ loan, closeLoan, setEditLoan }) {
  return (
 <div className="card loan-item">
  <p><b>{loan.customerName}</b> | {loan.mobile}</p>
  <p>
    Gold: {loan.goldType} | {loan.purity} | {loan.weight} g
  </p>
  <p>Loan Amount: ₹{loan.loanAmount.toFixed(2)}</p>
  <p>EMI: ₹{loan.emi?.toFixed(2)}</p>

  <p className={loan.status === "ACTIVE" ? "status-active" : "status-closed"}>
    Status: {loan.status}
  </p>

  {loan.status === "ACTIVE" && (
    <div className="loan-actions">
      <button className="btn-edit" onClick={() => setEditLoan(loan)}>
        Edit
      </button>
      <button className="btn-close" onClick={() => closeLoan(loan.id)}>
        Close Loan
      </button>
    </div>
  )}
</div>
  );
}

export default GoldLoanItem;
