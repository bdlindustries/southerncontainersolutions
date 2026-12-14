export type LocationSection = {
  label: string;
  slugs: string[];
};

export type LocationRegion = {
  state: string;
  stateName: string;
  sections: LocationSection[];
};

/** Curated Gulf South groupings for the /locations directory and nearby-city links. */
export const LOCATION_REGIONS: LocationRegion[] = [
  {
    state: "LA",
    stateName: "Louisiana",
    sections: [
      {
        label: "Northshore & Metro",
        slugs: ["covington-la", "slidell-la", "mandeville-la", "metairie-la", "kenner-la", "new-orleans-la", "hammond-la"],
      },
      {
        label: "Mississippi River Corridor",
        slugs: [
          "baton-rouge-la",
          "garyville-la",
          "reserve-la",
          "plaquemine-la",
          "luling-boutte-la",
          "st-rose-la",
          "convent-la",
          "geismar-la",
          "gonzales-la",
          "prairieville-la",
          "denham-springs-la",
          "laplace-la",
        ],
      },
      {
        label: "Lake Charles & Southwest",
        slugs: ["lake-charles-la", "sulphur-la", "cameron-la", "port-fourchon-la"],
      },
      {
        label: "Acadiana & Bayou",
        slugs: ["lafayette-la", "new-iberia-la", "morgan-city-la", "houma-la", "thibodaux-la", "bogalusa-la"],
      },
      {
        label: "North Louisiana",
        slugs: ["monroe-la", "alexandria-la", "shreveport-la", "ruston-la", "st-francisville-la"],
      },
    ],
  },
  {
    state: "TX",
    stateName: "Texas",
    sections: [
      {
        label: "Golden Triangle",
        slugs: ["beaumont-tx"],
      },
      {
        label: "Houston Ship Channel",
        slugs: ["houston-tx", "baytown-tx", "channelview-tx"],
      },
      {
        label: "Texas Gulf Coast",
        slugs: ["galveston-tx", "freeport-tx", "corpus-christi-tx", "brownsville-tx"],
      },
      {
        label: "North & Central Texas",
        slugs: ["victoria-tx", "midlothian-tx", "bryan-tx", "tyler-tx", "longview-tx", "lufkin-tx"],
      },
    ],
  },
  {
    state: "MS",
    stateName: "Mississippi",
    sections: [
      {
        label: "Gulf Coast",
        slugs: ["gulfport-ms", "biloxi-ms", "bay-st-louis-ms", "picayune-ms"],
      },
      {
        label: "Central Mississippi",
        slugs: ["jackson-ms", "canton-ms"],
      },
    ],
  },
  {
    state: "AL",
    stateName: "Alabama",
    sections: [
      {
        label: "Gulf Coast",
        slugs: ["mobile-al", "theodore-al"],
      },
      {
        label: "North Alabama",
        slugs: ["decatur-al"],
      },
    ],
  },
  {
    state: "FL",
    stateName: "Florida",
    sections: [
      {
        label: "Florida Panhandle",
        slugs: ["pensacola-fl"],
      },
    ],
  },
];
