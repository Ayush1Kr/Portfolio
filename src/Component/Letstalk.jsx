import React from "react";
import { mediaicons } from "../Data";

const SocialSidebarBottom = () => {
  return (
    <div className="fixed bottom-10 left-5 flex flex-col gap-4 z-50">
      {/* WhatsApp */}
      

      {/* Instagram */}
      

      {/* LinkedIn */}
      <a
        href="http://www.linkedin.com/in/ayush-kumar-6bb296224"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.linkdinicon, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/Ayush1Kr"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.github, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* Facebook */}
      

      {/* LeetCode */}
{/* LeetCode */}
<a
  href="https://leetcode.com/Ayush_Kumar-01/"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-full transition duration-300 hover:scale-125"
>
  {React.cloneElement(mediaicons.leetcode, {
    className: "h-7 w-7 text-white",
    fill: "white",
    stroke: "white",
  })}
</a>



    </div>
  );
};

export default SocialSidebarBottom;
