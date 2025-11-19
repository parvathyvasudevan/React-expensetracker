import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Trash2, Wallet } from "lucide-react";

const App = () => {
  const [text, settext] = useState("");
  const [headin, setheadin] = useState("");
  const [box, setbox] = useState({
    Title: "",
    Amount: "",
    Category: "",
    Date: "",
  });

  const [list, setList] = useState([]);

  const ontext = (e) => settext(e.target.value);

  const onhead = () => {
    setheadin(text);
  };

  const onClick = (e) => {
    if (e.key === "Enter") onhead();
  };

  const OnChange = (e, field) => {
    setbox({ ...box, [field]: e.target.value });
  };

  const Onclick = () => {
    setList([...list, box]);
    setbox({ Title: "", Amount: "", Category: "", Date: "" });
  };

  const onde = (i) => {
    const copy = [...list];
    copy.splice(i, 1);
    setList(copy);
  };

  let totalSpent = list.reduce((sum, item) => sum + Number(item.Amount), 0);
  let remaining = Math.max(0, headin - totalSpent);

  return (
    <div className="container py-4">

     
      <h1 className="text-center mb-4 fw-bold">Expense Tracker</h1>

      
      <div className="card p-4 mb-4 shadow">
        <h4 className="mb-3 text-center">Enter Your Budget</h4>

        <div className="d-flex justify-content-center gap-3">
          <input
            type="text"
            className="form-control w-25"
            value={text}
            onChange={ontext}
            onKeyDown={onClick}
            placeholder="Enter budget..."
          />

          <button className="btn btn-primary" onClick={onhead}>
            Set Budget
          </button>
        </div>

        <div className="text-center mt-3">
          <h3 className="fw-bold">Your Budget: {headin}</h3>
          <Wallet size={40} color="black" />
        </div>
      </div>


      <div className="row g-4">

       
        <div className="col-md-4">
          <div className="card shadow p-3">
            <h3 className="text-center mb-3">Add Expense</h3>

            <label>Title</label>
            <input
              className="form-control mb-3"
              value={box.Title}
              onChange={(e) => OnChange(e, "Title")}
            />

            <label>Amount</label>
            <input
              className="form-control mb-3"
              value={box.Amount}
              onChange={(e) => OnChange(e, "Amount")}
            />

            <label>Category</label>
            <select
              className="form-control mb-3"
              value={box.Category}
              onChange={(e) => OnChange(e, "Category")}
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
            </select>

            <label>Date</label>
            <input
              className="form-control mb-3"
              type="date"
              value={box.Date}
              onChange={(e) => OnChange(e, "Date")}
            />

            <button className="btn btn-success w-100" onClick={Onclick}>
              Add Expense
            </button>
          </div>
        </div>

       
        <div className="col-md-5">
          <div className="card shadow p-3">
            <h3 className="text-center mb-3">Your Expense List</h3>

            <table className="table table-striped table-bordered text-center">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {list.map((item, index) => (
                  <tr key={index}>
                    <td>{item.Title}</td>
                    <td>{item.Category}</td>
                    <td>{item.Amount}</td>
                    <td>{item.Date}</td>
                    <td>
                      <Trash2
                        size={25}
                        color="red"
                        style={{ cursor: "pointer" }}
                        onClick={() => onde(index)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        
        <div className="col-md-3">
          <div className="card shadow p-3 text-center">
            <h3>Summary</h3>
            <p className={`fw-bold ${totalSpent > headin ? "text-danger" : "text-success"}`}>
              Total Spent: {totalSpent}
            </p>
            <p className="fw-bold">Remaining: {remaining}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
