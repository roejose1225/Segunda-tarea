const Footer = () => {
  return (
  <footer className="max-w-7xl mt-60 pt-20 px-10 pb-10">
    <div className="flex flex-col w-[90%] mx-auto md:flex-row flex-wrap justify-center gap-10 mb-20">
        
        <div className="flex flex-col mr-30 gap-4 min-w-[250px]">
          <div className="flex items-center gap-4">
            <img src="/icons/tudelu.png" className="h-15 -w-15" alt="" />
            <span className="text-[48px] font-medium text-[#FF5100] tracking-tighter">
              Tudelü<span className="text-xs align-bottom">®</span>
            </span>
          </div>
          <p className="text-[34.98px] font-medium text-black leading-tight tracking-tighter">
            Walls that <br/> move you™
          </p>
        </div>        

          <div className="flex flex-col gap-6 min-w-[120px]">

            <h3 className="text-[#FF5100] font-medium text-[23.73px] mb-2 tracking-widest">
              Quick Clicks
            </h3>
            <nav className="space-y-3 text-black font-normal text-[20px]">
              {['Closure', 'Private', 'Mute', 'About', 'Resources', 'Measure', 'Team', 'Contact'].map((link) => (
              <a key={link} className="block hover:text-[#FF7A30] cursor-pointer transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>

      <div className="flex flex-col gap-6 min-w-[120px]">
        <h3 className="text-[#FF5100] text-[23.73px] font-medium mb-2 tracking-widest">
          Office
        </h3>
        <p className="font-normal text-[20px]">100 Industrial Avenue <br/> Little Ferry, NJ
        07643</p>
      </div>

      <div className="flex flex-col gap-6 min-w-[150px]">
        <h3 className="text-[#FF5100] font-medium text-[23.73px] mb-2 tracking-widest">
          Contact
        </h3>
        <div className="font-normal  text-[20px]">
          <p>718.782.7882</p>
          <p>info@tudelu.com</p>
        </div>
        <div className="flex gap-4 text-[#FF7A30]">
            <img src = "/icons/Facebook.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
            <img src = "/icons/Twitter.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
            <img src = "/icons/Instagram.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
        </div>
      </div>
      <div className="border-t w-[100%] border-[#FF7A30] pt-8">
        <div className="w-[100%]">
          <p className="text-black text-[17.79px] font-normal">
          Copyright © 2022 / Tudelü <br className="md:hidden" /> Holdings, LLC
          </p>
        </div>
      </div>
    </div>
    
  
  </footer>
    )
}

export default Footer 


/*

<footer className="max-w-7xl mt-60 mx-auto pt-20 px-10 pb-10">
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-10 mb-20">
        
        <div className="flex flex-col mr-30 gap-4 min-w-[250px]">
          <div className="flex items-center gap-4">
            <img src="/icons/tudelu.png" className="h-15 -w-15" alt="" />
            <span className="text-[48px] font-medium text-[#FF5100] tracking-tighter">
              Tudelü<span className="text-xs align-bottom">®</span>
            </span>
          </div>
          <p className="text-[34.98px] font-medium text-black leading-tight tracking-tighter">
            Walls that <br/> move you™
          </p>
        </div>        

          <div className="flex flex-col gap-6 min-w-[120px]">

            <h3 className="text-[#FF5100] font-medium text-[23.73px] mb-2 tracking-widest">
              Quick Clicks
            </h3>
            <nav className="space-y-3 text-black font-normal text-[20px]">
              {['Closure', 'Private', 'Mute', 'About', 'Resources', 'Measure', 'Team', 'Contact'].map((link) => (
              <a key={link} className="block hover:text-[#FF7A30] cursor-pointer transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>

      <div className="flex flex-col gap-6 min-w-[120px]">
        <h3 className="text-[#FF5100] text-[23.73px] font-medium mb-2 tracking-widest">
          Office
        </h3>
        <p className="font-normal text-[20px]">100 Industrial Avenue <br/> Little Ferry, NJ
        07643</p>
      </div>

      <div className="flex flex-col gap-6 min-w-[150px]">
        <h3 className="text-[#FF5100] font-medium text-[23.73px] mb-2 tracking-widest">
          Contact
        </h3>
        <div className="font-normal  text-[20px]">
          <p>718.782.7882</p>
          <p>info@tudelu.com</p>
        </div>
        <div className="flex gap-4 text-[#FF7A30]">
            <img src = "/icons/Facebook.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
            <img src = "/icons/Twitter.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
            <img src = "/icons/Instagram.png" size={20} fill="currentColor" className="cursor-pointer hover:scale-110 transition-transform" />
        </div>
      </div>
    </div>
    <div className="border-t border-[#FF7A30] pt-8">
        <div className="w-[20%]">
          <p className="text-black text-[17.79px] font-normal">
          Copyright © 2022 / Tudelü <br className="md:hidden" /> Holdings, LLC
          </p>
        </div>
      </div>

  
  </footer>

*/