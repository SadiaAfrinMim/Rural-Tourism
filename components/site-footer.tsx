import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-[#0B4D3A] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image 
                src="/images/aeta-logo.png" 
                alt="Otithi logo" 
                width={48} 
                height={48}
                className="h-12 w-12"
              />
              <h3 className="text-2xl font-bold">Rural Tourism</h3>
            </div>
            <p className="text-[#F2C21A]">
              Authentic rural experiences in Bangladesh
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Experiences</h4>
            <ul className="space-y-2">
              <li className="hover:text-[#F2C21A] transition-colors">Village Homestays</li>
              <li className="hover:text-[#F2C21A] transition-colors">Tea Garden Tours</li>
              <li className="hover:text-[#F2C21A] transition-colors">River Cruises</li>
              <li className="hover:text-[#F2C21A] transition-colors">Cultural Workshops</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <address className="not-italic">
              <p>Email: contact@ruraltorism.com</p>
              <p>Phone: +880 1234 567890</p>
              <p>Sreemangal, Moulvibazar</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#2E7D32]">
          <p className="text-center text-sm">
            © {new Date().getFullYear()} Otithi Rural Tourism. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}