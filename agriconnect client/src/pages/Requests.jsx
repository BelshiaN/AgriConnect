import React, {useEffect, useState} from "react";

export default function Requests(){
  const [requests, setRequests] = useState([]);

  useEffect(()=>{
    setRequests([
      {id:1, product:"Beetroot", quantity:50, buyer:"Anita", status:"Pending"},
      {id:2, product:"Tomato", quantity:20, buyer:"Ramesh", status:"Accepted"},
    ])
  },[]);

  return (
    <div>
      <h2>Requests</h2>
      <div className="card">
        <table className="table">
          <thead><tr><th>Product</th><th>Qty</th><th>Buyer</th><th>Status</th></tr></thead>
          <tbody>
            {requests.map(r=>(
              <tr key={r.id}><td>{r.product}</td><td>{r.quantity}</td><td>{r.buyer}</td><td>{r.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
