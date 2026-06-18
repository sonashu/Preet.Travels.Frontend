import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="main-footer footer-style-two">
      <div className="bg bg-pattern-4"></div>
      {/* Footer Top */}
      <div className="footer-top">
        <div className="auto-container">
          <div className="inner-container">
            <div className="top-left">
              <div className="logo-box">
                <div className="logo"><Link href="/"><img src="/theme/images/logo.png" alt="Logo" /></Link></div>
              </div>
            </div>
            <div className="top-center">
              <div className="text">With Gupta Travels, you can conveniently book your one-way cab and enjoy a comfortable, hassle-free journey at highly competitive rates.</div>
            </div>
            <div className="top-right">
              <div className="info-btn">
                <i className="icon fal fa-mobile"></i>
                <div className="content">
                  <h5 className="title">call for taxi</h5>
                  <a href="tel:+917087556736" className="phone-no">7087556736</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Widgets Section */}
      <div className="widgets-section">
        <div className="auto-container">
          <div className="row">
            {/* Footer Column */}
            <div className="footer-column col-lg-4 col-md-6 col-sm-12">
              <div className="footer-widget links-widget">
                <h4 className="widget-title">Useful Links</h4>
                <div className="widget-content">
                  <ul className="user-links two-column">
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/about-us">About us</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent">Taxi on Rent</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/tempo-travellers">Travellers</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/one-way-taxi">One Way Taxi</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/tour-itineraries">Tour Itineraries</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/sacred-tours">Sacred Tours</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/contact-us">Contact us</Link></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer-column col-lg-3 col-md-6 col-sm-12">
              <div className="footer-widget links-widget">
                <h4 className="widget-title">Taxi Service</h4>
                <div className="widget-content">
                  <ul className="user-links two-column">
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/honda-amaze">Honda Amaze</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/maruti-dzire">Maruti Dzire</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/maruti-ertiga">Maruti Ertiga</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/innova-crysta">Innova Crysta</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/kia-carens">Kia Carens</Link></li>
                    <li><i className="icon fa fa-angle-double-right"></i> <Link href="/taxi-on-rent/innova-hycross">Innova Hycross</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Column */}
            <div className="footer-column col-lg-4 col-md-6 col-sm-12">
              <div className="footer-widget newsletter-widget">
                <h4 className="widget-title">Contact</h4>
                <div className="widget-content">
                  <div className="text"><i className="icon lnr-icon-phone-handset"></i> <a href="tel:+917087556736">7087556736</a>, <a href="tel:+916283658255">6283658255</a></div>
                  <div className="text"><i className="icon lnr-icon-envelope1"></i> <a href="mailto:Kaushalgupta593@gmail.com">Kaushalgupta593@gmail.com</a></div>
                  <div className="text"><i className="icon lnr-icon-map-marker"></i> 132, First Floor, Sector 115, Rich Square, Kharar, Punjab 140301</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="row">
            <div className="col-md-6">
              <div className="copyright-text">Copyright © <Link href="/">Gupta Travels</Link>. All Rights Reserved</div>
            </div>
            <div className="col-md-6">
              <div className="copyright-text" style={{ float: 'right' }}>Designed by: <a href="https://www.sgweb.co.in/" target="_blank" rel="noopener noreferrer"> SG Web</a></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
