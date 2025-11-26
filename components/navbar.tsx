'use client';
import Image from 'next/image';
import { assets } from '../assets/assets.js';
import Link from 'next/link.js';
import { MenuIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isopen, setIsOpen] = useState(false);

  return (
    <div>
      <div className='pt-2 fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5 text-white'>
        <Image src={assets.genlogo} height={100} width={100} alt='' />

        <XIcon
          className={`text-white md:hidden absolute top-6 right-6 w-7 h-7 cursor-pointer hover:text-red-400 
            ${isopen ? 'block' : 'hidden'} 
            z-[9999]`}
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg 
            flex flex-col md:flex-row items-center max-md:justify-center gap-8
            md:px-8 py-3 max-md:h-screen md:rounded-full backdrop-blur 
            bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden 
            transition-[width] duration-300 
            
            ${isopen ? 'max-md:w-full' : 'max-md:w-0'}`}>
          <Link
            href='/'
            className='hover:text-red-500'
            onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link
            href='/movies'
            className='hover:text-red-500'
            onClick={() => setIsOpen(false)}>
            Movies
          </Link>
          <Link
            href='/theaters'
            className='hover:text-red-500'
            onClick={() => setIsOpen(false)}>
            Theaters
          </Link>
          <Link
            href='/releases'
            className='hover:text-red-500'
            onClick={() => setIsOpen(false)}>
            Releases
          </Link>
          <Link
            href='/favourites'
            className='hover:text-red-500'
            onClick={() => setIsOpen(false)}>
            Favourites
          </Link>
        </div>

        <Image src={assets.genlogo} height={100} width={100} alt='' />

        <MenuIcon
          className={`max-md:ml-4 md:hidden w-8 h-8 cursor-pointer 
            ${isopen ? 'hidden' : 'block'} 
            z-[9999]`}
          onClick={() => setIsOpen(true)}
        />
      </div>
    </div>
  );
};

export default Navbar;
