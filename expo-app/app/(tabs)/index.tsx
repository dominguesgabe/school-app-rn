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
import { useState } from "react";
import { FlatList, Platform, ScrollView, Text } from "react-native";

export default function SchoolScreen() {
  const { data: schools, isLoading } = useSchool();

  // const schools: School[] = [
  //   {
  //     id: 1,
  //     name: "Escola Estadual Monte Azul",
  //     address: "Rua das Flores, 123",
  //     classCount: 5,
  //   },
  //   {
  //     id: 2,
  //     name: "Colégio São Gabriel",
  //     address: "Av. Brasil, 500",
  //     classCount: 5,
  //   },
  //   {
  //     id: 5,
  //     name: "Escola Municipal Dom Pedro II",
  //     address: "Rua XV de Novembro, 42",
  //     classCount: 5,
  //   },
  //   {
  //     id: 6,
  //     name: "Colégio Santa Clara",
  //     address: "Rua das Palmeiras, 77",
  //     classCount: 5,
  //   },
  //   {
  //     id: 8,
  //     name: "Instituto Educacional Aurora",
  //     address: "Rua da Liberdade, 321",
  //     classCount: 5,
  //   },
  //   {
  //     id: 9,
  //     name: "Colégio Novo Mundo",
  //     address: "Av. Central, 1001",
  //     classCount: 5,
  //   },
  //   {
  //     id: 10,
  //     name: "Escola Municipal Primavera",
  //     address: "Rua do Sol, 22",
  //     classCount: 5,
  //   },
  //   {
  //     id: 11,
  //     name: "Escola Estadual São José",
  //     address: "Av. das Américas, 405",
  //     classCount: 5,
  //   },
  //   {
  //     id: 12,
  //     name: "Colégio Santa Helena",
  //     address: "Rua Projetada, 333",
  //     classCount: 5,
  //   },
  //   {
  //     id: 13,
  //     name: "Escola Municipal Esperança",
  //     address: "Rua dos Jacarandás, 98",
  //     classCount: 5,
  //   },
  //   {
  //     id: 14,
  //     name: "Colégio Vitória",
  //     address: "Av. da Paz, 810",
  //     classCount: 5,
  //   },
  //   {
  //     id: 15,
  //     name: "Escola Estadual Cruzeiro do Sul",
  //     address: "Rua Acre, 765",
  //     classCount: 5,
  //   },
  //   {
  //     id: 16,
  //     name: "Colégio Nossa Senhora Aparecida",
  //     address: "Rua Bahia, 1212",
  //     classCount: 5,
  //   },
  //   {
  //     id: 17,
  //     name: "Escola Municipal Bela Vista",
  //     address: "Av. das Hortênsias, 66",
  //     classCount: 5,
  //   },
  // ];

  return isLoading ? (
    <SkeletonText className="h-16 w-full p-2" _lines={12} />
  ) : (
    <Box className="p-2 gap-4">
      <Link href="/school/new" asChild>
        <Button className="w-48 self-end">
          <ButtonText>Nova Escola</ButtonText>
          <Icon as={PlusCircleIcon} className="text-white dark:text-black" />
        </Button>
      </Link>
      {Platform.OS === "web" ? (
        <TableWeb schools={schools} />
      ) : (
        <TableNative schools={schools} />
      )}
    </Box>
  );
}

interface TableProps {
  schools: School[] | undefined;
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

function TableWeb({ schools }: TableProps) {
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
                <TableData className="flex gap-4 justify-end">
                  <ModalDeleteSchool schoolId={id} schoolName={name} />
                </TableData>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </ScrollView>
  );
}

function TableNative({ schools }: TableProps) {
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
            <TableData className="ml-auto">
              <ModalDeleteSchool schoolId={id} schoolName={name} />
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
}

function ModalDeleteSchool({ schoolId, schoolName }: ModalDeleteSchoolProps) {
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
