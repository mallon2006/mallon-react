import cappuccino from '../assets/coffe images/Cappuccino coffe.jpg';
import chaiLatte from '../assets/coffe images/Chai Latte coffe.jpg';
import macchiato from '../assets/coffe images/Macchiato.jpg';
import espresso from '../assets/coffee-shop-cafe-latte-cappuccino-newspaper-concept.jpg';

export const coffees = [
  {
    slug: 'cappuccino',
    name: 'Cappuccino',
    blend: 'Coffee 50% | Milk 50%',
    price: 8.50,
    image: cappuccino,
  },
  {
    slug: 'chai-latte',
    name: 'Chai Latte',
    blend: 'Coffee 50% | Milk 50%',
    price: 8.50,
    image: chaiLatte,
  },
  {
    slug: 'macchiato',
    name: 'Macchiato',
    blend: 'Coffee 70% | Milk 30%',
    price: 8.50,
    image: macchiato,
  },
  {
    slug: 'espresso',
    name: 'Espresso',
    blend: 'Coffee 100%',
    price: 8.50,
    image: espresso,
  },
];
