import Image from 'next/image'

export default function CTABanner() {
  return (
    <div className="w-full  text-white flex flex-col justify-center items-center  p-4 h-[800px]">
      <div
        data-scroll
        data-scroll-class="is-in"
        data-scroll-speed="0.03"
        data-scroll-repeat
        className="flex flex-col gap-4 w-full my-4 text-center show"
      >
        <Image
          src="/outlook.png"
          alt="Lawbox Email Plugin"
          width={200}
          height={200}
          className="mx-auto inset-0 [filter:drop-shadow(0_0_20px_#FF5E00)]"
        />
        <h3
          data-scroll
          data-scroll-class="is-in"
          data-scroll-speed="0.05"
          data-scroll-repeat
          className="xl:text-4xl text-2xl font-bold w-full uppercase tracking-widest show "
        >
          Bank-Grade Security. Lawyer-Level Control
        </h3>
        <p
          data-scroll
          data-scroll-class="is-in"
          data-scroll-speed="0.08"
          data-scroll-repeat
          className="text-base mt-[2%]  xl:px-32 show leading-[2rem] tracking-wider"
        >
          Your client data is sacred. Case0 protects privilege with end-to-end
          encryption using TLS in transit and AES-256 at rest, combined with
          secure Microsoft 365 integration and compliance-ready archiving. AI
          stays entirely within your firm&apos;s environment. Your emails remain
          on your servers and are processed under strict confidentiality
          safeguards. You stay in control at every step. Case0 provides
          intelligent suggestions and you decide what to trust and act on.
        </p>
      </div>
    </div>
  )
}
