import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { coffees } from '../data/coffees.js';

function Order() {
  const { slug } = useParams();
  const coffee = coffees.find((c) => c.slug === slug);

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('Medium');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!coffee) {
    return (
      <section className="order-section">
        <div className="order-card">
          <h2 className="order-title">Coffee not found</h2>
          <Link to="/" className="order-back">← Back to home</Link>
        </div>
      </section>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="order-section">
      <div className="order-card">
        <img className="order-img" src={coffee.image} alt={coffee.name} />
        <h2 className="order-title">{coffee.name}</h2>
        <p className="order-blend">{coffee.blend}</p>
        <p className="order-price">${coffee.price.toFixed(2)}</p>

        {submitted ? (
          <p className="order-confirm">
            Thanks! Your order for {quantity} × {size} {coffee.name} has been placed.
          </p>
        ) : (
          <form className="order-form" onSubmit={handleSubmit}>
            <label className="order-label" htmlFor="order-size">Size</label>
            <select
              className="order-select"
              id="order-size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>

            <label className="order-label" htmlFor="order-quantity">Quantity</label>
            <input
              className="order-input"
              type="number"
              id="order-quantity"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
            />

            <label className="order-label" htmlFor="order-notes">Notes (optional)</label>
            <textarea
              className="order-textarea"
              id="order-notes"
              placeholder="e.g. extra hot, oat milk"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button className="order-btn-submit" type="submit">Place Order</button>
          </form>
        )}

        <Link to="/" className="order-back">← Back to home</Link>
      </div>
    </section>
  )
}

export default Order
