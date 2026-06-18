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
				<h1 class="title">Chandigarh to Kasol 4 Days Tour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/himachal-tours">
								Himachal Tours</a></li>					<li>Chandigarh to Kasol 4 Days Tour</li>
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
							<h3 class="blog-details__title">Chandigarh to Kasol 4 Days Tour</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 3 Nights / 4Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Chandigarh to Kasol (Arrival)</h4>
									<p>
Your tour begins with a scenic drive from Chandigarh to Kasol, nestled in the serene Parvati Valley. The journey takes approximately 8–9 hours, with mesmerizing views of lush green hills, winding rivers, and charming Himalayan villages along the way. On arrival, check in to your hotel or riverside campsite and unwind after the long journey. In the evening, take a gentle stroll through the quaint streets of Kasol, visit local cafes, and relax by the Parvati River. Enjoy a peaceful dinner and overnight stay surrounded by nature.</p>
									<div class='blog-details__img'><img src='/images/day_img/kasol-8---.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Kasol – Chalal Village Trek & Local Exploration</h4>
									<p>
After breakfast, begin your day with a short and refreshing trek to Chalal Village, a hidden gem known for its forest trails and panoramic valley views. This easy hike lets you soak in the raw natural beauty and experience local Himachali village life. Return to Kasol in the afternoon and explore the vibrant local market. Spend the evening in one of the famous cafes like Jim Morrison Café or Moon Dance Café, trying Israeli platters, pizzas, or local delicacies. You can also enjoy light music, bonfire (if available), and relax in the peaceful mountain vibe. Overnight stay in Kasol.</p>
									<div class='blog-details__img'><img src='/images/day_img/kasol1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Excursion to Tosh or Optional Kheerganga Trek</h4>
									<p>
Start your morning with breakfast and head out for a day excursion to Tosh Village, a charming and quiet destination situated at a higher altitude. Enjoy the drive or a short trek through pine forests, with breathtaking views of snow-covered peaks and traditional wooden homes. Alternatively, for adventure lovers, you can go for the Kheerganga trek (if you're prepared), which is moderately challenging but incredibly rewarding — ending with a hot water spring bath surrounded by mountains. Return to Kasol in the evening, relax at your stay, and enjoy dinner under the stars. Overnight stay in Kasol.</p>
									<div class='blog-details__img'><img src='/images/day_img/kasol-6-.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Kasol to Chandigarh (Departure)</h4>
									<p>
After breakfast, check out from your hotel and begin your return journey to Chandigarh. Take in the last glimpses of the misty mountains, fresh air, and calm rivers. You can make short halts at local spots or riversides during the drive. Arrive in Chandigarh by evening with a bag full of memories, scenic captures, and a refreshed soul. This marks the end of your peaceful 4-day escape to the mountains of Himachal Pradesh.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Kasol%204%20Days%20Tour"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
								<li  ><a href="/tour-itineraries/himachal-tours/chandigarh-with-shimla-manali-6-days-tour"> Chandigarh With Shimla Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-manali-6-days-tour"> Chandigarh to Kasol Manali 6 Days Tour <span class='badge'>5N / 6D</span> </a></li><li class="active" ><a href="/tour-itineraries/himachal-tours/chandigarh-to-kasol-4-days-tour"> Chandigarh to Kasol 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dharamshala-4-days-tour"> Chandigarh to Dharamshala 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-dalhousie-4-days-tour"> Chandigarh to Dalhousie 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-dharamshala-8-days-tour"> Chandigarh Shimla Manali Dharamshala 8 Days Tour <span class='badge'>7N / 8D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-5-days-tour"> Chandigarh Shimla Manali 5 Days Tour <span class='badge'>4N / 5D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-3-days"> Chandigarh to Manali 3 Days <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-manali-dharamshala-dalhousie-9-days"> Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-4-days-tour"> Chandigarh to Shimla 4 Days Tour <span class='badge'>3N / 4D</span> </a></li><li  ><a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-4-days-tour"> Chandigarh to Manali 4 Days Tour <span class='badge'>3N / 4D</span> </a></li>							</ul>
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
				"name": "Chandigarh to Kasol 4 Days Tour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/kasol-8---.jpg",
				  "description": "Chandigarh to Kasol 4 Days Tour",
				"url":"https://www.guptatravels.org/tour-itineraries/himachal-tours/chandigarh-to-kasol-4-days-tour/",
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
        <BookingForm tourName="Chandigarh to Kasol 4 Days Tour" />,
        portalTarget
      )}
    </>
  );
}
