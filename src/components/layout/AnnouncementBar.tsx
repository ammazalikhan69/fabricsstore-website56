export function AnnouncementBar() {
  return (
    <div className="bg-[#111111] text-white text-xs py-2 px-4 flex justify-between items-center relative z-50">
      <div className="w-1/3 hidden md:block"></div>
      <div className="w-full md:w-1/3 text-center tracking-widest font-medium uppercase">
        Free Shipping Nation Wide
      </div>
      <div className="w-1/3 hidden md:flex justify-end gap-4 text-gray-300">
        <select className="bg-transparent border-none outline-none cursor-pointer">
          <option value="PKR">Pakistan (PKR ₨)</option>
          <option value="USD">International (USD $)</option>
        </select>
        <select className="bg-transparent border-none outline-none cursor-pointer">
          <option value="EN">English</option>
          <option value="UR">اردو</option>
        </select>
      </div>
    </div>
  );
}
