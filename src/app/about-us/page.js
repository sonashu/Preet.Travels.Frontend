import React from 'react';

export const metadata = {
  title: "About Gupta Travels | Chandigarh Taxi Provider",
  description: "We are leading taxi provider in Chandigarh offering one way drop and multi-day tours to Shimla, Manali and Chandigarh. Rent a car in Chandigarh to Himachal, Kashmir, Delh-Agra etc."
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
				<h1 class="title">About Us</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li>About Us</li>
				</ul>
			</div>
		</div>
	</section>
	<section class="about-section">
		<div class="auto-container">
			<div class="row">
				<div class="content-column col-lg-6 col-md-12 col-sm-12 order-lg-2" data-aos="fade-left">
					<div class="inner-column">
						<div class="sec-title">
							<span class="sub-title">Welcome to Gupta Travels</span>
							<h2>We Provide Trusted Cab Services</h2>
							<div class="text">Welcome to Gupta Travels, one of the oldest and most trusted taxi hire companies in North India. Known for our modern fleet of vehicles and unmatched customer service, we specialize in one-way taxi services from Chandigarh to various destinations across the region.</div>
							<div class="text">With Gupta Travels, you can conveniently book your one-way cab and enjoy a comfortable, hassle-free journey at highly competitive rates. Whether you're traveling for business, leisure, or a quick weekend getaway, we ensure your trip is smooth, safe, and enjoyable.</div>
							<h3>Why Choose Gupta Travels for One-Way Taxi Services?</h3>
							<div class="text"><strong>Brand-New Fleet:</strong> Enjoy rides in well-maintained, modern vehicles that guarantee comfort and safety.</div>
							<div class="text">Our drivers are polite, skilled, and equipped with excellent communication skills to make your journey pleasant.</div>
					  </div>
					</div>
				</div>
				<div class="image-column col-lg-6 col-md-12 col-sm-12">
				  <div class="inner-column">
					<figure class="image tm-gsap-img-parallax overflow-hidden"><img src="/theme/images/about.jpg" alt="Image"></figure>
					<figure class="image-2" data-aos="fade-up"><img src="/theme/images/about1-2.png" alt="Image"></figure>
					<figure class="image-3 tm-gsap-img-parallax overflow-hidden"><img src="/theme/images/about1.png" alt="Image"></figure>
				  </div>
				</div>
				<div class="content-column col-lg-12 col-md-12 col-sm-12 order-lg-2" data-aos="fade-left">
					<div class="sec-title">
						<div class="text"><strong>Affordable Pricing:</strong> Competitive rates without compromising on quality or service.</div>
						<div class="text"><strong>Flexible Plans:</strong> Choose from hourly, daily, or one-way options tailored to suit your travel needs.</div>
						<div class="text">Gupta Travels is committed to creating memorable road trip experiences by prioritizing customer satisfaction, punctuality, and quality service. From family trips to solo journeys, our one-way taxi rentals are designed to meet your unique requirements with ease.</div>
						<div class="text">Book your one-way taxi from Chandigarh today with Gupta Travels and experience a ride that exceeds your expectations.</div>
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
				"name": "About Gupta Travels | Chandigarh Taxi Provider",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				  "description": "We are leading taxi provider in Chandigarh offering one way drop and multi-day tours to Shimla, Manali and Chandigarh. Rent a car in Chandigarh to Himachal, Kashmir, Delh-Agra etc.",
				"url":"https://www.guptatravels.org/about-us/",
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
