import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="main-header header-style-one"> 
      {/* Header Top */}
      <div className="header-top">
        <div className="auto-container">
          <div className="inner-container">
            <div className="top-left"> 
              {/* Info List */}
              <ul className="list-style-one">
                <li><i className="fal fa-mobile"></i> <a href="tel:+917087556736"> 7087556736</a></li>
                <li><i className="fal fa-envelope"></i> <a href="mailto:Kaushalgupta593@gmail.com">Kaushalgupta593@gmail.com</a></li>
              </ul>
            </div>
            <div className="top-right">
              <ul className="social-icon-one">
                <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                <li><a href="#"><i className="fab fa-instagram"></i></a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Header Top */}
      <div className="header-lower">
        <div className="auto-container"> 
          {/* Main box */}
          <div className="main-box">
            <div className="logo-box">
              <div className="logo"><Link href="/"><img src="/theme/images/logo.png" alt="Gupta Travels - Chandigarh Mohali Taxi Service" /></Link></div>
            </div>
            
            {/* Nav Box */}
            <div className="nav-outer">
              <nav className="nav main-menu">
                <ul className="navigation">
                  <li><Link href="/">Home</Link></li>
                  <li className="dropdown">
                    <Link href="/taxi-on-rent">Taxi on Rent</Link>
                    <ul>
                      <li><Link href="/taxi-on-rent/honda-amaze">Honda Amaze</Link></li>
                      <li><Link href="/taxi-on-rent/maruti-dzire">Maruti Dzire</Link></li>
                      <li><Link href="/taxi-on-rent/maruti-ertiga">Maruti Ertiga</Link></li>
                      <li><Link href="/taxi-on-rent/innova-crysta">Innova Crysta</Link></li>
                      <li><Link href="/taxi-on-rent/kia-carens">Kia Carens</Link></li>
                      <li><Link href="/taxi-on-rent/innova-hycross">Innova Hycross</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link href="/tempo-travellers">Travellers</Link>
                    <ul>
                      <li><Link href="/tempo-travellers/12-seater-tempo-traveller">12 Seater Tempo Traveller</Link></li>
                      <li><Link href="/tempo-travellers/17-seater-tempo-traveller-">17 Seater Tempo Traveller</Link></li>
                      <li><Link href="/tempo-travellers/12-seater-urbania-traveller">12 Seater Urbania Traveller</Link></li>
                      <li><Link href="/tempo-travellers/17-seater-urbania-traveller">17 Seater Urbania Traveller</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link href="/one-way-taxi">One Way Taxi</Link>
                    <ul>
                      <li><Link href="/one-way-taxi/chandigarh-one-way">Chandigarh One Way</Link></li>
                      <li><Link href="/one-way-taxi/amritsar-one-way">Amritsar One Way</Link></li>
                      <li><Link href="/one-way-taxi/delhi-one-way">Delhi One Way</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link href="/tour-itineraries">Tour Itineraries</Link>
                    <ul>
                      <li><Link href="/tour-itineraries/himachal-tours">Himachal Tours</Link></li>
                      <li><Link href="/tour-itineraries/kashmir-tours">Kashmir Tours</Link></li>
                      <li><Link href="/tour-itineraries/ladakh-and-spiti-tours">Ladakh &amp; Spiti Tours</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link href="/sacred-tours">Sacred Tours</Link>
                    <ul>
                      <li><Link href="/sacred-tours/char-dham-uttarakhand">Char Dham (Uttarakhand)</Link></li>
                      <li><Link href="/sacred-tours/chandigarh-with-vaishno-devi">Chandigarh with Vaishno Devi</Link></li>
                      <li><Link href="/sacred-tours/devi-darshan-himachal">Devi Darshan (Himachal)</Link></li>
                      <li><Link href="/sacred-tours/gurudwara-darshan-punjab">Gurudwara Darshan (Punjab)</Link></li>
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>
            {/* Main Menu End */} 
            
            {/* Outer Box */}
            <div className="outer-box">
              {/* Btn Box */}
              <div className="btn-box"> <Link href="/contact-us" className="theme-btn btn-style-one dark-line-two hover-light"><span className="btn-title">Contact us</span></Link> </div>
              
              {/* Mobile Nav toggler */}
              <div className="mobile-nav-toggler light"><span className="icon lnr-icon-bars"></span></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop"></div>
        
        <nav className="menu-box">
          <div className="upper-box">
            <div className="nav-logo"><Link href="/"><img src="/theme/images/logo.png" alt="Gupta Travels" /></Link></div>
            <div className="close-btn"><i className="icon fa fa-times"></i></div>
          </div>
          <ul className="navigation clearfix">
            {/* Will be populated dynamically by script.js */}
          </ul>
          <ul className="contact-list-one light">
            <li> <i className="icon lnr-icon-phone-handset"></i> <span className="title">Call Now</span>
              <div className="text"><a href="tel:+917087556736">7087556736</a></div>
            </li>
            <li> <i className="icon lnr-icon-envelope1"></i> <span className="title">Send Email</span>
              <div className="text"><a href="mailto:Kaushalgupta593@gmail.com">Kaushalgupta593@gmail.com</a></div>
            </li>
            <li> <i className="icon lnr-icon-map-marker"></i> <span className="title">Address</span>
              <div className="text">132, First Floor, Sector 115, Rich Square, Kharar, Punjab 140301</div>
            </li>
          </ul>
          <ul className="social-links">
            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
            <li><a href="#"><i className="fab fa-pinterest"></i></a></li>
            <li><a href="#"><i className="fab fa-instagram"></i></a></li>
          </ul>
        </nav>
      </div>
      {/* End Mobile Menu */}
      
      {/* Sticky Header */}
      <div className="sticky-header">
        <div className="auto-container">
          <div className="inner-container"> 
            {/* Logo */}
            <div className="logo"> <Link href="/"><img src="/theme/images/sticky-logo.png" alt="Gupta Travels" /></Link> </div>
            
            {/* Right Col */}
            <div className="nav-outer"> 
              {/* Main Menu */}
              <nav className="main-menu">
                <div className="navbar-collapse show collapse clearfix">
                  <ul className="navigation clearfix">
                    {/* Will be populated dynamically by script.js */}
                  </ul>
                </div>
              </nav>
              {/* Main Menu End */}
              <div className="mobile-nav-toggler"><span className="icon lnr-icon-bars"></span></div>
            </div>
          </div>
        </div>
      </div>
      {/* End Sticky Menu */} 
    </header>
  );
}
