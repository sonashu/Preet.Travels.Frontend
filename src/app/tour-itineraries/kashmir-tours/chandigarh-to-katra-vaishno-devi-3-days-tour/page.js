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
				<h1 class="title">Chandigarh to Katra Vaishno Devi 3 Days Tour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/kashmir-tours">
								Kashmir Tours</a></li>					<li>Chandigarh to Katra Vaishno Devi 3 Days Tour</li>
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
							<h3 class="blog-details__title">Chandigarh to Katra Vaishno Devi 3 Days Tour</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 2 Nights / 3Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Chandigarh to Katra (Arrival)</h4>
									<p>
Begin your spiritual journey with an early morning departure from Chandigarh to Katra, the base town for the revered Vaishno Devi Temple. The road journey takes approximately 8–9 hours, passing through scenic landscapes and small towns of Punjab and Jammu. On arrival in Katra, check in to your hotel and take some time to rest. In the evening, you can explore the local market for essentials or enjoy a light dinner to prepare for the next day’s trek to the holy shrine. Overnight stay at your hotel in Katra.</p>
									<div class='blog-details__img'><img src='/images/day_img/katra-5---.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Vaishno Devi Temple Darshan</h4>
									<p>
After an early breakfast or packed meal, begin the trek to Vaishno Devi Bhawan, which is around 12 km from the base. You can choose to walk, take ponies, or book electric vehicles depending on your preference. The path is filled with devotional energy, chants of “Jai Mata Di,” and scenic views of the Trikuta Hills. After reaching the shrine, have darshan of Mata Vaishno Devi, spend some peaceful time in prayer, and then proceed to Bhairon Temple if you wish. Return to Katra by late evening or night and take rest after the divine experience. Overnight stay in Katra.</p>
									<div class='blog-details__img'><img src='/images/day_img/vaishno-devi--6--.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Katra to Chandigarh (Departure)</h4>
									<p>
Wake up to a calm morning, have your breakfast, and check out from the hotel. Begin your return drive to Chandigarh, cherishing the spiritual energy and peaceful memories of the trip. En route, you can stop at dhabas for meals or quick tea breaks while enjoying the views. Arrive in Chandigarh by evening, concluding your 3-day pilgrimage tour filled with blessings, devotion, and a serene mountain experience.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Katra%20Vaishno%20Devi%203%20Days%20Tour"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
								<li class="active" ><a href="/tour-itineraries/kashmir-tours/chandigarh-to-katra-vaishno-devi-3-days-tour"> Chandigarh to Katra Vaishno Devi 3 Days Tour <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/chandigarh-to-katra-withkashmir7days-tour"> Chandigarh to Katra with Kashmir 7 Days Tour <span class='badge'>6N / 7D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/srinagar-tour-from-chandigarh"> Srinagar Tour from Chandigarh <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/jammu-srinagar-gulmarg-sonmarg-pahalgam-tour-9-days"> Jammu Srinagar Gulmarg Sonmarg Pahalgam Tour 9 Days <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/chandigarh-amritsar-jammu-srinagar-8-days"> Chandigarh Amritsar Jammu Srinagar 8 Days <span class='badge'>7N / 8D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/srinagar-gulmarg-pahalgam-amritsar-from-jammu"> Srinagar Gulmarg Pahalgam Amritsar from Jammu <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/jammu-to-srinagar-sonmarg-gulmarg-pahalgam-srinagar"> Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Srinagar <span class='badge'>6N / 7D</span> </a></li><li  ><a href="/tour-itineraries/kashmir-tours/srinagar-sonmarg-gulmarg-pahalgam-chandigarh-from-jammu"> Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu <span class='badge'>6N / 7D</span> </a></li>							</ul>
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
				"name": "Chandigarh to Katra Vaishno Devi 3 Days Tour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/katra-5---.jpg",
				  "description": "Chandigarh to Katra Vaishno Devi 3 Days Tour",
				"url":"https://www.guptatravels.org/tour-itineraries/kashmir-tours/chandigarh-to-katra-vaishno-devi-3-days-tour/",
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
        <BookingForm tourName="Chandigarh to Katra Vaishno Devi 3 Days Tour" />,
        portalTarget
      )}
    </>
  );
}
