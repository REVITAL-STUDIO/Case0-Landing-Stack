'use client'

import gsap from 'gsap'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Contact from './Contact'
import WaitlistModal from './WaitlistModal'

export default function Nav() {
  const [wait, setWait] = useState(false)
  const [contact, setContact] = useState(false)

  const openWaitList = () => {
    setWait((e) => !e)
  }

  const openContactPage = () => {
    setContact((e) => !e)
  }

  const scope = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // animate the nav itself
      gsap.to(scope.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.1,
      })
    }, scope)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      className="nav opacity-0 flex items-center justify-between pt-8 px-8 z-20 will-change-transform"
    >
      <Link href="/" className="z-40 w-fit h-fit ">
        <Image
          src="/case0.png"
          alt="lawbox"
          width={100}
          priority
          height={100}
          className=" w-full h-full object-contain"
        />
      </Link>
      <div className="flex text-white gap-x-8 text-xs">
        <button
          onClick={openWaitList}
          className="uppercase px-6 py-3 h-fit bg-black cursor-pointer rounded-full shadow-lg [filter:drop-shadow(0_0_8px_#FF5E00)]"
        >
          Reserve
        </button>
      </div>

      <WaitlistModal wait={wait} openList={openWaitList} />
      <Contact contact={contact} openContact={openContactPage} />
    </section>
  )
}
