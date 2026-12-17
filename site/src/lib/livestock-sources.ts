/** Official sources used by the livestock tools. `read` is true when the document text was read directly. */
export interface Source {
  id: string
  publisher: string
  title: string
  url: string
  year: number | null
  /** True when the figures were read from the document itself. False when they were only seen in a search summary. */
  read: boolean
}

export const SOURCES: Record<string, Source> = {
  ivri: {
    id: 'ivri',
    publisher: 'ICAR-Indian Veterinary Research Institute',
    title: 'Vaccination and Annual Health Calendar for Sheep and Goat',
    url: 'https://www.ivri.nic.in/Extension/Download/IVRI-FFL-8-2021.pdf',
    year: 2021,
    read: true,
  },
  megh: {
    id: 'megh',
    publisher: 'Animal Husbandry and Veterinary Dept, Meghalaya',
    title: 'Vaccination schedule (poultry, cattle, pigs, dogs)',
    url: 'https://megahvt.gov.in/services/vaccination_schedule.pdf',
    year: null,
    read: true,
  },
  nadcp: {
    id: 'nadcp',
    publisher: 'DAHD, Government of India',
    title: 'National Animal Disease Control Programme (NADCP)',
    url: 'https://dahd.nic.in/schemes/programmes/nadcp',
    year: null,
    read: false,
  },
  nddbFeed: {
    id: 'nddbFeed',
    publisher: 'NDDB',
    title: 'Compound Cattle Feed (feeding guideline)',
    url: 'https://www.nddb.coop/services/animalnutrition/cattlefeed',
    year: null,
    read: true,
  },
  nddbFodder: {
    id: 'nddbFodder',
    publisher: 'NDDB',
    title: 'Feeding of Dairy Animals (Farmers Corner)',
    url: 'https://nddb.coop/farmer/animal-nutrition/feeding-of-dairy-animals',
    year: null,
    read: true,
  },
  nddbRation: {
    id: 'nddbRation',
    publisher: 'NDDB (National Dairy Plan Phase I)',
    title: 'Guidelines on Ration Balancing',
    url: 'https://www.nddb.coop/sites/default/files/pdfs/guidelines/PIP-Vol-V-Guidelines-on-RBP-FD.pdf',
    year: null,
    read: false,
  },
}

export const NOT_VET_ADVICE =
  'This is general information from public sources. It is not veterinary advice. Vaccine products, local disease risk and state programmes differ. Check the vaccine label and ask your local veterinarian before you vaccinate or change feed.'
