import Image from 'next/image';
import Navbar from './navbar';
import { assets } from '@/assets/assets';
import { CalendarIcon, ClockIcon, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  return (
    <header
      className='relative h-[70vh] md:h-[85vh] lg:h-screen 
      bg-cover bg-center bg-no-repeat 
      px-4 sm:px-8 md:px-16 lg:px-32 
      overflow-hidden'
      style={{ backgroundImage: "url('/images/bg-2.jpg')" }}>
      {/* Navbar */}
      <div className='relative z-10'>
        <Navbar />
      </div>

      <div
        className='flex flex-col text-white justify-center h-full 
        px-4 md:px-0 max-w-[650px] 
        mt-10 sm:mt-10 md:mt-10 lg:mt-10' 
      >
        {/* Logo */}
        <Image
          src={assets.marvelLogo}
          height={200}
          width={200}
          alt=''
          className='max-h-11 lg:h-11'
        />

        <h1
          className='font-bold leading-tight text-center md:text-left
          text-4xl sm:text-5xl md:text-[55px]'>
          <span className='block md:hidden'>Deadpool</span>
          <span className='block md:hidden'>&</span>
          <span className='block md:hidden'>Wolverine</span>

          <span className='hidden md:block'>
            Spiderman <br /> Across the spiderverse
          </span>
        </h1>

        <div
          className='flex flex-wrap items-center 
          justify-center md:justify-start 
          gap-4 text-sm sm:text-base mt-2'>
          <span>Action | Adventure | Sci-Fi</span>

          <div className='flex items-center gap-1'>
            <CalendarIcon className='w-4 h-4' /> 2017
          </div>

          <div className='flex items-center gap-1'>
            <ClockIcon className='w-4 h-4' /> 2h 8m
          </div>
        </div>

        <p className='max-w-md text-center md:text-left text-white/90 mt-2'>
          After a successful mission, Peter Quill and his team of galactic
          defenders meet Ego, a celestial being claiming to be Peter’s father.
          However, they discover disturbing facts as they unravel the truth.
        </p>
        <div>
          <Link href={'/movies'}>
            <button
              className='mt-2 flex items-center gap-1 px-6 py-3 text-sm bg-red-500 
  hover:text-red-500 hover:bg-white active:scale-95 transition 
  rounded-full font-medium cursor-pointer'>
              Explore Movies <ArrowRight className='w-5 h-5' />
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
