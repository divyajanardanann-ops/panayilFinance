import GoldLoanItem from "./GoldLoanItem";

function GoldLoanList({ loans, closeLoan, setEditLoan }) {
  if (loans.length === 0) {
    return <p className="empty">No gold loans available</p>;
  }

  return (
    <div className="loan-grid">
      {loans.map((loan) => (
        <GoldLoanItem
          key={loan.id}
          loan={loan}
          closeLoan={closeLoan}
          setEditLoan={setEditLoan}
        />
      ))}
    </div>
  );
}

export default GoldLoanList;
