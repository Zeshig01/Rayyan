import React from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { Skeleton } from "@mui/material";

const ChartLoadingSkeleton = ({ percentage }) => {
  return (
    <div className=" relative">
      <div className="w-full">
        <Skeleton sx={{ bgcolor: "grey.900", height: 60 }} animation="wave" />
        <Skeleton sx={{ bgcolor: "grey.900", height: 60 }} />
        <Skeleton sx={{ bgcolor: "grey.900", height: 60 }} animation="wave" />
        <Skeleton sx={{ bgcolor: "grey.900", height: 60 }} />
        <Skeleton sx={{ bgcolor: "grey.900", height: 60 }} animation="wave" />
      </div>
      <div className="absolute top-20 inset-0 flex flex-col items-center justify-center gap-2">
        <ClipLoader color="#ffffff" size={50} />
        <span style={{ color: "white", fontSize: "16px" }}>
          Loading: {Math.round(percentage)}%
        </span>
      </div>
    </div>
  );
};

export default ChartLoadingSkeleton;