'use client';

import React, { createContext, useContext, type ReactNode } from 'react';
import defaultLang from '@/dictionaries/en.json';
import { type DictionaryType } from '@/get-dictionary';

// Define a type for the provider props
interface DictionaryProviderProps {
  value: DictionaryType;
  children: ReactNode;
}

export const DictionaryContext = createContext<DictionaryType>(defaultLang);

export const useDictionary = () => {
  return useContext(DictionaryContext);
};

export function DictionaryProvider({ value, children }: DictionaryProviderProps) {
  return <DictionaryContext.Provider value={value}>{children}</DictionaryContext.Provider>;
}
