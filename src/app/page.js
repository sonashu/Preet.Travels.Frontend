import React from 'react';

export const metadata = {
  title: "Gupta Travels - Taxi Service in Kharar Mohali Chandigarh",
  description: "Gupta Travels - The best tour operator in Mohali / Chandigarh, Taxi Service for One Way Outstation & Tour Packages to Himachal Spiti Amritsar Jammu Kashmir"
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
		  <section class="banner-section">
			<div class="banner-carousel owl-carousel owl-theme">
			  <div class="slide-item">
				<div class="bg bg-image" style="background-image: url(/theme/images/slide.jpg);"></div>
				<div class="banner-shape-curve1 animate-1"></div>
				<div class="banner-shape-curve2 animate-1"></div>
				<div class="auto-container">
				  <div class="content-box">
					  <div class="content">
						<h1 class="title animate-1">Welcome to Gupta Travels</h1>
						<div class="text animate-2">Leading a Taxi from Chandigarh, Amritsar, Delhi.</div>
						<a href="/one-way-taxi" class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></a>
					  </div>
				  </div>
				</div>
				<div class="banner-shape-1 bounce-y"></div>
			  </div>
			  <div class="slide-item">
				<div class="bg bg-image" style="background-image: url(/theme/images/slide1.jpg);"></div>
				<div class="banner-shape-curve1 animate-1"></div>
				<div class="banner-shape-curve2 animate-1"></div>
				<div class="auto-container">
				  <div class="content-box">
					  <div class="content">
						<h1 class="title animate-1">One Way Taxi Service</h1>
						<div class="text animate-2">Most trusted One-way taxi comapny in North-India.</div>
						<a href="/taxi-on-rent" class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></a>
					  </div>
				  </div>
				</div>
				<div class="banner-shape-1 bounce-y"></div>
			  </div>
			  <div class="slide-item">
				<div class="bg bg-image" style="background-image: url(/theme/images/slide2.jpg);"></div>
				<div class="banner-shape-curve1 animate-1"></div>
				<div class="banner-shape-curve2 animate-1"></div>
				<div class="auto-container">
				  <div class="content-box">
					  <div class="content">
						<h1 class="title animate-1">Holiday Tours</h1>
						<div class="text animate-2">Book a taxi for Himachal, Kashmir, Ladakh Tours, etc.</div>
						<a href="/tour-itineraries" class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></a>
					  </div>
				  </div>
				</div>
				<div class="banner-shape-1 bounce-y"></div>
			  </div>
			</div>
		  </section>
		  
		  <!-- About Section -->
		  <section class="about-section">
			<div class="auto-container">
			  <div class="row">
				<div class="content-column col-lg-6 col-md-12 col-sm-12 order-lg-2" data-aos="fade-left">
				  <div class="inner-column">
					<div class="sec-title">
						<span class="sub-title">Welcome to Gupta Travels</span>
						<h2>We Provide Trusted Cab Services</h2>
						<div class="text">Welcome to Gupta Travels, one of the oldest and most trusted taxi hire companies in North India. Known for our modern fleet of vehicles and unmatched customer service, we specialize in one-way taxi services from Chandigarh, Amritsar, Delhi to various destinations across the region.</div>
						
						<div class="text">With Gupta Travels, you can conveniently book your one-way cab online or via your smartphone and enjoy a comfortable, hassle-free journey at highly competitive rates. Whether you're traveling for business, leisure, or a quick weekend getaway, we ensure your trip is smooth, safe, and enjoyable.</div>
					</div>
					<div class="bottom-box">
					  <div class="features-outer">
						<div class="feature-block">
						  <i class="icon fal fa-calendar-check"></i> Online Booking
						</div>
						<div class="feature-block">
						  <i class="icon fal fa-headset"></i> 24/7 Support
						</div>
						<a href="/about-us" class="theme-btn btn-style-one"><span class="btn-title">Read More</span></a>
					  </div>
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
			  </div>
			</div>
		  </section>
		  
		  <!-- Service Section -->
		  <section class="service-section-five">
			<div class="bg bg-image"></div>
			<div class="auto-container">
			  <div class="sec-title text-center">
				<h2 class="letters-slide-up text-split">Best Taxi Services</h2>
			  </div>
			  <div class="row">
				
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/taxi-on-rent/maruti-ertiga">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/maruti-ertiga.jpg" alt="Maruti Ertiga"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">Maruti Ertiga</h4>
									<!--<div class="text">Maruti Ertiga Car Rental</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/taxi-on-rent/innova-crysta">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/crysta21.jpg" alt="Innova Crysta"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">Innova Crysta</h4>
									<!--<div class="text">Innova Crysta Cab</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/taxi-on-rent/kia-carens">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/kia-carens2.jpg" alt="Kia Carens"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">Kia Carens</h4>
									<!--<div class="text">Kia Carens Car Rentals</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/taxi-on-rent/innova-hycross">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/hycross2.jpg" alt="Innova Hycross"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">Innova Hycross</h4>
									<!--<div class="text">Innova Hycross One Way Car</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/tempo-travellers/12-seater-tempo-traveller">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/12-seater3.jpg" alt="12 Seater Tempo Traveller"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">12 Seater Tempo Traveller</h4>
									<!--<div class="text">12 Seater Tempo Traveller Rentals</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/tempo-travellers/17-seater-tempo-traveller-">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/17seater.jpg" alt="17 Seater Tempo Traveller"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">17 Seater Tempo Traveller</h4>
									<!--<div class="text">17 Seater Tempo Traveller Rentals</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/tempo-travellers/12-seater-urbania-traveller">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/urbania.jpg" alt="12 Seater Urbania Traveller"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">12 Seater Urbania Traveller</h4>
									<!--<div class="text">12 Seater Urbania Traveller Services</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>
						<div class="col-lg-3 col-sm-4 col-6">
						  <!-- Service Block -->
						  <div class="service-block-five">
							<a href="/tempo-travellers/17-seater-urbania-traveller">
								<div class="inner-box">
								  <div class="image-box">
									<figure class="image"><img src="/images/urbania-17-seater.jpg" alt="17 Seater Urbania Traveller"/></figure>
								  </div>
								  <div class="content">
									<h4 class="title">17 Seater Urbania Traveller</h4>
									<!--<div class="text">17 Seater Urbania Traveller Rentals</div>-->
								  </div>
								</div>
							</a>
						  </div>
						</div>			  </div>
			</div>
		  </section>
		  
		  <section class="pricing-section-four">
			<div class="auto-container">
			  <div class="sec-title text-center">
				<h2 class="letters-slide-up text-split">One Way Taxi Service</h2>
			  </div>
			  <div class="outer-box" data-aos="fade-left">
				<div class="row">
				
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/delhi8.jpg" alt="Chandigarh to Delhi Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Chandigarh to Delhi Taxi</h4>
								<!--<p>Delhi One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/chandigarh-to-delhi-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/manali6.jpg" alt="Chandigarh to Manali Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Chandigarh to Manali Taxi</h4>
								<!--<p>Manali One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/chandigarh-to-manali-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/kasol.jpg" alt="Chandigarh to Kasol Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Chandigarh to Kasol Taxi</h4>
								<!--<p>Kasol One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/chandigarh-to-kasol-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/shimla11.jpg" alt="Chandigarh to Shimla Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Chandigarh to Shimla Taxi</h4>
								<!--<p>Shimla One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/chandigarh-to-shimla-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/golden-temple5.jpg" alt="Chandigarh to Amritsar Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Chandigarh to Amritsar Taxi</h4>
								<!--<p>Amritsar One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/chandigarh-to-amritsar-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/delhi9.jpg" alt="Amritsar to Delhi Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Delhi Taxi</h4>
								<!--<p>Delhi One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-delhi-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/chandigarh12.jpg" alt="Amritsar to Chandigarh Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Chandigarh Taxi</h4>
								<!--<p>Chandigarh One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-chandigarh-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/jammu1.jpg" alt="Amritsar to Jammu Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Jammu Taxi</h4>
								<!--<p>Jammu One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-jammu-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/katra1.jpg" alt="Amritsar to Katra Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Katra Taxi</h4>
								<!--<p>Katra One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-katra-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/dharamshala-1.jpg" alt="Amritsar to Dharamshala Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Dharamshala Taxi</h4>
								<!--<p>Dharamshala One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-dharamshala-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/manali14.jpg" alt="Amritsar to Manali Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Amritsar to Manali Taxi</h4>
								<!--<p>Manali One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/amritsar-to-manali-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/chandigarh4.jpg" alt="Delhi to Chandigarh Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Chandigarh Taxi</h4>
								<!--<p>Chandigarh One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-chandigarh-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/shimla12.jpg" alt="Delhi to Shimla Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Shimla Taxi</h4>
								<!--<p>Shimla One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-shimla-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/manali15.jpg" alt="Delhi to Manali Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Manali Taxi</h4>
								<!--<p>Manali One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-manali-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/golden-temple11.jpg" alt="Delhi to Amritsar Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Amritsar Taxi</h4>
								<!--<p>Amritsar One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-amritsar-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/jalandhar.jpg" alt="Delhi to Jalandhar Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Jalandhar Taxi</h4>
								<!--<p>Jalandhar One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-jalandhar-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/ludhiana2.jpg" alt="Delhi to Ludhiana Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Ludhiana Taxi</h4>
								<!--<p>Ludhiana One Way Taxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-ludhiana-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="col-md-4">
					  <div class="pricing-block-four">
						<div class="inner-box">
						  <div class="image-box">
							<figure class="image"><img src="/images/jammu2.jpg" alt="Delhi to Jammu Taxi"/></figure>
						  </div>
						  <div class="content">
							<div class="car-detail">
								<h4 class="car-name">Delhi to Jammu Taxi</h4>
								<!--<p>Jammu One WayTaxi</p>-->
							</div>
							<div class="btn-box"> <a href="/one-way-taxi/delhi-to-jammu-taxi" class="theme-btn btn-style-two hover-light"><span class="btn-title">Book a Taxi</span></a> </div>
						  </div>
						</div>
					  </div>
					</div>				</div>
			  </div>
			</div>
		  </section>
		  
		  <section class="testimonial-section-three">
			<div class="bg bg-image"></div>
			<div class="container pt-0 pb-0">
				<div class="col-xl-12">
				  <div class="sec-title">
					<h2 class="letters-slide-up text-split">Our Clients Reviews...</h2>
				  </div>
				  <div class="testimonial-carousel owl-carousel owl-theme default-dots-two">
					<!-- Testimonial Block -->
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">I had an amazing experience with Gupta Travels from T3 IGI Delhi Airport to Chandigarh Sector 43. The car, a clean Etios, was equipped with water bottles, newspapers, and a LED music system. The polite driver, Mr. Sandeep, ensured a smooth journey. I’m highly impressed with their premium service and attention to detail.</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Mohit Raina</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">My ride with Gupta Travels was excellent, thanks to Gurmeet Singh. He was punctual, courteous, and skilled, ensuring a safe and smooth drive. The car was spotless, and Gurmeet took the best routes to avoid traffic. I highly recommend Gupta Travels for their reliability and comfort!</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Sona Sharma</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">I’ve used Gupta Travels multiple times, and every journey has been exceptional. Their drivers are punctual, professional, and polite. The smooth driving and clean cars make each trip peaceful and stress-free. Highly recommended for a safe and reliable travel experience!</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Thakur Sabb</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">For travelers from the Tricity area, I strongly recommend Gupta Travels. They provided a clean Maruti Ertiga for a Chandigarh-to-Hisar one way ride at an affordable rate, even picking up friends from multiple locations. Driver Mr. Sandeep was highly professional, making the trip comfortable and enjoyable.</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Dheeraj Singh</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">Traveling from Chandigarh to Faridabad with Gupta Travels was a pleasure. Our driver, Mr. Prabjot, was focused and professional, and the car provided was nearly brand new. I highly recommend their reliable service for a stress-free and comfortable journey.</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Reet Kaur</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
					<div class="testimonial-block-three">
					  <div class="inner-box">
						<div class="content">
						  <div class="text">My Chandigarh-to-Delhi ride with Gupta Travels was seamless and affordable. Driver Gurmeet was incredibly helpful and took lesser-known routes to bypass traffic jams due to the Kisan Andolan. His knowledge and expertise ensured we arrived safely and on time.</div>
						  <div class="box-info">
							<div class="author-box">
							  <div class="author-info">
								<h4 class="name">Sourav Das</h4>
							  </div>
							</div>
							<div class="author-rating">
							  <div class="rating-title">Quality Services</div>
							  <div class="rating"> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> </div>
							</div>
						  </div>
						</div>
					  </div>
					</div>
				  </div>
				</div>
			</div>
		  </section>
		  
			<!-- Benefit Section -->
		  <section class="benefit-section-two">
			<div class="auto-container">
			  <div class="sec-title text-center">
				<h2 class="letters-slide-up text-split">Why Choose us?</h2>
			  </div>
			  <div class="row">
				<!-- Blocks Column -->
				<div class="blocks-column col-lg-4 col-md-6 col-sm-6 col-6" data-aos="fade-right">
				  <div class="inner-column">
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-driver-3"></i>
						<div class="content">
						  <h4 class="title">Ride customize</h4>
						  <div class="text">Tailor your taxi ride to match your needs with our flexible travel options.</div>
						</div>
					  </div>
					</div>
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-taxi-2"></i>
						<div class="content">
						  <h4 class="title">Easy search</h4>
						  <div class="text">Quickly find the perfect taxi for your journey with our user-friendly booking system.</div>
						</div>
					  </div>
					</div>
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-mobile-app"></i>
						<div class="content">
						  <h4 class="title">Lowest Rates</h4>
						  <div class="text">Enjoy the most affordable taxi services without compromising on comfort or quality.</div>
						</div>
					  </div>
					</div>
				  </div>
				</div>
				<!-- Image Column -->
				<div class="image-column col-lg-4 col-md-12 col-sm-12">
				  <div class="inner-column">
					<figure class="image reveal overlay-anim"><img src="/theme/images/benefit2-1.png" alt="Image"></figure>
				  </div>
				</div>
				<!-- Blocks Column -->
				<div class="blocks-column style-two col-lg-4 col-md-6 col-sm-6 col-6" data-aos="fade-left">
				  <div class="inner-column">
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-mobile-app"></i>
						<div class="content">
						  <h4 class="title">Quick pickup</h4>
						  <div class="text">Experience fast and reliable pickups to save time and start your journey hassle-free.</div>
						</div>
					  </div>
					</div>
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-taxi-2"></i>
						<div class="content">
						  <h4 class="title">Safety First</h4>
						  <div class="text">Travel confidently with our well-maintained vehicles and experienced drivers ensuring safety.</div>
						</div>
					  </div>
					</div>
					<!-- Benefit Block -->
					<div class="benefit-block-two">
					  <div class="inner-box">
						<i class="icon flaticon-driver-3"></i>
						<div class="content">
						  <h4 class="title">24/7 Support</h4>
						  <div class="text">Get round-the-clock assistance for seamless travel anytime, anywhere.</div>
						</div>
					  </div>
					</div>
				  </div>
				</div>
			  </div>
			</div>
		  </section>
		  
		  <!-- Video Section -->
		  <section class="video-section-one pull-bottom">
			<div class="bg bg-image" style="background-image: url(/theme/images/bg.png);"></div>
			<div class="auto-container">
			  <!-- Content Column -->
			  <div class="content-column">
				<div class="inner-column">
				  <div class="sec-title light text-center">
					<h2 class="letters-slide-up text-split">Book a Reliable & Safe Taxi/Cab<br> with Gupta Travels</h2>
				  </div>
				</div>
			  </div>
			</div>
		  </section>
		  <!-- End Video Section -->

		  <!-- Booking Section -->
		  <section class="booking-section-three pull-top">
			<div class="auto-container">
			  <div class="outer-box">
				<!-- Content Column -->
				<div class="content-column">
				  <div class="inner-column">
					<div class="sec-title">
					  <span class="sub-title">contact us</span>
					  <h2 class="">We offer reliable and professional taxi services from Chandigarh, Amritsar, and Delhi for every journey.</h2>
					  <a href="/taxi-on-rent" class="theme-btn btn-style-one yellow-line dark-bg hover-light"><span class="btn-title">Book a Taxi</span></a>
					</div>
				  </div>
				</div>
			  </div>
			</div>
		  </section>
		  <!-- End Booking Section -->

		  <!-- News Section -->
		  <section class="news-section-four">
			<div class="auto-container">
			  <div class="sec-title text-center">
				<h2 class="letters-slide-up text-split">Holiday Tours</h2>
			  </div>
			  <div class="row">
				
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/himachal-tours/chandigarh-to-dalhousie-4-days-tour" title="Chandigarh to Dalhousie 4 Days Tour">
							<figure class="image">
								<img src="/images/dalhousie6.jpg" alt="Chandigarh to Dalhousie 4 Days Tour"/>
								<img src="/images/dalhousie6.jpg" alt="Chandigarh to Dalhousie 4 Days Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>3 Nights / 4 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh to Dalhousie 4 Days Tour</h4>
							  <!--<p>Chandigarh to Dalhousie 4 Days Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-dharamshala-8-days-tour" title="Chandigarh Shimla Manali Dharamshala 8 Days Tour">
							<figure class="image">
								<img src="/images/shimla14.jpg" alt="Chandigarh Shimla Manali Dharamshala 8 Days Tour"/>
								<img src="/images/shimla14.jpg" alt="Chandigarh Shimla Manali Dharamshala 8 Days Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>7 Nights / 8 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh Shimla Manali Dharamshala 8 Days Tour</h4>
							  <!--<p>Chandigarh Shimla Manali Dharamshala 8 Days Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/himachal-tours/chandigarh-shimla-manali-5-days-tour" title="Chandigarh Shimla Manali 5 Days Tour">
							<figure class="image">
								<img src="/images/manali19.jpg" alt="Chandigarh Shimla Manali 5 Days Tour"/>
								<img src="/images/manali19.jpg" alt="Chandigarh Shimla Manali 5 Days Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>4 Nights / 5 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh Shimla Manali 5 Days Tour</h4>
							  <!--<p>Chandigarh Shimla Manali 5 Days Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/himachal-tours/chandigarh-to-manali-3-days" title="Chandigarh to Manali 3 Days">
							<figure class="image">
								<img src="/images/manali-hadimba-temple.jpg" alt="Manali 3 Days Tour"/>
								<img src="/images/manali-hadimba-temple.jpg" alt="Manali 3 Days Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>2 Nights / 3 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh to Manali 3 Days</h4>
							  <!--<p>Manali 3 Days Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/himachal-tours/chandigarh-to-shimla-manali-dharamshala-dalhousie-9-days" title="Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days">
							<figure class="image">
								<img src="/images/dharamshala-11.jpg" alt="Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days"/>
								<img src="/images/dharamshala-11.jpg" alt="Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>8 Nights / 9 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days</h4>
							  <!--<p>Chandigarh to Shimla, Manali, Dharamshala, Dalhousie 9 Days</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/kashmir-tours/srinagar-tour-from-chandigarh" title="Srinagar Tour from Chandigarh">
							<figure class="image">
								<img src="/images/kashmir4.jpg" alt="6 Days Tour in Chandigarh Srinagar"/>
								<img src="/images/kashmir4.jpg" alt="6 Days Tour in Chandigarh Srinagar"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>5 Nights / 6 Days</span></li>
							  </ul>
							  <h4 class="title">Srinagar Tour from Chandigarh</h4>
							  <!--<p>6 Days Tour in Chandigarh Srinagar</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/kashmir-tours/chandigarh-amritsar-jammu-srinagar-8-days" title="Chandigarh Amritsar Jammu Srinagar 8 Days">
							<figure class="image">
								<img src="/images/kashmir13.jpg" alt="8 Days Chandigarh Amritsar Jammu Srinagar Tour"/>
								<img src="/images/kashmir13.jpg" alt="8 Days Chandigarh Amritsar Jammu Srinagar Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>7 Nights / 8 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh Amritsar Jammu Srinagar 8 Days</h4>
							  <!--<p>8 Days Chandigarh Amritsar Jammu Srinagar Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/kashmir-tours/srinagar-gulmarg-pahalgam-amritsar-from-jammu" title="Srinagar Gulmarg Pahalgam Amritsar from Jammu">
							<figure class="image">
								<img src="/images/pahalgham.jpg" alt="Jammu to Gulmarg Pahalgam Amritsar"/>
								<img src="/images/pahalgham.jpg" alt="Jammu to Gulmarg Pahalgam Amritsar"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>5 Nights / 6 Days</span></li>
							  </ul>
							  <h4 class="title">Srinagar Gulmarg Pahalgam Amritsar from Jammu</h4>
							  <!--<p>Jammu to Gulmarg Pahalgam Amritsar</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/kashmir-tours/jammu-to-srinagar-sonmarg-gulmarg-pahalgam-srinagar" title="Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Srinagar">
							<figure class="image">
								<img src="/images/sonmarg2.jpg" alt="Srinagar, Sonmarg, Gulmarg, Pahalgam from Jammu"/>
								<img src="/images/sonmarg2.jpg" alt="Srinagar, Sonmarg, Gulmarg, Pahalgam from Jammu"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>6 Nights / 7 Days</span></li>
							  </ul>
							  <h4 class="title">Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Srinagar</h4>
							  <!--<p>Srinagar, Sonmarg, Gulmarg, Pahalgam from Jammu</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/kashmir-tours/srinagar-sonmarg-gulmarg-pahalgam-chandigarh-from-jammu" title="Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu">
							<figure class="image">
								<img src="/images/gulmarg._.jpg" alt="Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh"/>
								<img src="/images/gulmarg._.jpg" alt="Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>6 Nights / 7 Days</span></li>
							  </ul>
							  <h4 class="title">Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh from Jammu</h4>
							  <!--<p>Jammu to Srinagar, Sonmarg, Gulmarg, Pahalgam, Chandigarh</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-leh-ladakh-11-days-tour" title="Chandigarh Leh Ladakh 11 Days Tour">
							<figure class="image">
								<img src="/images/leh-ladakh1.jpg" alt="11 Days Chandigarh Leh Ladakh Tour"/>
								<img src="/images/leh-ladakh1.jpg" alt="11 Days Chandigarh Leh Ladakh Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>10 Nights / 11 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh Leh Ladakh 11 Days Tour</h4>
							  <!--<p>11 Days Chandigarh Leh Ladakh Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/ladakh-and-spiti-tours/chandigarh-to-spiti-tour-7-days" title="Chandigarh to Spiti Tour 7 Days">
							<figure class="image">
								<img src="/images/spiti-valley_(2).jpg" alt="7 Days Chandigarh to Spiti Tour"/>
								<img src="/images/spiti-valley_(2).jpg" alt="7 Days Chandigarh to Spiti Tour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>6 Nights / 7 Days</span></li>
							  </ul>
							  <h4 class="title">Chandigarh to Spiti Tour 7 Days</h4>
							  <!--<p>7 Days Chandigarh to Spiti Tour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
					  </div>
					</div>
					<div class="news-block-four col-lg-4 col-md-6">
					  <div class="inner-box">
						<a href="/tour-itineraries/ladakh-and-spiti-tours/spiti-tour-10-days" title="Spiti Tour 10 Days">
							<figure class="image">
								<img src="/images/spiti1.jpg" alt="10 Days Spiti  ValleyTour"/>
								<img src="/images/spiti1.jpg" alt="10 Days Spiti  ValleyTour"/>
							</figure>
							<div class="content">
							  <ul class="post-meta">
								<li><i class="fa fa-calendar" aria-hidden="true"></i> <span>9 Nights / 10 Days</span></li>
							  </ul>
							  <h4 class="title">Spiti Tour 10 Days</h4>
							  <!--<p>10 Days Spiti  ValleyTour</p>-->
							  <span class="theme-btn btn-style-one dark-line-two hover-light animate-3"><span class="btn-title">Discover More</span></span>
							</div>
						</a>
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
				"name": "Gupta Travels - Taxi Service in Kharar Mohali Chandigarh",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				  "description": "Gupta Travels - The best tour operator in Mohali / Chandigarh, Taxi Service for One Way Outstation & Tour Packages to Himachal Spiti Amritsar Jammu Kashmir",
				"url":"https://www.guptatravels.org/",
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
