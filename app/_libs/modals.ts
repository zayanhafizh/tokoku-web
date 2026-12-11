import { ModalsProviderProps } from "@mantine/modals";
import ModalConfirmDelete from "../(authenticated)/_components/Modal/ModalConfirmDelete/ModalConfirmDelete";
import ModalKonfirmasi from "../(authenticated)/_components/Modal/ModalKonfirmasi/ModalKonfirmasi";

export const modalProviderProps: Omit<ModalsProviderProps, "children"> = {
  modalProps: {
    overlayProps: {
      blur: 2,
    },
    transitionProps: {
      exitDuration: 500,
    },
  },

  modals: {
    confirmDelete: ModalConfirmDelete,
    konfirmasi: ModalKonfirmasi,
  },
};
