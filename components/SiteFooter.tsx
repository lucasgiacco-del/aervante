import Link from "next/link";

import { HashLink } from "./HashLink";

export function SiteFooter() {
  return (
    <>
      <footer>
        <div className="footer-brand">
          <Link href="/" className="logo">
            AERVANTE
          </Link>
          <p>Premium mobile auto detailing. Your car, perfected — wherever you are.</p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>
              <HashLink section="services">Essential Detail</HashLink>
            </li>
            <li>
              <HashLink section="services">Signature Detail</HashLink>
            </li>
            <li>
              <HashLink section="services">Concierge Detail</HashLink>
            </li>
            <li>
              <HashLink section="services">Ceramic Coating</HashLink>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <HashLink section="gallery">Our Work</HashLink>
            </li>
            <li>
              <HashLink section="reviews">Reviews</HashLink>
            </li>
            <li>
              <HashLink section="booking">Contact</HashLink>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="mailto:info@aervante.com">info@aervante.com</a>
            </li>
            <li>
              <a href="tel:+15550000000">(555) 000-0000</a>
            </li>
            <li>
              <a href="#">Instagram</a>
            </li>
            <li>
              <a href="#">Facebook</a>
            </li>
          </ul>
        </div>
      </footer>
      <div className="footer-bottom">
        <p>© 2026 Aervante Detailing. All rights reserved.</p>
        <p>Crafted with precision.</p>
      </div>
    </>
  );
}
