/* ============================================================
   BOOKS — the single source of truth for every book on the site.

   TO ADD A NEW BOOK: copy any object below, give it a unique id,
   fill in the fields, and add it to the array. It will
   automatically appear on its category page (and on the
   homepage "Favorites" row if you set favorite: true).

   category must be one of:
     "mindset-manifestation" | "money" | "love-relationships" | "personal-growth"

   coverImage is the path/URL to the book's real cover image
   (e.g. "/assets/book-covers/the-alchemist.jpg"). Any image
   size/aspect ratio works — it will be cropped to fit via
   object-fit: cover.
   ============================================================ */

const BOOKS = [
  {
    id: "as-a-man",
    title: "As a Man Thinketh",
    author: "James Allen",
    category: "mindset-manifestation",
    rating: 3,
    coverImage: "/assets/As a man thinketh.png",
    mindsetShift:
      "Your dominant thoughts are not just passing ideas, they are seeds that shape who you become. What you focus on grows. Lasting transformation begins with changing your mindset, not just changing your circumstances. After this read, I found myself being more aware of the thoughts that were running in my head and it made suvh a big difference.",
    whoShouldRead:
      "For anyone who wants to understand how their thoughts shape their identity, actions, and the life they create.",
    amazonUrl: "https://www.amazon.com/dp/1954839367?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "power-of-now",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "mindset-manifestation",
    rating: 3,
    coverImage: "/assets/Power of now.png",
    mindsetShift:
      " The present moment is where life actually happens. Stop postponing happiness until a future achievement, relationship, or milestone. The only moment you truly have influence over is the one you are experiencing now. I became more grounded and focused on the now and learned to keep my thoughts where my feet were. Absolute gamechanger!",
    whoShouldRead:
      "For anyone who feels trapped by overthinking, anxiety about the future, or regrets from the past and wants to learn how to find more peace in the present moment.",
    amazonUrl: "https://www.amazon.com/dp/1577314808?tag=awuraamareads-20",
    favorite: false
  },
   {id: "alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "mindset-manifestation",
    rating: 5,
    coverImage: "/assets/alchemist.png",
    mindsetShift:
      "Your dreams are worth pursuing. Your desires and dreams are not random; they can be clues pointing you toward the life you are meant to create.Trust the timing of your journey. Not every delay is a setback. Every experience can prepare you for where you are going. It's fiction and it's so very empowering, I almost cried even, at the end when the entire picture became clear and everything worked out.",
    whoShouldRead:
      "For anyone chasing a dream, searching for purpose, or needing a reminder to trust their journey even when the path isn’t clear.",
    amazonUrl: "https://www.amazon.com/dp/0062315005?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "power-of-your-subconscious",
    title: "The Power of Your Subconscious Mind",
    author: "Joseph Murphy",
    category: "mindset-manifestation",
    rating: 5,
    coverImage: "/assets/The power.png",
    mindsetShift:
      "Your mind is not just a place where thoughts happen; it is a powerful tool that influences your behaviours, decisions, and outcomes. Lasting transformation doesn't start with changing your circumstances. It starts with changing your mental patterns. When you expect positive outcomes and trust yourself, you naturally begin making choices aligned with those outcomes. I started visualising the outcomes I wanted more than I allowed myself to think of the outcomes I didn't want. And the results? Mindblowing!.",
    whoShouldRead:
      "For anyone who wants to understand the power of their beliefs, reprogram limiting thoughts, and create a stronger mindset for the life they want.",
    amazonUrl: "https://www.amazon.com/dp/160459201X?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "change-your-paradigm",
    title: "Change Your Paradigm, Change Your Life",
    author: "Bob Proctor",
    category: "mindset-manifestation",
    rating: 4,
    coverImage: "/assets/change-your-paradigm.png",
    mindsetShift:
      "Your results won't change significantly until your underlying beliefs and thought patterns change. This book helped me understand that sometimes, the problem isn't a lack of desire or effort but the paradigm I'm operating from. It had me asking myself, “What beliefs are running my life on autopilot, and are they aligned with the reality I want to create?” instead of wondering why I kept wanting different results while thinking and behaving in the same ways.",
    whoShouldRead:
      "For anyone who's tired of repeating the same patterns, struggling to move beyond their current circumstances, or wondering why their goals seem so far out of reach.",
    amazonUrl: "https://www.amazon.com/dp/1722505613?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "the-richest-man",
    title: "The Richest Man in Babylon",
    author: "George Samuel Clason",
    category: "money",
    rating: 5,
    coverImage: "/assets/richest.png",
    mindsetShift:
      "Pay yourself first. Saving is not what you do with money left over; it is the first decision you make with the money you earn. And allow your money to work for you because 'money is a willing worker'. This book had me feeling all bad about all the times I paid myself last or not at all. Now the very first thing I do with money is to pay myself first. Also, I gladly allow my money to work for me since I know it's this eager to work for me!",
    whoShouldRead:
      "For anyone who wants to understand the foundations of wealth, learn how to manage money wisely, and build financial freedom one habit at a time.",
    amazonUrl: "https://www.amazon.com/dp/B00DD3HOC8?tag=awuraamareads-20",
    favorite: true
  },
  {
    id: "the-millionaire-fastlane",
    title: "The Millionaire Fastlane",
    author: "MJ DeMarco",
    category: "money",
    rating: 5,
    coverImage: "/assets/the millionaire fastlane.png",
    mindsetShift: "There're three lanes when it comes to money making. The Sidewalk, the Slowlane and the Fastlane. The fastlane is guaranteed to make you wealthy and fast, if you do it right! This book helped me develop more of a producer's mindset and it gave me so much insight in building wealth and fast.",
    whoShouldRead:
      "For anyone who doesn't want to wait till they're gray and old to become wealthy",
    amazonUrl: "https://www.amazon.com/dp/0984358102?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "badass-at-making-money",
    title: "You Are a Badass at Making Money",
    author: "Jen Sincero",
    category: "money",
    rating: 5,
    coverImage: "/assets/You are a badass at making money.png",
    mindsetShift:
      "Your money mindset shapes your financial reality. The beliefs you hold about money influence the opportunities you pursue, the risks you take, and how much you allow yourself to receive. Before changing your bank account, examine the thoughts and stories you carry about wealth, success, and deservingness. A positive mindset is powerful, but it must be paired with consistent action. After this read, I made sure every money move I made had a positive belief backing it. Plus the author is super funny and I was obsessed with her work for months!",
    whoShouldRead:
      "For anyone ready to stop playing small, expand their beliefs about what’s possible, and become the version of themselves who confidently creates abundance. ",
    amazonUrl: "https://www.amazon.com/dp/B01MQSSGFT?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "cash-man",
    title: "From The Trash Man to The Cash Man",
    author: "Myron Golden",
    category: "money",
    rating: 5,
    coverImage: "/assets/cash man.png",
    mindsetShift:
      "Money is often a reflection of the value you create. Instead of only chasing money, focus on becoming more skilled and useful. The more valuable problems you can solve for others, the more opportunities you create for yourself. Changing your income often starts with changing your habits, beliefs, confidence, and approach to opportunities. I read this book because Myron Golden is one of my favorite speakers of all time and he spews absolute wisdom plus he's got great humor. This read had me more focused on asset building than I ever had!",
    whoShouldRead:
      "For anyone who believes they are capable of more but needs a reminder that their current circumstances do not define their future.",
    amazonUrl: "https://www.amazon.com/dp/B001X5YGEM?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "millionaires",
    title: "We Should All Be Millionaires",
    author: "Rachel Rodgers",
    category: "money",
    rating: 5,
    coverImage: "/assets/millionaires.png",
    mindsetShift:
      "Wealth is a tool, not something to feel guilty about. Wanting more money does not make you selfish. Wealth can create freedom, security, and the ability to make a bigger impact. You are allowed to want financial success, regardless of your background, upbringing, or what others expect from you. Playing small does not protect you, it limits the opportunities, income, and impact you can create. This read had me reaching out to random strangers and sharing my offers with them with such confidence. It also had me setting goals that scared the life out of me!",
    whoShouldRead:
      "For anyone ready to challenge limiting beliefs about money, build confidence, and believe that wealth is possible for them.",
    amazonUrl: "https://www.amazon.com/dp/1400221684?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "four-hour",
    title: "The 4-Hour Workweek",
    author: "Tim Ferriss",
    category: "money",
    rating: 5,
    coverImage: "/assets/The 4-hr.png",
    mindsetShift:
      "Being busy does not mean being productive. Success is not measured by how much time you spend working, but by the results you create. Just because something is traditional does not mean it is the best way to live. Challenge assumptions about work, money, and what a successful life should look like. Build a life where you have control over your time instead of constantly trading it away. This read absolutely had me falling in love with the idea of working in my pyjamas in the Carribean on a random wednesday morning for only thirty minutes and going back to relaxing.",
    whoShouldRead:
      "For anyone who wants to rethink the way they work, create more freedom with their time, and build a life designed around what truly matters.",
    amazonUrl: "https://www.amazon.com/dp/B002WE46UW?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "think-and-grow",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "money",
    rating: 4,
    coverImage: "/assets/think.png",
    mindsetShift:
      "Success begins with a clear desire. A vague wish is not enough. You need a clear vision of what you want and a strong reason why you want it. Believe before you see results. Faith in your vision gives you the courage to keep moving before there is proof that it will work.",
    whoShouldRead:
      "For anyone who has a big dream and wants to develop the mindset, discipline, and persistence needed to turn that vision into reality.",
    amazonUrl: "https://www.amazon.com/dp/1585424331?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "money",
    rating: 3,
    coverImage: "/assets/psychology.png",
    mindsetShift:
      "Compounding rewards patience. Wealth is often built slowly through consistent choices over a long period of time, not through chasing quick wins. Small actions repeated over time can create extraordinary results. You often see other people's results but not the risks, sacrifices, luck, or circumstances behind them.Focus on building a path that works for you. This book had randomly placed quotes that were so deep it left me reflecting",
    whoShouldRead:
      "For anyone who wants to understand the behaviours behind money, build better financial habits, and create a healthier relationship with wealth.",
    amazonUrl: "https://www.amazon.com/dp/0857197681?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "buy-yourself",
    title: "Buy Yourself the Damn Flowers",
    author: "Tam Kaur",
    category: "love-relationships",
    rating: 5,
    coverImage: "/assets/buy yourself.png",
    mindsetShift:
      "You can become the person who takes care of you. You don't have to wait for someone else to give you the love, validation, or support you need. You can learn to provide that for yourself. After this read, I learned to talk to myself like someone I love and even get myself monthly gifts. It transformed my whole relationship with myself. You should hear my self talk now, it sounds like a convo between a newlywed couple.",
    whoShouldRead:
      "For anyone ready to stop waiting for someone else to choose them and start choosing themselves",
    amazonUrl: "https://www.amazon.com/dp/B0CVH2DS9M?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "becoming",
    title: "Becoming The One",
    author: "Sheleana Aiyana",
    category: "love-relationships",
    rating: 4,
    coverImage: "/assets/becoming.png",
    mindsetShift:
      "A major shift is moving from seeing a relationship as something that fills a gap to seeing it as something that adds to an already fulfilling life. You need to move from the place of “I’ll finally feel secure when someone chooses me” to “I choose myself first, and the right person gets to experience that wholeness with me.” I stopped approaching relationships from a place of “Do they like me?” and it became more like “Do I like who I become around them?” “Do their values match mine?” “Does this relationship support the life I want?”",
    whoShouldRead:
      "For anyone who wants to heal their relationship patterns, strengthen their self-worth, and learn how to choose love from a place of confidence rather than insecurity.",
    amazonUrl: "https://www.amazon.com/dp/B09C7QQ1X2?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "queen",
    title: "The Queen's Code",
    author: "Alison Armstrong",
    category: "love-relationships",
    rating: 5,
    coverImage: "/assets/queen's.png",
    mindsetShift:
      "Men are not “misbehaving women”, they simply are a completely different sex so understanding that they respond differently is important for a healthy relationship. This book also teaches how to communicate effectively even though we're of different sexes. The author tells a story while weaving the lessons in there, had me wondering what effect the next lesson was going to have in the main character's life everytime I had to put the book down!",
    whoShouldRead:
      "For lady who wants to build stronger communication skills, embrace their feminine energy, and learn how to create more loving and respectful connections.",
    amazonUrl: "https://www.amazon.com/dp/B00G8V7RC4?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "finding-your-people",
    title: "Finding Your People",
    author: "Alexandra Hourigan and Sally McManus",
    category: "love-relationships",
    rating: 4,
    coverImage: "/assets/Finding your people.png",
    mindsetShift:
      "Deep friendships rarely happen by accident. They require effort, consistency, and a willingness to reach out. The goal is not having the biggest circle. It is having relationships where you feel supported, understood, and valued. Meaningful friendships are not always based on having identical personalities or experiences, but on shared values and mutual care.",
    whoShouldRead:
      "For anyone who wants to build deeper friendships, create a stronger sense of belonging, and learn how to cultivate meaningful relationships.",
    amazonUrl: "https://www.amazon.com/dp/1761470426?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "why-men-love",
    title: "Why Men Love Bitches",
    author: "Sherry Argov",
    category: "love-relationships",
    rating: 5,
    coverImage: "/assets/why men.png",
    mindsetShift:
      "Many people shrink themselves in relationships to avoid losing someone. The book encourages keeping your personality, values, and independence. The book emphasizes maintaining your friendships, passions, goals, and independence. This book finally helped me grasp the concept that a relationship should add to my life, not become my entire life. It helped heal my anxious attachment in the process and now I've got a secure attachment style!",
    whoShouldRead:
      "For anyone who tends to overgive, lose themselves in relationships and seek constant reassurance",
    amazonUrl: "https://www.amazon.com/dp/1580627560?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "personal-growth",
    rating: 4,
    coverImage: "/assets/Atomic habits.png",
    mindsetShift:
      "You don't fail at new habits because you're lazy or indisciplined. You fail when the 4 laws of behaviour change mentioned in the book are not applied to the new habit you're trying to form. This shift had me asking myself; 'How can I apply these 4 laws to make my new habit that stick' instead of; 'Am I lazy or indisciplined?'",
    whoShouldRead:
      "For anyone tired of restarting the same goal every January and ready to build something that actually sticks.",
    amazonUrl: "https://www.amazon.com/dp/0735211299?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "anyone-can-play",
    title: "Anyone Can Play Music",
    author: "Josh Turknett",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/Anyone can play music.png",
    mindsetShift:
      "You might think 'Oh but I'm not interested in learning to play music.' The lessons in here can be applied when learning any skill! I learned the trick to actually learn a new skill - stacking mastery on top of mastery. Small repetitive actions are the building blocks of mastery. The more reps you put in, the more your subconscious learns and eventually you wouldn't need to heavily depend on your conscious mind because you've hit mastery and the skill is now automatic!",
    whoShouldRead:
      "For the anyone who is building new skills and finding it quite difficult",
    amazonUrl: "https://www.amazon.com/dp/B0D8LXLBPS?tag=awuraamareads-20",
    favorite: true
  },
  {
    id: "girl",
    title: "Girl, Wash Your Face",
    author: "Rachel Hollis",
    category: "personal-growth",
    rating: 4,
    coverImage: "/assets/girl.png",
    mindsetShift:
      "Nobody is coming to save you. It's up to you to get you where you wanna be. Get off autopilot and take charge! This was Rachel Hollis' life story and it was super inspiring!",
    whoShouldRead:
      "For any lady who's waiting for permission to finally start living",
    amazonUrl: "https://www.amazon.com/dp/B077GZBL1Y?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "psycho-cybernetics",
    title: "Psycho-Cybernetics",
    author: "Maxwell Maltz",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/psycho.png",
    mindsetShift:
      "Just as flowers were designed to bloom and they do, humans were designed by God to succeed and He put in each of us all we need to succeed. It's up to you to activate your Automatic Success Mechanism to have it work for you and you can't not succeed! This book was a great fuel for chasing my goals.",
    whoShouldRead:
      "For anyone navigating self-doubt, identity struggles, or learning to see themselves in a new light",
    amazonUrl: "https://www.amazon.com/dp/0399176136?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "the-four-agreements",
    title: "The Four Agreements",
    author: "Don Miguel Ruiz",
    category: "personal-growth",
    rating: 3,
    coverImage: "/assets/The four agreements.png",
    mindsetShift: "Not everything is about you. People's behaviour is often a reflection of their own world; their fears, beliefs, and experiences. Not a measure of your value. This really helped me stop taking things so personally.",
    whoShouldRead:
      "For anyone who wants to stop living for others' approval, break free from limiting beliefs, and create more peace in their everyday life.",
    amazonUrl: "https://www.amazon.com/dp/1878424319?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "you-are-a-badass",
    title: "You Are a Badass",
    author: "Jen Sincero",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/You are a badass.png",
    mindsetShift:
      "You are more powerful than you realise. You are literally created in the image of the Almighty God, there's nothing you cannot achieve! Stop underestimating yourself. Your potential is often limited more by your beliefs than by your circumstances, so change your beliefs. Select empowering ones, and watch your whole life change! This book had me questioning all the limiting beliefs I had and I found myself building better beliefs that served me.",
    whoShouldRead:
      "For anyone ready to break out of self-doubt, reconnect with their confidence, and step into the version of themselves they’ve always wanted to become.",
    amazonUrl: "https://www.amazon.com/dp/0762447699?tag=awuraamareads-20",
    favorite: true
  },
   {
    id: "you-2",
    title: "You Squared",
    author: "Price Pritchett",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/you2.png",
    mindsetShift:
      "Growth isn't always a slow climb. Sometimes a new perspective or decision can create a quantum leap in your results. This often requires stepping into uncertainty and trusting yourself and the invisible forces at play in your life (God) before you have all the answers. Taking bold action helps you discover what's possible. Many achievements seem impossible only because you haven't yet experienced them. I suddenly wasn't so scared to take the plunge anymore because I now had more faith in the unknown.",
    whoShouldRead:
      "For anyone who feels like they’re capable of more but needs a mindset shift to break through their current limitations and think bigger.",
    amazonUrl: "https://www.amazon.com/dp/0944002048?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "the-midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "personal-growth",
    rating: 4,
    coverImage: "/assets/The midnight library.png",
    mindsetShift:
      "The life you have is more valuable than you realise. It’s easy to romanticise the lives we didn’t get to choose and feel like we missed out while overlooking the beauty and possibilities in the one we’re currently living. Happiness isn't always found in major achievements; it’s often hidden in ordinary moments, relationships, and experiences. It's fiction but it's so life-changing it might as well be in the self-help category. ",
    whoShouldRead:
      "For anyone who has ever wondered “what if I chose differently?” and needs a reminder that the life they have now is still full of possibility.",
    amazonUrl: "https://www.amazon.com/dp/0525559493?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "eat-that-frog",
    title: "Eat That Frog",
    author: "Brian Tracy",
    category: "personal-growth",
    rating: 4,
    coverImage: "/assets/eat-that-frog.png",
    mindsetShift:
      "The tasks that you're likely to procrastinate are the ones that you find most tedious yet are also the ones that can move the needle in your favor the most. Tackle it first and the fulfillment that comes with it will fuel you to tacle your other smaller tasks! Short read and very insghtful.",
    whoShouldRead:
      "For the anyone who has the awful habit of procrastinating.",
    amazonUrl: "https://www.amazon.com/dp/B0DLFKPJHP?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "who-moved-my-cheese",
    title: "Who Moved My Cheese?",
    author: "Spencer Johnson",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/who moved my cheese.png",
    mindsetShift:
      "Change is inevitable and being able to adapt to change is very important. This lesson was thought through a very interesting story! Short read but very powerful.",
    whoShouldRead:
      "For the anyone who struggles to adapt to change",
    amazonUrl: "https://www.amazon.com/dp/0399144463?tag=awuraamareads-20",
    favorite: false
  },
   {
    id: "start-with-yourself",
    title: "Start With Yourself",
    author: "Emma Grede",
    category: "personal-growth",
    rating: 5,
    coverImage: "/assets/start-with-yourself.png",
    mindsetShift:
      "Title says it all! Before anything in your life begins to work, you need to start within. Do the inner work and everything else will start to fall into place much easily. Read this book because Emma Grede is one of my favorite women enterpreneurs and I learned so much.",
    whoShouldRead:
      "For the ambitious woman",
    amazonUrl: "https://www.amazon.com/dp/1668085488?tag=awuraamareads-20",
    favorite: false
  },
  {
    id: "an-enemy-called-average",
    title: "An Enemy Called Average",
    author: "John Mason",
    category: "personal-growth",
    rating: 3,
    coverImage: "/assets/an-enemy-called.png",
    mindsetShift:
      "You don't have to settle for an ordinary life just because an ordinary life is what everyone around you is living. This book challenged me to question the habits, mindsets, and excuses that keep people stuck in mediocrity. It had me asking myself, “Am I making choices that align with the life I say I want, or am I simply doing what feels comfortable?” instead of settling for less than I'm capable of.",
    whoShouldRead:
      "For anyone who knows they're capable of more but keeps playing it safe, making excuses, or settling for less than they truly want.",
    amazonUrl: "https://www.amazon.com/dp/1890900877?tag=awuraamareads-20",
    favorite: false
  }
];

const CATEGORY_META = {
  "mindset-manifestation": {
    label: "Mindset & Manifestation",
    intro: "The books that taught me my thoughts were never neutral. They were building something, the whole time."
  },
  "money": {
    label: "Money",
    intro: "The books that moved my relationship with money from anxious to intentional."
  },
  "love-relationships": {
    label: "Love & Relationships",
    intro: "The books that helped me understand why I love the way I love, and how to do it with more ease."
  },
  "personal-growth": {
    label: " Personal Growth ",
    intro: "The books that quietly rebuilt the way I see myself, one honest chapter at a time."
  }
};

if (typeof window !== "undefined") {
  window.BOOKS = BOOKS;
  window.CATEGORY_META = CATEGORY_META;
}
