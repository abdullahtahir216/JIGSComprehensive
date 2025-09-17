import SignupNavbar from "@/components/Navbar/SignupNavbar";
import AdvancedSelectField, {
  type SelectOption,
} from "@/components/shared/AdvancedSelectField";
import InputField from "@/components/shared/inputField";
import PhoneInput from "@/components/shared/PhoneInput";
import { Check } from "lucide-react";
import { useState } from "react";

const SignupLayout = () => {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
    middleName: "",
    recruiter: "",
  });

  const [cellNumber, setCellNumber] = useState("");
  const [selectedRecruiter, setSelectedRecruiter] =
    useState<SelectOption | null>(null);

  const recruiterOptions = [
    { value: "recruiter1", label: "John Smith - Senior Recruiter" },
    { value: "recruiter2", label: "Jane Doe - Technical Recruiter" },
    { value: "recruiter3", label: "Mike Johnson - HR Manager" },
  ];
  const handleInputChange = (field: string, value: string) => {
    console.log(`Field ${field} changed to:`, value);
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="p-6 space-y-4 align-top justify-end">
      <SignupNavbar />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Email"
          type="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={(value) => handleInputChange("email", value)}
          required
        />
        <PhoneInput
          label="Cell Number"
          required
          showFlags={true}
          defaultCountry="CA"
          onChange={(val) => {
            console.log("Phone value:", val);
            setCellNumber(val);
          }}
          onBlur={() => console.log("Blur event")}
          value={cellNumber}
        />
        <InputField
          label="First Name"
          type="text"
          placeholder="Enter your first name"
          value={formData.firstName}
          onChange={(value) => handleInputChange("firstName", value)}
          required
        />
        <InputField
          label="Middle Name"
          type="text"
          placeholder="Enter your last name"
          value={formData.lastName}
          onChange={(value) => handleInputChange("lastName", value)}
        />
        <InputField
          label="Last Name"
          type="text"
          placeholder="Enter your last name"
          value={formData.lastName}
          onChange={(value) => handleInputChange("lastName", value)}
          required
        />

        <AdvancedSelectField
          label="Recruiter"
          placeholder="Select a recruiter"
          options={recruiterOptions}
          value={selectedRecruiter}
          onChange={setSelectedRecruiter}
          required
          searchable
        />
      </div>
      {/* Password and Confirm Password - Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Password"
          type="password"
          placeholder="Create your password"
          value={formData.password}
          onChange={(value) => handleInputChange("password", value)}
          showPasswordToggle={true}
          required
        />
        <InputField
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={(value) => handleInputChange("confirmPassword", value)}
          showPasswordToggle={true}
          required
        />
      </div>
      {/* Password Requirements */}
      <div className="text-xs text-gray-600 space-y-1">
        <div className="flex items-center space-x-2">
          <Check className="text-green-400 w-4 h-4" />
          <span>Minimum 8 characters</span>
        </div>
        <div className="flex items-center space-x-2">
          <Check className="text-green-400 w-4 h-4" />
          <span>At least one upper case character</span>
        </div>
        <div className="flex items-center space-x-2">
          <Check className="text-green-400 w-4 h-4" />
          <span>At least one lower case character</span>
        </div>
        <div className="flex items-center space-x-2">
          <Check className="text-green-400 w-4 h-4" />
          <span>At least one special character</span>
        </div>
        <div className="flex items-center space-x-2">
          <Check className="text-green-400 w-4 h-4" />
          <span>At least one number</span>
        </div>
      </div>
      {/* reCAPTCHA placeholder */}
      <div className="bg-gray-100 border border-gray-300 rounded p-4 flex max-w-[230px]">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-2 border-gray-400 rounded"></div>
          <span className="text-sm text-gray-600">I'm not a robot</span>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex flex-1/2">
        <button
          className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 max-w-[120px]"
          onClick={() => console.log("Form Data:", formData)}
        >
          Sign Up
        </button>
        <p className="p-2">Already have an account?</p>
        <a className="underline py-2">Sign in</a>
      </div>
    </div>
  );
};

export default SignupLayout;
