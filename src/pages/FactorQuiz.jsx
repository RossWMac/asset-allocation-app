import { useState, useEffect, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';

// Helper to shuffle an array
const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

const QUIZ_QUESTIONS = [
    // Shopping & Consumer Habits
    {
        question: "When shopping for a new phone, you usually...", answers: [
            { text: "Wait for last year's model to go on massive clearance.", factor: 'value' },
            { text: "Buy whatever is trending on TikTok right now.", factor: 'momentum' },
            { text: "Buy the most durable, reliable brand with the best warranty.", factor: 'quality' },
            { text: "Back a brand new phone concept from a startup on Kickstarter.", factor: 'size' }
        ]
    },
    {
        question: "How do you pick a restaurant in a new city?", answers: [
            { text: "Look for the hole-in-the-wall with cheap, massive portions.", factor: 'value' },
            { text: "Go to the place with the longest line and the most Instagram tags.", factor: 'momentum' },
            { text: "Check Michelin guides and look for consistent 5-star reviews over years.", factor: 'quality' },
            { text: "Find a brand new pop-up kitchen that barely anyone knows about yet.", factor: 'size' }
        ]
    },
    {
        question: "When buying clothes, your philosophy is:", answers: [
            { text: "Thrift stores. Why pay full price when I can find hidden gems?", factor: 'value' },
            { text: "Fast fashion. I need to wear what's in season right now.", factor: 'momentum' },
            { text: "Buy it for life. I pay a premium for clothes that will last 10+ years.", factor: 'quality' },
            { text: "Indie designers. I like wearing brands before they get famous.", factor: 'size' }
        ]
    },
    {
        question: "How do you handle your streaming subscriptions?", answers: [
            { text: "Share passwords and only subscribe when there's a free trial.", factor: 'value' },
            { text: "Subscribe to whatever service has the #1 show everyone is talking about.", factor: 'momentum' },
            { text: "I stick with one premium service that consistently drops high-tier content.", factor: 'quality' },
            { text: "I watch niche, indie-focused streaming platforms with avant-garde films.", factor: 'size' }
        ]
    },
    {
        question: "Your approach to buying a car is:", answers: [
            { text: "Buy a heavily depreciated used car that still runs fine.", factor: 'value' },
            { text: "Lease the newest model that everyone wants.", factor: 'momentum' },
            { text: "Buy a notoriously indestructible brand (like a Toyota) and drive it forever.", factor: 'quality' },
            { text: "Buy from a small, completely new EV startup.", factor: 'size' }
        ]
    },
    {
        question: "When grocery shopping, you tend to:", answers: [
            { text: "Strictly buy whatever is discounted in the weekly flyer.", factor: 'value' },
            { text: "Buy the trendy superfoods (like açaí or oat milk) everyone is buying.", factor: 'momentum' },
            { text: "Buy high-grade organic brands known for strict quality control.", factor: 'quality' },
            { text: "Buy bizarre new snacks from experimental local companies.", factor: 'size' }
        ]
    },
    {
        question: "If you were collecting items (like sneakers or cards), you would:", answers: [
            { text: "Buy heavily damaged or unloved items for cheap and restore them.", factor: 'value' },
            { text: "Buy the cards/shoes that are currently skyrocketing in price.", factor: 'momentum' },
            { text: "Only buy pristine condition, officially graded hallmark items.", factor: 'quality' },
            { text: "Buy cards of rookie players who might be super stars in 5 years.", factor: 'size' }
        ]
    },
    {
        question: "When outfitting your living room:", answers: [
            { text: "Furnish it entirely with cheap finds from garage sales.", factor: 'value' },
            { text: "Copy the exact aesthetic of a viral Pinterest board.", factor: 'momentum' },
            { text: "Buy solid oak furniture that won't break for a century.", factor: 'quality' },
            { text: "Commission a piece from a completely unknown, experimental artist.", factor: 'size' }
        ]
    },
    {
        question: "When buying coffee:", answers: [
            { text: "Brew instant coffee at home for 10 cents a cup.", factor: 'value' },
            { text: "Get the seasonal frappuccino everyone is posting about.", factor: 'momentum' },
            { text: "Go to a renowned roaster with consistent, perfectly sourced beans.", factor: 'quality' },
            { text: "Try a brand new, experimental local cafe that just opened yesterday.", factor: 'size' }
        ]
    },
    {
        question: "When choosing a hotel for vacation:", answers: [
            { text: "Filter by lowest price, I just need a bed.", factor: 'value' },
            { text: "Book the resort that has gone viral on social media recently.", factor: 'momentum' },
            { text: "Book a well-established luxury chain known for flawless service.", factor: 'quality' },
            { text: "Stay in a weird, brand-new tiny home or treehouse.", factor: 'size' }
        ]
    },

    // Entertainment, Gaming, and Sports
    {
        question: "How do you prefer to play video games?", answers: [
            { text: "Finding an underrated, cheap strategy that no one else uses.", factor: 'value' },
            { text: "Picking the meta character that everyone else is winning with.", factor: 'momentum' },
            { text: "Playing standard, flawless defense. Let the opponent make mistakes.", factor: 'quality' },
            { text: "High aggression, fast-paced 'glass cannon' builds.", factor: 'size' }
        ]
    },
    {
        question: "When building a fantasy sports team:", answers: [
            { text: "Draft older, completely forgotten players dropping in the drafts.", factor: 'value' },
            { text: "Draft players on hot streaks who scored tons of points last week.", factor: 'momentum' },
            { text: "Draft historically consistent veterans who never get injured.", factor: 'quality' },
            { text: "Draft explosive rookies with massive upside but no floor.", factor: 'size' }
        ]
    },
    {
        question: "When choosing a movie to watch:", answers: [
            { text: "Watch a box office flop that you think is secretly a masterpiece.", factor: 'value' },
            { text: "Watch whatever is currently #1 at the box office.", factor: 'momentum' },
            { text: "Watch an acclaimed classic that has stood the test of time.", factor: 'quality' },
            { text: "Watch an experimental indie film made on a shoestring budget.", factor: 'size' }
        ]
    },
    {
        question: "In a multiplayer game, what's your role?", answers: [
            { text: "The scavenger who loots discarded items to get by.", factor: 'value' },
            { text: "The frontliner running in with the crowd.", factor: 'momentum' },
            { text: "The heavily armored tank that never dies.", factor: 'quality' },
            { text: "The squishy assassin that goes for high-risk, high-reward plays.", factor: 'size' }
        ]
    },
    {
        question: "How do you listen to music?", answers: [
            { text: "I dig through crates of $1 discount vinyls.", factor: 'value' },
            { text: "I just put on the Top 40 Spotify Global charts.", factor: 'momentum' },
            { text: "I only listen to critically acclaimed, timeless albums.", factor: 'quality' },
            { text: "I listen to underground artists with under 1,000 monthly listeners.", factor: 'size' }
        ]
    },
    {
        question: "If you managed a sports franchise, you would:", answers: [
            { text: "Sign players coming off terrible injuries for cheap.", factor: 'value' },
            { text: "Trade all your picks for the hottest superstar right now.", factor: 'momentum' },
            { text: "Focus heavily on defensive stability and veteran leadership.", factor: 'quality' },
            { text: "Draft pure speed and athleticism and hope they figure out the game.", factor: 'size' }
        ]
    },
    {
        question: "What's your strategy in a board game?", answers: [
            { text: "Hoard resources when no one else values them.", factor: 'value' },
            { text: "Attack the leader to ride the chaos.", factor: 'momentum' },
            { text: "Build an impenetrable defense and slowly grind out a win.", factor: 'quality' },
            { text: "Go for an obscure, rapid-victory strategy that might spectacularly fail.", factor: 'size' }
        ]
    },
    {
        question: "When a new social media app drops:", answers: [
            { text: "I stick to old forums that cost nothing to run.", factor: 'value' },
            { text: "I join immediately if it starts trending on Twitter.", factor: 'momentum' },
            { text: "I wait a year to see if it survives and has good moderation.", factor: 'quality' },
            { text: "I join the beta test before anyone has even heard of it.", factor: 'size' }
        ]
    },
    {
        question: "If you were to write a book:", answers: [
            { text: "A gritty, realistic story about overlooked people.", factor: 'value' },
            { text: "A fast-paced thriller following the latest popular genre trend.", factor: 'momentum' },
            { text: "A deeply researched historical non-fiction that takes 10 years to write.", factor: 'quality' },
            { text: "A wild, experimental sci-fi short story compilation.", factor: 'size' }
        ]
    },
    {
        question: "In an RPG, how do you spend your gold?", answers: [
            { text: "I never spend it. I hoard it and use dropped gear only.", factor: 'value' },
            { text: "I buy whatever the most popular streamers use.", factor: 'momentum' },
            { text: "I upgrade my armor to the highest tier first.", factor: 'quality' },
            { text: "I spend it all on mysterious loot boxes with low drop rates.", factor: 'size' }
        ]
    },

    // Career, Work, and Productivity
    {
        question: "When choosing a job, you prefer:", answers: [
            { text: "A distressed company where you can lead a turnaround.", factor: 'value' },
            { text: "The hottest tech company that is currently hiring rapidly.", factor: 'momentum' },
            { text: "A stable, blue-chip corporation with excellent benefits and low firing rates.", factor: 'quality' },
            { text: "A 5-person startup where you might strike it rich, or go bankrupt.", factor: 'size' }
        ]
    },
    {
        question: "How do you handle your inbox?", answers: [
            { text: "I rarely check it unless I absolutely have to.", factor: 'value' },
            { text: "I reply instantly to keep my response streak up.", factor: 'momentum' },
            { text: "I use a meticulous folder system. Inbox zero is the rule.", factor: 'quality' },
            { text: "I delete everything and tell people to text me if it's important.", factor: 'size' }
        ]
    },
    {
        question: "When assigned a group project:", answers: [
            { text: "I take the worst, most boring task because no one else wants it.", factor: 'value' },
            { text: "I piggyback on the part of the project that seems to be going best.", factor: 'momentum' },
            { text: "I double-check everyone's work to ensure we get an A.", factor: 'quality' },
            { text: "I suggest a totally wild idea that might get us an A+ or an F.", factor: 'size' }
        ]
    },
    {
        question: "Your ideal workspace is:", answers: [
            { text: "A cheap fold-out table in the basement. It gets the job done.", factor: 'value' },
            { text: "A vibrant open-office with neon signs and cold-brew on tap.", factor: 'momentum' },
            { text: "A quiet, highly organized office with an ergonomic chair.", factor: 'quality' },
            { text: "Working out of a coffee shop that changes every single day.", factor: 'size' }
        ]
    },
    {
        question: "When learning a new skill:", answers: [
            { text: "I learn ancient coding languages that are still needed for server maintenance.", factor: 'value' },
            { text: "I learn whatever AI tool is trending this week.", factor: 'momentum' },
            { text: "I go to a university and get a formal, accredited degree.", factor: 'quality' },
            { text: "I try to self-teach a brand new, undocumented framework.", factor: 'size' }
        ]
    },
    {
        question: "If you were a superhero, your power would be:", answers: [
            { text: "Recycling trash into useful items.", factor: 'value' },
            { text: "Super speed, gaining power the faster you run.", factor: 'momentum' },
            { text: "An impenetrable force field.", factor: 'quality' },
            { text: "Teleportation, but you don't always know where you'll end up.", factor: 'size' }
        ]
    },
    {
        question: "When leading a team:", answers: [
            { text: "I hire the outcasts and give them a second chance.", factor: 'value' },
            { text: "I heavily reward the people currently on a hot streak.", factor: 'momentum' },
            { text: "I focus on strict processes, safety, and preventing errors.", factor: 'quality' },
            { text: "I encourage everyone to 'move fast and break things'.", factor: 'size' }
        ]
    },
    {
        question: "Your approach to saving files on your computer:", answers: [
            { text: "Everything is dumped in one folder to save mental energy.", factor: 'value' },
            { text: "I just rely on whatever 'Recent Files' shows me.", factor: 'momentum' },
            { text: "Triple-backed up on cloud and external hard drives with strict naming conventions.", factor: 'quality' },
            { text: "Saved locally on my desktop until it gets totally full.", factor: 'size' }
        ]
    },
    {
        question: "If a project is failing, you:", answers: [
            { text: "Double down. It's so bad right now it can only get better.", factor: 'value' },
            { text: "Immediately jump ship to a different, successful project.", factor: 'momentum' },
            { text: "Pause, audit everything, and create a highly structured recovery plan.", factor: 'quality' },
            { text: "Scrap it, pivot entirely, and try something completely crazy.", factor: 'size' }
        ]
    },
    {
        question: "When you have free time at work:", answers: [
            { text: "I just chill and wait it out.", factor: 'value' },
            { text: "I quickly jump onto whatever project the boss is excited about.", factor: 'momentum' },
            { text: "I organize my files, clean my desk, and prepare for next week.", factor: 'quality' },
            { text: "I build a prototype for a wild idea I just had.", factor: 'size' }
        ]
    },

    // Travel, Food, and Lifestyle
    {
        question: "Your ideal vacation involves:", answers: [
            { text: "Visiting a country going through an economic crisis because it's cheap.", factor: 'value' },
            { text: "Going to the city that went viral on TikTok this week.", factor: 'momentum' },
            { text: "A heavily planned trip to a safe, pristine resort.", factor: 'quality' },
            { text: "Backpacking without a map through an uncharted jungle.", factor: 'size' }
        ]
    },
    {
        question: "When moving to a new apartment:", answers: [
            { text: "You look for the ugliest fixer-upper with the lowest rent.", factor: 'value' },
            { text: "You move to the fastest-gentrifying area everyone is talking about.", factor: 'momentum' },
            { text: "You prioritize a building with 24/7 security and a proven management company.", factor: 'quality' },
            { text: "You move into a tiny micro-studio in an experimental neighborhood.", factor: 'size' }
        ]
    },
    {
        question: "For dinner tonight, you choose:", answers: [
            { text: "Whatever the grocery store marked down to 50% off.", factor: 'value' },
            { text: "The trendy food truck that currently has a massive line.", factor: 'momentum' },
            { text: "A tried-and-true recipe you've cooked perfectly 100 times.", factor: 'quality' },
            { text: "Throwing random ingredients into a pan to see what happens.", factor: 'size' }
        ]
    },
    {
        question: "Your workout routine is:", answers: [
            { text: "Lifting rusty weights in my garage.", factor: 'value' },
            { text: "Whatever workout challenge is currently trending online.", factor: 'momentum' },
            { text: "A meticulously tracked, scientifically proven program focused on form.", factor: 'quality' },
            { text: "Unpredictable parkour or high-intensity extreme sports.", factor: 'size' }
        ]
    },
    {
        question: "When picking an outfit for an event:", answers: [
            { text: "The cheapest suit/dress I could find at Goodwill.", factor: 'value' },
            { text: "Whatever the current celebrities wore to the Met Gala.", factor: 'momentum' },
            { text: "A classic, perfectly tailored outfit that never goes out of style.", factor: 'quality' },
            { text: "Something completely experimental and avant-garde.", factor: 'size' }
        ]
    },
    {
        question: "Your approach to home maintenance:", answers: [
            { text: "Duct tape and super glue. Keep it cheap.", factor: 'value' },
            { text: "Installing entirely smart-home tech because everyone has it.", factor: 'momentum' },
            { text: "Hiring top-rated professionals to do preventative maintenance yearly.", factor: 'quality' },
            { text: "Knocking down a wall myself to see if I can build an extension.", factor: 'size' }
        ]
    },
    {
        question: "When packing for a trip:", answers: [
            { text: "Throwing random cheap things in a plastic bag.", factor: 'value' },
            { text: "Packing only what influencers suggest I need.", factor: 'momentum' },
            { text: "Using a heavily organized checklist and packing cubes.", factor: 'quality' },
            { text: "Packing nothing and buying what I need when I get there.", factor: 'size' }
        ]
    },
    {
        question: "Your preferred pet would be:", answers: [
            { text: "A senior, ugly dog from the shelter that no one else wants.", factor: 'value' },
            { text: "The specific dog breed that is currently trending online.", factor: 'momentum' },
            { text: "A well-trained, pedigree dog with zero health issues.", factor: 'quality' },
            { text: "A tiny, hyperactive exotic pet.", factor: 'size' }
        ]
    },
    {
        question: "At an amusement park, you ride:", answers: [
            { text: "The old wooden coaster from 1970 because the line is short.", factor: 'value' },
            { text: "The main attraction everyone is sprinting toward.", factor: 'momentum' },
            { text: "The Ferris Wheel. It's safe, steady, and gives a good view.", factor: 'quality' },
            { text: "The new experimental ride that breaks down half the time.", factor: 'size' }
        ]
    },
    {
        question: "Your favorite weather is:", answers: [
            { text: "Overcast. Nobody likes it, but it gets the job done.", factor: 'value' },
            { text: "The first day of Spring when everyone flocks outside.", factor: 'momentum' },
            { text: "Perfect 72 degrees with zero wind.", factor: 'quality' },
            { text: "A volatile thunderstorm with lightning.", factor: 'size' }
        ]
    },

    // Relationships, Social, and Abstract
    {
        question: "When making new friends:", answers: [
            { text: "I hang out with the outcasts.", factor: 'value' },
            { text: "I try to join the most popular clique.", factor: 'momentum' },
            { text: "I stick to my 3 lifelong, ultra-reliable best friends.", factor: 'quality' },
            { text: "I meet completely random strangers at underground events.", factor: 'size' }
        ]
    },
    {
        question: "In an argument, you:", answers: [
            { text: "Take the side everyone else thinks is wrong.", factor: 'value' },
            { text: "Just agree with whoever is yelling the loudest.", factor: 'momentum' },
            { text: "Calmly state facts and refuse to get emotional.", factor: 'quality' },
            { text: "Interrupt with crazy hypotheticals.", factor: 'size' }
        ]
    },
    {
        question: "If you found a wallet on the street:", answers: [
            { text: "Take out the coupons and leave the cash.", factor: 'value' },
            { text: "Post a TikTok about it to gain followers.", factor: 'momentum' },
            { text: "Turn it into the police station immediately.", factor: 'quality' },
            { text: "Try to track the person down yourself like a detective.", factor: 'size' }
        ]
    },
    {
        question: "Your strategy for networking is:", answers: [
            { text: "Talking to the person standing alone in the corner.", factor: 'value' },
            { text: "Finding whoever has the most followers in the room.", factor: 'momentum' },
            { text: "Building deep trust over years with industry leaders.", factor: 'quality' },
            { text: "Pitching wild ideas to everyone I see.", factor: 'size' }
        ]
    },
    {
        question: "If giving a speech, you would:", answers: [
            { text: "Recycle an old speech no one remembers.", factor: 'value' },
            { text: "Talk about whatever is currently trending in the news.", factor: 'momentum' },
            { text: "Deliver a meticulously rehearsed, flawless presentation.", factor: 'quality' },
            { text: "Improvise the entire thing.", factor: 'size' }
        ]
    },
    {
        question: "When evaluating someone's advice:", answers: [
            { text: "You trust them more if they are a humble underdog.", factor: 'value' },
            { text: "You trust them more if they are currently famous.", factor: 'momentum' },
            { text: "You trust them based on their long-term track record of success.", factor: 'quality' },
            { text: "You trust them if their idea sounds crazy but brilliant.", factor: 'size' }
        ]
    },
    {
        question: "If you were cast in a reality TV show, you'd be:", answers: [
            { text: "The quiet one who sneaks to the end.", factor: 'value' },
            { text: "The drama-starter who gets maximum screen time.", factor: 'momentum' },
            { text: "The level-headed voice of reason.", factor: 'quality' },
            { text: "The unpredictable wild-card.", factor: 'size' }
        ]
    },
    {
        question: "Your approach to investing in a company is literally:", answers: [
            { text: "Buy when there's blood in the streets.", factor: 'value' },
            { text: "The trend is your friend.", factor: 'momentum' },
            { text: "Only buy fortresses with a moat.", factor: 'quality' },
            { text: "Find the next big thing before it happens.", factor: 'size' }
        ]
    },
    {
        question: "When solving a puzzle:", answers: [
            { text: "I look at the discarded pieces first.", factor: 'value' },
            { text: "I quickly build whichever section is easiest to see.", factor: 'momentum' },
            { text: "I painstakingly start with the edges and corners.", factor: 'quality' },
            { text: "I try to jam pieces together rapidly until it works.", factor: 'size' }
        ]
    },
    {
        question: "What motivates you most?", answers: [
            { text: "Proving doubters wrong.", factor: 'value' },
            { text: "Riding the wave of success with others.", factor: 'momentum' },
            { text: "Building something permanent and unbroken.", factor: 'quality' },
            { text: "The thrill of the unknown and massive potential.", factor: 'size' }
        ]
    }
];

const FACTOR_RESULTS = {
    value: {
        title: "The Bargain Hunter (Value)",
        icon: "🏷️",
        color: "var(--factor-value)",
        description: "You love a good deal and have the patience to wait for a payoff. You don't care about the hype; you care about the price. The Value Factor is perfect for you—buying fundamentally strong companies that the rest of the market has temporarily cast aside."
    },
    momentum: {
        title: "The Wave Rider (Momentum)",
        icon: "🌊",
        color: "var(--factor-momentum)",
        description: "You are a trendsetter (or trend-follower!). You thrive on excitement and riding the current hype train. The Momentum Factor is your jam: buying what is already going up, hoping other people continue to pile in until the music stops."
    },
    quality: {
        title: "The Shield (Quality)",
        icon: "🛡️",
        color: "var(--factor-quality)",
        description: "You are careful, calculated, and prioritize defense and reliability over flashy upside. The Quality Factor filters for companies with high profitability and low debt. It's the ultimate 'sleep well at night' strategy."
    },
    size: {
        title: "The Nimble Navigator (Size/Small-Cap)",
        icon: "⚡",
        color: "var(--factor-size)",
        description: "You are a thrill-seeker who loves the underdog. You prefer high risk and agility over slow, bloated stability. The Size Factor targets tiny companies that can pivot fast and grow exponentially, even if the turbulence is intense."
    }
};

const QUESTIONS_PER_QUIZ = 5;

export function FactorQuiz() {
    const [activeQuestions, setActiveQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [result, setResult] = useState(null);

    // Initialize quiz on mount
    useEffect(() => {
        startNewQuiz();
    }, []);

    const startNewQuiz = () => {
        // Select a random, non-repeating set of 5 questions
        const shuffledQuestions = shuffleArray(QUIZ_QUESTIONS);

        // For each chosen question, also shuffle the order of the answers!
        const selectedQuestions = shuffledQuestions.slice(0, QUESTIONS_PER_QUIZ).map(q => ({
            ...q,
            answers: shuffleArray(q.answers)
        }));

        setActiveQuestions(selectedQuestions);
        setCurrentQuestionIndex(0);
        setAnswers([]);
        setResult(null);
    };

    const handleAnswer = (factor) => {
        const newAnswers = [...answers, factor];
        setAnswers(newAnswers);

        if (currentQuestionIndex < activeQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            calculateResult(newAnswers);
        }
    };

    const calculateResult = (finalAnswers) => {
        const counts = {};
        let maxFactor = finalAnswers[0];
        let maxCount = 0;

        for (const ans of finalAnswers) {
            counts[ans] = (counts[ans] || 0) + 1;
            if (counts[ans] > maxCount) {
                maxCount = counts[ans];
                maxFactor = ans;
            }
        }
        setResult(maxFactor);
    };

    if (activeQuestions.length === 0) return null; // Still loading

    if (result) {
        const r = FACTOR_RESULTS[result];
        return (
            <div className="animate-fade-in flex-center" style={{ minHeight: '60vh', padding: '2rem 0' }}>
                <GlassCard style={{ maxWidth: '600px', textAlign: 'center', border: `2px solid ${r.color}`, boxShadow: `0 0 30px ${r.color}40` }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{r.icon}</div>
                    <h2 style={{ fontSize: '2rem', color: r.color, marginBottom: '1rem' }}>{r.title}</h2>
                    <p className="text-secondary" style={{ fontSize: '1.2rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                        {r.description}
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>Expected Boost</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Higher than Base</div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>Volatility Risk</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {result === 'quality' ? 'Lower' : 'Higher'}
                            </div>
                        </div>
                    </div>
                    <button className="btn btn-primary" onClick={startNewQuiz} style={{ width: '100%' }}>
                        Retake Quiz (New Questions)
                    </button>
                </GlassCard>
            </div>
        );
    }

    const currentQ = activeQuestions[currentQuestionIndex];

    return (
        <div className="animate-fade-in flex-center" style={{ minHeight: '60vh', padding: '2rem 0' }}>
            <GlassCard style={{ maxWidth: '600px', width: '100%' }}>
                <div className="flex-between" style={{ marginBottom: '2rem' }}>
                    <span className="text-secondary">Question {currentQuestionIndex + 1} of {QUESTIONS_PER_QUIZ}</span>
                    <span className="text-secondary">Factor Matchmaker</span>
                </div>

                <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', lineHeight: 1.4 }}>
                    {currentQ.question}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentQ.answers.map((ans, i) => (
                        <button
                            key={i}
                            className="btn glass-panel-hover"
                            style={{ padding: '1.5rem', textAlign: 'left', display: 'flex', justifyContent: 'flex-start', border: '1px solid var(--border)' }}
                            onClick={() => handleAnswer(ans.factor)}
                        >
                            {ans.text}
                        </button>
                    ))}
                </div>
            </GlassCard>
        </div>
    );
}
