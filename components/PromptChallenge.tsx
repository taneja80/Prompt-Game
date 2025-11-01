
import React, { useState } from 'react';
import { getLLMResponse, evaluatePrompt } from '../services/geminiService';
import { type Lesson } from '../types';
import Spinner from './Spinner';

interface PromptChallengeProps {
  challenge: Lesson['challenge'];
  isCompleted: boolean;
  onComplete: () => void;
}

const PromptChallenge: React.FC<PromptChallengeProps> = ({ challenge, isCompleted, onComplete }) => {
  const [userPrompt, setUserPrompt] = useState(challenge.starterPrompt || '');
  const [apiResponse, setApiResponse] = useState('');
  const [evaluation, setEvaluation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChallengeDone, setIsChallengeDone] = useState(isCompleted);

  const handleSubmit = async () => {
    setIsLoading(true);
    setApiResponse('');
    setEvaluation('');
    const response = await getLLMResponse(userPrompt);
    setApiResponse(response);
    const evalResponse = await evaluatePrompt(challenge.evaluationCriteria, userPrompt);
    setEvaluation(evalResponse);
    setIsLoading(false);
    setIsChallengeDone(true);
    onComplete();
  };

  return (
    <div className="mt-6 border-t border-gray-700 pt-6">
      <h3 className="text-xl font-bold mb-3 text-brand-accent">Challenge</h3>
      <p className="mb-4 text-brand-text">{challenge.task}</p>
      
      <div className="bg-brand-secondary p-4 rounded-lg">
        <label htmlFor="prompt-textarea" className="block text-sm font-medium text-brand-subtle mb-2">
          Your Prompt:
        </label>
        <textarea
          id="prompt-textarea"
          rows={4}
          className="w-full bg-brand-primary p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition duration-200 resize-y text-brand-text disabled:opacity-50"
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="Write your improved prompt here..."
          disabled={isChallengeDone || isLoading}
        />
        {!isChallengeDone && (
          <button
            onClick={handleSubmit}
            disabled={isLoading || !userPrompt.trim()}
            className="mt-4 px-6 py-2 bg-brand-accent text-brand-primary font-semibold rounded-lg hover:bg-teal-300 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? <Spinner /> : 'Submit & Evaluate'}
          </button>
        )}
      </div>

      {isLoading && !apiResponse && (
        <div className="mt-4 p-4 bg-brand-secondary rounded-lg text-center text-brand-subtle">
          <p>Generating response...</p>
        </div>
      )}
      
      {apiResponse && (
        <div className="mt-4 space-y-4">
            <div>
                <h4 className="font-semibold text-brand-subtle mb-2">LLM Response:</h4>
                <pre className="bg-brand-primary p-4 rounded-lg text-sm whitespace-pre-wrap font-mono"><code>{apiResponse}</code></pre>
            </div>
            <div>
                 <h4 className="font-semibold text-brand-subtle mb-2">Evaluation:</h4>
                 <div className="bg-brand-primary p-4 rounded-lg text-sm prose prose-invert max-w-none">
                    {evaluation ? <p>{evaluation}</p> : <div className="flex justify-center p-4"><Spinner /></div>}
                 </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default PromptChallenge;
