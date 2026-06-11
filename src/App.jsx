import {useState} from "react";
function App(){
    const[expenseName,setExpenseName]=useState("")
    const[amount,setAmount]=useState(0)
    const[expense,setExpense]=useState([])
    
const expenses={
    name:expenseName,
    amount:Number(amount)
};

    const totalamount=expense.reduce((sum,current)=>sum+current.amount,0)
    
    function addExpenses(){
        if(expenseName.trim()==="") return
        setExpense([...expense,expenses])
        setExpenseName("")
        setAmount(0)  
            }

    function deleteExpense(indexToDelete){
        const updatedExpenses=expense.filter((index)=>
            index !==indexToDelete);
        setExpense(updatedExpenses)
    }
    return(
<div>
    <h1 id= "title"> EXPENSE TRACKER</h1>
    
<input id="name"
    type="text"
    placeholder="enter expense name"
    value={expenseName}
    onChange={(s)=>setExpenseName(s.target.value)}/>
   
<br/>
    <input id="amount"
        type="number"
        placeholder="enter Amount"
        value={amount}
        onChange={(n)=>setAmount(n.target.value)}/>
        <br/>
 <button id="add" onClick={addExpenses}>
        Add Expense
    </button>

    {expense.map((data,index)=>
    <div key={index}>
        <h1>{index+1}){data.name}  - {data.amount}</h1>
        <button id="delete" onClick={deleteExpense}>
            Delete Expense
        </button>
    </div>
    )}
<h1> TOTAL EXPENSES ARE : {totalamount}/-</h1>
</div>

    )

}
export default App;