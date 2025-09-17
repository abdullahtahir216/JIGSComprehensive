import Background from "../../assets/Background Image.jpg";
import SignupLayout from "./layout/signupLayout";
const Signup = () => {
  return (
    <div className="relative w-screen h-screen overflow-x-hidden">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src={Background}
        alt="Background"
      />

      {/* Right Panel fixed to edge */}
      <div className="absolute top-0 right-0 h-full w-1/2 bg-white flex flex-col shadow-lg z-20">
        <SignupLayout />
      </div>
    </div>
  );
};
export default Signup;
