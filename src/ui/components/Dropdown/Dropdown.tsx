import { useId, useRef } from 'react';
import clsx from 'clsx';
import style from './Dropdown.module.css';
import { Button } from '../Button/Button.tsx';
import { usePopoverState } from '../../hooks/usePopoverState.ts';
import { useKeyboardNavigation } from './useKeyboardNavigation.ts';
import type { Options, Option } from './types.ts';

interface DropdownProps {
  options: Options;
  placeholder?: string;
  ariaLabel?: string;
  selectedOption?: Option;
  onChange: (option: Option) => void;
}

export const Dropdown = ({
  options,
  selectedOption,
  placeholder = 'Select',
  onChange,
  ariaLabel = '',
}: DropdownProps) => {
  const popoverId = useId();
  const popoverElementRef = useRef<HTMLDivElement>(null);
  const triggerElementRef = useRef<HTMLButtonElement>(null);

  const isOpen = usePopoverState(popoverElementRef);

  const handleSelectOption = (option: Option) => {
    popoverElementRef.current?.hidePopover();
    triggerElementRef.current?.focus();
    onChange(option);
  };

  const { handleKeyDown } = useKeyboardNavigation(options, handleSelectOption);

  return (
    <div className={style.dropdown}>
      <Button
        className={style.dropdownToggle}
        type="button"
        popoverTarget={popoverId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        ref={triggerElementRef}
      >
        {selectedOption ? selectedOption.label : placeholder}{' '}
        <span
          className={clsx(
            style.toggleIndicator,
            isOpen && style.toggleIndicatorOpen
          )}
        ></span>
      </Button>

      <div
        popover="auto"
        ref={popoverElementRef}
        className={style.dropdownMenu}
        id={popoverId}
      >
        <ul
          role="listbox"
          className={style.dropdownMenuContainer}
          aria-label={ariaLabel}
          onKeyDown={handleKeyDown}
        >
          {options.map((option) => {
            const isSelected = option.value === selectedOption?.value;

            return (
              <li
                aria-labelledby="city-label"
                role="option"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                className={clsx(
                  style.dropdownItem,
                  isSelected && style.dropdownItemSelected
                )}
                key={option.value}
                onClick={() => {
                  handleSelectOption(option);
                }}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
