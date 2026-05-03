import Link from "next/link";

import { HashLink } from "./HashLink";

export function SiteNav() {
  return (
    <nav>
      <Link href="/" className="nav-logo">
        AERV<span>ANTE</span>
      </Link>
      <ul className="nav-links">
        <li>
          <HashLink section="services">Services</HashLink>
        </li>
        <li>
          <HashLink section="gallery">Gallery</HashLink>
        </li>
        <li>
          <HashLink section="reviews">Reviews</HashLink>
        </li>
        <li>
          <HashLink section="booking">Contact</HashLink>
        </li>
      </ul>
      <HashLink section="booking" className="nav-cta">
        Book Now
      </HashLink>
    </nav>
  );
}
