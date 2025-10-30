import Link from "next/link";
import Image from "next/image";

import { footerLinks } from "@/constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__links-container">
        <div className="footer__rights">
          <Image src="/logo.svg" alt="logo" width={118} height={18} className="object-contain" />
          <p className="text-base text-gray-700">
            Carhub 2023 <br />
            All rights reserved &copy;
          </p>
        </div>

        <div className="footer__links">
          {footerLinks.map((linkGroup) => (
            <div key={linkGroup.title} className="footer__link">
              <h3 className="font-bold">{linkGroup.title}</h3>
              {linkGroup.links.map((item) => (
                <Link 
                  key={item.title} 
                  href={item.url}
                  className="text-gray-500"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          ))}
        </div>   
      </div>

      <div className="flex justify-between items-center flex-wrap mt-10 border-t border-gray-100 sm:px-6 py-10">
        <p>@2023 CarHub. All Rights Preserved</p>

        <div className="footer__copyrights-link">
          <Link href="/" className='text-gray-500'>
            Privacy Policy
          </Link>
          <Link href="/" className='text-gray-500'>
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer