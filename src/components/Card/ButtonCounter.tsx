import type { PropsWithChildren } from 'react'
import { Button } from '@/ui';

type ButtonCounterProps = PropsWithChildren<{
  currentCount: number;
  onCounterUpdated: (nextCount: number) => void;
}>;

export const ButtonCounter = ({
  children,
  currentCount,
  onCounterUpdated,
}: ButtonCounterProps) => {
  return (
    <Button
      onClick={() => {
        onCounterUpdated(currentCount + 1);
      }}
    >
      {children}
    </Button>
  );
};
