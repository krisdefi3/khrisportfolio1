import { marked } from 'marked'

import { createFileRoute } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'

export const Route = createFileRoute('/')({
  component: App,
})

const SERVICES = [
  {
    icon: '📢',
    title: 'Web3 Marketing',
    description:
      'Full-funnel crypto marketing: Twitter/X campaigns, influencer outreach, KOL partnerships, paid ads, and viral content strategies tailored for DeFi and NFT projects.',
  },
  {
    icon: '🚀',
    title: 'Token Launch Strategy',
    description:
      'End-to-end token launch playbooks — tokenomics design, vesting schedules, presale structures, launch timing, and post-launch price stability tactics.',
  },
  {
    icon: '🤝',
    title: 'Community Management',
    description:
      'Building and nurturing high-retention communities on Telegram and Discord. AMA coordination, moderation, engagement events, and holder-first culture.',
  },
  {
    icon: '🎭',
    title: 'Telegram Stickers',
    description:
      'Custom Telegram sticker packs that become viral identity assets for your project. Character design, animated stickers, and community-ready pack deployment.',
  },
  {
    icon: '😂',
    title: 'Meme Creation',
    description:
      'Crypto-native meme content that resonates with degens and normies alike. Trend-reactive memes, meme templates, and scheduled meme campaigns that drive organic reach.',
  },
  {
    icon: '📊',
    title: 'Token Listing',
    description:
      'DEX and CEX listing strategy and execution — Uniswap, PancakeSwap, Gate.io, and more. LP provisioning, CoinGecko/CMC listing, and exchange relationship management.',
  },
  {
    icon: '⛓️',
    title: 'Smart Contract Development',
    description:
      'Secure, gas-optimized smart contracts on Ethereum, BSC, and Polygon. ERC-20/BEP-20 tokens, staking, vesting, multi-sig, and custom DeFi protocol development.',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f1a] to-[#1a1a2e] text-white p-8 lg:p-12">
      <div className="max-w-4xl mx-auto space-y-14">

        {/* Hero */}
        <div className="text-center space-y-4">
          <div className="inline-block mb-2">
            <Badge className="bg-purple-600/30 text-purple-300 border border-purple-500/40 text-sm px-3 py-1">
              Open to Work · Web3 Professional
            </Badge>
          </div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
            Web3 Resume
          </h1>
          <p className="text-lg text-slate-400">
            Marketing · Token Launch · Community · Smart Contracts · Listings
          </p>
          <Separator className="mt-8 bg-purple-500/20" />
        </div>

        {/* About */}
        <Card className="bg-white/5 border-purple-500/20 text-white">
          <CardHeader>
            <CardTitle className="text-2xl text-purple-300">About Me</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img
                src="/headshot-on-white.jpg"
                alt="Professional headshot"
                className="w-40 h-48 rounded-2xl object-cover border-2 border-purple-500/40"
              />
              <p className="flex-1 leading-relaxed text-slate-300">
                A Web3 full-stack professional with expertise spanning smart contract
                development, token launch strategy, community building, and crypto-native
                marketing. From writing Solidity contracts to crafting viral memes and
                managing 80K+ Telegram communities — the full stack of what it takes to
                build a successful token project is covered here. Available for project
                collaborations, retainer engagements, and launch partnerships.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Services */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-white">Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((service) => (
              <Card
                key={service.title}
                className="bg-white/5 border-purple-500/20 text-white hover:border-cyan-500/40 transition-colors"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-2xl">{service.icon}</span>
                    <span className="text-cyan-300">{service.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-white">Work Experience</h2>
          <div className="space-y-6">
            {allJobs.map((job) => (
              <Card key={job.jobTitle} className="bg-white/5 border-purple-500/20 text-white">
                <CardHeader>
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div className="space-y-1">
                      <CardTitle className="text-xl text-cyan-300">{job.jobTitle}</CardTitle>
                      <p className="font-medium text-slate-300">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <Badge className="bg-purple-600/30 text-purple-300 border border-purple-500/40 text-sm">
                      {job.startDate} – {job.endDate || 'Present'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 leading-relaxed text-slate-300">{job.summary}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags.map((tag) => (
                      <HoverCard key={tag}>
                        <HoverCardTrigger>
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-purple-500/40 text-purple-300 hover:bg-purple-500/10"
                          >
                            {tag}
                          </Badge>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-56 bg-[#1a1a2e] border-purple-500/30 text-slate-300">
                          <p className="text-sm">Experienced with {tag} in Web3 projects.</p>
                        </HoverCardContent>
                      </HoverCard>
                    ))}
                  </div>
                  {job.content && (
                    <div
                      className="mt-4 prose prose-sm prose-invert max-w-none text-slate-300"
                      dangerouslySetInnerHTML={{ __html: marked(job.content) }}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-white">Education & Certifications</h2>
          <div className="space-y-6">
            {allEducations.map((education) => (
              <Card key={education.school} className="bg-white/5 border-purple-500/20 text-white">
                <CardHeader>
                  <CardTitle className="text-xl text-cyan-300">{education.school}</CardTitle>
                  <p className="text-slate-400">{education.summary}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {education.tags?.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-green-500/40 text-green-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {education.content && (
                    <div
                      className="prose prose-sm prose-invert max-w-none text-slate-300"
                      dangerouslySetInnerHTML={{ __html: marked(education.content) }}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <Card className="bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border-cyan-500/30 text-white text-center">
          <CardContent className="pt-8 pb-8">
            <h3 className="text-2xl font-bold mb-3 text-cyan-300">Ready to Launch?</h3>
            <p className="text-slate-300 mb-6 max-w-md mx-auto">
              Whether you need a smart contract, a community army, or a viral meme campaign
              — let's build something legendary in Web3.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge className="bg-purple-600/40 border border-purple-400/50 text-purple-200 px-4 py-2 text-sm cursor-pointer hover:bg-purple-600/60 transition-colors">
                📬 Get in Touch
              </Badge>
              <Badge className="bg-cyan-600/40 border border-cyan-400/50 text-cyan-200 px-4 py-2 text-sm cursor-pointer hover:bg-cyan-600/60 transition-colors">
                📱 Telegram
              </Badge>
              <Badge className="bg-green-600/40 border border-green-400/50 text-green-200 px-4 py-2 text-sm cursor-pointer hover:bg-green-600/60 transition-colors">
                🐦 Twitter/X
              </Badge>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-slate-600 text-sm pb-4">
          Built on-chain. Available worldwide. 🌐
        </p>
      </div>
    </div>
  )
}
