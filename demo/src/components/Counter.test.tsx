import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

describe('Counter Component', () => {

  it('renders initial count correctly', () => {
    // ✅ Arrange
    render(<Counter />);

    // ✅ Assert
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('increments count when button is clicked', async () => {
    // ✅ Arrange
    render(<Counter />);
    const user = userEvent.setup();

    const button = screen.getByRole('button', {
      name: /increment/i,
    });

    // ✅ Act
    await user.click(button);
    // await user.click(button);

    // ✅ Assert
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it("Basic Assertion ",()=>{
    expect(2+2).toBe(4);
  });


  it("Custom Assertion", ()=>{
   expect(4).toBeEven();
  });

});
