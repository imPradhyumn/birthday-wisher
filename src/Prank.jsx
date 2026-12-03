import React from "react";

const Prank = () => {
  return (
    <div
      style={{
        background: "none",
        width: "100vw",
        height: "100vh",
        position: "absolute",
        display: "flex",
        flexDirection:"column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img height={"90%"} src="/images/cat.jpg" alt="cat" />
      <div
        style={{ fontSize: "2rem" }}
      >
        Aahhha...
        Thoda to matlab patience rakho...
      </div>
    </div>
  );
};

export default Prank;
