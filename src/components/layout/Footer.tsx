import { SiFacebook, SiYoutube, SiInstagram, SiTiktok, SiPinterest } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="w-full">
      {/* Newsletter Row */}
      <div className="bg-[#111111] text-white py-16 px-6 text-center">
        <h3 className="font-serif text-3xl mb-4">Stay In The Loop</h3>
        <p className="text-sm text-gray-300 mb-8 tracking-wide">Sign up for exclusive offers, original stories, events and more.</p>
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 bg-transparent border border-gray-600 px-4 py-3 text-sm focus:border-white outline-none transition-colors"
          />
          <button type="submit" className="bg-white text-black px-8 py-3 text-sm font-medium tracking-widest uppercase hover:bg-gray-200 transition-colors">
            Subscribe
          </button>
        </form>
      </div>

      {/* Info Row */}
      <div className="bg-white py-16 px-6 md:px-12 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <h4 className="font-serif text-lg mb-6">Information</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
              <li><a href="/pages/contact" className="hover:text-black transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Exchange & Return</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Shipment & Delivery</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-600 leading-relaxed">
              <li><strong>Phone:</strong> (021) 32578811</li>
              <li><strong>Support:</strong> (+92) 323 2232676<br/>customercare@rivierafabrics.com</li>
              <li><strong>Business Queries:</strong> (+92) 333 2706660<br/>info@rivierafabrics.com</li>
              <li><strong>Timings:</strong> Monday to Saturday<br/>10am till 6pm</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Follow Us</h4>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-black hover:text-black text-gray-600 transition-all"><SiFacebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-black hover:text-black text-gray-600 transition-all"><SiYoutube size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-black hover:text-black text-gray-600 transition-all"><SiInstagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-black hover:text-black text-gray-600 transition-all"><SiTiktok size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-black hover:text-black text-gray-600 transition-all"><SiPinterest size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Payment</h4>
            <div className="flex gap-2">
              <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center text-xs font-bold text-gray-500">VISA</div>
              <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center text-xs font-bold text-gray-500">MC</div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white py-6 px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 max-w-7xl mx-auto">
        <div className="mb-4 sm:mb-0">
          <select className="bg-transparent border-none outline-none cursor-pointer text-gray-700">
            <option value="EN">English</option>
            <option value="UR">اردو</option>
          </select>
        </div>
        <p>&copy; 2026 RIVIERA Fabrics. All rights reserved.</p>
      </div>
    </footer>
  );
}
