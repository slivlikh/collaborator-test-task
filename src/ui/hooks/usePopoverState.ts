import { useEffect, useState, type RefObject } from 'react';

export function usePopoverState(popoverElementRef: RefObject<HTMLElement | null>): boolean {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (popoverElementRef.current) {
      const abortController = new AbortController();

      popoverElementRef.current.addEventListener(
        'toggle',
        (event) => {
          setIsOpen(event.newState === 'open');
        },
        { signal: abortController.signal }
      );

      return () => {
        abortController.abort();
      };
    }
  }, [popoverElementRef]);

  return isOpen;
}
