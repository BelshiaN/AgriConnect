import React, {useState} from "react";
import { postReview } from "../api.js";

export default function Reviews(){
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  async function handleSubmit(e){
    e.preventDefault();
    try{
      // await postReview({text,rating});
      setMessage("Thanks for your review (demo).");
      setText(""); setRating(5);
    }catch(err){
      setMessage("Failed to post review.");
    }
  }

  return (
    <div>
      <h2>Reviews</h2>
      <div className="card" style={{maxWidth:720}}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="small">Rating</label>
            <select className="select" value={rating} onChange={e=>setRating(Number(e.target.value))}>
              <option value={5}>5</option><option value={4}>4</option><option value={3}>3</option><option value={2}>2</option><option value={1}>1</option>
            </select>
          </div>
          <div className="form-row">
            <label className="small">Review</label>
            <textarea rows={4} className="input" value={text} onChange={e=>setText(e.target.value)} />
          </div>
          <button className="button" type="submit">Submit Review</button>
          {message && <div style={{marginTop:10}} className="small">{message}</div>}
        </form>
      </div>
    </div>
  );
}
