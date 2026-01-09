// Write your code here
import './index.css'

const MoneyDetails = props => {
  const {income, expense, balance} = props
  return (
    <div className="MoneyDetails-container">
      <div className="cont-1">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png "
          alt="balance"
          className="logo"
        />
        <div>
          <p>Your Balance</p>
          <p data-testid="balanceAmount">Rs {balance}</p>
        </div>
      </div>
      <div className="cont-2">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png "
          alt="income"
          className="logo"
        />
        <div>
          <p>Your Income</p>
          <p data-testid="incomeAmount">Rs {income}</p>
        </div>
      </div>
      <div className="cont-3">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png "
          alt="expenses"
          className="logo"
        />
        <div>
          <p>Your Expenses</p>
          <p data-testid="expensesAmount">Rs {expense}</p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails
