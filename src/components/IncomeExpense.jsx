import React from 'react';
function IncomeExpense({income, expense}) {
    return(
        <div className="inc-exp-container">
            <div>
                <h4>Income</h4>
                <p className="money plus">+${income}</p>
            </div>
            <div>
                <h4>Expenses</h4>
                <p className="money-minus">-${expense}</p>
            </div>
            </div>
    )
}
export default IncomeExpense;