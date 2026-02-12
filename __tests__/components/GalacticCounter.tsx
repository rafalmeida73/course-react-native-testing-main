import GalacticCounter from "@/components/GalacticCounter";
import { userEvent, render, screen } from "@testing-library/react-native";

describe("GalacticCounter", () => {
  it("should Updates the counter", async () => {
    render(<GalacticCounter />);
    const user = userEvent.setup({
      advanceTimers: jest.advanceTimersByTime,
    });

    jest.useFakeTimers();

    const add = screen.getByText("Add");
    const decrease = screen.getByText("Decrease");
    const title = screen.getByText("Stars: 0");

    expect(title).toBeTruthy();

    await user.press(add);
    const titleAfterAdd = screen.getByText("Stars: 1");
    expect(titleAfterAdd).toBeTruthy();

    await user.press(decrease);
    const titleAfterDecrease = screen.getByText("Stars: 0");
    expect(titleAfterDecrease).toBeTruthy();
  });
});
