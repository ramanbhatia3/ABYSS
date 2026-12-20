import { useEffect } from "react";
import { contactDetails } from "../data/portfolio";

const ConsoleMessage = () => {
  useEffect(() => {
    console.log(
      `%c
       ____  ____  __  __  ____  ____  
      (  _ \\(  _ \\(  )(  )(  _ \\(  _ \\ 
       )(_) ))   / )(__)(  )   / )(_) )
      (____/(_)\\_)(______)(_)\\_)(____/
      ABYSS SUBMERSIBLE / HIRING SIGNAL
      ${contactDetails.name} — ${contactDetails.email}
      `,
      "color:#82fff0;background:#02040d;padding:12px;font-family:monospace",
    );
  }, []);
  return null;
};

export default ConsoleMessage;
