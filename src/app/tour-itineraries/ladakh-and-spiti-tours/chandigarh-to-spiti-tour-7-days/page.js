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
				<h1 class="title">7 Days Chandigarh to Spiti Tour</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/tour-itineraries">
								Tour Itineraries</a></li><li><a class='home' href="/tour-itineraries/ladakh-and-spiti-tours">
								Ladakh &amp; Spiti Tours</a></li>					<li>Chandigarh to Spiti Tour 7 Days</li>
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
							<h3 class="blog-details__title">Chandigarh to Spiti Tour 7 Days</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 6 Nights / 7Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Chandigarh - Sarahan</h4>
									<p>Arrive in Chandigarh and drive to Sarahan, a beautiful town known for its Bhimakali Temple. Overnight stay in Sarahan.</p>
									<div class='blog-details__img'><img src='/images/day_img/sarahan2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Sarahan - Sangla</h4>
									<p>After breakfast, drive from Sarahan to Sangla, a picturesque valley surrounded by snow-capped mountains and apple orchards. En route, visit the Kamru Fort and Temple. Overnight stay in Sangla.</p>
									<div class='blog-details__img'><img src='/images/day_img/sangla2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Sangla - Tabo</h4>
									<p>After breakfast, drive from Sangla to Tabo. En route, visit Nako Lake and Gue Mummy. Overnight stay in Tabo.</p>
									<div class='blog-details__img'><img src='/images/day_img/tabo2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Tabo - Kaza</h4>
									<p>After breakfast, visit the Tabo Monastery, a UNESCO World Heritage Site, and the nearby caves. Later, drive to Kaza, the largest town in Spiti Valley. Overnight stay in Kaza.</p>
									<div class='blog-details__img'><img src='/images/day_img/kaza2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 5:</span> Kaza - Spiti Valley</h4>
									<p>After breakfast, visit the Key Monastery, one of the largest and oldest monasteries in Spiti Valley. Later, visit the Kibber Village, the highest inhabited village in the world. Overnight stay in Kaza.</p>
									<div class='blog-details__img'><img src='/images/day_img/spiti-1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 6:</span> Spiti Valley Chandratal Lake</h4>
									<p>After breakfast, drive to Chandratal Lake, one of the most beautiful high-altitude lakes in the world. Later, drive back to Kaza. Overnight stay in Kaza.</p>
									<div class='blog-details__img'><img src='/images/day_img/chandertal2.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 7:</span> End of tour</h4>
									<p>After breakfast, drive back to Chandigarh and conclude the tour.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Chandigarh%20to%20Spiti%20Tour%207%20Days"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
								<li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-11-days-tour"> Chandigarh Leh Ladakh 11 Days Tour <span class='badge'>10N / 11D</span> </a></li><li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-10-days-tour"> Chandigarh Leh Ladakh 10 Days Tour <span class='badge'>9N / 10D</span> </a></li><li class="active" ><a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-to-spiti-tour-7-days"> Chandigarh to Spiti Tour 7 Days <span class='badge'>6N / 7D</span> </a></li><li  ><a href="/tour-itineraries/ladakh-and-spiti-tours/spiti-tour-10-days"> Spiti Tour 10 Days <span class='badge'>9N / 10D</span> </a></li>							</ul>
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
				"name": "7 Days Chandigarh to Spiti Tour",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/sarahan2.jpg",
				  "description": "Chandigarh to Spiti Tour 7 Days",
				"url":"https://www.guptatravels.org/tour-itineraries/ladakh-and-spiti-tours/chandigarh-to-spiti-tour-7-days/",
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
        <BookingForm tourName="7 Days Chandigarh to Spiti Tour" />,
        portalTarget
      )}
    </>
  );
}
