import { LucideIcon } from 'lucide-react'
import Image from 'next/image'

type FeatureIcon = {
  icon: LucideIcon
  summary: string
}

type FeatureHighlightProps = {
  highlightURL: string
  header: string
  text: string
  icons: FeatureIcon[]
}

export default function FeatureHighlight({
  highlightURL,
  header,
  text,
  icons,
}: FeatureHighlightProps) {
  return (
    <>
      <div className="w-full mb-[4%] xl:p-8 relative ">
        <div
          data-scroll
          data-scroll-class="is-in"
          data-scroll-speed="0.12"
          data-scroll-repeat
          className="p-8 relative max-w-6xl mx-auto  xl:flex gap-x-16 rounded-xl  show"
        >
          <div className="absolute z-10 w-full h-full rounded-xl top-0 left-0   p-6"></div>

          <Image
            src={highlightURL}
            alt="features"
            width={500}
            height={500}
            className="rounded-2xl  mx-auto object-contain"
          />
          <div className="xl:w-1/2 w-full text-center xl:text-left">
            <h2 className="mt-8 xl:mt-0 xl:text-3xl text-2xl  font-bold mx-auto xl:mx-0">
              {header}
            </h2>
            <p className="text-base mt-16 leading-8">{text}</p>
            <div className="flex justify-between mt-16">
              {icons.map(({ icon: Icon, summary }, i) => (
                <div
                  key={i}
                  className=" z-10 w-fit flex flex-col gap-y-6 ease-in-out "
                >
                  {' '}
                  <div className="border border-gray-500 rounded-full transform bg-gradient-to-b from-gray-700 to-black shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] hover:shadow-[0_8px_32px_0_rgba(251,191,36,0.6)] transition-transform duration-300 xl:hover:scale-110 flex justify-center items-center w-14 h-14 mx-auto ">
                    <Icon width={30} height={30} />
                  </div>
                  <span className="xl:text-sm text-xs font-medium text-wrap md:w-full w-3/4 mx-auto text-center text-gray-300">
                    {summary}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
