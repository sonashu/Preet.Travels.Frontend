import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientInit from "./ClientInit";

export const metadata = {
  title: "Gupta Travels - Taxi Service in Kharar Mohali Chandigarh",
  description: "Gupta Travels - The best tour operator in Mohali / Chandigarh, Taxi Service for One Way Outstation & Tour Packages to Himachal Spiti Amritsar Jammu Kashmir",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="/theme/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/theme/css/style.css" rel="stylesheet" />
        <link rel="shortcut icon" href="/theme/images/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/theme/images/favicon.ico" type="image/x-icon" />
        <link rel="stylesheet" className="skin" type="text/css" href="/theme/css/datepicker.css" />
        <link href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..900&amp;display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="page-wrapper">
          <Header />
          {children}
          <Footer />
          <div className="scroll-to-top scroll-to-target" data-target="html"><span className="fa fa-angle-up"></span></div>
        </div>

        {/* Legacy scripts served from the public folder */}
        <script src="/theme/js/jquery.js" defer></script> 
        <script src="/theme/js/popper.min.js" defer></script>
        <script src="/theme/js/bootstrap.min.js" defer></script>
        <script src="/theme/js/jquery.fancybox.js" defer></script>
        <script src="/theme/js/wow.js" defer></script>
        <script src="/theme/js/appear.js" defer></script>
        <script src="/theme/js/gsap.min.js" defer></script>
        <script src="/theme/js/ScrollTrigger.min.js" defer></script>
        <script src="/theme/js/SplitText.min.js" defer></script>
        <script src="/theme/js/splitType.js" defer></script>
        <script src="/theme/js/bundled-lenis.min.js" defer></script>
        <script src="/theme/js/select2.min.js" defer></script>
        <script src="/theme/js/aos.js" defer></script>
        <script src="/theme/js/odometer.js" defer></script>
        <script src="/theme/js/owl.js" defer></script>
        <script src="/theme/js/script-gsap.js" defer></script>
        <script src="/theme/js/script.js" defer></script>
        <script src="/theme/js/bootstrap-datepicker.js" defer></script>
        <ClientInit />
      </body>
    </html>
  );
}
