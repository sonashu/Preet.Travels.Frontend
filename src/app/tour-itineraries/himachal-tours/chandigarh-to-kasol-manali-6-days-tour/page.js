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
				<h1 class="title">Chandigarh to Kasol Manali 6 Days Tour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/himachal-tours">
								Himachal Tours</a></li>					<li>Chandigarh to Kasol Manali 6 Days Tour</li>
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
							<h3 class="blog-details__title">Chandigarh to Kasol Manali 6 Days Tour</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 5 Nights / 6Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Chandigarh to Kasol</h4>
									<p>
Your journey begins with a scenic drive from Chandigarh to Kasol, located in the Parvati Valley of Himachal Pradesh. The journey takes about 8–9 hours, offering breathtaking views of hills, rivers, and pine forests. On arrival in Kasol, check in to your hotel or riverside campsite and take some time to relax. In the evening, explore the local market, enjoy a peaceful walk along the Parvati River, and try some Israeli or Himachali food at the local cafes. Overnight stay in Kasol.</p>
									<div class='blog-details__img'><img src='/images/day_img/kasol-8--_(1).jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Kasol – Tosh or Kheerganga Excursion</h4>
									<p>
After breakfast, head for an excursion to Tosh Village or opt for a Kheerganga trek if you're up for some adventure. Tosh offers panoramic views of snow-clad peaks, charming wooden houses, and quiet trails. If you choose Kheerganga, it’s a moderate trek through forests, waterfalls, and meadows — and ends with a dip in the natural hot water spring at the top. After your return, relax in the calm atmosphere of Kasol and enjoy dinner by a bonfire. Overnight stay in Kasol.</p>
									<div class='blog-details__img'><img src='/images/day_img/kasol.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Kasol to Manali</h4>
									<p>
Check out after breakfast and drive towards Manali, a journey of around 5–6 hours through scenic mountains and alongside the Beas River. On the way, stop at places like Bhuntar or Kullu to explore local handicrafts and river rafting spots. Reach Manali by evening and check in to your hotel. You can spend the rest of the evening walking on Mall Road, enjoying the local food and exploring souvenir shops. Overnight stay in Manali.</p>
									<div class='blog-details__img'><img src='/images/day_img/manali-7-image-7-.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Manali Local Sightseeing</h4>
									<p>
Begin your day with breakfast and head out to explore Manali’s top attractions. Visit the famous Hadimba Devi Temple, nestled in a deodar forest, followed by Manu Temple, dedicated to the sage who is believed to have created the world. Then, stop by Vashisht Village to dip your feet in the natural hot springs. You can also explore the Tibetan Monastery, and enjoy a walk through Van Vihar. Return in the evening and relax at a café or explore more of Mall Road. Overnight stay in Manali.</p>
									<div class='blog-details__img'><img src='/images/day_img/manali-7--1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 5:</span> Solang Valley / Optional Rohtang Pass</h4>
									<p>
After breakfast, gear up for a full day of adventure at Solang Valley. This beautiful spot is perfect for thrilling activities like paragliding, ATV rides, skiing (seasonal), and ropeway rides. If you're visiting in a season when Rohtang Pass is open (May–October) and have secured permits, it’s highly recommended to go there for snow fun and stunning Himalayan views. Spend quality time playing in the snow and capturing mountain magic. In the evening, return to your Manali hotel and relax for the night.</p>
									<div class='blog-details__img'><img src='/images/day_img/rohtang-pass-4-1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 6:</span> Manali to Chandigarh (Departure)</h4>
									<p>
After breakfast, check out from your hotel and begin your return journey to Chandigarh. This drive will take around 9–10 hours, with scenic halts for refreshments. Reflect on the peaceful vibe of Kasol and the adventurous charm of Manali as you head home with unforgettable memories. Your trip ends upon reaching Chandigarh, marking the end of a rejuvenating and memorable Himachal getaway.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Kasol%20Manali%206%20Days%20Tour"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Himachal Tours</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/tour-itineraries/himachal-tours/chandigarh-with-shimla-manali-6-days-tour"> Chandigarh With Shimla Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li class="active" ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-manali-6-days-tour"> Chandigarh to Kasol Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-4-days-tour"> Chandigarh to Kasol 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dharamshala-4-days-tour"> Chandigarh to Dharamshala 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dalhousie-4-days-tour"> Chandigarh to Dalhousie 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-dharamshala-8-days-tour"> Chandigarh Shimla Manali Dharamshala 8 Days Tour <span class='badge'>7N / 8D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-5-days-tour"> Chandigarh Shimla Manali 5 Days Tour <span class='badge'>4N / 5D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-3-days"> Chandigarh to Manali 3 Days <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-manali-dharamshala-dalhousie-9-days"> Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-4-days-tour"> Chandigarh to Shimla 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-4-days-tour"> Chandigarh to Manali 4 Days Tour <span class='badge'>3N / 4D</span> </a></li>							</ul>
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
				"name": "Chandigarh to Kasol Manali 6 Days Tour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/kasol-8--_(1).jpg",
				  "description": "Chandigarh to Kasol Manali 6 Days Tour",
				"url":"https://www.guptatravels.org/tour-itineraries/himachal-tours/chandigarh-to-kasol-manali-6-days-tour/",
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
        <BookingForm tourName="Chandigarh to Kasol Manali 6 Days Tour" />,
        portalTarget
      )}
    </>
  );
}
