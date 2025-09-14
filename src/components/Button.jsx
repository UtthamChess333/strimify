import React from "react";

const Button = ({name}) => {
  return (
    <div>
      <div>
        <button className="px-5 py-2 m-2 bg-gray-200 cursor-pointer rounded-lg">{name}</button>
      </div>
    </div>
  );
};

export default Button;
