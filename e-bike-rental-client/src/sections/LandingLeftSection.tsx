import SplineObject from "../components/SplineObject";
import NumberDisplay from "../components/NumberDisplay";

const LandingLeftSection = () => {
  return (
    <div className="flex items-center justify-center flex-col min-h-[400px] 2xl:absolute left-0">
      <SplineObject />
      <NumberDisplay />
    </div>
  );
};

export default LandingLeftSection;
