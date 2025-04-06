import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePopper } from 'react-popper';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import CartModal from '../cart/CartModal';

const navItems = [
  { label: 'Home', link: '/' },
  { label: 'Products', link: '/products' },
  { label: 'About', link: '/about' },
  { label: 'Contact', link: '/contact' },
];

export default function Header() {
  const [referenceElement, setReferenceElement] = useState<HTMLButtonElement | null>(null);
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(null);
  const [showCart, setShowCart] = useState(false);
  const items = useCartStore((state) => state.items);

  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: 'bottom-end',
  });

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold font-['Oswald']">
            SUXNIX
          </Link>

          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {navItems.map((item) => (
                <li key={item.link}>
                  <Link
                    to={item.link}
                    className="text-gray-700 hover:text-gray-900 font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={setReferenceElement}
            onClick={() => setShowCart(!showCart)}
            className="relative"
          >
            <ShoppingCart className="w-6 h-6" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                {items.length}
              </span>
            )}
          </button>

          {showCart && (
            <div
              ref={setPopperElement}
              style={styles.popper}
              {...attributes.popper}
              className="z-50"
            >
              <CartModal onClose={() => setShowCart(false)} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}