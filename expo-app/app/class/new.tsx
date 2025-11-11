import { api } from "@/api";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { ChevronDownIcon } from "@/components/ui/icon";
import { Input, InputField } from "@/components/ui/input";
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from "@/components/ui/select";
import { SkeletonText } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { useSchool } from "@/hooks/useSchool";
import { useMutation } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FormEvent, useState } from "react";
import { View } from "react-native";

interface CreateClassProps {
  name: string;
  schoolId: string;
}

export default function SchoolForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<CreateClassProps>({
    name: "",
    schoolId: "",
  });

  const { data: schools, isLoading: isLoadingSchools } = useSchool();

  async function mutationFn(data: CreateClassProps) {
    const response = await api.post("/classes", data);
    return response.data;
  }

  const { mutate: onSubmit, isPending } = useMutation({
    mutationFn,
    onSuccess: () => {
      router.navigate("/(tabs)/class");
    },
  });

  function handleSubmit() {
    if (formData.name.length < 1) {
      return;
    }
    if (formData.schoolId.length < 1) {
      return;
    }
    onSubmit(formData);
  }

  return isLoadingSchools ? (
    <SkeletonText _lines={4} className="h-16 w-full p-2" />
  ) : (
    <>
      <Box className="p-2 flex gap-4">
        <Text className="text-lg font-bold text-black dark:text-white">
          Adicionar Turma
        </Text>

        <View>
          <FormControl>
            <Input className="my-2" size="md">
              <InputField
                placeholder="Nome da turma"
                value={formData?.name}
                onChangeText={(text) =>
                  setFormData((prevValue) => ({
                    ...prevValue,
                    name: text,
                  }))
                }
              />
            </Input>
            <FormControlError>
              <FormControlErrorText className="text-red-500">
                O nome não pode ser nulo.
              </FormControlErrorText>
            </FormControlError>
          </FormControl>

          <Select
            onValueChange={(value) =>
              setFormData((prevValue) => ({
                ...prevValue,
                schoolId: value,
              }))
            }
          >
            <SelectTrigger variant="outline" size="md">
              <SelectInput placeholder="Selecione uma escola" />
              <SelectIcon className="mr-3" as={ChevronDownIcon} />
            </SelectTrigger>
            <SelectPortal>
              <SelectBackdrop />
              <SelectContent>
                <SelectDragIndicatorWrapper>
                  <SelectDragIndicator />
                </SelectDragIndicatorWrapper>
                {schools &&
                  schools.map((school) => (
                    <SelectItem
                      key={school.id}
                      label={school.name}
                      value={String(school.id)}
                    />
                  ))}
              </SelectContent>
            </SelectPortal>
          </Select>

          <Button onPress={() => handleSubmit()} disabled={isPending}>
            <ButtonText>Confirmar</ButtonText>
          </Button>
        </View>
      </Box>
    </>
  );
}
