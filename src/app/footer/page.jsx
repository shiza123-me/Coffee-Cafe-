import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
   
    {/*email section*/}
<section className="flex justify-center mb-24 md:mb-56 font-playfair px-4">
  <div className="flex flex-col sm:flex-row w-full max-w-[650px]">

    <input
  type="email"
  placeholder="Enter your mail"
  className="w-full sm:w-[500px] h-[66px] border border-[#F9C06A] px-5 outline-none"
/><button className="bg-[#F9C06A] h-[66px] px-8 font-semibold cursor-pointer">
  Subscribe
</button>

  </div>
</section>




    <footer className="relative mt-32 font-playfair">

      {/* Top Coffee Cups */}
      <div className="absolute -top-16 md:-top-60 left-0 w-full flex justify-between z-20 overflow-hidden">
       <Image
  src="/images/cup1.png"
  alt="coffee cup"
  width={300}
  height={250}
  className="w-[140px] md:w-[300px] h-auto"
/>

        <Image
  src="/images/cup2.png"
  alt="coffee cup"
  width={300}
  height={250}
  className="w-[140px] md:w-[300px] h-auto"
/>
      </div>

      {/* Background Coffee Beans Image */}
      
     <div className="absolute inset-0 z-50 pointer-events-none">
        <Image
    src="/images/fotter_image.png"
    alt=""
    fill
    className="object-cover z-0 opacity-15"
  />
      </div>

      {/* Brown Footer Background */}
      <div className="relative bg-[#603809] pt-24 md:pt-40 pb-16 md:pb-20 px-6 text-center md:px-10 lg:px-20 z-10">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-10 text-white">

          {/* Logo Section */}
          <div>
            <h2 className="font-clicker text-3xl md:text-4xl mb-6 mt-5 md:mt-0">
              Bean Scene
            </h2>

           <p className="text-sm leading-7 text-gray-200 max-w-sm">
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's
              standard dummy text ever since the 1500s.
            </p>

            <div className="flex gap-4 mt-6 text-center justify-center">
              <Link href="#">Facebook</Link>
              <Link href="#">Instagram</Link>
              <Link href="#">YouTube</Link>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold text-xl mb-5">
              About
            </h3>

           <ul className="space-y-3 text-sm leading-7">
              <li>Menu</li>
              <li>Features</li>
              <li>News & Blogs</li>
              <li>Help & Supports</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-xl mb-5">
              Company
            </h3>

            <ul className="space-y-3">
              <li>How we work</li>
              <li>Terms of service</li>
              <li>Pricing</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-xl mb-5">
              Contact Us
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                Akshya Nagar 1st Block 1st Cross,
                Ramamurthy Nagar, Bangalore-560016
              </li>

              <li>+1 202-918-2132</li>

              <li>beanscene@mail.com</li>

              <li>www.beanscene.com</li>
            </ul>
          </div>

        </div>
      </div>

    </footer>
   <Image
  src="/images/fotter2.png"
  alt=""
  width={1440}
  height={400}
  className="w-full h-auto object-cover"
/>
    </>
  );
}