import { Link } from 'react-router-dom';
import { coffees } from '../data/coffees.js';

function sectionthree() {
    return (
        <div className="section-three">
            <h2 className="menu-heading">Enjoy a new blend of coffee style</h2>
            <p className="menu-subtext">Explore all flavours of coffee with us. There is always a new cup worth experiencing</p>

            <div className="coffe-section">
                {coffees.map((coffee) => (
                    <div className="coffee-card" key={coffee.slug}>
                        <img className="coffee-img" src={coffee.image} alt={coffee.name} />
                        <h3 className="coffee-name">{coffee.name}</h3>
                        <p className="coffee-blend">{coffee.blend}</p>
                        <p className="coffee-price">${coffee.price.toFixed(2)}</p>
                        <Link to={`/order/${coffee.slug}`} className="coffee-order-btn">Order Now</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default sectionthree;
