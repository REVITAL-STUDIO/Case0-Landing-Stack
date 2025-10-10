import gsap from 'gsap'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const scope = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // image pop-in
      gsap.fromTo(
        '.email',
        { opacity: 0, y: 200 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power1.in',
          delay: 0.5,
        },
      )

      gsap.fromTo(
        '.reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.in',
          stagger: 0.1,
        },
      )
    }, scope)

    return () => ctx.revert() // clean up on unmount
  }, [])

  return (
    <section
      ref={scope}
      className="tracking-widest flex flex-col justify-center items-center min-h-screen xl:h-auto xl:px-8 "
    >
      <div className="text-white xl:mt-[6%] mb-[2%]  text-center -z-10 xl:px-8 reveal">
        <h1
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-class="is-in"
          data-scroll-repeat
          className="text-5xl md:text-6xl uppercase opacity-0 font-bold relative flex justify-center items-center reveal xl:mt-8"
        >
          Supercharge your inbox{' '}
        </h1>
        <p
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-class="is-in"
          data-scroll-repeat
          className="mt-8 xl:mt-12 text-base opacity-0 reveal px-8 leading-[2rem]"
        >
          Automatically sort, summarize & secure your legal email. Save hours
          every week and never miss a deadline.{' '}
        </p>
      </div>
      <div
        data-scroll
        data-scroll-speed="0.4"
        data-scroll-repeat
        className=" relative  mx-auto -z-10"
      >
        <Image
          src="/email.png"
          alt="Lawbox Email Plugin"
          width={1200}
          height={1200}
          className=" opacity-0 email object-cover [filter:drop-shadow(0_0_20px_#FF5E00)] inset-0 "
        />
      </div>
    </section>
  )
}
