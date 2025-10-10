import gsap from 'gsap'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const scope = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // create a scoped selector helper
      const q = gsap.utils.selector(scope)

      // image reveal
      gsap.to(q('.email'), {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power1.out',
        delay: 0.5,
      })

      // staggered text reveal (h1 + p)
      gsap.fromTo(
        q('.reveal'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.2,
          delay: 0.6, // gives time for layout/nav to settle
          clearProps: 'transform',
        },
      )
    }, scope)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      className="tracking-widest flex flex-col justify-center items-center min-h-screen xl:h-auto xl:px-8 "
    >
      <div className="text-white xl:mt-[6%] mb-[2%] text-center xl:px-8 z-10">
        <h1
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-repeat
          className="text-5xl md:text-6xl uppercase opacity-0 reveal font-bold relative flex justify-center items-center xl:mt-8 will-change-transform"
        >
          Supercharge your inbox
        </h1>
        <p
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-repeat
          className="mt-8 xl:mt-12 text-base opacity-0 reveal px-8 leading-[2rem] will-change-transform"
        >
          Automatically sort, summarize & secure your legal email. Save hours
          every week and never miss a deadline.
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
