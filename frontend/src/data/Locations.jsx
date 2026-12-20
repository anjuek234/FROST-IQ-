
export const locations = [
  {
    id: "LOC001",
    name: "Leh",
    district: "Leh",
    state: "Ladakh",
    latitude: 34.1526,
    longitude: 77.5771,
    region: "Ladakh",
    risk: "High",
    riskDataStatus: "Demo"
  },
  {
    id: "LOC002",
    name: "Manali",
    district: "Kullu",
    state: "Himachal Pradesh",
    latitude: 32.2396,
    longitude: 77.1887,
    region: "Himachal Pradesh",
    risk: "High",
    riskDataStatus: "Demo"
  },
  {
    id: "LOC003",
    name: "Joshimath",
    district: "Chamoli",
    state: "Uttarakhand",
    latitude: 30.5554,
    longitude: 79.5644,
    region: "Uttarakhand",
    risk: "High",
    riskDataStatus: "Demo"
  },
  {
    id: "LOC004",
    name: "Tawang",
    district: "Tawang",
    state: "Arunachal Pradesh",
    latitude: 27.5860,
    longitude: 91.8594,
    region: "Arunachal Pradesh",
    risk: "High",
    riskDataStatus: "Demo"
  },
  {
    id: "LOC005",
    name: "Gangtok",
    district: "Gangtok",
    state: "Sikkim",
    latitude: 27.3389,
    longitude: 88.6065,
    region: "Sikkim",
    risk: "Medium",
    riskDataStatus: "Demo"
  }
];

// Community records are demonstration data.
// Replace population values with verified district/community data
// when an official source is integrated.
export const communities = [
  {
    id: "COM001",
    name: "Leh Central Community",
    locationId: "LOC001",
    population: 1200
  },
  {
    id: "COM002",
    name: "Manali Community",
    locationId: "LOC002",
    population: 950
  },
  {
    id: "COM003",
    name: "Joshimath Community",
    locationId: "LOC003",
    population: 800
  },
  {
    id: "COM004",
    name: "Tawang Community",
    locationId: "LOC004",
    population: 700
  },
  {
    id: "COM005",
    name: "Gangtok Community",
    locationId: "LOC005",
    population: 1500
  }
];

// Facilities identified through government sources.
// Verified facility existence does not mean emergency-relief
// availability, current stock, or operational status is verified.
export const warehouses = [
  {
    id: "WH-SIK-001",
    name: "Gangtok Urban Government Food Godown",
    locationId: "LOC005",
    location: "Gangtok Urban, Sikkim",
    district: "East Sikkim (Gangtok region)",
    state: "Sikkim",
    facilityType: "Government Food Godown",
    latitude: null,
    longitude: null,
    storageCapacity: "1000 MT",
    inventory: [],
    stockStatus: "Not verified",
    operationalStatus: "Not verified",
    verifiedFacility: true,
    emergencyUseVerified: false,
    source:
      "https://sikkimfcs.sikkim.gov.in/Public/DepartmentDetails/InfrastructureList"
  },
  {
    id: "WH-SIK-002",
    name: "Gangtok Rural Government Food Godown",
    locationId: "LOC005",
    location: "Lumsey, 5th Mile, Gangtok, Sikkim",
    district: "East Sikkim (Gangtok region)",
    state: "Sikkim",
    facilityType: "Government Food Godown",
    latitude: null,
    longitude: null,
    storageCapacity: "400 MT",
    inventory: [],
    stockStatus: "Not verified",
    operationalStatus: "Not verified",
    verifiedFacility: true,
    emergencyUseVerified: false,
    source:
      "https://sikkimfcs.sikkim.gov.in/Public/DepartmentDetails/InfrastructureList"
  },
  {
    id: "WH-HP-001",
    name: "Kullu Market Yard - Storage Facilities",
    locationId: "LOC002",
    location: "Kullu Market Yard, Kullu, Himachal Pradesh",
    district: "Kullu",
    state: "Himachal Pradesh",
    facilityType: "Agricultural Market Yard Storage",
    latitude: 31.964575,
    longitude: 77.114403,
    storageCapacity: null,
    inventory: [],
    stockStatus: "Not verified",
    operationalStatus: "Not verified",
    verifiedFacility: true,
    emergencyUseVerified: false,
    notes:
      "The official market-yard listing reports two stores. These are agricultural market storage facilities, not confirmed emergency relief warehouses.",
    source: "https://hpsamb.hp.gov.in/kullu_market"
  }
];

// Government department contacts.
// These are NOT verified warehouse locations.
export const resourceContacts = [
  {
    id: "RC001",
    name: "Leh Food and Civil Supplies Department",
    locationId: "LOC001",
    location: "Skampari, Leh, Ladakh",
    district: "Leh",
    state: "Ladakh",
    facilityType: "Government Department Office",
    phone: "+91 1982 252376",
    isWarehouse: false,
    source: "https://leh.nic.in/service/food-and-civil-supplies/"
  },
  {
    id: "RC002",
    name: "Tawang District Food and Civil Supplies Office",
    locationId: "LOC004",
    location: "Tawang, Arunachal Pradesh",
    district: "Tawang",
    state: "Arunachal Pradesh",
    facilityType: "Government Department Office",
    phone: "9436254348",
    officePhone: "03794-222308",
    isWarehouse: false,
    source: "https://www.arunfcs.gov.in/contactus.html"
  }
];

// Demonstration road network only.
// These connections are NOT verified real roads.
// Distances are intentionally null until reliable route data
// is integrated through a routing service.
export const roads = [
  {
    id: "R1",
    from: "Demo Warehouse - Manali Area",
    to: "Junction A",
    distance: null,
    dataStatus: "Demo"
  },
  {
    id: "R2",
    from: "Junction A",
    to: "Manali Community",
    distance: null,
    dataStatus: "Demo"
  },
  {
    id: "R3",
    from: "Demo Warehouse - Manali Area",
    to: "Junction B",
    distance: null,
    dataStatus: "Demo"
  },
  {
    id: "R4",
    from: "Junction B",
    to: "Manali Community",
    distance: null,
    dataStatus: "Demo"
  },
  {
    id: "R5",
    from: "Junction A",
    to: "Community East",
    distance: null,
    dataStatus: "Demo"
  },
  {
    id: "R6",
    from: "Junction B",
    to: "Community West",
    distance: null,
    dataStatus: "Demo"
  }
];


