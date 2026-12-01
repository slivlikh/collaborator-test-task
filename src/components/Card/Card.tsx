import { Dropdown, Card as CardUI } from '@/ui/index.ts';
import { ButtonCounter } from './ButtonCounter.tsx';
import { useOptionsController } from './useOptionsController';
import { type CardProps } from './CardProps';


export const Card = ({ title, description, options }: CardProps) => {
  const {
    handleUpdateCounter,
    handleDropdownChange,
    totalOptions,
    selectedOption,
  } = useOptionsController({ options });

  return (
    <CardUI>
      <CardUI.Title>{title}</CardUI.Title>
      <Dropdown
        options={totalOptions}
        selectedOption={selectedOption}
        onChange={handleDropdownChange}
      />
      <CardUI.Description lineClamp={2}>{description}</CardUI.Description>

      <ButtonCounter
        onCounterUpdated={handleUpdateCounter}
        currentCount={selectedOption.value}
      >
        {selectedOption.label} is selected
      </ButtonCounter>
    </CardUI>
  );
};
