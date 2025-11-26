import { ArrowRight } from 'lucide-react';
import { dummyShowsData } from '../assets/assets.js';
import MovieCard from './MovieCard';

// interface movieCardtype {
//   id: number;
//   title: string;
//   backdrop_path: string;
//   genres: {
//     id: number;
//     name: string;
//   }[];
//   release_date: string;
//   original_language: string;
//   runtime: 102;
// }
const Features = () => {
  return (
    <div className=' px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>
      <div className='relative flex items-center justify-between pt-20 pb-10'>
        <p className='text-gray-300 font-bold text-lg hover:text-red-500 cursor-pointer'>
          Now Showing
        </p>
        <button
          className='
    group flex items-center gap-2 px-6 py-3 text-sm 
    bg-white hover:bg-red-500 
    active:scale-95 transition-all duration-200 
    rounded-full font-medium cursor-pointer shadow-md
    hover:shadow-lg hover:text-white 
  '>
          viewAll
          <ArrowRight className='group-hover:translate-x-1 transition-transform duration-200 w-4 h-4 cursor-pointer' />
        </button>
      </div>
      <div className='flex flex-wrap max-sm:justify-center gap-8 mt-8'>
        {dummyShowsData.slice(0, 4).map((each) => {
          return <MovieCard key={each.id} showData={each} />;
        })}
      </div>
    </div>
  );
};

export default Features;
