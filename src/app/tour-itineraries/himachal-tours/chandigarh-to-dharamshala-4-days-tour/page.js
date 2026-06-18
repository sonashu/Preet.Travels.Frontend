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
				<h1 class="title">Chandigarh to Dharamshala 4 Days Tour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/himachal-tours">
								Himachal Tours</a></li>					<li>Chandigarh to Dharamshala 4 Days Tour</li>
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
							<h3 class="blog-details__title">Chandigarh to Dharamshala 4 Days Tour</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 3 Nights / 4Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Chandigarh to Dharamshala (Arrival)</h4>
									<p>
Your journey begins with a picturesque drive from Chandigarh to Dharamshala, a hill station in Himachal Pradesh known for its Tibetan influence and peaceful atmosphere. The journey takes around 6–7 hours through winding mountain roads, pine forests, and valleys. Upon arrival in Dharamshala, check in to your hotel and relax after the long drive. In the evening, you can enjoy a peaceful walk along the hillside, visit the local market, or simply take in the cool mountain air. Dinner and overnight stay in Dharamshala.</p>
									<div class='blog-details__img'><img src='/images/day_img/dharamshala-9--.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Dharamshala Local Sightseeing</h4>
									<p>
After breakfast, head out to explore the cultural and spiritual side of Dharamshala. Visit the famous Namgyal Monastery, the residence of the Dalai Lama, and experience the calmness of Tibetan chants and prayer wheels. Next, explore the Tibetan Museum, St. John in the Wilderness Church, and Bhagsu Nag Temple and Waterfall, which is surrounded by nature and offers a serene escape. In the afternoon, enjoy a quiet lunch at a Tibetan café or a rooftop restaurant. The evening is free to relax or walk along Mall Road to explore souvenirs and local crafts. Return to your hotel for dinner and an overnight stay.</p>
									<div class='blog-details__img'><img src='/images/day_img/dharamshala-300-.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Excursion to McLeod Ganj and Naddi Village</h4>
									<p>
Start your day with a hearty breakfast and then head towards McLeod Ganj, a beautiful town that perfectly blends Indian and Tibetan cultures. Visit Dal Lake, surrounded by deodar trees, and the Tibetan Institute of Performing Arts if time permits. Continue towards Naddi Village, a peaceful spot with panoramic views of the Dhauladhar mountain range — perfect for photography and quiet reflection. You can also visit the Sunset Point to capture magical views. Return to Dharamshala by evening and enjoy your last night with a relaxed dinner and overnight stay.</p>
									<div class='blog-details__img'><img src='/images/day_img/mcleodganj-5.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Dharamshala to Chandigarh (Departure)</h4>
									<p>
After breakfast, check out from your hotel and begin your journey back to Chandigarh. You can take scenic halts along the way to enjoy one last view of the mountains, rivers, and charming roadside cafes. Arrive in Chandigarh by evening, bringing back with you wonderful memories of the spiritual and natural beauty of Dharamshala. This marks the end of your 4-day peaceful retreat in the Himalayas.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Dharamshala%204%20Days%20Tour"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
								<li  ><a href="/tour-itineraries/himachal-tours/chandigarh-with-shimla-manali-6-days-tour"> Chandigarh With Shimla Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-manali-6-days-tour"> Chandigarh to Kasol Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-4-days-tour"> Chandigarh to Kasol 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li class="active" ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dharamshala-4-days-tour"> Chandigarh to Dharamshala 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dalhousie-4-days-tour"> Chandigarh to Dalhousie 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-dharamshala-8-days-tour"> Chandigarh Shimla Manali Dharamshala 8 Days Tour <span class='badge'>7N / 8D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-5-days-tour"> Chandigarh Shimla Manali 5 Days Tour <span class='badge'>4N / 5D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-3-days"> Chandigarh to Manali 3 Days <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-manali-dharamshala-dalhousie-9-days"> Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-4-days-tour"> Chandigarh to Shimla 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-4-days-tour"> Chandigarh to Manali 4 Days Tour <span class='badge'>3N / 4D</span> </a></li>							</ul>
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
				"name": "Chandigarh to Dharamshala 4 Days Tour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/dharamshala-9--.jpg",
				  "description": "Chandigarh to Dharamshala 4 Days Tour",
				"url":"https://www.guptatravels.org/tour-itineraries/himachal-tours/chandigarh-to-dharamshala-4-days-tour/",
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
        <BookingForm tourName="Chandigarh to Dharamshala 4 Days Tour" />,
        portalTarget
      )}
    </>
  );
}
