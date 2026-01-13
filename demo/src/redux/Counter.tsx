import { connect } from 'react-redux';
import { increment, decrement } from './actions';
import type { RootState } from './store';

interface CounterProps {
  count: number;
  increment: () => void;
  decrement: () => void;
}

const Counter = ({ count, increment, decrement }: CounterProps) => {
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

const mapStateToProps = (state: RootState) => ({
  count: state.count,
});

export default connect(mapStateToProps, { increment, decrement })(Counter);
