import React from 'react';

export const metadata = {
  title: "Contact Us, Gupta Travels",
  description: "Contact Gupta Travels for taxi booking in Chandigarh for tours to North India's Destinations."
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
				<h1 class="title">Contact Us</h1>
				<ul class="page-breadcrumb">
					<li><a href="/">Home</a></li>
					<li>Contact Us</li>
				</ul>
			</div>
		</div>
	</section>
	
	<section class="contact-details">
    <div class="auto-container ">
      <div class="row">
        <div class="col-xl-7 col-lg-6">
          <div class="sec-title">
            <span class="sub-title">Send us email</span>
            <h2>Feel free to write</h2>
          </div>
          <!-- Contact Form -->
		  <script language="Javascript">
			function validate2()
			{
				var valid = true;
			if (document.quick.Name.value == "")	
				{
					alert("Please enter Name");
					document.quick.Name.focus();
					return false;
				}
			if (document.quick.Email.value == "")	
				{
					alert("Please enter Email ID");
					document.quick.Email.focus();
					return false;
				}
			if (document.quick.Mobile.value == "")	
				{
					alert("Please enter Mobile No.");
					document.quick.Mobile.focus();
					return false;
				}
			if (document.quick.g-recaptcha-response.value == "")	
				{
					alert("Please Click On Captcha");
					return false;
				}
			if (document.layers||document.getElementById||document.all)
			{
			if (document.quick.Email.value != "Your_Email")	
				{
					var str=document.quick.Email.value
			var filter=/^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)\$/i

			if (filter.test(str))
				return true;
			else
			{
				alert("Please enter the correct Email");
				document.quick.Email.focus();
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
					<form id="contact_form" action="#" onsubmit="alert('Thank you! Your message has been sent successfully.'); return false;" method="get" class="contact-form form1" onsubmit="alert('Thank you! Your message has been sent successfully.'); this.reset(); return false;">
            <div class="row">
              <div class="col-sm-6">
                <div class="mb-2">
				  <input type="text" class="form-control" name="Name" value="" placeholder="Name *" required>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-2">
                  <input type="email" class="form-control" name="Email" value="" placeholder="Email *" required>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-sm-6">
                <div class="mb-2">
                  <input type="text" class="form-control" name="Mobile" value="" placeholder="Mobile *" required>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-2">
                  <input type="text" class="form-control" name="Subject" value="" placeholder="Subject *" required>
                </div>
              </div>
            </div>
            <div class="mb-3">
				<textarea class="form-control" name="message" rows="5" placeholder="Write Your Message"></textarea>
            </div>
            <div class="row">
				<div class="col-sm-8">
					<div class="mb-5">
						
						
					</div>
				</div>
				<div class="col-sm-4">
					<div class="mb-5">
					  <button type="submit" class="theme-btn btn-style-one mb-3 mb-xl-0" data-loading-text="Please wait..."><span class="btn-title">Submit</span></button>
					</div>
				</div>
            </div>
          </form>
          <!-- Contact Form Validation-->
        </div>
        <div class="col-xl-5 col-lg-6">
          <div class="contact-details__right">
            <div class="sec-title">
              <span class="sub-title">Need any help?</span>
              <h2>Get in touch with us</h2>
            </div>
            <ul class="list-unstyled contact-details__info">
              <li class="d-block d-sm-flex align-items-sm-center ">
				<div class="icon">
					<span class="lnr-icon-phone-plus"></span>
				</div>
                <div class="text ml-xs--0 mt-xs-10">
                  <h4>Have any question?</h4>
                  <a href="tel:+917087556736">7087556736</a>, <a href="tel:+918054400243">08054400243</a>
                </div>
              </li>
              <li class="d-block d-sm-flex align-items-sm-center ">
                <div class="icon">
                  <span class="lnr-icon-envelope1"></span>
                </div>
                <div class="text ml-xs--0 mt-xs-10">
                  <h4>Write email</h4>
                  <a href="mailto:Kaushalgupta593@gmail.com">Kaushalgupta593@gmail.com</a>
                </div>
              </li>
              <li class="d-block d-sm-flex align-items-sm-center ">
                <div class="icon">
                  <span class="lnr-icon-location"></span>
                </div>
                <div class="text ml-xs--0 mt-xs-10">
                  <h4>Visit anytime</h4>
                  <span>132, First Floor, Sector 115, Rich Square, Kharar, Punjab 140301</span>
                  <!--<span>Booth No. 41, Prime Market, Sector 78, Mohali, Sahibzada Ajit Singh Nagar - 140308</span>-->
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Map Section-->
  <!--<section class="map-section">
    <iframe  class="map w-100"  src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
  </section>-->		<!--ddd-->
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
				"name": "Contact Gupta Travels for Taxi Rental & Tours.",
				"logo": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				"sameAs":
				  [
				  "https://www.facebook.com/",
				  "https://www.instagram.com/"

				  ],
				  "image": "https://www.guptatravels.org/theme/images/logo-200x200.jpg",
				  "description": "Contact Gupta Travels for taxi booking in Chandigarh for tours to North India's Destinations.",
				"url":"https://www.guptatravels.org/contact-us/",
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
