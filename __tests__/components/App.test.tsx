import TabOneScreen from "@/app/(tabs)";
import TabTwoScreen from "@/app/(tabs)/two";
import renderer from "react-test-renderer";

describe("General App tests", () => {
  it("Should render the tab 1 correctly", () => {
    const tree = renderer.create(<TabOneScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Should render the tab 2 correctly", () => {
    const tree = renderer.create(<TabTwoScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});