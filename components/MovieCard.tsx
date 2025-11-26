import Image from 'next/image';
import minutesConverter from '../functions/runtimeConverter';

interface movieCardtype {
  id: number;
  title: string;
  backdrop_path: string;
  genres: {
    id: number;
    name: string;
  }[];
  release_date: string;
  original_language: string;
  runtime: 102;
}
const MovieCard = ({ showData }: movieCardtype) => {
  const releaseyear = Number(showData.release_date.split('-')[0]);
  const totalMoviesgenre = showData.genres.map(
    (event: {
      genres: {
        id: number;
        name: string;
      }[];
    }) => {
      return event.name;
    }
  );
  // console.log(totalMoviesgenre[0]);
  const requiredMoviegenre = [totalMoviesgenre[0], totalMoviesgenre[1]].join(
    ' | '
  );
  // console.log(requiredMoviegenre);
  minutesConverter(showData.runtime);
  return (
    <div className='flex flex-col justify-between p-3 bg-gray-900 rounded-2xl hover:-translate-y-1 transition duration-300 w-66 hover:bg-gray-500'>
      <Image
        src={showData.backdrop_path}
        height={600}
        width={300}
        alt='img'
        className='rounded-lg w-full  object-cover bject-right-bottom   cursor-pointer'
      />
      <h2 className='text-white'>{showData.title}</h2>
      <p className='text-white'>
        {releaseyear} - {requiredMoviegenre}
      </p>
    </div>
  );
};

export default MovieCard;
