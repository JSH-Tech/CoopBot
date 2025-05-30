import { toast } from "react-toastify";

export const showSuccess = (message) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
};

export const showError = (message) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
};

export const showInfo = (message) => {
  toast.info(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
};

export const showWarning = (message) => {
  toast.warning(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
};

export const showConfirmation = (message, onConfirm) => {
  toast.warn(
    <div>
      <p>{message}</p>
      <button
        onClick={() => {
          const result = onConfirm();
          toast.dismiss();
          return result;
        }}
        className="bg-green-500 text-white px-3 py-1 rounded mr-2 mt-2 hover:cursor-pointer"
      >
        Confirmer
      </button>
      <button
        onClick={() => toast.dismiss()}
        className="bg-red-500 text-white px-3 py-1 rounded mt-2 hover:cursor-pointer"
      >
        Annuler
      </button>
    </div>,
    {
      position: "top-center",
      autoClose: false,
      closeOnClick: false,
      draggable: false,
      closeButton: false,
    }
  );
};
