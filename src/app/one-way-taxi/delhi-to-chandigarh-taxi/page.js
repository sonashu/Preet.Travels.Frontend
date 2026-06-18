import React from 'react';

export const metadata = {
  title: "Delhi to Chandigarh Taxi",
  description: "Delhi to Chandigarh Taxi"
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
				<h1 class="title">Chandigarh One Way Taxi</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li><a class='home' href="/">
								One Way Taxi</a></li><li><a class='home' href="/delhi-one-way">
								Delhi One Way</a></li>					<li>Delhi to Chandigarh Taxi</li>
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
							<h3 class="blog-details__title">Delhi to Chandigarh Taxi</h3>
																				

														<div class='blog-details__img'><img src='/images/chandigarh13.jpg'/></div><p>We ensure the lowest fare for hiring a one-way taxi from Delhi to Chandigarh. Take advantage of our time-discounted offer for one-way or round-trip taxi fares between Delhi and Chandigarh. Our fare structure includes the driver allowance, making the Delhi to Chandigarh taxi service both transparent and affordable. Whether you opt for a one-way or round-trip journey, you will only pay for the journey in one direction, ensuring a cost-effective travel experience.</p>

<p>Rest assured, with Gupta Travels, you’ll get the most economical rates for your one-way taxi from Delhi to Chandigarh. We offer timely discounted deals on both one-way and round-trip taxi fares, including driver allowances. Our Delhi to Chandigarh taxi service guarantees punctual pick-up and drop-off, making your journey smooth and stress-free. Trust Gupta Travels to provide you with a reliable, cost-efficient, and hassle-free experience for your travel between Delhi and Chandigarh.</p>						</div>
						<div class="row contact-buttons">
							<div class="col-sm-6 col-6">
								<a href="https://wa.me/917087556736?text=Booking%20for%20Delhi%20to%20Chandigarh%20Taxi"><img src="/theme/images/whatsapp-icon.png" alt="Whatsapp - Click to Chat"></a>
							</div>
							<div class="col-sm-6 col-6 text-right">
								<a href="tel:+917087556736"><img src="/theme/images/call-now-icon.png" alt="Call Now for Booking"></a>
							</div>
						</div>
						<!--<div class="comment-one">
							<div class="comment-form">
								<h3 class="comment-form__title">Book Delhi to Chandigarh Taxi</h3>
								<form id="contact_form" name="contact_form" class="" action="https://www.guptatravels.org/tour-booking-mail.php" method="get" onsubmit="alert('Thank you! Your message has been sent successfully.'); this.reset(); return false;">
									<div class="row">
										<input type="hidden" name="Tour" value="Chandigarh One Way Taxi" size="20"> 
									   										<script language="Javascript">
											function validate1()
											{
												var valid = true;
											if (document.item.Name.value == "")	
												{
													alert("Please enter Name");
													document.item.Name.focus();
													return false;
												}
											if (document.item.Email.value == "")	
												{
													alert("Please enter Email ID");
													document.item.Email.focus();
													return false;
												}
											if (document.item.Mobile.value == "")	
												{
													alert("Please enter Mobile No.");
													document.item.Mobile.focus();
													return false;
												}
											if (document.item.Pickup.value == "")	
												{
													alert("Please enter Date of Travel");
													document.item.Pickup.focus();
													return false;
												}
												
											if (document.item.Adults.value == "Adults")	
												{
													alert("Please enter the Adults");
													document.item.Adults.focus();
													return false;
												}
												
											if (document.item.letters_code.value == "")	
												{
													alert("Please enter the Characters Shown in Image");
													document.item.letters_code.focus();
													return false;
												}
											if (document.layers||document.getElementById||document.all)
											{
											if (document.item.Email.value != "Your_Email")	
												{
													var str=document.item.Email.value
											var filter=/^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)\$/i

											if (filter.test(str))
												return true;
											else
											{
												alert("Please enter the correct Email");
												document.item.Email.focus();
												return false;

											}
												}
											}
											}
											function CheckKeyCode()
											{
											   if( (event.keyCode == 189 || event.keyCode == 109 || event.keyCode == 9 || event.keyCode == 8 || event.keyCode == 190) ||

												  (event.keyCode >= 48 && event.keyCode <= 57) || 
												  (event.keyCode >= 96 && event.keyCode <= 105) ) {
												return true;
											 }
											  else {
												return false;

											  }
											}
										</script>
										 <div class="col-sm-6"> 
											 <input type="text" name="Name" class="form-control" placeholder="Name" required>
										 </div>
										 <div class="col-sm-6"> 
											 <input type="email" name="Email" class="form-control" placeholder="Email" required>
										 </div>
										 <div class="col-sm-6"> 
											 <input type="text" name="Mobile" class="form-control" placeholder="Mobile" required>
										 </div>  
										 <div class="col-sm-6"> 
											 <input type="text" name="Address" class="form-control" placeholder="Address/City" required>
										 </div>  
										 <div class="col-sm-6">
											 <input type="text" name="Pickup" class="form-control" placeholder="Pick-Up Date" id="dpd2" required>
										 </div>
										 <div class="col-sm-3">
											 <input type="text" name="Adults" class="form-control" placeholder="Adults" required>
										 </div>
										 <div class="col-sm-3">
											 <input type="text" name="Children" class="form-control" placeholder="Children" required>
										 </div>
										 <div class="col-12">
											<textarea name="Remarks" class="form-control required" rows="5" placeholder="Enter Message"></textarea>
										 </div>
										 <div class="col-sm-6 mt-2"> 
											 
										 </div>
										 <div class="col-sm-6 mt-2"> 
											<button type="submit" class="theme-btn btn-style-one" data-loading-text="Please wait..."><span class="btn-title">Submit</span></button>
										 </div>									</div>
								</form>
							</div>
						</div>-->
					</div>
				</div>
				<div class="col-xl-4 col-lg-5">
					<div class="sidebar">
						<div class="sidebar__single sidebar__category">
							<h3 class="sidebar__title">Delhi One Way</h3>
							<ul class="sidebar__category-list list-unstyled">
								<li class="active" ><a href="/delhi-one-way/delhi-to-chandigarh-taxi"> Delhi to Chandigarh Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-shimla-taxi"> Delhi to Shimla Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-manali-taxi"> Delhi to Manali Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-amritsar-taxi"> Delhi to Amritsar Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-jalandhar-taxi"> Delhi to Jalandhar Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-ludhiana-taxi"> Delhi to Ludhiana Taxi  </a></li><li  ><a href="/delhi-one-way/delhi-to-jammu-taxi"> Delhi to Jammu Taxi  </a></li>							</ul>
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
				"name": "Chandigarh One Way Taxi",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/images/chandigarh13.jpg",
				  "description": "Delhi to Chandigarh Taxi",
				"url":"https://www.guptatravels.org/one-way-taxi/delhi-to-chandigarh-taxi/",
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
