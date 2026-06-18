import React from 'react';

export const metadata = {
  title: "Tour Itineraries, Chandigarh, Himachal, Kashmir Tours, Rajasthan",
  description: "Gupta Travels is also engaged in providing Holidays packages with taxi rentals. Book Chandigarh Tours, Himachal packages, Uttarakhand, Rajasthan, Kashmir"
};

export default function Page() {
  return (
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
				<h1 class="title">Tour Itineraries</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
										<li>Tour Itineraries</li>
				</ul>
			</div>
		</div>
	</section>
	
	<section class="service-section-three">
		<div class="auto-container">
		  <div class="sec-title text-center">
			<h2 class="letters-slide-up text-split">Tour Itineraries</h2>
			<!--<p><p><br></p></p>-->
		  </div>
		  <div class="row" data-aos="fade-left">
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/himachal-tours">
					  <div class="image-box">
						<figure class="image"><img src="/images/himachal.jpg" alt="Himachal Tours"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Himachal Tours</h4>
						<p>15 more packages</p>						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/kashmir-tours">
					  <div class="image-box">
						<figure class="image"><img src="/images/kashmir3.jpg" alt="Kashmir Tours"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Kashmir Tours</h4>
						<p>9 more packages</p>						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/ladakh-and-spiti-tours">
					  <div class="image-box">
						<figure class="image"><img src="/images/ladakh11.jpg" alt="Ladakh &amp; Spiti Tours"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Ladakh &amp; Spiti Tours</h4>
						<p>4 more packages</p>						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
			<div class='clearfix'></div>		  </div>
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
				"name": "Tour Itineraries",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/notth-india.jpg",
				  "description": "Gupta Travels is also engaged in providing Holidays packages with taxi rentals. Book Chandigarh Tours, Himachal packages, Uttarakhand, Rajasthan, Kashmir",
				"url":"https://www.guptatravels.org/tour-itineraries/",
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
  );
}
