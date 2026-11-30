import React, { useState } from 'react';

export default function Reviews({ productReviews }) {
  const [newReview, setNewReview] = useState("");
  
  let reviewsContent;

  if (productReviews.length === 0) {
    reviewsContent = <p>no review.</p>;
  } else {
    reviewsContent = productReviews.map((review) => (
      <div key={review.id} className="review-card">
        <strong>{review.user}:</strong> {review.comment}
      </div>
    ));
  }

  const handleSend = () => {
    if(newReview.trim() !== "") {
      alert("has been send: " + newReview);
      setNewReview(""); 
    }
  };

  return (
    <div className="reviews-section">
      <h3>review:</h3>
     
      {reviewsContent}

      <div className="add-review">
        <input 
          type="text" 
          placeholder="write a review..." 
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
        />
        <button onClick={handleSend}>send</button>
      </div>
    </div>
  );
}
export default Reviews;
