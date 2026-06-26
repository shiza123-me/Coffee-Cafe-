import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
   
    {/*email section*/}
<section className="flex justify-center mb-56 font-playfair ">
  <div className="flex">

    <input
      type="email"
      placeholder="Enter your mail"
      className="w-[500px] h-[66px] border border-[#F9C06A] px-5 outline-none"
    />

    <button className="bg-[#F9C06A] px-8 font-semibold cursor-pointer">
      Subscribe
    </button>

  </div>
</section>




    <footer className="relative mt-32 font-playfair">

      {/* Top Coffee Cups */}
      <div className="absolute -top-60 left-0 w-full flex justify-between z-20">
        <Image
          src="/images/cup1.png"
          alt="coffee cup"
          width={300}
          height={250}
          
        />

        <Image
          src="/images/cup2.png"
          alt="coffee cup"
          width={300}
          height={250}
        />
      </div>

      {/* Background Coffee Beans Image */}
      
     <div className="absolute inset-0 z-50">
        <Image
    src="/images/fotter_image.png"
    alt=""
    fill
    className="object-cover z-0 opacity-15"
  />

  
  
      </div>
     

      {/* Brown Footer Background */}
      <div className="relative bg-[#603809]  pt-40 pb-20 px-8 lg:px-20 z-10">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-white">

          {/* Logo Section */}
          <div>
            <h2 className="font-clicker text-4xl mb-6">
              Bean Scene
            </h2>

            <p className="text-sm leading-7 text-gray-200">
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's
              standard dummy text ever since the 1500s.
            </p>

            <div className="flex gap-4 mt-6">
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

            <ul className="space-y-3">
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
  className="w-full h-auto"
/>
    </>
  );
}