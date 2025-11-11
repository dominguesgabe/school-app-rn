import { api } from "@/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button, ButtonText } from "../ui/button";
import { CloseIcon, Icon } from "../ui/icon";
import { Trash2Icon } from "lucide-react-native";
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "../ui/modal";
import { Heading } from "../ui/heading";
import { Text } from "../ui/text";

interface ModalDeleteClassProps {
  classId: number;
  className: string;
}

export function ModalDeleteClass({
  classId,
  className,
}: ModalDeleteClassProps) {
  const queryClient = useQueryClient();
  const [isModalOpen, setModalOpen] = useState<boolean>(() => false);

  async function mutateDeleteClass(id: number) {
    return await api.delete(`/classes/${id}`);
  }

  const { mutate: handleDeleteClass, isPending: isDeletingClass } = useMutation(
    {
      mutationFn: mutateDeleteClass,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["classes"] });
        setModalOpen(false);
      },
    }
  );

  return (
    <>
      <Button variant="outline" onPress={() => setModalOpen(true)}>
        <Icon as={Trash2Icon} />
      </Button>
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
      >
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader className="items-start gap-2">
            <Heading size="md">Deseja excluir a turma {className}?</Heading>
            <ModalCloseButton>
              <Icon as={CloseIcon} size="md" />
            </ModalCloseButton>
          </ModalHeader>
          <ModalBody>
            <Text>Esta ação não pode ser desfeita.</Text>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              action="secondary"
              className="mr-3"
              onPress={() => setModalOpen(false)}
            >
              <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button
              onPress={() => {
                handleDeleteClass(classId);
              }}
              disabled={isDeletingClass}
            >
              <ButtonText>Excluir</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
