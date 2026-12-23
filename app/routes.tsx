import { createBrowserRouter } from "react-router";
import ActivePane from "./activepane";
import DefaultPane from "./defaultpane";
import VoiceoverPane from "./voiceoverpane";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <ActivePane />,
        children: [
          { path: "", element: <DefaultPane /> },
          { path: "voiceover", element: <VoiceoverPane /> }
        ]
    }
])