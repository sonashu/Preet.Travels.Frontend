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
				<h1 class="title">Punjab Gurudwaras Darshan</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/sacred-tours">
								Sacred Tours</a></li>					<li>Gurudwara Darshan (Punjab)</li>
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
							<h3 class="blog-details__title">Gurudwara Darshan (Punjab)</h3>
							
								<ul class="list-unstyled blog-details__meta">
									<li>Tour Duration: 5 Nights / 6Days Package</li>
								</ul>							
								<ul class="list-unstyled blog-details__meta">
									<li>Places to Visit: </li>
								</ul>						

														
									<div class='blog-details__text-2'>
									<h4><span>Day 1:</span> Arrive Chandigarh</h4>
									<p>Arrive at Chandigarh Railway Station Transfer to the hotel for check-in. Some Refreshments Darshans of Golden Temple & local Gurudwaras of Chandigarh, overnight at Chandigarh hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/golden-temple-11.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 2:</span> Chandigarh - Kartarpur</h4>
									<p>After Breakfast, Morning Drive, for Dera Baba Nanak and Darshans of Sri Darbar Sahib and Sri Chola Sahib Gurudwaras. Also view Gurudwara at Kartarpur, which is across the border in Pakistan, from Indian Border, overnight at a hotel at Chandigarh.</p>
									<div class='blog-details__img'><img src='/images/day_img/dera-baba-nanak.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 3:</span> Kartarpur - Bathinda</h4>
									<p>Morning drive for Bathinda, en route Darshans of Tarn Taran Sahib, Goindwal Sahib, Khadur Sahib, and Muktsar Sahib Gurudwaras, overnight at Bathinda hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/khadoor-sahib-ji.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 4:</span> Bathinda - Patiala</h4>
									<p>Morning Darshans of Takht Sri Damdama Sahib, evening drive for Patiala, overnight at Patiala hotel.</p>
									<div class='blog-details__img'><img src='/images/day_img/damdama-sahib.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 5:</span> Fatehgarh Sahib</h4>
									<p>Early morning drive for Fatehgarh Sahib, Darshan of Gurudwara Fatehgarh Sahib and Gurudwara Jyoti Sarup, overnight at hotel at Patiala.</p>
									<div class='blog-details__img'><img src='/images/day_img/fatehgarh-sahib1.jpg' /></div></div>
									 
									<div class='blog-details__text-2'>
									<h4><span>Day 6:</span> Dukh Niwaran Sahib</h4>
									<p>Morning Darshan of Gurudwara Dukh Niwaran Sahib. Visit Patiala Bazar for some Punjabi shopping and afternoon drop at Rajpura/Ludhiana Railway station for your onward journey.</p>
									</div>
									 <p><br></p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Gurudwara%20Darshan%20(Punjab)"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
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
							<h3 class="sidebar__title">Sacred Tours</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li  ><a href="/sacred-tours/char-dham-uttarakhand"> Char Dham (Uttarakhand) <span class='badge'>8N / 9D</span> </a></li><li  ><a href="/sacred-tours/chandigarh-with-vaishno-devi"> Chandigarh with Vaishno Devi <span class='badge'>2N / 3D</span> </a></li><li  ><a href="/sacred-tours/devi-darshan-himachal"> Devi Darshan (Himachal) <span class='badge'>4N / 5D</span> </a></li><li class="active" ><a href="/sacred-tours/gurudwara-darshan-punjab"> Gurudwara Darshan (Punjab) <span class='badge'>5N / 6D</span> </a></li>							</ul>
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
				"name": "Punjab Gurudwaras Darshan",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/day_img/golden-temple-11.jpg",
				  "description": "Punjab Gurudwaras Darshan",
				"url":"https://www.guptatravels.org/sacred-tours/gurudwara-darshan-punjab/",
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
        <BookingForm tourName="Punjab Gurudwaras Darshan" />,
        portalTarget
      )}
    </>
  );
}
