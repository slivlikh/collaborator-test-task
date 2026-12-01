import { useCallback, useMemo, useReducer } from 'react';
import type { CardProps } from './CardProps.ts';


type Handlers<State, Action extends { type: string }> = {
  [T in Action['type']]: (
    state: State,
    action: Extract<Action, { type: T }>
  ) => State;
};

function createReducer<State, Action extends { type: string }>(
  handlers: Handlers<State, Action>
) {
  return (state: State, action: Action): State => {
    const handler = handlers[action.type as Action['type']] as (
      state: State,
      action: Action
    ) => State;
    return handler(state, action);
  };
}

const actions = {
  SET_SELECTED: 'SET_SELECTED',
  SET_SELECTED_OR_CREATE_AND_SET_SELECTED:
    'SET_SELECTED_OR_CREATE_AND_SET_SELECTED',
} as const;

type Action =
  | ReturnType<typeof setSelected>
  | ReturnType<typeof setSelectedOrCreateAndSetSelected>;

type Options = CardProps['options'];

interface State {
  initOptions: Options;
  createdOptions: Options;
  selectedOption: Options[number];
}

const setSelected = (selectedOption: Options[number]) => ({
  type: actions.SET_SELECTED,
  selectedOption,
});

const setSelectedOrCreateAndSetSelected = (createdOption: Options[number]) => ({
  type: actions.SET_SELECTED_OR_CREATE_AND_SET_SELECTED,
  createdOption,
});

const optionsReducer = createReducer<State, Action>({
  [actions.SET_SELECTED]: (state, { selectedOption }) => {
    return {
      ...state,
      selectedOption,
    };
  },
  [actions.SET_SELECTED_OR_CREATE_AND_SET_SELECTED]: (
    state,
    { createdOption }
  ) => {
    const maybeOption =
      state.initOptions.find(
        (option) => option.value === createdOption.value
      ) ??
      state.createdOptions.find(
        (option) => option.value === createdOption.value
      );

    if (maybeOption) {
      return {
        ...state,
        selectedOption: maybeOption,
      };
    }

    return {
      ...state,
      selectedOption: createdOption,
      createdOptions: [...state.createdOptions, createdOption],
    };
  },
});

export function useOptionsController({ options }: { options: Options }) {
  const [reducerValue, dispatch] = useReducer(optionsReducer, {
    initOptions: options,
    createdOptions: [],
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    selectedOption: options[0]!,
  });

  const handleDropdownChange = useCallback(
    (selectedOption: Options[number]) => {
      dispatch(setSelected(selectedOption));
    },
    [dispatch]
  );

  const handleUpdateCounter = useCallback(
    (count: number) => {
      dispatch(
        setSelectedOrCreateAndSetSelected({
          label: `Option ${String(count)}`,
          value: count,
        })
      );
    },
    [dispatch]
  );

  const totalOptions = useMemo(() => {
    return [...reducerValue.initOptions, ...reducerValue.createdOptions];
  }, [reducerValue.initOptions, reducerValue.createdOptions]);

  return {
    totalOptions,
    selectedOption: reducerValue.selectedOption,
    handleDropdownChange,
    handleUpdateCounter,
  };
}
