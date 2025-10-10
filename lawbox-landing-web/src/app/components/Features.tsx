import {
  Archive,
  Bell,
  Brain,
  Calendar,
  FileText,
  FolderTree,
  Hand,
  LandPlot,
  Puzzle,
  Search,
  ShieldCheck,
  ShieldHalf,
} from 'lucide-react'
import Image from 'next/image'
import FeatureHighlight from './FeatureHighlight'

const features = [
  {
    url: '/security.png',
    header: 'Secure Communications & Compliance',
    text: 'End-to-end encryption, stays in your Microsoft 365 environment, and compliance-ready archiving to protect privilege and simplify audits.',
    icons: [
      { icon: ShieldHalf, summary: 'Encrypted Data' },
      { icon: Archive, summary: 'Archiving & Retention' },
      { icon: ShieldCheck, summary: 'Privilege Safe' },
    ],
  },
  {
    url: '/copilot.png',
    header: 'AI-Powered Insights & Document Processing',
    text: 'Get instant summaries of long threads and attachments. Ask questions like "Show me emails discussing settlement for Case X". OCR makes every scan searchable.',
    icons: [
      { icon: Brain, summary: 'AI Summaries' },
      { icon: Search, summary: 'Smart Search' },
      { icon: FileText, summary: 'OCR Scans' },
    ],
  },
  {
    url: '/cases.png',
    header: 'Intelligent Categorization & Case Management',
    text: 'Automatically sorts emails into the right case or client folder, creates new matters on the fly, and learns from your corrections.',
    icons: [
      { icon: FolderTree, summary: 'Smart Folders' },
      { icon: Puzzle, summary: 'Learns Your Cases' },
      { icon: LandPlot, summary: 'Priority Sorting' },
    ],
  },
  {
    url: '/notification.png',
    header: 'Notifications & Reminders',
    text: 'Critical filings and time-sensitive requests trigger alerts and reminders so nothing slips through.',
    icons: [
      { icon: Bell, summary: 'Critical Alerts' },
      { icon: Calendar, summary: 'Deadline Tracking' },
      { icon: Hand, summary: 'Action Reminders' },
    ],
  },
]

export default function Features() {
  return (
    <div className="w-full text-white  flex flex-col">
      <div
        data-scroll
        data-scroll-class="is-in"
        data-scroll-speed="0.03"
        data-scroll-repeat
        className="flex flex-col gap-6 text-center relative mx-auto   mt-[8rem] show"
      >
        <Image
          src="/featurelogo.png"
          alt="features"
          width={100}
          height={100}
          className="object-contain mx-auto mb-4 "
        />
        <h1 className="flex flex-col w-full  mx-auto xl:text-4xl px-8 text-2xl mt-8 text-center font-bold">
          SMART FEATURES BUILT FOR THE WAY LAWYERS WORK
        </h1>
      </div>

      <div className="flex flex-col justify-center mt-[2rem]">
        {features.map((feature) => (
          <FeatureHighlight
            key={feature.url}
            highlightURL={feature.url}
            header={feature.header}
            text={feature.text}
            icons={feature.icons}
          />
        ))}
      </div>
    </div>
  )
}
