// Write your code here
import './index.css'

const TransactionItem = props => {
  const {transaction, onDeleteTransaction} = props
  const {id, title, amount, type} = transaction

  const capitalize = () => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }
  const deleteClicked = () => {
    onDeleteTransaction(id)
  }

  return (
    <li className="history-trans-item">
      <p className="col-transaction">{title}</p>
      <p className="col-transaction">Rs {amount}</p>
      <p className="col-transaction">{capitalize(type)}</p>
      <div className="col-transaction">
        <button
          type="button"
          className="delete-btn"
          onClick={deleteClicked}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
            alt="delete"
            className="delete-logo"
          />
        </button>
      </div>
    </li>
  )
}

export default TransactionItem
