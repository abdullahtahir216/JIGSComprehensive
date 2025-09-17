import type { CountryForCell } from "@/types";

export const navigationMenu = [
  { id: 1, label: "Dashboard" },
  { id: 2, label: "Agency Setup" },
  { id: 3, label: "Users" },
  { id: 4, label: "Activity Logs" },
  { id: 5, label: "Module Management" },
] as const;

export const defaultCountries: CountryForCell[] = [
  {
    code: "PK",
    dialCode: "+92",
    flag: "https://flagcdn.com/w40/pk.png",
    validLength: [11],
    placeholder: "___-_________",
  },
  {
    code: "US",
    dialCode: "+1",
    flag: "https://flagcdn.com/w40/us.png",
    validLength: [12],
    placeholder: "___-___-_____",
  },
  {
    code: "CA",
    dialCode: "+1",
    flag: "https://flagcdn.com/w40/ca.png",
    validLength: [12],
    placeholder: "___-___-_____",
  },
];

export const allowedCountryCodes = ["PK", "US", "CA"] as const;
