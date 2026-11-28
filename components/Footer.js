'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import PaymentIcons from './PaymentIcons';

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">Rule of Thirds</p>
          <p>
            An exercise in perspective — photography, film, art, and thoughtfully crafted moments.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/featured-artists">Featured Artists</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Policies</h4>
          <ul>
            <li><Link href="/terms#shipping-returns-and-exchanges">Shipping &amp; Returns</Link></li>
            <li><Link href="/terms#preorders">Preorder Policy</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4>Community</h4>
          <ul>
            <li>
              <a
                href="https://blackfolksrock.kinsta.cloud/add-your-business/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Add your business to the Black Folks Rock directory
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <span>© {year} Rule of Thirds by Good Life Collective. All rights reserved.</span>
        <PaymentIcons className="pay-icons-footer" label="We accept" />
        <span>Brooklyn, New York</span>
      </div>
    </footer>
  );
}
