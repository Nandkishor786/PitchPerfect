import toast from "react-hot-toast";
import AuthToast from "../Components/AuthToast";

export const showToast = ({ message, position = "top-right", type }) => {
  const duration = 2000;
  4;
  toast.custom(
    () => <AuthToast message={message} duration={duration} type={type} />,
    {
      duration,
      position,
    },
  );
};
