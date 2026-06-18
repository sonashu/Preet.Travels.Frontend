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
				<h1 class="title">10 Days Spiti  ValleyTour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/ladakh-and-spiti-tours">
								Ladakh &amp; Spiti Tours</a></li>					<li>Spiti Tour 10 Days</li>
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
							<h3 class="blog-details__title">Spiti Tour 10 Days</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 9 Nights / 10Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Journey from Chandigarh to Narakanda</h4>
									<p>Begin your Spiti tour package from Chandigarh with hassle-free Kinnaur taxi service and enjoy a safe drive to Narakanda within 8 hours. During the road trip, you can experience the wonderful villages of Fagu, Theog, Matiana, and Narakanda. Don’t forget to visit the evergreen apple orchids nearby. Spend the evening in a relaxing way at the Narakanda Hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/narkanda-images2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Journey from Narakanda to Sangla via Sarahan</h4>
									<p>Checkout from your hotel with a hearty breakfast and set off for Kinnaur Sangla via the opulent gateway to Kinnaur Valley, Sarahan. During the daunting Kinnaur tour package from Chandigarh, visit the Hattu peak (3,400 meters / 11,154 feet) which will mesmerize you with the panoramic view of the Himalayas. Take a trip to the holy land and visit the auspicious wooden carved temple of Goddess Kali, Hawa Mahal, Cricket Ground, and the monumental Mahal of the King of Himachal. After rejuvenating your soul, drive to Sangla Valley and spend your night in a Sangla hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/sangla3.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Local Sightseeing of Chitkul Sangla Valley</h4>
									<p>The Kinnaur Spiti tour package ensures local sightseeing of Chitkul Sangla Valley, during which you will visit the Kamru village and its classic fort. The Kamru Fort has been dedicated to the holy Goddess Kamakshi Devi. The Kinnaur tour plan consists of a visit to Sangla, which is renowned for its enthralling scenic view and sloping architecture. After interacting with the local people, set off toward another village, Chitkul to experience the Indo-Tibetan lifestyle. At the Baspa Valley, catch a glimpse of the natural beauty, before heading to your hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/chitkul.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Local Sightseeing from Sangla to Kalpa</h4>
									<p>Drive to the native Kalpa village from your Sangla hotel after a healthy breakfast and with the Kinnaur Spiti tour package, explore Recongpeo, the district headquarters of Kinnaur district. The 3-hour drive to the Kalpa village is an absolute fun ride and after a delicious lunch at the local restaurant, travel towards Kalpa and Roghi villages. Experience the delicate juicy apples and crunchy apricots in these villages and don’t forget to catch a glimpse of the magnificent Mt. Kinner Kailash Mountain. Spend your evening at the hotel in Kalpa Valley.</p>
									<div class='blog-details__img'><img src='/images/day_img/kalpa-kaza2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 5:</span> Journey from Kalpa to Tabo</h4>
									<p>The Kinnaur taxi package ensures a comfortable 9-hour drive to Tabo from Kalpa Valley. During the journey, you can explore the charming Puh, Nako, and Gue villages – the ultimate Indian village on the Indo-Tibetan border. You can also stop over at the naturally preserved mummy of a Buddhist monk, which is almost 600 years old. Check-in to your hotel after arriving in Tabo.</p>
									<div class='blog-details__img'><img src='/images/day_img/tabo3.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 6:</span> Journey from Tabo to Kaza</h4>
									<p>A fresh morning deserves an appetizing breakfast and after that, you can begin your Tabo to Kaza trip by visiting the ethereal and holy monastery in the Himalayas, the Tabo Monastery. Enjoy your 3-hour hassle-free drive to Kaza and don’t forget to visit the Dhankar village, Dhankar monastery, and fort. The mesmerizing ambiance will enthrall you to halt for a while and enjoy a warm cup of coffee with the local people. In the evening, return to your checked-in hotel in Kaza.</p>
									<div class='blog-details__img'><img src='/images/day_img/kaza3.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 7:</span> Local Sightseeing around Kaza</h4>
									<p>Explore the authentic Lagnza village after your breakfast in the hotel and with the enriching ambiance, you are surely going to enjoy the Kinnaur Kalpa Kaza tour. Along with visiting the local market, you can also stop over at the Hikkim village and visit the Kee Monastery and the Kibber village for their unique cultures. The breathtaking view complements the pleasant weather which will mesmerize you immensely. Enjoy the appetizing Indian and Tibetan delicacies for your lunch at the local restaurant. In the evening, set off towards your hotel to relax.</p>
									<div class='blog-details__img'><img src='/images/day_img/kaza-chao1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 8:</span> Journey from Kaza to Chandertal Lake</h4>
									<p>Explore the adventuresome Kinnaur Kalpa Kaza tour as you set off towards Chandertal Lake by crossing Kunzum Pass and Baltal. The magnificent peak ranges along with the panoramic scenic beauties are mind-boggling. Spend your day judiciously by enjoying the beauty of the nature and nearby lake. In the evening, return to your overnight camp stationed at the Chandertal Lake.</p>
									<div class='blog-details__img'><img src='/images/day_img/chandertal3.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 9:</span> Journey from Chandertal to Manali</h4>
									<p>A hectic day of the Kinnaur to Chandigarh tour package, you will begin your day at the earliest, around 6.30 a.m. by setting off towards Manali and stopping over at Chandertal Lake camp for breakfast and lunch. While you drive through the passage, you will be crossing over two high mountain passes – Kunzum Pass (4,558 meters / 14,950 feet) and Rohtang Pass. Make sure you visit the holy temples and the attractive glaciers and views of CB peaks. Spend the night in your Manali hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/manali-22.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 10:</span> Journey from Manali to Chandigarh</h4>
									<p>The Kinnaur tour package comes to an end, as you are driven from Kullu to Chandigarh while crossing Aut, Hanogi Devi temple and Pandoh Dam. The Kinnaur taxi package ensures a safe drive to your ultimate destination in Chandigarh.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Spiti%20Tour%2010%20Days"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Ladakh &amp; Spiti Tours</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-11-days-tour"> Chandigarh Leh Ladakh 11 Days Tour <span class='badge'>10N / 11D</span> </a></li><li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-10-days-tour"> Chandigarh Leh Ladakh 10 Days Tour <span class='badge'>9N / 10D</span> </a></li><li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-to-spiti-tour-7-days"> Chandigarh to Spiti Tour 7 Days <span class='badge'>6N / 7D</span> </a></li><li class="active" ><a href="/tour-itineraries/ladakh-and-spiti-tours/spiti-tour-10-days"> Spiti Tour 10 Days <span class='badge'>9N / 10D</span> </a></li>							</ul>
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
				"name": "10 Days Spiti  ValleyTour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/narkanda-images2.jpg",
				  "description": "Spiti Tour 10 Days",
				"url":"https://www.guptatravels.org/tour-itineraries/ladakh-and-spiti-tours/spiti-tour-10-days/",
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
        <BookingForm tourName="10 Days Spiti  ValleyTour" />,
        portalTarget
      )}
    </>
  );
}
