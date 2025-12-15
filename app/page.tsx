import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp, Shield, Zap, Search, Menu } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-indigo-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-secondary to-primary flex items-center justify-center text-white font-bold text-lg">
                P
              </div>
              <span className="font-bold text-xl tracking-tight text-indigo-950">Ramal.in</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/dashboard" className="text-indigo-900/70 hover:text-primary transition-colors font-medium">Markets</Link>
              <a href="#" className="text-indigo-900/70 hover:text-primary transition-colors font-medium">Activity</a>
              <a href="#" className="text-indigo-900/70 hover:text-primary transition-colors font-medium">Ranks</a>
              <a href="#" className="text-indigo-900/70 hover:text-primary transition-colors font-medium">Learn</a>
            </div>
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center text-indigo-900/50 hover:text-indigo-900">
                <Search className="w-5 h-5" />
              </button>
              <button className="bg-indigo-950 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Connect Wallet
              </button>
              <button className="md:hidden text-indigo-900/50">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32 flex flex-col-reverse lg:flex-row items-center gap-12">

          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-pink-50 text-pink-500 text-sm font-bold mb-6 border border-pink-100 animate-bounce-slow">
              ✨ Making Ramal Markets Fun!
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-indigo-950 mb-6 leading-tight">
              Predict the Future on <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">Ramal.in</span> 🔮
            </h1>
            <p className="text-xl text-indigo-900/60 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Join the most cheerful community of forecasters. Trade on news, pop culture, and crypto with <span className="text-indigo-950 font-bold">zero fees</span> and <span className="text-indigo-950 font-bold">instant payouts</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/dashboard" className="bg-gradient-to-r from-pink-500 to-violet-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-pink-500/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                Start Trading 🚀 <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="bg-white text-indigo-900/70 border-2 border-indigo-50/30 px-8 py-4 rounded-full font-bold text-lg hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 transition-all duration-300">
                View Leaderboard 🏆
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-400">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-10 h-10 rounded-full border-4 border-white bg-gray-100 overflow-hidden`}>
                    <Image src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}`} alt="user" width={40} height={40} />
                  </div>
                ))}
              </div>
              <span className="font-medium text-gray-500">Join 20,000+ happy traders</span>
            </div>
          </div>

          <div className="flex-1 relative w-full max-w-lg lg:max-w-xl">
            {/* Playful blobs background */}
            <div className="absolute top-10 -left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-10 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
            <div className="relative">
              <Image
                src="/hero.png"
                alt="Ramal Market 3D Illustration"
                width={800}
                height={800}
                priority
                className="drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-out object-contain"
              />
            </div>
          </div>
        </div>

        {/* Categories / Trending */}
        <div className="bg-white py-24 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-yellow-400"></div>
          <div className="absolute bottom-20 right-10 w-6 h-6 rounded-full bg-pink-400"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-extrabold text-indigo-950 tracking-tight">Trending Markets 🔥</h2>
                <p className="text-lg text-indigo-900/60 mt-3">What is everyone talking about right now?</p>
              </div>
              <a href="#" className="hidden sm:flex items-center text-pink-600 font-bold hover:text-pink-700 transition-colors bg-pink-50 px-4 py-2 rounded-full">
                Explore All <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Market Card 1 */}
              <MarketCard
                title="Will Bitcoin hit $100k by 2025? 💰"
                category="Crypto"
                volume="$4.2m"
                chance={65}
                color="from-orange-400 to-amber-500"
                icon="₿"
              />
              {/* Market Card 2 */}
              <MarketCard
                title="GPT-5 Released before Q3 2025? 🤖"
                category="Tech"
                volume="$1.8m"
                chance={32}
                color="from-emerald-400 to-teal-500"
                icon="🦾"
              />
              {/* Market Card 3 */}
              <MarketCard
                title="Will SpaceX land on Mars in 2029? 🚀"
                category="Space"
                volume="$850k"
                chance={12}
                color="from-blue-400 to-indigo-500"
                icon="🪐"
              />
            </div>
            <div className="mt-12 text-center sm:hidden">
              <a href="#" className="inline-flex items-center text-pink-600 font-bold bg-pink-50 px-6 py-3 rounded-full">Explore All</a>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="py-24 bg-blue-50/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-extrabold text-indigo-950 tracking-tight">Why we are the best? 😎</h2>
              <p className="mt-4 text-xl text-indigo-900/60">Ramal markets made simple, fun, and fair.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <FeatureItem
                icon={<Zap className="w-10 h-10 text-yellow-500" />}
                title="Lightning Fast ⚡"
                description="Trades settle instantly. No waiting for block confirmations that take forever."
              />
              <FeatureItem
                icon={<TrendingUp className="w-10 h-10 text-green-500" />}
                title="Zero Gas Fees 💸"
                description="Keep 100% of your profits. Say goodbye to expensive transaction costs."
              />
              <FeatureItem
                icon={<Shield className="w-10 h-10 text-blue-500" />}
                title="Secure & Fair 🛡️"
                description="Audited smart contracts ensure your funds are always safe and transparent."
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">R</div>
            <p className="text-indigo-900/40 text-sm font-medium">© 2025 Ramal.in</p>
          </div>

          <div className="flex space-x-8">
            <a href="#" className="text-indigo-300 hover:text-pink-500 transition-colors">Twitter</a>
            <a href="#" className="text-indigo-300 hover:text-indigo-500 transition-colors">Discord</a>
            <a href="#" className="text-indigo-300 hover:text-indigo-950 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface MarketCardProps {
  title: string;
  category: string;
  volume: string;
  chance: number;
  color: string;
  icon: string;
}

function MarketCard({ title, category, volume, chance, color, icon }: MarketCardProps) {
  return (
    <Link href="/dashboard" className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer relative overflow-hidden block">
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity`}></div>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{category}</span>
        </div>
        <span className="text-gray-400 text-xs font-medium">{volume}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-6 leading-snug group-hover:text-primary transition-colors">{title}</h3>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full bg-gradient-to-r ${color}`} style={{ width: `${chance}%` }}></div>
        </div>
        <span className={`text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r ${color}`}>{chance}%</span>
        <span className="text-xs text-gray-400 font-medium">YES</span>
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-400">
        <span className="text-green-500 font-medium group-hover:translate-x-1 transition-transform">Buy Yes</span>
        <span className="text-red-400 font-medium group-hover:-translate-x-1 transition-transform">Buy No</span>
      </div>
    </Link>
  )
}

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureItem({ icon, title, description }: FeatureItemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-500 leading-relaxed max-w-xs">{description}</p>
    </div>
  )
}
