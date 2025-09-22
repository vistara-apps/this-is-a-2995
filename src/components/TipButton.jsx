import React, { useState } from 'react';
import { Heart, DollarSign } from 'lucide-react';
import { Button } from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const TipButton = ({ contentId, authorId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [tipped, setTipped] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async () => {
    try {
      setIsProcessing(true);
      await createSession('$0.001'); // Default tip amount
      setTipped(true);
      setTimeout(() => setTipped(false), 3000); // Reset after 3 seconds
    } catch (error) {
      console.error('Tip failed:', error);
      alert(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleTip}
      disabled={isProcessing}
      className={`${tipped ? 'border-accent text-accent' : ''}`}
    >
      {tipped ? (
        <Heart className="h-4 w-4 fill-current" />
      ) : (
        <DollarSign className="h-4 w-4" />
      )}
      <span className="ml-1">
        {isProcessing ? 'Processing...' : tipped ? 'Tipped!' : 'Tip'}
      </span>
    </Button>
  );
};