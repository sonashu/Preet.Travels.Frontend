import React from 'react';

export const metadata = {
  title: "Ladakh & Spiti Tours",
  description: "Ladakh & Spiti Tours"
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
				<h1 class="title">Ladakh &amp; Spiti Tours</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a href="/tour-itineraries">
								Tour Itineraries</a></li>					<li>Ladakh &amp; Spiti Tours</li>
				</ul>
			</div>
		</div>
	</section>
	
	<section class="service-section-three">
		<div class="auto-container">
		  <div class="sec-title text-center">
			<h2 class="letters-slide-up text-split">Ladakh &amp; Spiti Tours</h2>
			<!--<p><p><br></p></p>-->
		  </div>
		  <div class="row" data-aos="fade-left">
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-11-days-tour">
					  <div class="image-box">
						<figure class="image"><img src="/images/leh-ladakh1.jpg" alt="Chandigarh Leh Ladakh 11 Days Tour"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Chandigarh Leh Ladakh 11 Days Tour</h4>
						
									<!--<p>11 Days Chandigarh Leh Ladakh Tour</p>-->						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-10-days-tour">
					  <div class="image-box">
						<figure class="image"><img src="/images/likir-gompa.jpg" alt="Chandigarh Leh Ladakh 10 Days Tour"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Chandigarh Leh Ladakh 10 Days Tour</h4>
						
									<!--<p>10 Days Tour Chandigarh Leh Ladakh</p>-->						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
						<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-to-spiti-tour-7-days">
					  <div class="image-box">
						<figure class="image"><img src="/images/spiti-valley_(2).jpg" alt="Chandigarh to Spiti Tour 7 Days"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Chandigarh to Spiti Tour 7 Days</h4>
						
									<!--<p>7 Days Chandigarh to Spiti Tour</p>-->						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
				</div>
			  </div>
			</div>
			<div class='clearfix'></div>			<div class="col-lg-4 col-sm-6">
			  <!-- Service Block -->
			  <div class="service-block-three">
				<div class="inner-box">
					<a href="/tour-itineraries/ladakh-and-spiti-tours/spiti-tour-10-days">
					  <div class="image-box">
						<figure class="image"><img src="/images/spiti1.jpg" alt="Spiti Tour 10 Days"/></figure>
					  </div>
					  <div class="content">
						<h4 class="title">Spiti Tour 10 Days</h4>
						
									<!--<p>10 Days Spiti  ValleyTour</p>-->						<span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Book Now</span></span>
					  </div>
					</a>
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
				"name": "Ladakh &amp; Spiti Tours",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/ladakh11.jpg",
				  "description": "Ladakh & Spiti Tours",
				"url":"https://www.guptatravels.org/tour-itineraries/ladakh-and-spiti-tours/",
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
