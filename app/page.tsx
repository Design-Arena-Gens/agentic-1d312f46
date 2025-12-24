'use client';

import { useState } from 'react';
import { Sparkles, Copy, RefreshCw, BookOpen, TrendingUp, DollarSign } from 'lucide-react';

type StoryTemplate = {
  title: string;
  hook: string;
  body: string[];
  cta: string;
  visuals: string[];
  duration: string;
};

const storyTemplates: Record<string, StoryTemplate[]> = {
  'rags-to-riches': [
    {
      title: "The Pizza That Cost $800 Million",
      hook: "In 2010, a programmer paid 10,000 Bitcoin for two pizzas. Today, that's worth over $800 million.",
      body: [
        "Laszlo Hanyecz was hungry. He had thousands of Bitcoin but nowhere to spend them.",
        "He posted on a forum: 'I'll pay 10,000 Bitcoin for two pizzas.' Someone took the deal.",
        "At the time, those Bitcoin were worth $41. Today? Nearly a billion dollars.",
        "This taught the crypto world a powerful lesson: what seems worthless today might change your life tomorrow.",
        "But here's the twist - Laszlo doesn't regret it. He helped prove Bitcoin had real value."
      ],
      cta: "The lesson? Sometimes you have to spend to build value. Follow for more crypto stories.",
      visuals: [
        "Pizza boxes with Bitcoin logo overlays",
        "2010 forum screenshot aesthetics",
        "Bitcoin price chart animation",
        "Calculator showing $41 to $800M",
        "Portrait-style image of pizza"
      ],
      duration: "45-60 seconds"
    },
    {
      title: "The Teenager Who Became a Millionaire at 18",
      hook: "At 12 years old, Erik Finman invested $1,000 in Bitcoin. By 18, he was a millionaire.",
      body: [
        "Erik's grandmother gave him $1,000. Most kids would buy video games.",
        "Erik bought Bitcoin at $12 per coin. His friends laughed. His teachers doubted him.",
        "He made a bet with his parents: if he became a millionaire by 18, he didn't have to go to college.",
        "Bitcoin exploded. At 18, his investment was worth over $1 million.",
        "Today, Erik runs his own tech companies and inspires young investors worldwide."
      ],
      cta: "Start early, think different. Drop a follow for more crypto wisdom.",
      visuals: [
        "Teenage entrepreneur aesthetic",
        "Bitcoin price rising graph",
        "$1,000 to $1M transformation",
        "Calendar aging from 2011 to 2017",
        "Success celebration imagery"
      ],
      duration: "45-60 seconds"
    }
  ],
  'cautionary-tale': [
    {
      title: "The Man Who Lost $220 Million in a Landfill",
      hook: "James Howells threw away a hard drive containing 7,500 Bitcoin. It's buried in a landfill worth $220 million.",
      body: [
        "In 2013, James was cleaning his office. He had two identical hard drives.",
        "One was empty. One held 7,500 Bitcoin he mined years earlier.",
        "He threw away the wrong one. By the time he realized, it was in a landfill.",
        "Today, he's spent years trying to get permission to dig through 110,000 tons of trash.",
        "The local council keeps saying no. The Bitcoin sits there, worth over $200 million."
      ],
      cta: "Secure your crypto properly. Follow for tips to protect your investments.",
      visuals: [
        "Hard drive in trash imagery",
        "Landfill aerial view",
        "Bitcoin counter showing value",
        "James looking at landfill (stock photos)",
        "Security vault vs trash can contrast"
      ],
      duration: "45-60 seconds"
    },
    {
      title: "The Crypto King Who Lost It All",
      hook: "He turned $880 into $48 million in one year. Then lost everything in weeks.",
      body: [
        "In 2020, a trader known as 'GCR' turned $880 into $48 million trading crypto.",
        "He was fearless. He leveraged everything. He became a legend.",
        "Then came the 2021 crash. His positions liquidated one by one.",
        "In three weeks, $48 million became nothing. Every dollar gone.",
        "But here's the real story: he learned, rebuilt, and came back smarter about risk."
      ],
      cta: "Risk management matters more than gains. Follow for smart crypto strategies.",
      visuals: [
        "Rising graph to peak",
        "Dramatic red crash animation",
        "Liquidation alerts aesthetic",
        "$48M counter going to $0",
        "Phoenix rising imagery"
      ],
      duration: "45-60 seconds"
    }
  ],
  'lesson-learned': [
    {
      title: "Why Bitcoin Dies Every Year (But Never Does)",
      hook: "Bitcoin has been declared 'dead' 474 times by major media. Yet it's up 9,000,000% since 2010.",
      body: [
        "2011: 'Bitcoin is dead.' It crashed from $32 to $2.",
        "2013: 'Bitcoin is dead.' Silk Road shut down, price crashed 80%.",
        "2017: 'Bitcoin is dead.' Dropped from $20k to $3k.",
        "2022: 'Bitcoin is dead.' FTX collapsed, crypto winter hit.",
        "Every time, experts wrote obituaries. Every time, Bitcoin came back stronger."
      ],
      cta: "Don't listen to noise. Study cycles. Follow for real crypto education.",
      visuals: [
        "Newspaper headlines 'Bitcoin is Dead'",
        "Bitcoin rising from ashes",
        "Price chart with crash points marked",
        "Counter of 474 death declarations",
        "Phoenix or resurrection theme"
      ],
      duration: "45-60 seconds"
    },
    {
      title: "The Boring Strategy That Beats 95% of Traders",
      hook: "While traders chase 100x coins, one strategy quietly outperforms: DCA and wait.",
      body: [
        "Dollar Cost Averaging. Buy the same amount every week, no matter the price.",
        "It sounds boring. No lambos, no moon shots, no excitement.",
        "But here's what happened: someone who bought $10 of Bitcoin every week since 2015...",
        "Spent $4,160 total. Today it's worth over $850,000.",
        "No genius trades. No perfect timing. Just consistency and patience."
      ],
      cta: "Boring beats brilliant in crypto. Follow for strategies that actually work.",
      visuals: [
        "Simple calendar with weekly marks",
        "$10 bills stacking up",
        "Steady upward growth graph",
        "$4k to $850k transformation",
        "Turtle vs hare race metaphor"
      ],
      duration: "45-60 seconds"
    }
  ],
  'mystery-revelation': [
    {
      title: "Who Is Satoshi Nakamoto?",
      hook: "The creator of Bitcoin vanished in 2011, leaving behind $60 billion. The mystery remains unsolved.",
      body: [
        "Satoshi Nakamoto created Bitcoin in 2009. Nobody knows who they are.",
        "They mined 1 million Bitcoin in the early days. Never spent a single one.",
        "In 2011, Satoshi sent one last email: 'I've moved on to other things.'",
        "Their Bitcoin is worth over $60 billion today. It's never moved.",
        "Theories range from a lone genius to a government agency. The truth? We may never know."
      ],
      cta: "The greatest mystery in finance. Follow for more crypto deep dives.",
      visuals: [
        "Silhouette figure",
        "Bitcoin genesis block code",
        "Email text aesthetics",
        "Unmoved Bitcoin wallet visualization",
        "Question mark with Bitcoin logo"
      ],
      duration: "45-60 seconds"
    },
    {
      title: "The Crypto That Paid People to Learn",
      hook: "A blockchain project gave away $50 million to students. Some made $1,000 just watching videos.",
      body: [
        "In 2019, Coinbase launched 'Earn.' Watch videos about crypto, get paid in crypto.",
        "People were skeptical. Free money for learning? It sounded like a scam.",
        "But it was real. Watch a 5-minute video, earn $10 in that cryptocurrency.",
        "Students made thousands. Many held those earnings. Some turned $200 into $10,000.",
        "The lesson? Sometimes the best investment is education that pays you."
      ],
      cta: "Knowledge is profit in crypto. Follow for ways to learn and earn.",
      visuals: [
        "Video player interface",
        "Crypto tokens raining down",
        "Student learning aesthetic",
        "$10 to $10,000 growth chart",
        "Light bulb + dollar sign combo"
      ],
      duration: "45-60 seconds"
    }
  ],
  'underdog-victory': [
    {
      title: "The Crypto That Started as a Joke",
      hook: "Created as a meme in 2 hours, Dogecoin is now worth $20 billion. Even Elon Musk tweets about it.",
      body: [
        "2013: Billy Markus spent 2 hours creating Dogecoin as a joke about crypto.",
        "He based it on a meme of a Shiba Inu dog. It was meant to mock Bitcoin.",
        "Nobody expected it to survive a month. But the community loved it.",
        "They raised $50,000 to send Jamaica's bobsled team to the Olympics.",
        "Today, Dogecoin has a $20 billion market cap. The joke became legendary."
      ],
      cta: "Community beats tech sometimes. Follow for more underdog crypto stories.",
      visuals: [
        "Doge meme aesthetic",
        "2 hour timer countdown",
        "Jamaica bobsled team",
        "Market cap growing animation",
        "Elon Musk tweet screenshot style"
      ],
      duration: "45-60 seconds"
    },
    {
      title: "When a Small Country Beat the Big Banks",
      hook: "El Salvador made Bitcoin legal tender. Banks said it would fail. Here's what actually happened.",
      body: [
        "2021: President Bukele announced Bitcoin would be official currency.",
        "The World Bank warned them. The IMF said it was dangerous. Media predicted disaster.",
        "El Salvador didn't care. They built Bitcoin ATMs everywhere.",
        "Tourists came. Investment poured in. The economy grew.",
        "Big banks were wrong. A small country showed the world it could work."
      ],
      cta: "Innovation comes from unexpected places. Follow for global crypto updates.",
      visuals: [
        "El Salvador flag + Bitcoin",
        "Bitcoin ATM in streets",
        "World Bank/IMF criticism headlines",
        "Tourism and growth statistics",
        "David vs Goliath imagery"
      ],
      duration: "45-60 seconds"
    }
  ]
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('rags-to-riches');
  const [currentStory, setCurrentStory] = useState<StoryTemplate>(storyTemplates['rags-to-riches'][0]);
  const [copiedSection, setCopiedSection] = useState<string>('');

  const handleGenerateStory = () => {
    const stories = storyTemplates[selectedCategory];
    const randomStory = stories[Math.floor(Math.random() * stories.length)];
    setCurrentStory(randomStory);
    setCopiedSection('');
  };

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  const getFullScript = () => {
    return `${currentStory.title}\n\n[HOOK - First 3 seconds]\n${currentStory.hook}\n\n[STORY BODY]\n${currentStory.body.join('\n\n')}\n\n[CALL TO ACTION]\n${currentStory.cta}\n\n[VISUAL SUGGESTIONS]\n${currentStory.visuals.map((v, i) => `${i + 1}. ${v}`).join('\n')}\n\n[DURATION]\n${currentStory.duration}`;
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Crypto Story Generator
            </h1>
          </div>
          <p className="text-xl text-gray-300">
            Generate engaging storytelling scripts for faceless YouTube crypto content
          </p>
        </div>

        {/* Guide Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 mb-8 shadow-2xl">
          <div className="flex items-start gap-4">
            <BookOpen className="w-8 h-8 text-white flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Complete Guide to Faceless Crypto YouTube
              </h2>
              <div className="space-y-3 text-white">
                <div>
                  <h3 className="font-semibold text-lg">1. Content Strategy</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                    <li>Post 3-5 short videos per week (consistency is key)</li>
                    <li>Mix story types: inspiration, caution, lessons, mysteries</li>
                    <li>Focus on 30-60 second formats (YouTube Shorts, TikTok, Instagram Reels)</li>
                    <li>Hook viewers in the first 3 seconds or they'll scroll</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">2. Production Tools</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                    <li><strong>Voiceover:</strong> ElevenLabs, Murf.ai, or Play.ht for AI voices</li>
                    <li><strong>Visuals:</strong> Canva, Leonardo.ai, Midjourney for images</li>
                    <li><strong>Video Editing:</strong> CapCut, Descript, or Opus Clip</li>
                    <li><strong>Stock Footage:</strong> Pexels, Pixabay, Unsplash (all free)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">3. Visual Style Tips</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                    <li>Use bold text overlays with key phrases</li>
                    <li>Add subtle animations (zooms, pans) to keep viewers engaged</li>
                    <li>Use dark, cinematic color grading for crypto content</li>
                    <li>Show charts, numbers, and data visually</li>
                    <li>Include subtle background music (YouTube Audio Library)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">4. Growth Tactics</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                    <li>End every video with a clear CTA (call to action)</li>
                    <li>Use trending audio when possible</li>
                    <li>Reply to comments to boost engagement</li>
                    <li>Cross-post to all platforms: YouTube Shorts, TikTok, Instagram, X</li>
                    <li>Study top performing crypto content creators</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">5. Monetization Paths</h3>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                    <li>YouTube Partner Program (Shorts revenue)</li>
                    <li>Affiliate links for crypto exchanges (Coinbase, Binance)</li>
                    <li>Sponsored content from crypto projects</li>
                    <li>Direct your own crypto education products/courses</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Selection */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-8 shadow-2xl">
          <h3 className="text-xl font-semibold text-white mb-4">Choose Story Type</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {Object.keys(storyTemplates).map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentStory(storyTemplates[category][0]);
                }}
                className={`p-4 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg scale-105'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleGenerateStory}
            className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full shadow-2xl transform hover:scale-105 transition-all flex items-center gap-3 text-lg"
          >
            <RefreshCw className="w-6 h-6" />
            Generate New Story
          </button>
        </div>

        {/* Story Display */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 shadow-2xl space-y-6">
          {/* Title */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-3xl font-bold text-yellow-400">{currentStory.title}</h2>
              <button
                onClick={() => copyToClipboard(currentStory.title, 'title')}
                className="p-2 hover:bg-white/20 rounded-lg transition-all"
              >
                <Copy className={`w-5 h-5 ${copiedSection === 'title' ? 'text-green-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* Hook */}
          <div className="bg-red-500/20 border-l-4 border-red-500 p-4 rounded">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-red-300 mb-2">HOOK (First 3 Seconds)</h3>
                <p className="text-white text-lg">{currentStory.hook}</p>
              </div>
              <button
                onClick={() => copyToClipboard(currentStory.hook, 'hook')}
                className="p-2 hover:bg-white/20 rounded-lg transition-all flex-shrink-0"
              >
                <Copy className={`w-5 h-5 ${copiedSection === 'hook' ? 'text-green-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* Story Body */}
          <div className="bg-blue-500/20 border-l-4 border-blue-500 p-4 rounded">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-blue-300 mb-3">STORY BODY</h3>
                <div className="space-y-3">
                  {currentStory.body.map((paragraph, idx) => (
                    <p key={idx} className="text-white text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(currentStory.body.join('\n\n'), 'body')}
                className="p-2 hover:bg-white/20 rounded-lg transition-all flex-shrink-0"
              >
                <Copy className={`w-5 h-5 ${copiedSection === 'body' ? 'text-green-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-green-500/20 border-l-4 border-green-500 p-4 rounded">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-green-300 mb-2">CALL TO ACTION</h3>
                <p className="text-white text-lg">{currentStory.cta}</p>
              </div>
              <button
                onClick={() => copyToClipboard(currentStory.cta, 'cta')}
                className="p-2 hover:bg-white/20 rounded-lg transition-all flex-shrink-0"
              >
                <Copy className={`w-5 h-5 ${copiedSection === 'cta' ? 'text-green-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* Visual Suggestions */}
          <div className="bg-purple-500/20 border-l-4 border-purple-500 p-4 rounded">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-purple-300 mb-3">VISUAL SUGGESTIONS</h3>
                <ul className="space-y-2">
                  {currentStory.visuals.map((visual, idx) => (
                    <li key={idx} className="text-white text-base flex items-start gap-2">
                      <span className="text-purple-400 font-bold">{idx + 1}.</span>
                      <span>{visual}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => copyToClipboard(currentStory.visuals.join('\n'), 'visuals')}
                className="p-2 hover:bg-white/20 rounded-lg transition-all flex-shrink-0"
              >
                <Copy className={`w-5 h-5 ${copiedSection === 'visuals' ? 'text-green-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* Duration */}
          <div className="bg-yellow-500/20 border-l-4 border-yellow-500 p-4 rounded">
            <h3 className="text-lg font-semibold text-yellow-300 mb-1">TARGET DURATION</h3>
            <p className="text-white text-base">{currentStory.duration}</p>
          </div>

          {/* Copy Full Script */}
          <div className="pt-4">
            <button
              onClick={() => copyToClipboard(getFullScript(), 'full')}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <Copy className="w-6 h-6" />
              {copiedSection === 'full' ? 'Copied Full Script!' : 'Copy Complete Script'}
            </button>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-xl shadow-lg">
            <TrendingUp className="w-10 h-10 text-white mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Hook = Everything</h3>
            <p className="text-white/90 text-sm">
              You have 3 seconds to grab attention. Start with a shocking fact, number, or question.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-xl shadow-lg">
            <DollarSign className="w-10 h-10 text-white mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Show Numbers</h3>
            <p className="text-white/90 text-sm">
              Big numbers and percentages grab attention. Visualize them with text overlays and animations.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-teal-600 p-6 rounded-xl shadow-lg">
            <Sparkles className="w-10 h-10 text-white mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">End Strong</h3>
            <p className="text-white/90 text-sm">
              Always include a CTA. Ask for follows, likes, or comments. Make it specific and actionable.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>Generate unlimited crypto story scripts for your faceless YouTube channel</p>
          <p className="mt-2">Click "Generate New Story" for fresh content ideas</p>
        </div>
      </div>
    </main>
  );
}
