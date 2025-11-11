import { api } from "@/api";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useMutation } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FormEvent, useState } from "react";
import { View } from "react-native";

interface CreateSchoolProps {
  name: string;
  address: string;
}

export default function SchoolForm() {
  const { id } = useLocalSearchParams();
  const isEditMode = !!id;

  const router = useRouter();
  const [formData, setFormData] = useState<CreateSchoolProps>({
    name: "",
    address: "",
  });

  async function mutationFn(data: CreateSchoolProps) {
    const response = await api.post("/schools", data);
    return response.data;
  }

  const { mutate: onSubmit, isPending } = useMutation({
    mutationFn,
    onSuccess: () => {
      router.navigate("/(tabs)");
    },
  });
  function handleSubmit() {
    if (formData.name.length < 1) {
      return;
    }
    if (formData.address.length < 1) {
      return;
    }
    onSubmit(formData);
  }
  return (
    <>
      <Box className="p-2">
        <Text className="text-lg font-bold text-black dark:text-white">
          {isEditMode ? "Editar escola" : "Adicionar escola"}
        </Text>

        <View>
          <FormControl>
            <Input className="my-2" size="md">
              <InputField
                placeholder="Nome da escola"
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
          <FormControl>
            <Input className="my-2" size="md">
              <InputField
                placeholder="Endereço da escola"
                value={formData?.address}
                onChangeText={(text) =>
                  setFormData((prevValue) => ({
                    ...prevValue,
                    address: text,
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
          <Button onPress={() => handleSubmit()} disabled={isPending}>
            <ButtonText>Confirmar</ButtonText>
          </Button>
        </View>
      </Box>
    </>
  );
}
