import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Calculator } from 'lucide-react';

interface MathCaptchaProps {
  onVerify: (isValid: boolean) => void;
}

interface MathQuestion {
  num1: number;
  num2: number;
  operation: string;
  answer: number;
  display: string;
}

const MathCaptcha: React.FC<MathCaptchaProps> = ({ onVerify }) => {
  const [question, setQuestion] = useState<MathQuestion>({ num1: 0, num2: 0, operation: '+', answer: 0, display: '' });
  const [userAnswer, setUserAnswer] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  const generateNewQuestion = () => {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let num1: number, num2: number, answer: number, display: string;
    
    switch (operation) {
      case '+':
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        answer = num1 + num2;
        display = `${num1} + ${num2} = ?`;
        break;
      case '-':
        num1 = Math.floor(Math.random() * 50) + 20; // Ensure positive result
        num2 = Math.floor(Math.random() * num1) + 1;
        answer = num1 - num2;
        display = `${num1} - ${num2} = ?`;
        break;
      case '*':
        num1 = Math.floor(Math.random() * 12) + 1; // Multiplication tables
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = num1 * num2;
        display = `${num1} × ${num2} = ?`;
        break;
      default:
        num1 = 1;
        num2 = 1;
        answer = 2;
        display = '1 + 1 = ?';
    }
    
    setQuestion({ num1, num2, operation, answer, display });
    setUserAnswer('');
    setIsVerified(false);
    setError('');
    onVerify(false);
  };

  useEffect(() => {
    generateNewQuestion();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userAnswerNum = parseInt(userAnswer.trim());

    if (isNaN(userAnswerNum)) {
      setError('Please enter a valid number');
      return;
    }

    if (userAnswerNum === question.answer) {
      setIsVerified(true);
      setError('');
      onVerify(true);
    } else {
      setError('Incorrect answer. Please try again.');
      setUserAnswer('');
      onVerify(false);
    }
  };

  const handleRefresh = () => {
    generateNewQuestion();
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-lg">Security Verification</CardTitle>
        <p className="text-sm text-muted-foreground">
          Please solve the math problem to continue
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground mb-4">
              {question.display}
            </div>
          </div>
          
          <div>
            <Input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Enter your answer"
              className="text-center text-lg"
              required
            />
            {error && (
              <p className="text-sm text-destructive mt-1 text-center">{error}</p>
            )}
          </div>

          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={isVerified}>
              {isVerified ? '✓ Verified' : 'Verify'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleRefresh}
              disabled={isVerified}
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {isVerified && (
          <div className="text-center">
            <p className="text-sm text-green-600 font-medium">
              ✓ Math verification completed successfully
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MathCaptcha;
