// Works out how much each person is owed (+) or owes (-), in cents.
export function computeBalances(memberIds, expenses) {
  const balances = {}
  for (const id of memberIds) {
    balances[id] = 0
  }

  for (const expense of expenses) {
    const { amount, paidBy, splitAmong } = expense

    balances[paidBy] += amount

    const share = Math.floor(amount / splitAmong.length)
    let leftover = amount - share * splitAmong.length

    for (const id of splitAmong) {
      const extra = leftover > 0 ? 1 : 0
      balances[id] -= share + extra
      if (leftover > 0) leftover--
    }
  }

  return balances
}

// Turns balances into a short list of payments.
export function settleUp(balances) {
  const owed = []
  const owing = []

  for (const [id, balance] of Object.entries(balances)) {
    if (balance > 0) owed.push({ id, amount: balance })
    if (balance < 0) owing.push({ id, amount: -balance })
  }

  owed.sort((a, b) => b.amount - a.amount)
  owing.sort((a, b) => b.amount - a.amount)

  const payments = []
  let i = 0
  let j = 0

  while (i < owing.length && j < owed.length) {
    const pay = Math.min(owing[i].amount, owed[j].amount)

    payments.push({ from: owing[i].id, to: owed[j].id, amount: pay })

    owing[i].amount -= pay
    owed[j].amount -= pay

    if (owing[i].amount === 0) i++
    if (owed[j].amount === 0) j++
  }

  return payments
}
