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

interface ModalDeleteSchoolProps {
  schoolId: number;
  schoolName: string;
}

export function ModalDeleteSchool({
  schoolId,
  schoolName,
}: ModalDeleteSchoolProps) {
  const queryClient = useQueryClient();
  const [isModalOpen, setModalOpen] = useState<boolean>(() => false);

  async function mutateDeleteSchool(id: number) {
    return await api.delete(`/schools/${id}`);
  }

  const { mutate: handleDeleteSchool, isPending: isDeletingSchool } =
    useMutation({
      mutationFn: mutateDeleteSchool,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["schools"] });
        setModalOpen(false);
      },
    });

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
            <Heading size="md">Deseja excluir a escola {schoolName}?</Heading>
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
                handleDeleteSchool(schoolId);
              }}
              disabled={isDeletingSchool}
            >
              <ButtonText>Excluir</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
