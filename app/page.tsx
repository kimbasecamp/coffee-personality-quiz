'use client';

import { useState } from 'react';
import QuizQuestion from './components/QuizQuestion';
import ProgressBar from './components/ProgressBar';
import Results from './components/Results';

interface PersonalityCount {
  'Artisan Snob': number;
  'Cozy Classic': number;
  'Practical Pragmatist': number;
  'Zen Minimalist': number;
  'Sweet Enthusiast': number;
}

interface PersonalityResult {
  name: string;
  percentage: number;
  tagline: string;
  coffee: string;
}

const PERSONALITY_DATA: Record<string, { tagline: string; coffee: string }> = {
  'Artisan Snob': {
    tagline: 'You know what you like',
    coffee: 'Pour-Over, Single Origin',
  },
  'Cozy Classic': {
    tagline: 'Comfort in every cup',
    coffee: 'Medium Roast Drip',
  },
  'Practical Pragmatist': {
    tagline: "Just make it work",
    coffee: "Large Drip, Whatever's Fresh",
  },
  'Zen Minimalist': {
    tagline: 'Simple. Clean. Perfect.',
    coffee: 'Black Coffee, Single Origin',
  },
  'Sweet Enthusiast': {
    tagline: "Life's too short for bitter",
    coffee: 'Caramel Latte',
  },
};

const QUESTIONS = [
  {
    question: "You're planning your ideal Friday night. What sounds perfect?",
    answers: [
      { text: 'Trying that new experimental coffee bar downtown', icon: '🌍' },
      { text: 'Home with a classic drip coffee and a good book', icon: '🛋️' },
      { text: 'Whatever keeps me alert and caffeinated - efficiency first', icon: '⚡' },
      { text: 'A simple, quality espresso - minimal, perfect', icon: '🌙' },
      { text: 'Coffee with all the fixings - caramel, whip, the works', icon: '✨' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Cozy Classic',
      'Practical Pragmatist',
      'Zen Minimalist',
      'Sweet Enthusiast',
    ],
  },
  {
    question: "Your coffee order says something about you. What's yours?",
    answers: [
      { text: 'I rotate between single-origins depending on the roast date', icon: '📚' },
      { text: "Large drip, whatever's ready - I'm not picky", icon: '⚡' },
      { text: 'A warm cappuccino to share with friends', icon: '👥' },
      { text: 'Black coffee, nothing else needed', icon: '🌙' },
      { text: 'Caramel latte with extra whip', icon: '✨' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Practical Pragmatist',
      'Cozy Classic',
      'Zen Minimalist',
      'Sweet Enthusiast',
    ],
  },
  {
    question: 'What Netflix show would you binge right now?',
    answers: [
      { text: 'A documentary about artisanal coffee sourcing', icon: '📚' },
      { text: "A cozy sitcom I've seen before - comfort viewing", icon: '🛋️' },
      { text: 'Something sweet and feel-good', icon: '✨' },
      { text: 'A minimalist thriller with zero fluff', icon: '🌙' },
      { text: "Whatever's trending - I'll watch anything once", icon: '⚡' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Cozy Classic',
      'Sweet Enthusiast',
      'Zen Minimalist',
      'Practical Pragmatist',
    ],
  },
  {
    question: 'How do you approach mornings?',
    answers: [
      { text: 'With intention - the perfect brew ritual', icon: '📚' },
      { text: 'Slowly, with a warm cup in hand', icon: '🛋️' },
      { text: 'With lots of sugar and sweetness to wake up', icon: '✨' },
      { text: 'Simply and directly - get to it', icon: '🌙' },
      { text: 'As efficiently as possible - coffee and go', icon: '⚡' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Cozy Classic',
      'Sweet Enthusiast',
      'Zen Minimalist',
      'Practical Pragmatist',
    ],
  },
  {
    question: 'Describe your ideal vacation.',
    answers: [
      { text: 'A coffee tour through specialty roasteries in a new city', icon: '🌍' },
      { text: 'A cabin weekend with close friends and familiar comforts', icon: '🛋️' },
      { text: 'Somewhere tropical with sweet treats and indulgences', icon: '✨' },
      { text: 'A solo retreat - peace and simplicity', icon: '🌙' },
      { text: "Anywhere convenient that doesn't break the budget", icon: '⚡' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Cozy Classic',
      'Sweet Enthusiast',
      'Zen Minimalist',
      'Practical Pragmatist',
    ],
  },
  {
    question: 'What does coffee mean to you?',
    answers: [
      { text: 'An art form - I respect the craft', icon: '📚' },
      { text: 'A ritual of comfort and warmth', icon: '🛋️' },
      { text: 'A delicious treat I love to enjoy', icon: '✨' },
      { text: 'A clear, focused tool for clarity', icon: '🌙' },
      { text: 'Fuel - effective and straightforward', icon: '⚡' },
    ],
    personalityMapping: [
      'Artisan Snob',
      'Cozy Classic',
      'Sweet Enthusiast',
      'Zen Minimalist',
      'Practical Pragmatist',
    ],
  },
];

export default function Home() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [personalityCounts, setPersonalityCounts] = useState<PersonalityCount>({
    'Artisan Snob': 0,
    'Cozy Classic': 0,
    'Practical Pragmatist': 0,
    'Zen Minimalist': 0,
    'Sweet Enthusiast': 0,
  });
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (answerIndex: number) => {
    const personality =
      QUESTIONS[currentQuestionIndex].personalityMapping[answerIndex];

    setPersonalityCounts((prev) => ({
      ...prev,
      [personality]: prev[personality as keyof PersonalityCount] + 1,
    }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setPersonalityCounts({
      'Artisan Snob': 0,
      'Cozy Classic': 0,
      'Practical Pragmatist': 0,
      'Zen Minimalist': 0,
      'Sweet Enthusiast': 0,
    });
    setShowResults(false);
  };

  const calculateResults = (): {
    results: PersonalityResult[];
    topPersonality: PersonalityResult;
  } => {
    const results: PersonalityResult[] = Object.entries(personalityCounts)
      .map(([name, count]) => {
        const percentage = Math.round((count / QUESTIONS.length) * 100);
        return {
          name,
          percentage,
          tagline: PERSONALITY_DATA[name].tagline,
          coffee: PERSONALITY_DATA[name].coffee,
        };
      })
      .sort((a, b) => b.percentage - a.percentage);

    return {
      results,
      topPersonality: results[0],
    };
  };

  if (showResults) {
    const { results, topPersonality } = calculateResults();
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-20">
        <Results
          results={results}
          topPersonality={topPersonality}
          onReset={handleReset}
        />
      </main>
    );
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#5C3D2E] mb-2">
            ☕ Coffee Personality Quiz
          </h1>
          <p className="text-lg text-[#9B7653]">
            Discover your coffee identity at Basecamp Coffee
          </p>
        </div>

        <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />

        <QuizQuestion
          questionNumber={currentQuestionIndex + 1}
          question={QUESTIONS[currentQuestionIndex].question}
          answers={QUESTIONS[currentQuestionIndex].answers}
          onSelectAnswer={handleSelectAnswer}
        />
      </div>
    </main>
  );
}
