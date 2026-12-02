export const stationSource = "https://www.goecworld.com/chargers/keralam";
export const stations = [
  {
    id: "peejay",
    name: "Peejay, Palarivattom",
    city: "Palarivattom",
    district: "Ernakulam",
    chargers: [
      { count: 2, power: 160, connector: "CCS2", type: "DC" },
      { count: 2, power: 60, connector: "CCS2", type: "DC" },
      { count: 1, power: 7.4, connector: "Type 2", type: "AC" },
      { count: 1, power: 3.3, connector: "IEC 60309", type: "AC" },
    ],
  },
  {
    id: "crowne",
    name: "Crowne Plaza, Maradu",
    city: "Maradu",
    district: "Ernakulam",
    chargers: [{ count: 2, power: 80, connector: "CCS2", type: "DC" }],
  },
  {
    id: "lulu-tvm",
    name: "Lulu Mall, Thiruvananthapuram",
    city: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    chargers: [
      { count: 4, power: 60, connector: "CCS2", type: "DC" },
      { count: 1, power: 7.4, connector: "Type 2", type: "AC" },
      { count: 6, power: 3.3, connector: "IEC 60309", type: "AC" },
    ],
  },
  {
    id: "sobha",
    name: "Sobha City Mall",
    city: "Thrissur",
    district: "Thrissur",
    chargers: [
      { count: 2, power: 60, connector: "CCS2", type: "DC" },
      { count: 1, power: 25, connector: "CCS2", type: "DC" },
      { count: 1, power: 7.4, connector: "Type 2", type: "AC" },
    ],
  },
  {
    id: "iris",
    name: "Iris Mall, Balussery",
    city: "Balussery",
    district: "Kozhikode",
    chargers: [
      { count: 2, power: 80, connector: "CCS2", type: "DC" },
      { count: 1, power: 7.4, connector: "Type 2", type: "AC" },
      { count: 1, power: 3.3, connector: "IEC 60309", type: "AC" },
    ],
  },
  {
    id: "federal",
    name: "Federal Bank, Aluva",
    city: "Aluva",
    district: "Ernakulam",
    chargers: [
      { count: 2, power: 7.4, connector: "Type 2", type: "AC" },
      { count: 1, power: 3.3, connector: "IEC 60309", type: "AC" },
    ],
  },
];
