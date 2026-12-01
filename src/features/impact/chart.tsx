"use client";
import dynamic from "next/dynamic";
export const FundingChart = dynamic(() => import("./funding-chart"), { ssr:false, loading:() => <div className="skeleton h-72 mt-6" role="status" aria-label="Loading chart" /> });
