"use server"

import { errorMessage } from "@/constants";

// types
export interface Country {
  image: string;
  alt?: string;
  name: string;
  countryCode: string;
  code: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

// ---- Main fetch function with ISR caching ----
export const getCountriesCodeFlag = async (): Promise<ApiResponse<Country[]>> => {
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,cca2,idd",
      {
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      return {
        success: false,
        message: `Failed to fetch countries: ${res.statusText}`,
        data: null,
      };
    }

    const data: any[] = await res.json();

    if (!data || data.length === 0) {
      return {
        success: false,
        message: "No countries found",
        data: null,
      };
    }

    // map countries
    const countries: Country[] = data.map((country) => {
      const image = country.flags?.svg || country.flags?.png || "";
      const alt = country.flags?.alt || "";
      const name = country.name?.common || "";
      const countryCode = country.cca2 || "";
      const code = `${country.idd?.root ?? ""}${country.idd?.suffixes?.[0] ?? ""}`;

      return { image, alt, name, countryCode, code };
    });

    // separate Nigeria from the rest
    const nigeriaIndex = countries.findIndex(c => c.name.toLowerCase() === "nigeria");
    let nigeria: Country[] = [];
    if (nigeriaIndex !== -1) {
      nigeria = [countries.splice(nigeriaIndex, 1)[0]];
    }

    // sort the remaining countries alphabetically
    countries.sort((a, b) => a.name.localeCompare(b.name));

    // combine Nigeria first, then the rest
    const sortedCountries = [...nigeria, ...countries];

    return {
      success: true,
      message: "Fetched from API (with ISR cache)",
      data: sortedCountries,
    };
  } catch (err: any) {
    return errorMessage(err.message);
  }
};
