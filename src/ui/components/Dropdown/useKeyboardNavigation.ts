import {
  type KeyboardEvent,
} from 'react';
import type { Options, Option } from './types.ts';

const KEYS = {
  ARROW_DOWN: 'ArrowDown',
  ARROW_UP: 'ArrowUp',
  HOME: 'Home',
  END: 'End',
  ENTER: 'Enter',
};

function assertHTMLElement(value: unknown): asserts value is HTMLElement {
  if (!(value instanceof HTMLElement)) {
    throw new TypeError('Expected HTMLElement');
  }
}

export function useKeyboardNavigation(
  options: Options,
  onSelectOption: (option: Option) => void
) {

  const handleKeyDown = (e: KeyboardEvent) => {
    const optionsElements = e.currentTarget.children;
    assertHTMLElement(e.target);

    switch (e.key) {
      case KEYS.ARROW_DOWN: {
        assertHTMLElement(e.target.nextElementSibling);
        e.target.nextElementSibling.focus();
        break;
      }
      case KEYS.ARROW_UP: {
        assertHTMLElement(e.target.previousElementSibling);
        e.target.previousElementSibling.focus();
        break;
      }
      case KEYS.HOME: {
        assertHTMLElement(optionsElements[0]);
        optionsElements[0].focus();
        break;
      }
      case KEYS.END: {
        const last = optionsElements[optionsElements.length - 1];
        assertHTMLElement(last);
        last.focus();
        break;
      }
      case KEYS.ENTER: {
        const current = Array.from(optionsElements).indexOf(e.target);
        if (current > -1 && options[current]) {
          onSelectOption(options[current]);
          break;
        }
        // unexpected behavior, add logger
        break;
      }
      default:
        return;
    }
    e.preventDefault();
  };


  return {
    handleKeyDown,
  };
}
