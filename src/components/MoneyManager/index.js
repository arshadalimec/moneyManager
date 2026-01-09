import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'

import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

// Write your code here

class MoneyManager extends Component {
  state = {
    title: '',
    amount: '',
    type: 'INCOME',
    transactionHistory: [],
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }
  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeType = event => {
    this.setState({type: event.target.value})
  }

  onSubmitTransaction = event => {
    event.preventDefault()
    const {title, amount, type} = this.state
    const newTransaction = {
      id: uuidv4(),
      type,
      title,
      amount: parseInt(amount),
    }

    this.setState(prevState => ({
      transactionHistory: [...prevState.transactionHistory, newTransaction],
      amount: '',
      title: '',
      type: 'INCOME',
    }))
  }

  onDeleteTransaction = id => {
    this.setState(prevState => ({
      transactionHistory: prevState.transactionHistory.filter(
        eachTransaction => eachTransaction.id !== id,
      ),
    }))
  }

  render() {
    const {title, amount,type, transactionHistory} = this.state

    console.log(transactionHistory)

    let income = 0
    let expenses = 0

    transactionHistory.forEach(item => {
      if (item.type === 'INCOME') {
        income += item.amount
      } else if (item.type === 'EXPENSES') {
        expenses += item.amount
      }
    })

    const balances = income - expenses

    return (
      <div className="bg-container">
        <div className="card-1">
          <h1>Hi, Richard </h1>
          <p>Welcome back to your Money Manager</p>
        </div>
        <MoneyDetails income={income} expense={expenses} balance={balances} />
        <div className="add-Trans-history-container">
          <form>
            <h1>Add transaction</h1>
            <label htmlFor="title">TITLE</label>
            <br />
            <input
              type="text"
              id="title"
              onChange={this.onChangeTitle}
              value={title}
            />
            <br />
            <label htmlFor="amount">AMOUNT</label>
            <br />
            <input
              type="text"
              id="amount"
              onChange={this.onChangeAmount}
              value={amount}
            />
            <br />
            <label htmlFor="type">TYPE</label>
            <br />
            <select id="type" onChange={this.onChangeType} value= {type}>
              {transactionTypeOptions.map(eachType => (
                <option value={eachType.optionId} key={eachType.optionId}>
                  {eachType.displayText}
                </option>
              ))}
            </select>
            <br />
            <div>
              <button type="submit" onClick={this.onSubmitTransaction}>
                Add
              </button>
            </div>
          </form>
          <div className="history-container">
            <h1>History</h1>
            <ul className="history-unorder-list">
              <li className="history-head">
                <p className="col">Title</p>
                <p className="col">Amount</p>
                <p className="col">Type</p>
                <p className="col"> </p>
              </li>
              {transactionHistory.map(eachItem => (
                <TransactionItem
                  transaction={eachItem}
                  key={eachItem.id}
                  onDeleteTransaction={this.onDeleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
