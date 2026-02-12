import TabOneScreen from "@/app/(tabs)";
import { fireEvent, render, screen } from "@testing-library/react-native";

describe("TabOneScreen", () => {
  it("should render correctly", () => {
      const { getByText } = render(<TabOneScreen />);
      const textElement = getByText("Galaxies Feed");
      expect(textElement).toBeTruthy();
  });

  it("should render correctly v2", () => {
      render(<TabOneScreen />);
      const label = screen.getByText("Galaxies Feed");
      expect(label).toBeTruthy();
  });

  it("should show the logo", () => {
      render(<TabOneScreen />);
      const logo = screen.getByRole("img");
      expect(logo.props.source.uri).toEqual('https://galaxies.dev/img/logos/logo--blue.png');
  });

  it("should show the separator", () => {
      render(<TabOneScreen />);
      const separator = screen.getByTestId("separator");
      expect(separator).toBeTruthy();
  });

    it("should the seact input", () => {
      render(<TabOneScreen />);
      const seach = "xablau";
      fireEvent.changeText(screen.getByPlaceholderText("Search galaxies"), seach);
      const searchedText = screen.getByText(`Searched for: ${seach}`);
      expect(searchedText).toBeTruthy();
  });
});