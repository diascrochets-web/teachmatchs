# Data sources

## Nigerian administrative areas

`lib/nigeria-lga-data.json` is a reduced state-to-LGA list from [Nigeria Administrative Divisions](https://github.com/open-admin-data/nigeria-administrative-divisions), updated June 1, 2026. The dataset is licensed CC BY 4.0. It contains 37 records (36 states and the Federal Capital Territory) and 774 LGAs/area councils. This file keeps only English names needed by the signup and job-posting forms.

INEC also describes its coverage as 36 states and the FCT with 774 LGA offices: https://www.inecnigeria.org/about/state-offices

Local Government Areas are a reliable structured fallback for place selection. Street and neighborhood autocomplete is a separate Google Places integration and requires a Google Maps Platform key with Places API (New) enabled.
