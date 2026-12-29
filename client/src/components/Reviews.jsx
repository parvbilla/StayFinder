import { useState } from "react";

const Reviews = () => {

 const [text,setText] = useState("");

 return(
  <div>

   <h3>Guest Reviews</h3>

   <textarea
    placeholder="Write review"
    onChange={(e)=>setText(e.target.value)}
   />

   <button>Submit</button>

  </div>
 );

};

export default Reviews;