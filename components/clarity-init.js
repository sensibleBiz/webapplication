"use client"; // This is important for client components

import { useEffect } from "react";
import Clarity from '@microsoft/clarity';
const projectId = "pbnr30egr0"
const ClarityInit = () => {
  useEffect(() => {
    Clarity.init(projectId);
  }, []);

  return null; // This component doesn't render anything
};

export default ClarityInit;
