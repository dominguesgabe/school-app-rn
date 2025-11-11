import { api } from "@/api";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { CloseIcon, Icon } from "@/components/ui/icon";
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@/components/ui/modal";
import { SkeletonText } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableData,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSchool } from "@/hooks/useSchool";
import { School } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "expo-router";
import { PlusCircleIcon, Trash2Icon } from "lucide-react-native";
import { Dispatch, SetStateAction, useState } from "react";
import { FlatList, Platform, ScrollView, Text } from "react-native";

export default function SchoolScreen() {
  const { data: schools, isLoading } = useSchool();

  const [deleteModalOpen, setDeleteModalOpen] = useState<number>(() => 0);

  return isLoading ? (
    <SkeletonText className="h-16 w-full p-2" _lines={12} />
  ) : (
    <Box className="p-2 gap-4">
      <Link href="/school/new" asChild>
        <Button className="w-48 self-end">
          Nova Escola
          <Icon as={PlusCircleIcon} />
        </Button>
      </Link>
      {Platform.OS === "web" ? (
        <TableWeb
          schools={schools}
          deleteModalOpen={deleteModalOpen}
          onDeleteModalOpen={setDeleteModalOpen}
        />
      ) : (
        <TableNative
          schools={schools}
          deleteModalOpen={deleteModalOpen}
          onDeleteModalOpen={setDeleteModalOpen}
        />
      )}
    </Box>
  );
}

interface TableProps {
  schools: School[] | undefined;
  deleteModalOpen: number;
  onDeleteModalOpen: Dispatch<SetStateAction<number>>;
}

function SchoolTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Nome</TableHead>
        <TableHead className="text-center">Quant. Turmas</TableHead>
        <TableHead className="text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
  );
}

function TableWeb({ schools, onDeleteModalOpen, deleteModalOpen }: TableProps) {
  return (
    <ScrollView>
      <Table className="w-full">
        <SchoolTableHeader />
        <TableBody>
          {schools &&
            schools.map(({ id, name, classCount }, index) => (
              <TableRow
                key={id}
                className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}
              >
                <Link href={`/school/${id}`} asChild>
                  <TableData className="cursor-pointer">
                    {id} - {name}
                  </TableData>
                </Link>
                <TableData className="text-center">{classCount}</TableData>
                <TableData className="flex justify-end">
                  <Button
                    variant="outline"
                    onPress={() => onDeleteModalOpen(id)}
                  >
                    <Icon as={Trash2Icon} />
                  </Button>
                  <ModalDeleteSchool
                    deleteModalOpen={deleteModalOpen}
                    schoolId={id}
                    onDeleteModalOpen={onDeleteModalOpen}
                    schoolName={name}
                  />
                </TableData>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </ScrollView>
  );
}

function TableNative({
  schools,
  deleteModalOpen,
  onDeleteModalOpen,
}: TableProps) {
  return (
    <Table className="max-w-full pb-4 mb-4">
      <SchoolTableHeader />
      <FlatList
        data={schools}
        renderItem={({ item: { id, name, classCount }, index }) => (
          <TableRow className={index % 2 !== 0 ? "bg-slate-50" : "bg-white"}>
            <Link href={`/school/${id}`} asChild>
              <TableData>{name}</TableData>
            </Link>
            <TableData className="text-center">{classCount}</TableData>
            <TableData className="text-right">
              <Button variant="outline" onPress={() => onDeleteModalOpen(id)}>
                <Icon as={Trash2Icon} />
              </Button>
              <ModalDeleteSchool
                deleteModalOpen={deleteModalOpen}
                schoolId={id}
                onDeleteModalOpen={onDeleteModalOpen}
                schoolName={name}
              />
            </TableData>
          </TableRow>
        )}
      />
    </Table>
  );
}

interface ModalDeleteSchoolProps {
  schoolId: number;
  schoolName: string;
  deleteModalOpen: number;
  onDeleteModalOpen: Dispatch<SetStateAction<number>>;
}

function ModalDeleteSchool({
  schoolId,
  schoolName,
  deleteModalOpen,
  onDeleteModalOpen,
}: ModalDeleteSchoolProps) {
  const queryClient = useQueryClient();

  async function mutateDeleteSchool(id: number) {
    return await api.delete(`/schools/${id}`);
  }

  const { mutate: handleDeleteSchool, isPending: isDeletingSchool } =
    useMutation({
      mutationFn: mutateDeleteSchool,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["schools"] });
        onDeleteModalOpen(0);
      },
    });

  return (
    <Modal
      isOpen={deleteModalOpen === schoolId}
      onClose={() => {
        onDeleteModalOpen(0);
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
            onPress={() => onDeleteModalOpen(0)}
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
  );
}
