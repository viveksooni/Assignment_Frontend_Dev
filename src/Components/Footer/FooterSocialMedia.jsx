import React from "react";

function FooterSocialMedia() {
  return (
    <div className="ml-auto flex flex-col gap-4">
      <div>
        <img className="w-6" src="icons8-x-50.png" alt="x-twitter" />
      </div>
      <div>
        <img className="w-6" src="icons8-instagram-50.png" alt="instagram" />
      </div>
      <div>
        <img className="w-6" src="icons8-facebook-50.png" alt="facebook" />
      </div>
      <div>
        <img src="icons8-linkedin-50.png" className="w-6" alt="linkedin" />
      </div>
      <div>
        <img src="icons8-youtube-50.png" className="w-6" alt="youtube" />
      </div>
    </div>
  );
}

export default FooterSocialMedia;
