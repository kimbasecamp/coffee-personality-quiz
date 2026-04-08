'use client';

interface QuizQuestionProps {
  questionNumber: number;
  question: string;
  answers: Array<{ text: string; icon: string }>;
  onSelectAnswer: (index: number) => void;
}

export default function QuizQuestion({
  questionNumber,
  question,
  answers,
  onSelectAnswer,
}: QuizQuestionProps) {
  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-2xl font-semibold text-[#5C3D2E] mb-8">
        Q{questionNumber}: {question}
      </h2>
      <div className="space-y-3">
        {answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(index)}
            className="w-full p-4 bg-white border-2 border-[#E8D5C4] rounded-3xl text-left hover:bg-[#FAF6F1] hover:border-[#D4A574] transition-all duration-200 flex items-center gap-4 group"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              {answer.icon}
            </span>
            <span className="text-[#5C3D2E] font-medium">{answer.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
