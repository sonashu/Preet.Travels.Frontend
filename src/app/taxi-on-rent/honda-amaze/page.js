'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import BookingForm from '@/components/BookingForm';

export default function Page() {
  const [mounted, setMounted] = useState(false);
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setMounted(true);
    setPortalTarget(document.getElementById('booking-form-placeholder'));
  }, []);

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: `
  
  <style>
.contact-whatsapp {
    width: 55px;
    position: fixed;
    bottom: 120px;
    left: 15px;
    z-index: 9999;
    display: inline-block;
    animation: up-down 1s infinite;
}

@keyframes up-down {
    0% {transform:translateY(0px);}
    50% {transform:translateY(20px);}
    100% {transform:translateY(0px);}
    /*50% {margin-top:-20px;}*/
    /*100% {margin-top: 0px;}*/
}
.btn-sonar {
    background: #fec608;
    border: 0;
    border-radius: 50%;
    width: 55px;
    height: 55px;
    display: inline-block;
    color: #fff;
    outline: 0;
    position: fixed;
    text-align: center;
    line-height: 51px;
    left: 15px;
    bottom: 15px;
    z-index: 99;
}
.btn-sonar img {
    width: 30px;
    height: 30px;
    animation: rotate-img 1s infinite;
}

.btn-sonar::before {
    content: "";
    display: inline-block;
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    top: 0;
    left: 0;
    animation: sonar-effect 1s ease-in-out .1s infinite;
}



@keyframes rotate-in {
  0% {
    -webkit-transform: perspective(120px) rotateX(0deg) rotateY(0deg);
    transform: perspective(120px) rotateX(0deg) rotateY(0deg);
  }
  50% {
    -webkit-transform: perspective(120px) rotateX(-180.1deg) rotateY(0deg);
    transform: perspective(120px) rotateX(-180.1deg) rotateY(0deg);
  }
  100% {
    -webkit-transform: perspective(120px) rotateX(-180deg) rotateY(-179.9deg);
    transform: perspective(120px) rotateX(-180deg) rotateY(-179.9deg);
  }
}


@keyframes sonar-effect{0%{opacity:.3}40%{opacity:.5;box-shadow:0 0 0 5px #fec608,0 0 10px 10px #fec608,0 0 0 10px #fec608}100%{box-shadow:0 0 0 5px #fec608,0 0 10px 10px #fec608,0 0 0 10px #fec608;transform:scale(1.5);opacity:0}}


</style>

<a href="http://api.whatsapp.com/send?phone=917087556736&amp;text" class="whatsapp-fixed" target="_blank">
  <img src="/theme/images/whatsapp-ic.png" class="contact-whatsapp">
</a>

<a href="tel:+917087556736" target="_blank" class="btn-sonar">
    <img src="/theme/images/call-icon.png">
</a> 
	
	<section class="page-title" style="background-image: url(/theme/images/breadcrumb.jpg);">
		<div class="auto-container">
			<div class="title-outer text-center">
				<h1 class="title">Honda Amaze Cab</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/taxi-on-rent">
								Taxi on Rent</a></li>					<li>Honda Amaze</li>
				</ul>
			</div>
		</div>
	</section>
	
	<section class="blog-details">
		<div class="auto-container">
			<div class="row">
				<div class="col-xl-8 col-lg-7">
					<div class="blog-details__left">
						<div class="blog-details__content">
							<h3 class="blog-details__title">Honda Amaze</h3>
																				

														<div class='blog-details__img'><img src='/images/honda-amaze-.jpg'/></div><p>Gupta Travels provides Honda Amaze One Way Taxi Service in Chandigarh. We have all types of vehicles Hatchbacks, Sedan, and Suv. And yes, We have all AC Cabs so there is a fully comfortable car outside & inside. Clean vehicles with the best driver The driver is experienced with which given by us our clients know every route in India and he also cares about your traveling moment traveler to make the journey joyful. Book one way Honda Amaze is also good Luggage space, thus, your convenience and safety with us are greatly ensured. So, even if you are a lady and traveling alone, be Safe with us when it comes to security.</p>

<p>Booking types available in one way or round trip Honda Honda Amaze are Day Packages, Railway Transfers, Airport Transfers, and Outstation Trips.</p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Honda%20Amaze"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
							</div>
							<div class="col-sm-6 col-6 text-right">
								<a href="tel:+917087556736"><img src="/theme/images/call-now-icon.png" alt="Call Now for Booking"></a>
							</div>
						</div>
						<div id="booking-form-placeholder"></div>
					</div>
				</div>
				<div class="col-xl-4 col-lg-5">
					<div class="sidebar">
						<div class="sidebar__single sidebar__category">
							<h3 class="sidebar__title">Taxi on Rent</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li class="active" ><a href="/taxi-on-rent/honda-amaze"> Honda Amaze  </a></li><li  ><a href="/taxi-on-rent/maruti-dzire"> Maruti Dzire  </a></li><li  ><a href="/taxi-on-rent/maruti-ertiga"> Maruti Ertiga  </a></li><li  ><a href="/taxi-on-rent/innova-crysta"> Innova Crysta  </a></li><li  ><a href="/taxi-on-rent/kia-carens"> Kia Carens  </a></li><li  ><a href="/taxi-on-rent/innova-hycross"> Innova Hycross  </a></li>							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>		<!--ddd-->
		<script type="application/ld+json">
			{ 
				"@context" : "https://schema.org",
				"@type" : "TaxiService", 
				"address" : {
				"@type": "PostalAddress",
				"addressLocality": "Sahibzada Ajit Singh Nagar", 
				"addressRegion": "Kharar,", 
				"postalCode": "140301", 
				"streetAddress": "132, First Floor, Sector 115, Rich Square" }, 
				"name": "Honda Amaze Cab",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/honda-amaze-.jpg",
				  "description": "Welcome Gupta Travels offers Honda Amaze Taxi or cab service in Chandigarh is the very lowest rates, Amaze cab in Chandigarh for Outstation.",
				"url":"https://www.guptatravels.org/taxi-on-rent/honda-amaze/",
				"email":"Kaushalgupta593@gmail.com",
				"telephone":"7087556736",
				"openingHours": [ 
				"24 Hours", "24 Hours", "24 Hours", "24 Hours", "24 Hours", "24 Hours", "24 Hours"], 
				"aggregateRating":{
				"@type":"AggregateRating",
				"ratingValue":"4.9",
				"reviewCount":"86"},
				"priceRange" : "Rs.1400 - 4200",
				"lowPrice" : "Rs.1400 ",
				"highPrice" : "Rs.4200 ",
				"paymentAccepted":"Cash, Cheque",
				"location": {
				"@type": "Place",
			   
				"geo": {
				  "@type": "GeoCircle",
				  "geoMidpoint": {
					"@type": "GeoCoordinates",
					"latitude": "30.704649",
					"longitude": "76.717873"
				  },
				  "geoRadius": "50"
				}
				}
			}
		</script>
		
		  <!-- Main Footer -->
		  ` }} />
      {mounted && portalTarget && createPortal(
        <BookingForm tourName="Honda Amaze Cab" />,
        portalTarget
      )}
    </>
  );
}
