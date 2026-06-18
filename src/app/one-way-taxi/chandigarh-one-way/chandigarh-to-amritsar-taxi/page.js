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
				<h1 class="title">Amritsar One Way Taxi</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/one-way-taxi">
								One Way Taxi</a></li><li><a class='home' href="/one-way-taxi/chandigarh-one-way">
								Chandigarh One Way</a></li>					<li>Chandigarh to Amritsar Taxi</li>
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
							<h3 class="blog-details__title">Chandigarh to Amritsar Taxi</h3>
																				

														<div class='blog-details__img'><img src='/images/golden-temple6.jpg'/></div><p>Amritsar, the cultural and spiritual hub of Punjab, is a captivating destination known for its rich history, vibrant traditions, and the iconic Golden Temple. If you’re planning a trip to Amritsar and need a dependable taxi service, Gupta Travels is your ideal choice. We offer cost-effective and comfortable one-way taxi services from Chandigarh to Amritsar, ensuring a seamless travel experience for all our customers.</p> <p>Whether you’re visiting Amritsar for its historical landmarks, vibrant markets, or culinary delights, our well-maintained fleet of vehicles and skilled drivers provide a secure and hassle-free journey. Choose from our diverse range of cars, including hatchbacks, sedans, SUVs, and luxury options, catering to your travel preferences and budget.</p> <p>Gupta Travels goes beyond offering one-way taxi services, ensuring an affordable and reliable option for those traveling between Chandigarh and Amritsar. Whether it’s a short trip or an extended stay, our professional drivers and comfortable vehicles make your journey enjoyable and worry-free.</p> <p>Booking a taxi with Gupta Travels is quick and convenient. You can make a reservation online via our website or contact us directly by phone. Our dedicated customer support team is available 24/7 to assist with bookings and address any queries. Trust Gupta Travels for a smooth and comfortable ride from Chandigarh to Amritsar, and enjoy a memorable travel experience with us.</p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Amritsar%20Taxi"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Chandigarh One Way</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/one-way-taxi/chandigarh-one-way/chandigarh-to-delhi-taxi"> Chandigarh to Delhi Taxi  </a></li><li  ><a href="/one-way-taxi/chandigarh-one-way/chandigarh-to-manali-taxi"> Chandigarh to Manali Taxi  </a></li><li  ><a href="/one-way-taxi/chandigarh-one-way/chandigarh-to-kasol-taxi"> Chandigarh to Kasol Taxi  </a></li><li  ><a href="/one-way-taxi/chandigarh-one-way/chandigarh-to-shimla-taxi"> Chandigarh to Shimla Taxi  </a></li><li class="active" ><a href="/one-way-taxi/chandigarh-one-way/chandigarh-to-amritsar-taxi"> Chandigarh to Amritsar Taxi  </a></li>							</ul>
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
				"name": "Amritsar One Way Taxi",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/golden-temple6.jpg",
				  "description": "Chandigarh to Amritsar Taxi",
				"url":"https://www.guptatravels.org/one-way-taxi/chandigarh-one-way/chandigarh-to-amritsar-taxi/",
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
        <BookingForm tourName="Amritsar One Way Taxi" />,
        portalTarget
      )}
    </>
  );
}
