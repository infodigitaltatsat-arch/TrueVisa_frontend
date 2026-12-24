import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { aboutHeroData } from '../../Data/about';

const AboutHero = () => {
  return (
    // Whole body 
    <section className='relative overflow-hidden bg-[#EAF5FF]'>
      {/* Body inner elements layout */}
      <div className='relative mx-auto flex max-w-[1440px] items-center px-6 py-12 sm:px-10 lg:min-h-[245px] lg:py-10'>

        {/* BG image */}
        <div
          className='absolute inset-0 bg-cover bg-center'
          style={{
            backgroundImage: `url(${aboutHeroData.image})`,
          }}
        />
        {/* Image overlay */}
        <div className=''/>


        {/* Content */}
        <div className="relative z-10 max-w-[570px]">
          <span className="mb-3 block h-[2px] w-12 bg-[#D9253E]" />

          <p className="mb-2 text-sm font-bold text-[#102C55]">
            {aboutHeroData.eyebrow}
          </p>

          <h1 className="text-3xl font-extrabold leading-tight text-[#092D5B] sm:text-4xl lg:text-[42px]">
            {aboutHeroData.title}
            <span className="block text-[#D9253E]">
              {aboutHeroData.highlight}
            </span>
          </h1>

          <p className="mt-3 max-w-[490px] text-sm leading-6 text-[#19385F] sm:text-base">
            {aboutHeroData.description}
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#D9253E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#B71930]"
          >
            Get in Touch
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#D9253E]">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>

  )
}

export default AboutHero;
