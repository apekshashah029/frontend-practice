// action types
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';

// action interfaces
export interface IncrementAction {
  type: typeof INCREMENT;
}

export interface DecrementAction {
  type: typeof DECREMENT;
}

export type CounterAction = IncrementAction | DecrementAction;

// action creators
export const increment = (): IncrementAction => ({
  type: INCREMENT,
});

export const decrement = (): DecrementAction => ({
  type: DECREMENT,
});
