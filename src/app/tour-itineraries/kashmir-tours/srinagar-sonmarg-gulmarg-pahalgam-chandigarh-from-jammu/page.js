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
				<h1 class="title">Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/kashmir-tours">
								Kashmir Tours</a></li>					<li>Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu</li>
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
							<h3 class="blog-details__title">Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 6 Nights / 7Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Arrival in Jammu</h4>
									<p>Arrive in Jammu and check into your accommodation. Take some time to rest and prepare for the upcoming journey.</p>
									<div class='blog-details__img'><img src='/images/day_img/jammu-13.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Jammu to Srinagar</h4>
									<p><p>Depart from Jammu early in the morning for the scenic drive to Srinagar. Arrive in Srinagar in the afternoon and check into your accommodation. Spend the evening at leisure, perhaps exploring the local markets.</p></p>
									<div class='blog-details__img'><img src='/images/day_img/srinagar112.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Srinagar to Sonmarg</h4>
									<p>Depart for Sonmarg early in the morning, enjoying the picturesque journey. Explore the captivating meadows and the surrounding snow-capped mountains. Return to Srinagar in the evening.</p>
									<div class='blog-details__img'><img src='/images/day_img/sonmarg-1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Srinagar to Gulmarg</h4>
									<p>Travel to Gulmarg, known as the 'Meadow of Flowers.' Experience the Gondola ride to Apharwat Peak for stunning panoramic views (subject to weather conditions). Return to Srinagar in the evening.</p>
									<div class='blog-details__img'><img src='/images/day_img/gulmarg13.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 5:</span> Srinagar to Pahalgam</h4>
									<p>Drive to Pahalgam, another enchanting destination in the Kashmir Valley. Explore Betaab Valley and enjoy a leisurely walk along the Lidder River. Return to Srinagar in the evening.</p>
									<div class='blog-details__img'><img src='/images/day_img/pahalgham8.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 6:</span> Srinagar Sightseeing</h4>
									<p>Enjoy a shikara ride on Dal Lake and visit the Mughal Gardens - Nishat Bagh, Shalimar Bagh, and Chashme Shahi. Visit the Shankaracharya Temple for spiritual reflection. Spend some time exploring the local markets.</p>
									<div class='blog-details__img'><img src='/images/day_img/srinagar113.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 7:</span> Srinagar to Chandigarh (Drop-off)</h4>
									<p>Depart from Srinagar for Chandigarh early in the morning. Arrive in Chandigarh in the evening and proceed to your drop-off location.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Srinagar,%20Sonmarg,%20Gulmarg,%20Pahalgam,%20Chandigarh%20from%20Jammu"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Kashmir Tours</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/tour-itineraries/kashmir-tours/chandigarh-to-katra-vaishno-devi-3-days-tour"> Chandigarh to Katra Vaishno Devi 3 Days Tour <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/chandigarh-to-katra-withkashmir7days-tour"> Chandigarh to Katra with Kashmir 7 Days Tour <span class='badge'>6N / 7D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/srinagar-tour-from-chandigarh"> Srinagar Tour from Chandigarh <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/jammu-srinagar-gulmarg-sonmarg-pahalgam-tour-9-days"> Jammu Srinagar Gulmarg Sonmarg Pahalgam Tour 9 Days <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/chandigarh-amritsar-jammu-srinagar-8-days"> Chandigarh Amritsar Jammu Srinagar 8 Days <span class='badge'>7N / 8D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/srinagar-gulmarg-pahalgam-amritsar-from-jammu"> Srinagar Gulmarg Pahalgam Amritsar from Jammu <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/jammu-to-srinagar-sonmarg-gulmarg-pahalgam-srinagar"> Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Srinagar <span class='badge'>6N / 7D</span> </a></li><li class="active" ><a href="/tour-itineraries/kashmir-tours/srinagar-sonmarg-gulmarg-pahalgam-chandigarh-from-jammu"> Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu <span class='badge'>6N / 7D</span> </a></li>							</ul>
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
				"name": "Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/jammu-13.jpg",
				  "description": "Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu",
				"url":"https://www.guptatravels.org/tour-itineraries/kashmir-tours/srinagar-sonmarg-gulmarg-pahalgam-chandigarh-from-jammu/",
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
        <BookingForm tourName="Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh" />,
        portalTarget
      )}
    </>
  );
}
