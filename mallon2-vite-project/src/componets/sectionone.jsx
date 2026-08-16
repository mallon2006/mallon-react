import { Link } from 'react-router-dom';

function sectionone() {
  return (
    <section className="section-1">
      <header className="navbar" >
        <ul className="head-1">
          <li className="list">Home</li>
          <li className="list">About us</li>
          <li className="list">Services</li>
          <li className="list">Contact</li>
        </ul>

         <ul className="head-2">
             <li className="list-2"><Link to="/signup" className="nav-link">sign up</Link></li>
             <li className="list-2"><Link to="/login" className="nav-link">log in</Link></li>
        </ul>
      {/* <ul className="list">Home</ul>
      <ul className="list">About us</ul>
      <ul className="list">Services</ul>
      <ul className="list">Contact</ul> */}
  
 
      
    </header>
    <div className="body">
      <h3 className="top-text">Welcome to our coffee website</h3>
      <h1 className="coffee-text">coffee</h1>
      <p className="bottom-text">It is best to start your day with a cup of coffee.
  Discover the best flavours coffee you will ever have.
  We provide the best for our customers.</p>

   <button className="order-btn">Order Now</button>
    </div>
    </section>
  )
}

export default sectionone