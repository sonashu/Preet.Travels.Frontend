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
				<h1 class="title">Jammu One Way Taxi</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/one-way-taxi">
								One Way Taxi</a></li><li><a class='home' href="/one-way-taxi/amritsar-one-way">
								Amritsar One Way</a></li>					<li>Amritsar to Jammu Taxi</li>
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
							<h3 class="blog-details__title">Amritsar to Jammu Taxi</h3>
																				

														<div class='blog-details__img'><img src='/images/jammu3.jpg'/></div><p>Jammu, a gateway to the majestic valleys of Kashmir, is renowned for its scenic beauty, rich culture, and spiritual significance. For those planning to explore Jammu and nearby attractions like Vaishno Devi, Patnitop, and Raghunath Temple, having a reliable and comfortable mode of transportation is essential. Covering a distance of approximately 215 kilometers, the journey from Amritsar to Jammu by cab is completed in around 4 hours and 30 minutes. Gupta Travels offers the Best Jammu Taxi Service, providing a variety of outstation taxis to cater to all your travel requirements.</p> <p>Booking a taxi with Gupta Travels is a hassle-free experience, offering the convenience of online reservations through our user-friendly website or a quick phone call to our 24/7 customer support team. We prioritize transparency with our affordable pricing structure, ensuring a stress-free journey with no hidden costs.</p> <p>Our fleet includes hatchbacks, sedans, SUVs, and luxury cars, giving you the flexibility to choose a vehicle that aligns with your budget and preferences. Each car is equipped with modern amenities like air conditioning, music systems, and comfortable seating, ensuring a delightful travel experience. With experienced drivers familiar with routes and destinations, you can enjoy a safe and seamless journey to Jammu.</p> <p>For a one-way taxi from Amritsar to Jammu, trust Gupta Travels for a dependable and enjoyable transportation experience that makes your trip memorable.</p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Amritsar%20to%20Jammu%20Taxi"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Amritsar One Way</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-delhi-taxi"> Amritsar to Delhi Taxi  </a></li><li  ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-chandigarh-taxi"> Amritsar to Chandigarh Taxi  </a></li><li class="active" ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-jammu-taxi"> Amritsar to Jammu Taxi  </a></li><li  ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-katra-taxi"> Amritsar to Katra Taxi  </a></li><li  ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-dharamshala-taxi"> Amritsar to Dharamshala Taxi  </a></li><li  ><a href="/one-way-taxi/amritsar-one-way/amritsar-to-manali-taxi"> Amritsar to Manali Taxi  </a></li>							</ul>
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
				"name": "Jammu One Way Taxi",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/jammu3.jpg",
				  "description": "Amritsar to Jammu Taxi",
				"url":"https://www.guptatravels.org/one-way-taxi/amritsar-one-way/amritsar-to-jammu-taxi/",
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
        <BookingForm tourName="Jammu One Way Taxi" />,
        portalTarget
      )}
    </>
  );
}
