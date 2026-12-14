import { useRef, useState } from 'react'

// Turns cents into a display string: 3000 -> "30.00"
function formatMoney(cents) {
  return (cents / 100).toFixed(2)
}

function App() {
  // Members
  const [members, setMembers] = useState([])
  const [name, setName] = useState('')

  // Expenses
  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState(null)
  const [leftOut, setLeftOut] = useState([]) // ids of people NOT sharing this expense
  const nextId = useRef(0)

  function createId() {
    nextId.current += 1
    return nextId.current
  }

  function handleAddMember(event) {
    event.preventDefault()
    const trimmed = name.trim()
    if (trimmed === '') return

    setMembers([...members, { id: createId(), name: trimmed }])
    setName('')
  }

  function removeMember(id) {
    setMembers(members.filter((member) => member.id !== id))
  }

  function toggleLeftOut(id) {
    if (leftOut.includes(id)) {
      setLeftOut(leftOut.filter((otherId) => otherId !== id))
    } else {
      setLeftOut([...leftOut, id])
    }
  }

  function handleAddExpense(event) {
    event.preventDefault()

    const cents = Math.round(parseFloat(amount) * 100)
    const splitAmong = members
      .filter((member) => !leftOut.includes(member.id))
      .map((member) => member.id)

    if (description.trim() === '') return
    if (!(cents > 0)) return
    if (splitAmong.length === 0) return

    const newExpense = {
      id: createId(),
      description: description.trim(),
      amount: cents,
      paidBy: payerId,
      splitAmong: splitAmong,
    }

    setExpenses([...expenses, newExpense])
    setDescription('')
    setAmount('')
    setLeftOut([])
  }

  function removeExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  // Look up a person's name from their id
  function nameOf(id) {
    const person = members.find((member) => member.id === id)
    return person ? person.name : 'Unknown'
  }

  // If nobody is chosen yet (or the chosen person is gone), use the first member
  const payerId = members.some((member) => member.id === paidBy)
    ? paidBy
    : members[0]?.id

  return (
    <div>
      <h1>SplitSmart</h1>
      <p>Split expenses with friends, fairly.</p>

      <h2>Group members</h2>

      <form onSubmit={handleAddMember}>
        <input
          type="text"
          placeholder="Enter a name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {member.name}{' '}
            <button
              onClick={() => removeMember(member.id)}
              disabled={expenses.length > 0}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {members.length === 0 && <p>No members yet. Add your first one above.</p>}
      {expenses.length > 0 && (
        <p>
          <small>Members can't be removed once expenses exist.</small>
        </p>
      )}

      <h2>Expenses</h2>

      {members.length < 2 ? (
        <p>Add at least two members to start adding expenses.</p>
      ) : (
        <form onSubmit={handleAddExpense}>
          <div>
            <input
              type="text"
              placeholder="What was it for? (e.g. Dinner)"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="Amount (e.g. 30.00)"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div>
            <label>
              Paid by:{' '}
              <select
                value={payerId}
                onChange={(event) => setPaidBy(Number(event.target.value))}
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <p>Shared by (untick anyone who wasn't part of it):</p>
            {members.map((member) => (
              <label key={member.id}>
                <input
                  type="checkbox"
                  checked={!leftOut.includes(member.id)}
                  onChange={() => toggleLeftOut(member.id)}
                />
                {member.name}{' '}
              </label>
            ))}
          </div>

          <button type="submit">Add expense</button>
        </form>
      )}

      <ul>
        {expenses.map((expense) => (
          <li key={expense.id}>
            <strong>{expense.description}</strong>: {formatMoney(expense.amount)}{' '}
            paid by {nameOf(expense.paidBy)}, shared by{' '}
            {expense.splitAmong.map(nameOf).join(', ')}{' '}
            <button onClick={() => removeExpense(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {expenses.length === 0 && <p>No expenses yet.</p>}
    </div>
  )
}

export default App