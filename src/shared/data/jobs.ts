// Translatable fields (title, description, requirements, benefits) live in
// messages/<locale>.json under `jobsData.<contentKey>`.
// `country`, `city` and `category` are stable keys resolved via the `common`
// namespace, so filtering and URLs stay locale-independent.

export type CountryKey = "netherlands" | "poland";
export type CategoryKey =
  | "warehouse"
  | "greenhouse"
  | "packing"
  | "production";

export interface Job {
  id: string;
  contentKey: string;
  image: string;
  category: CategoryKey;
  country: CountryKey;
  city: string;
  employer: string;
  salaryAmount: string;
  hoursPerWeek: string;
  housing: boolean;
  transport: boolean;
}

export const jobs: Job[] = [
  {
    id: "1",
    contentKey: "warehousePicker",
    image: "/jobs/Sklad.jpeg",
    category: "warehouse",
    country: "netherlands",
    city: "amsterdam",
    employer: "Albert Heijn",
    salaryAmount: "€14.50",
    hoursPerWeek: "40-48",
    housing: true,
    transport: true,
  },
  {
    id: "2",
    contentKey: "greenhouseWorker",
    image: "/jobs/Teplitsa.jpeg",
    category: "greenhouse",
    country: "netherlands",
    city: "rotterdam",
    employer: "Green Farms",
    salaryAmount: "€13.80",
    hoursPerWeek: "38-45",
    housing: true,
    transport: false,
  },
  {
    id: "3",
    contentKey: "packer",
    image: "/jobs/Upakovka.jpeg",
    category: "packing",
    country: "poland",
    city: "warsaw",
    employer: "Food Pack",
    salaryAmount: "28 PLN",
    hoursPerWeek: "40",
    housing: false,
    transport: true,
  },
  {
    id: "4",
    contentKey: "productionOperator",
    image: "/jobs/Proizvodstvo.jpeg",
    category: "production",
    country: "poland",
    city: "poznan",
    employer: "Factory Plus",
    salaryAmount: "30 PLN",
    hoursPerWeek: "40-48",
    housing: true,
    transport: true,
  },
  {
    id: "5",
    contentKey: "warehousePicker",
    image: "/jobs/Sklad.jpeg",
    category: "warehouse",
    country: "netherlands",
    city: "amsterdam",
    employer: "Albert Heijn",
    salaryAmount: "€14.50",
    hoursPerWeek: "40-48",
    housing: true,
    transport: true,
  },
  {
    id: "6",
    contentKey: "greenhouseWorker",
    image: "/jobs/Teplitsa.jpeg",
    category: "greenhouse",
    country: "netherlands",
    city: "rotterdam",
    employer: "Green Farms",
    salaryAmount: "€13.80",
    hoursPerWeek: "38-45",
    housing: true,
    transport: false,
  },
  {
    id: "7",
    contentKey: "packer",
    image: "/jobs/Upakovka.jpeg",
    category: "packing",
    country: "poland",
    city: "warsaw",
    employer: "Food Pack",
    salaryAmount: "28 PLN",
    hoursPerWeek: "40",
    housing: false,
    transport: true,
  },
  {
    id: "8",
    contentKey: "productionOperator",
    image: "/jobs/Proizvodstvo.jpeg",
    category: "production",
    country: "poland",
    city: "poznan",
    employer: "Factory Plus",
    salaryAmount: "30 PLN",
    hoursPerWeek: "40-48",
    housing: true,
    transport: true,
  },
];