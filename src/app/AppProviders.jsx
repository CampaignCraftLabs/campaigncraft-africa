import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";

export default function AppProviders({ children }) {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </BrowserRouter>
  );
}
