import style from './Dropdown.module.css';
import { useId, useRef } from 'react';
import { Button } from '../Button/Button.jsx';
import { usePopoverState } from '../../hooks/usePopoverState.js';
import { useKeyboardNavigation } from './useKeyboardNavigation.js';

export const Dropdown = ({
  options,
  selectedOption,
  placeholder = 'Select',
  onChange,
  ariaLabel = '',
}) => {
  const popoverId = useId();
  const popoverElementRef = useRef(null);
  const triggerElementRef = useRef(null);

  const isOpen = usePopoverState(popoverElementRef);

  const handleSelectOption = (option) => {
    popoverElementRef.current?.hidePopover();
    triggerElementRef.current?.focus();
    onChange(option);
  };

  const { handleKeydown } = useKeyboardNavigation(options, handleSelectOption);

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
          className={`${style.toggleIndicator} ${isOpen && style.toggleIndicatorOpen}`}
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
          onKeyDown={handleKeydown}
        >
          {options.map((option) => {
            const isSelected = option.value === selectedOption?.value;

            return (
              <li
                aria-labelledby="city-label"
                role="option"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                className={`${style.dropdownItem} ${isSelected && style.dropdownItemSelected}`}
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
